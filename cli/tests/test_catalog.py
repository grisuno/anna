import io
import json
from urllib.error import HTTPError

import pytest

from anna_cli.catalog import (
    CatalogError,
    catalog_url,
    fetch_catalog,
    format_record,
    locate_archive,
    lookup_md5,
    md5_filter_url,
    record_from_row,
)

MD5 = "0c32068adef42521e257df1358dace57"

PAYLOAD = {
    "num_rows_total": 42,
    "rows": [
        {
            "row_idx": 0,
            "row": {
                "md5": MD5,
                "title": "Don Quijote",
                "author": "Cervantes",
                "publisher": "Imprenta",
                "year": 1605,
                "language": "es",
                "extension": "epub",
                "filesize": 1024,
                "collection": "aarecords",
                "id": "md5:" + MD5,
            },
        },
        {"row_idx": 1, "row": {"title": "sin md5"}},
    ],
}


def fake_opener(payload=PAYLOAD, captured=None):
    body = payload if isinstance(payload, bytes) else json.dumps(payload).encode()

    def opener(request, timeout=0):
        if captured is not None:
            captured.append(request.full_url)
        return io.BytesIO(body)

    return opener


def test_catalog_url_search_encodes_query():
    url = catalog_url("don quijote", offset=10, limit=5)
    assert url.startswith("https://datasets-server.huggingface.co/search?")
    assert "query=don+quijote" in url
    assert "offset=10" in url
    assert "length=5" in url
    assert "dataset=maurienne-ai%2Fannas_archive_index_2026-02-08_parquet" in url


def test_catalog_url_uses_rows_without_query():
    assert "/rows?" in catalog_url("   ")


def test_limits_are_clamped():
    assert "length=50" in catalog_url("x", limit=999)
    assert "length=1" in catalog_url("x", limit=0)
    assert "offset=0" in catalog_url("x", offset=-5)


def test_md5_filter_url():
    url = md5_filter_url(MD5.upper())
    assert "/filter?" in url
    assert "%22md5%22%3D%27" + MD5 + "%27" in url


def test_md5_filter_rejects_bad_value():
    with pytest.raises(CatalogError):
        md5_filter_url("nope")


def test_fetch_catalog_parses_rows():
    captured = []
    records, total = fetch_catalog("cervantes", opener=fake_opener(captured=captured))
    assert total == 42
    assert len(records) == 2
    assert records[0].title == "Don Quijote"
    assert records[0].year == 1605
    assert records[1].md5 == ""
    assert "query=cervantes" in captured[0]


def test_fetch_catalog_http_error():
    def opener(request, timeout=0):
        raise HTTPError(request.full_url, 503, "boom", {}, None)

    with pytest.raises(CatalogError, match="503"):
        fetch_catalog(opener=opener)


def test_fetch_catalog_invalid_json():
    with pytest.raises(CatalogError):
        fetch_catalog(opener=fake_opener(b"not json"))


def test_lookup_md5_uses_filter():
    captured = []
    records = lookup_md5(MD5, opener=fake_opener(captured=captured))
    assert records[0].md5 == MD5
    assert "/filter?" in captured[0]


def test_format_record():
    records, _ = fetch_catalog(opener=fake_opener())
    line = format_record(records[0])
    assert line.startswith(MD5)
    assert "Don Quijote - Cervantes (1605) [epub]" in line


def test_record_includes_bridge_fields():
    record = record_from_row(
        {
            "md5": MD5,
            "source": "ia",
            "original_filename": "ia/libro.epub",
            "isbn13": "9781234567890",
            "catalog_ids": [
                {"scheme": "ocaid", "values": ["item1", "item2"]},
                {"scheme": "gbooks", "values": ["abc"]},
            ],
        }
    )
    assert record.source == "ia"
    assert record.filename == "ia/libro.epub"
    assert record.isbn13 == "9781234567890"
    assert record.ocaids == ("item1", "item2")


def test_locate_archive_ranks_exact_and_flags_private():
    record = record_from_row(
        {
            "md5": MD5,
            "original_filename": "ia/libro.epub",
            "catalog_ids": [{"scheme": "ocaid", "values": ["item"]}],
        }
    )
    payload = {
        "files": [
            {"name": "libro.epub", "md5": "f" * 32, "size": "123", "private": True},
            {"name": "otro.epub", "md5": MD5, "size": 456},
            {"name": "meta.xml", "md5": "e" * 32},
        ]
    }
    captured = []
    matches = locate_archive(record, opener=fake_opener(payload, captured))
    assert [match.file for match in matches] == ["otro.epub", "libro.epub"]
    assert matches[0].exact is True
    assert matches[0].private is False
    assert matches[0].size == 456
    assert matches[1].exact is False
    assert matches[1].private is True
    assert matches[0].url == "https://archive.org/download/item/otro.epub"
    assert captured == ["https://archive.org/metadata/item"]


def test_locate_archive_without_ocaid_skips_network():
    def opener(request, timeout=0):
        raise AssertionError("no network expected")

    assert locate_archive(record_from_row({"md5": MD5}), opener=opener) == []
