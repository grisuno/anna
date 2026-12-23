from anna_cli.completions import bash_completion, zsh_completion
from anna_cli.main import build_parser


def test_bash_completion_covers_commands_and_flags():
    script = bash_completion(build_parser())
    assert "complete -F _anna anna" in script
    assert '"catalog")' in script
    assert "search" in script
    assert '"collections grant")' in script
    assert "--sign-only" in script
    assert '"catalog torrents")' in script
    assert "sync" in script and "index" in script


def test_zsh_completion_covers_commands():
    script = zsh_completion(build_parser())
    assert script.startswith("#compdef anna")
    assert "compdef _anna anna" in script
    assert '""' in script
    assert "'catalog'" in script


def test_completions_command_parses():
    args = build_parser().parse_args(["completions", "bash"])
    assert args.shell == "bash"
