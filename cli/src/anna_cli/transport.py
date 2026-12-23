from __future__ import annotations

import socket


class TransportError(RuntimeError):
    pass


class Transport:
    def dial(self, host: str, port: int) -> socket.socket:
        raise NotImplementedError


class ClearnetTransport(Transport):
    def __init__(self, timeout: float = 30.0):
        self.timeout = timeout

    def dial(self, host: str, port: int) -> socket.socket:
        return socket.create_connection((host, port), timeout=self.timeout)


class SamTransport(Transport):
    """I2P SAM v3 STREAM client (HELLO, SESSION CREATE, STREAM CONNECT)."""

    HELLO = "HELLO VERSION MIN=3.0 MAX=3.1"

    def __init__(
        self,
        sam_host: str = "127.0.0.1",
        sam_port: int = 7656,
        session_id: str = "anna",
        destination: str = "TRANSIENT",
        timeout: float = 30.0,
    ):
        self.sam_host = sam_host
        self.sam_port = sam_port
        self.session_id = session_id
        self.destination = destination
        self.timeout = timeout
        self._session_ready = False

    def _exchange(self, sock: socket.socket, line: str) -> str:
        sock.sendall(line.encode() + b"\n")
        data = b""
        while not data.endswith(b"\n"):
            chunk = sock.recv(1)
            if not chunk:
                raise TransportError("SAM bridge closed the connection")
            data += chunk
        reply = data.decode().strip()
        if "RESULT=OK" not in reply:
            raise TransportError(f"SAM refused {line.split()[0]}: {reply}")
        return reply

    def _connect(self) -> socket.socket:
        return socket.create_connection((self.sam_host, self.sam_port), timeout=self.timeout)

    def _ensure_session(self) -> None:
        if self._session_ready:
            return
        control = self._connect()
        try:
            self._exchange(control, self.HELLO)
            reply = self._exchange(
                control,
                f"SESSION CREATE STYLE=STREAM ID={self.session_id} DESTINATION={self.destination}",
            )
        finally:
            control.close()
        for field in reply.split():
            if field.startswith("DESTINATION="):
                self.destination = field.split("=", 1)[1]
        self._session_ready = True

    def dial(self, host: str, port: int) -> socket.socket:
        self._ensure_session()
        data = self._connect()
        try:
            self._exchange(data, f"STREAM CONNECT ID={self.session_id} DESTINATION={host}:{port}")
        except TransportError:
            data.close()
            raise
        return data
