import sys
import types

from anna_cli.seed import seed_persistent


def fake_lt():
    module = types.SimpleNamespace()
    module.torrent_flags = types.SimpleNamespace()

    class SaveAlert:
        def __init__(self, params):
            self.params = params

    module.save_resume_data_alert = SaveAlert
    module.write_resume_data_buf = lambda params: b"resume:" + params
    module.read_resume_data = lambda data: {"resumed": data}
    module.bdecode = lambda data: data
    module.torrent_info = lambda decoded: types.SimpleNamespace(info_hash=lambda: "abc")
    sessions = []

    class Session:
        def __init__(self, settings):
            self.settings = settings
            self.added = []
            self.alerts = []
            self.paused = False

        def add_torrent(self, params):
            self.added.append(params)
            session = self

            class Handle:
                def save_resume_data(self):
                    session.alerts.append(SaveAlert(b"x"))

            return Handle()

        def pop_alerts(self):
            alerts, self.alerts = self.alerts, []
            return alerts

        def pause(self):
            self.paused = True

    module.session = lambda settings: sessions.append(Session(settings)) or sessions[-1]
    return module, sessions


def test_seed_persistent_writes_resume(tmp_path, monkeypatch):
    module, sessions = fake_lt()
    monkeypatch.setitem(sys.modules, "libtorrent", module)
    resume = tmp_path / "resume"
    seed_persistent(b"torrent", str(tmp_path), resume, poll=0, iterations=1)
    assert sessions[0].settings["enable_dht"] is True
    assert sessions[0].settings["enable_lsd"] is True
    assert (resume / "abc.fastresume").read_bytes() == b"resume:x"
    assert sessions[0].paused is True


def test_seed_persistent_reloads_resume(tmp_path, monkeypatch):
    module, sessions = fake_lt()
    monkeypatch.setitem(sys.modules, "libtorrent", module)
    resume = tmp_path / "resume"
    resume.mkdir()
    (resume / "abc.fastresume").write_bytes(b"old")
    seed_persistent(b"torrent", str(tmp_path), resume, poll=0, iterations=0)
    params = sessions[0].added[0]
    assert params["resumed"] == b"old"
    assert params["save_path"] == str(tmp_path)
    assert "ti" in params
