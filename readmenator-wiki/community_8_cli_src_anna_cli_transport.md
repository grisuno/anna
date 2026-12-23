# cli/src/anna_cli: transport

*Community 8 | 2 files | cohesion 1.00*

## Definition

This community groups 2 file(s) rooted at `cli/src/anna_cli` with dominant language py (cohesion 1.00). Central symbols: `ClearnetTransport`, `FakeSam`, `Handler`, `SamTransport`, `Transport`, `TransportError`, `__enter__`, `__exit__`. Core file: `cli/src/anna_cli/transport.py` (12 symbols).

## Files

| File | Language | Layer | Symbols | Doc |
|------|----------|-------|---------|-----|
| `cli/src/anna_cli/transport.py` | py | utility | 12 | no |
| `cli/tests/test_transport.py` | py | testing | 9 | no |

## Key Symbols

- `TransportError` (class, `cli/src/anna_cli/transport.py:6`) `class TransportError(RuntimeError)`
- `Transport` (class, `cli/src/anna_cli/transport.py:10`) `class Transport`
- `dial` (method, `cli/src/anna_cli/transport.py:11`) `def dial(self, host, port)`
- `ClearnetTransport` (class, `cli/src/anna_cli/transport.py:15`) `class ClearnetTransport(Transport)`
- `__init__` (method, `cli/src/anna_cli/transport.py:16`) `def __init__(self, timeout)`
- `dial` (method, `cli/src/anna_cli/transport.py:19`) `def dial(self, host, port)`
- `SamTransport` (class, `cli/src/anna_cli/transport.py:23`) `class SamTransport(Transport)` - I2P SAM v3 STREAM client (HELLO, SESSION CREATE, STREAM CONNECT).
- `__init__` (method, `cli/src/anna_cli/transport.py:28`) `def __init__(self, sam_host, sam_port, session_id, destination, timeout)`
- `_exchange` (method, `cli/src/anna_cli/transport.py:43`) `def _exchange(self, sock, line)`
- `_connect` (method, `cli/src/anna_cli/transport.py:56`) `def _connect(self)`
- `_ensure_session` (method, `cli/src/anna_cli/transport.py:59`) `def _ensure_session(self)`
- `dial` (method, `cli/src/anna_cli/transport.py:76`) `def dial(self, host, port)`
- `FakeSam` (class, `cli/tests/test_transport.py:9`) `class FakeSam(ThreadingTCPServer)`
- `__init__` (method, `cli/tests/test_transport.py:12`) `def __init__(self)`
- `port` (method, `cli/tests/test_transport.py:19`) `def port(self)`
- `__enter__` (method, `cli/tests/test_transport.py:22`) `def __enter__(self)`
- `__exit__` (method, `cli/tests/test_transport.py:26`) `def __exit__(self)`
- `Handler` (class, `cli/tests/test_transport.py:31`) `class Handler(StreamRequestHandler)`
- `handle` (method, `cli/tests/test_transport.py:32`) `def handle(self)`
- `test_sam_transport_dials_through_bridge` (function, `cli/tests/test_transport.py:60`) `def test_sam_transport_dials_through_bridge()`
- `test_sam_transport_reports_rejection` (function, `cli/tests/test_transport.py:75`) `def test_sam_transport_reports_rejection()`

## Internal vs External Edges

- Internal resolved imports (EXTRACTED): 1
- Cross-boundary resolved imports (EXTRACTED): 0

## Connections

- [INFERRED] shares_context community 0 <-> 8 (strength 0.5): Inferred shared context (language py and layer utility) with no import path between community 0 (cli/src/anna_cli: main) and community 8 (cli/src/anna_cli: transport).
- [INFERRED] shares_context community 1 <-> 8 (strength 0.5): Inferred shared context (layer utility) with no import path between community 1 (gateway/src) and community 8 (cli/src/anna_cli: transport).

## Risks

- No scoped security, taint, cycle, or layer risks.

## Open Questions

- Why do 2 file(s) lack file-level docs (e.g. `cli/src/anna_cli/transport.py`)? What purpose do they serve?
- What would break if the most connected file in cli/src/anna_cli: transport changed?
- Should cli/src/anna_cli: transport be split, given cohesion 1.00?

## Sources

- `cli/src/anna_cli/transport.py`
- `cli/tests/test_transport.py`
