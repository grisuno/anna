from anna_cli.doctor import (
    FAIL,
    OK,
    WARN,
    check_cache,
    check_python,
    check_rpc,
    check_secret,
    run_checks,
)


def test_python_check():
    assert check_python().status == OK


def test_secret_permissions(tmp_path):
    path = tmp_path / "id.json"
    assert check_secret(path).status == WARN
    path.write_text("{}")
    path.chmod(0o644)
    assert check_secret(path).status == FAIL
    path.chmod(0o600)
    assert check_secret(path).status == OK


def test_cache_check(tmp_path, monkeypatch):
    usage = type("Usage", (), {"free": 50 * 10**9})()
    monkeypatch.setattr("anna_cli.doctor.shutil.disk_usage", lambda path: usage)
    assert check_cache(tmp_path / "a" / "b").status == WARN
    assert check_cache(tmp_path / "cache").status == OK
    assert check_cache(tmp_path).status == OK
    monkeypatch.setattr(
        "anna_cli.doctor.shutil.disk_usage", lambda path: type("Usage", (), {"free": 10**6})()
    )
    assert check_cache(tmp_path).status == WARN


def test_rpc_check():
    class Good:
        def block_number(self):
            return 7

    class Bad:
        def block_number(self):
            raise RuntimeError("down")

    assert check_rpc("http://x", lambda url: Good()).status == OK
    assert check_rpc("http://x", lambda url: Bad()).status == FAIL


def test_run_checks_with_rpc(tmp_path, monkeypatch):
    monkeypatch.setenv("ANNA_NODE_DIR", str(tmp_path / "node"))
    monkeypatch.setenv("ANNA_CACHE_DIR", str(tmp_path / "cache"))
    checks = run_checks("http://x", lambda url: type("R", (), {"block_number": lambda self: 1})())
    names = [item.name for item in checks]
    assert "python" in names
    assert "rpc http://x" in names
