from __future__ import annotations

import json
import re
from dataclasses import asdict, dataclass
from typing import Any, Callable
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen

HF_DATASETS_SERVER = "https://datasets-server.huggingface.co"
DEFAULT_DATASET = "maurienne-ai/annas_archive_index_2026-02-08_parquet"
DEFAULT_CONFIG = "default"
DEFAULT_SPLIT = "train"
DEFAULT_LIMIT = 10
MAX_LIMIT = 50
MAX_QUERY_LENGTH = 200
USER_AGENT = "anna-catalog/0.1"
MD5_RE = re.compile(r"^[0-9a-f]{32}$")
ARCHIVE_DETAILS = "https://archive.org/details"
ARCHIVE_METADATA = "https://archive.org/metadata"
ARCHIVE_DOWNLOAD = "https://archive.org/download"


class CatalogError(Exception):
    pass


@dataclass(frozen=True)
class CatalogRecord:
    md5: str
    title: str
    author: str
    publisher: str
    year: int | None
    language: str
    extension: str
    filesize: int | None
    collection: str
    id: str
    source: str = ""
    filename: str = ""
    isbn13: str = ""
    ocaids: tuple[str, ...] = ()

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass(frozen=True)
class ArchiveMatch:
    ocaid: str
    item_url: str
    file: str
    url: str
    size: int | None
    private: bool
    exact: bool


def normalize_query(query: str) -> str:
    return " ".join(query.split())[:MAX_QUERY_LENGTH]


def normalize_limit(limit: int) -> int:
    return min(MAX_LIMIT, max(1, int(limit)))


def normalize_offset(offset: int) -> int:
    return max(0, int(offset))


def _base_params(dataset: str, config: str, split: str) -> dict[str, str]:
    return {"dataset": dataset, "config": config, "split": split}


def catalog_url(
    query: str = "",
    *,
    offset: int = 0,
    limit: int = DEFAULT_LIMIT,
    dataset: str = DEFAULT_DATASET,
    config: str = DEFAULT_CONFIG,
    split: str = DEFAULT_SPLIT,
    server: str = HF_DATASETS_SERVER,
) -> str:
    params = _base_params(dataset, config, split)
    params["offset"] = str(normalize_offset(offset))
    params["length"] = str(normalize_limit(limit))
    normalized = normalize_query(query)
    if normalized:
        params["query"] = normalized
        return f"{server}/search?{urlencode(params)}"
    return f"{server}/rows?{urlencode(params)}"


def md5_filter_url(
    md5: str,
    *,
    dataset: str = DEFAULT_DATASET,
    config: str = DEFAULT_CONFIG,
    split: str = DEFAULT_SPLIT,
    server: str = HF_DATASETS_SERVER,
) -> str:
    value = md5.strip().lower()
    if not MD5_RE.fullmatch(value):
        raise CatalogError("md5 must be 32 hex characters")
    params = _base_params(dataset, config, split)
    params["where"] = f'"md5"=\'{value}\''
    params["offset"] = "0"
    params["length"] = "5"
    return f"{server}/filter?{urlencode(params)}"


def _request_json(
    url: str,
    *,
    opener: Callable[..., Any] | None = None,
    timeout: float = 20.0,
) -> Any:
    request = Request(url, headers={"accept": "application/json", "user-agent": USER_AGENT})
    open_fn = opener or urlopen
    try:
        with open_fn(request, timeout=timeout) as response:
            body = response.read()
    except HTTPError as exc:
        raise CatalogError(f"catalog upstream {exc.code}") from exc
    except URLError as exc:
        raise CatalogError(f"catalog unreachable: {exc.reason}") from exc
    except OSError as exc:
        raise CatalogError(f"catalog unreachable: {exc}") from exc
    try:
        return json.loads(body)
    except (json.JSONDecodeError, UnicodeDecodeError) as exc:
        raise CatalogError("catalog returned invalid json") from exc


def _text(row: dict[str, Any], name: str) -> str:
    value = row.get(name)
    return "" if value is None else str(value)


def _integer(row: dict[str, Any], name: str) -> int | None:
    value = row.get(name)
    return value if isinstance(value, int) and not isinstance(value, bool) else None


def _as_int(value: Any) -> int | None:
    try:
        return int(value)
    except (TypeError, ValueError):
        return None


def _ocaids(row: dict[str, Any]) -> tuple[str, ...]:
    values: list[str] = []
    for item in row.get("catalog_ids") or []:
        if not isinstance(item, dict) or item.get("scheme") != "ocaid":
            continue
        for value in item.get("values") or []:
            if isinstance(value, str) and value.strip():
                values.append(value.strip())
    return tuple(dict.fromkeys(values))


