import socketserver
import threading

import pytest

from anna_cli.transport import SamTransport, TransportError


class FakeSam(socketserver.ThreadingTCPServer):
    allow_reuse_address = True

    def __init__(self):
        super().__init__(("127.0.0.1", 0), Handler)
        self.lines = []
        self.reject_connect = False
        self.thread = threading.Thread(target=self.serve_forever, daemon=True)

    @property
    def port(self):
        return self.server_address[1]

    def __enter__(self):
        self.thread.start()
        return self

    def __exit__(self, *exc):
        self.shutdown()
        self.server_close()


class Handler(socketserver.StreamRequestHandler):
    def handle(self):
        while True:
            line = self.rfile.readline()
            if not line:
                return
            text = line.decode().strip()
            self.server.lines.append(text)
            if text.startswith("HELLO"):
                reply = "HELLO REPLY RESULT=OK VERSION=3.1"
            elif text.startswith("SESSION"):
                reply = "SESSION STATUS RESULT=OK DESTINATION=abc.i2p"
            elif text.startswith("STREAM CONNECT"):
                if self.server.reject_connect:
                    reply = "STREAM STATUS RESULT=CANT_REACH_PEER"
                else:
                    reply = "STREAM STATUS RESULT=OK"
            else:
                return
            self.wfile.write(reply.encode() + b"\n")
            self.wfile.flush()
            if text.startswith("STREAM CONNECT") and not self.server.reject_connect:
                while True:
                    data = self.request.recv(4096)
                    if not data:
                        return
                    self.request.sendall(data)


def test_sam_transport_dials_through_bridge():
    with FakeSam() as sam:
        transport = SamTransport(sam_host="127.0.0.1", sam_port=sam.port, timeout=5)
        stream = transport.dial("example.i2p", 80)
        try:
            stream.sendall(b"ping")
            assert stream.recv(4) == b"ping"
        finally:
            stream.close()
        assert any(line.startswith("HELLO VERSION") for line in sam.lines)
        assert any("SESSION CREATE STYLE=STREAM ID=anna" in line for line in sam.lines)
        assert any("STREAM CONNECT ID=anna DESTINATION=example.i2p:80" in line for line in sam.lines)
        assert transport.destination == "abc.i2p"


def test_sam_transport_reports_rejection():
    with FakeSam() as sam:
        sam.reject_connect = True
        transport = SamTransport(sam_host="127.0.0.1", sam_port=sam.port, timeout=5)
        with pytest.raises(TransportError, match="STREAM"):
            transport.dial("example.i2p", 80)
