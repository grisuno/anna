import http.server
import json
import threading

import pytest

from anna_cli.ipfs import IpfsError, add_file, cat_from_apis, expected_raw_cid_v1


class _Handler(http.server.BaseHTTPRequestHandler):
    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(length)
        self.server.seen = body
        self.server.last_path = self.path
        if self.path.startswith("/api/v0/cat"):
            payload = self.server.cat_payload
            if payload is None:
                self.send_response(500)
                self.end_headers()
                return
            self.send_response(200)
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        payload = json.dumps({"Name": "hello.txt", "Hash": self.server.cid}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def log_message(self, *args):
        pass


@pytest.fixture()
def ipfs_server():
    server = http.server.HTTPServer(("127.0.0.1", 0), _Handler)
    server.cid = "bafyfakecid"
    server.cat_payload = None
    server.last_path = ""
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield server
    finally:
        server.shutdown()
        thread.join(timeout=5)


def api(server):
    return f"http://127.0.0.1:{server.server_port}"


def test_expected_raw_cid_v1_structure():
    cid = expected_raw_cid_v1(b"hello ipfs")
    import base64
    import hashlib

    raw = base64.b32decode(cid[1:].upper() + "=" * (-len(cid[1:]) % 8))
    assert raw[:4] == bytes((1, 0x55, 0x12, 0x20))
    assert raw[4:] == hashlib.sha256(b"hello ipfs").digest()
    with pytest.raises(IpfsError):
        expected_raw_cid_v1(b"x" * (262144 + 1))


def test_add_file_verifies_cid(tmp_path, ipfs_server):
    source = tmp_path / "hello.txt"
    source.write_bytes(b"hello ipfs")
    ipfs_server.cid = expected_raw_cid_v1(b"hello ipfs")
    assert add_file(api(ipfs_server), str(source)) == ipfs_server.cid
    assert b"hello ipfs" in ipfs_server.seen
    assert "cid-version=1" in ipfs_server.last_path


def test_add_file_rejects_wrong_cid(tmp_path, ipfs_server):
    source = tmp_path / "hello.txt"
    source.write_bytes(b"hello ipfs")
    with pytest.raises(IpfsError, match="expected"):
        add_file(api(ipfs_server), str(source))


def test_add_file_can_skip_verification(tmp_path, ipfs_server):
    source = tmp_path / "hello.txt"
    source.write_bytes(b"hello ipfs")
    assert add_file(api(ipfs_server), str(source), verify=False) == "bafyfakecid"


def test_cat_from_apis_falls_back(ipfs_server):
    ipfs_server.cat_payload = b"hello"
    data = cat_from_apis(["http://127.0.0.1:1", api(ipfs_server)], "bafy")
    assert data == b"hello"


def test_cat_from_apis_reports_failures(ipfs_server):
    with pytest.raises(IpfsError, match="no IPFS gateway"):
        cat_from_apis([api(ipfs_server)], "bafy")


def test_add_to_apis_requires_agreement(tmp_path, ipfs_server):
    from anna_cli.ipfs import add_to_apis

    source = tmp_path / "hello.txt"
    source.write_bytes(b"hello ipfs")
    ipfs_server.cid = expected_raw_cid_v1(b"hello ipfs")
    api_url = api(ipfs_server)
    assert add_to_apis([api_url, api_url], str(source)) == ipfs_server.cid


def test_add_to_apis_rejects_disagreement(tmp_path, ipfs_server):
    from anna_cli.ipfs import add_to_apis

    source = tmp_path / "hello.txt"
    source.write_bytes(b"hello ipfs")
    ipfs_server.cid = expected_raw_cid_v1(b"hello ipfs")
    good = api(ipfs_server)

    with pytest.raises(IpfsError, match="anchoring failed"):
        add_to_apis(["http://127.0.0.1:1", good], str(source))


def test_add_to_apis_rejects_wrong_cid(tmp_path, ipfs_server):
    from anna_cli.ipfs import add_to_apis

    source = tmp_path / "hello.txt"
    source.write_bytes(b"hello ipfs")
    with pytest.raises(IpfsError):
        add_to_apis([api(ipfs_server)], str(source))