def record_from_row(row: dict[str, Any]) -> CatalogRecord:
    return CatalogRecord(
        md5=_text(row, "md5"),
        title=_text(row, "title"),
        author=_text(row, "author"),
        publisher=_text(row, "publisher"),
        year=_integer(row, "year"),
        language=_text(row, "language"),
        extension=_text(row, "extension"),
        filesize=_integer(row, "filesize"),
        collection=_text(row, "collection"),
        id=_text(row, "id"),
        source=_text(row, "source"),
        filename=_text(row, "original_filename"),
        isbn13=_text(row, "isbn13"),
        ocaids=_ocaids(row),
    )


def parse_payload(payload: Any) -> tuple[list[CatalogRecord], int]:
    if not isinstance(payload, dict):
        raise CatalogError("catalog returned an unexpected payload")
    rows = payload.get("rows") or []
    if not isinstance(rows, list):
        raise CatalogError("catalog returned an unexpected payload")
    records = [
        record_from_row(item.get("row") or {})
        for item in rows
        if isinstance(item, dict) and isinstance(item.get("row"), dict)
    ]
    total = payload.get("num_rows_total")
    return records, total if isinstance(total, int) else len(records)


def fetch_catalog(
    query: str = "",
    *,
    offset: int = 0,
    limit: int = DEFAULT_LIMIT,
    dataset: str = DEFAULT_DATASET,
    config: str = DEFAULT_CONFIG,
    split: str = DEFAULT_SPLIT,
    server: str = HF_DATASETS_SERVER,
    opener: Callable[..., Any] | None = None,
    timeout: float = 20.0,
) -> tuple[list[CatalogRecord], int]:
    url = catalog_url(
        query,
        offset=offset,
        limit=limit,
        dataset=dataset,
        config=config,
        split=split,
        server=server,
    )
    return parse_payload(_request_json(url, opener=opener, timeout=timeout))


def lookup_md5(
    md5: str,
    *,
    dataset: str = DEFAULT_DATASET,
    config: str = DEFAULT_CONFIG,
    split: str = DEFAULT_SPLIT,
    server: str = HF_DATASETS_SERVER,
    opener: Callable[..., Any] | None = None,
    timeout: float = 20.0,
) -> list[CatalogRecord]:
    url = md5_filter_url(md5, dataset=dataset, config=config, split=split, server=server)
    records, _ = parse_payload(_request_json(url, opener=opener, timeout=timeout))
    return records


def archive_metadata_url(ocaid: str) -> str:
    return f"{ARCHIVE_METADATA}/{quote(ocaid)}"


def archive_item_url(ocaid: str) -> str:
    return f"{ARCHIVE_DETAILS}/{quote(ocaid)}"


def locate_archive(
    record: CatalogRecord,
    *,
    opener: Callable[..., Any] | None = None,
    timeout: float = 20.0,
) -> list[ArchiveMatch]:
    if not record.ocaids:
        return []
    basename = record.filename.rsplit("/", 1)[-1].strip()
    matches: list[ArchiveMatch] = []
    for ocaid in record.ocaids:
        payload = _request_json(archive_metadata_url(ocaid), opener=opener, timeout=timeout)
        if not isinstance(payload, dict):
            continue
        for item in payload.get("files") or []:
            if not isinstance(item, dict):
                continue
            name = str(item.get("name") or "")
            if not name:
                continue
            file_md5 = str(item.get("md5") or "").lower()
            exact = bool(record.md5) and file_md5 == record.md5
            same_name = bool(basename) and name.rsplit("/", 1)[-1] == basename
            if not (exact or same_name):
                continue
            matches.append(
                ArchiveMatch(
                    ocaid=ocaid,
                    item_url=archive_item_url(ocaid),
                    file=name,
                    url=f"{ARCHIVE_DOWNLOAD}/{quote(ocaid)}/{quote(name)}",
                    size=_as_int(item.get("size")),
                    private=bool(item.get("private")),
                    exact=exact,
                )
            )
    unique: dict[tuple[str, str], ArchiveMatch] = {}
    for match in matches:
        unique.setdefault((match.ocaid, match.file), match)
    return sorted(unique.values(), key=lambda match: (not match.exact, match.private))


def format_record(record: CatalogRecord) -> str:
    year = str(record.year) if record.year is not None else "----"
    author = record.author or "unknown"
    title = record.title or "(untitled)"
    if len(title) > 90:
        title = title[:87] + "..."
    return f"{record.md5}  {title} - {author} ({year}) [{record.extension or '?'}]"


def format_detail(record: CatalogRecord) -> str:
    fields = (
        ("md5", record.md5),
        ("title", record.title),
        ("author", record.author),
        ("publisher", record.publisher),
        ("year", "" if record.year is None else str(record.year)),
        ("language", record.language),
        ("format", record.extension),
        ("size", "" if record.filesize is None else str(record.filesize)),
        ("collection", record.collection),
        ("source", record.source),
        ("filename", record.filename),
        ("isbn13", record.isbn13),
        ("ocaids", ", ".join(record.ocaids)),
        ("id", record.id),
    )
    width = max(len(name) for name, _ in fields)
    return "\n".join(f"{name.ljust(width)}  {value}" for name, value in fields)
