import http.server
import json
import threading

import pytest

from anna_cli.ipfs import add_file


class _Handler(http.server.BaseHTTPRequestHandler):
    def do_POST(self):
        length = int(self.headers["Content-Length"])
        body = self.rfile.read(length)
        self.server.seen = body
        payload = json.dumps({"Name": "hello.txt", "Hash": "bafyfakecid"}).encode()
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
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield server
    finally:
        server.shutdown()
        thread.join(timeout=5)


def test_add_file_returns_cid(tmp_path, ipfs_server):
    source = tmp_path / "hello.txt"
    source.write_text("hello ipfs")
    cid = add_file(f"http://127.0.0.1:{ipfs_server.server_port}", str(source))
    assert cid == "bafyfakecid"
    assert b"hello ipfs" in ipfs_server.seen
