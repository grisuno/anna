from __future__ import annotations

import argparse

COMMAND = "anna"


def command_tree(parser: argparse.ArgumentParser) -> tuple[list[str], dict]:
    options: list[str] = []
    children: dict[str, tuple[list[str], dict]] = {}
    for action in parser._actions:
        options.extend(action.option_strings)
        if isinstance(action, argparse._SubParsersAction):
            for name, sub in action.choices.items():
                children[name] = command_tree(sub)
    return options, children


def _arms(options: list[str], children: dict, prefix: str):
    yield prefix, sorted(children) + sorted(options)
    for name, (child_options, child_children) in children.items():
        yield from _arms(child_options, child_children, f"{prefix} {name}".strip())


def bash_completion(parser: argparse.ArgumentParser) -> str:
    lines = [
        f"_{COMMAND}() {{",
        "  local cur path word",
        '  cur="${COMP_WORDS[COMP_CWORD]}"',
        '  path=""',
        '  for word in "${COMP_WORDS[@]:1:COMP_CWORD-1}"; do',
        '    case "$word" in -*) continue ;; esac',
        '    path="$path $word"',
        "  done",
        '  case "$path" in',
    ]
    for prefix, words in _arms(*command_tree(parser), ""):
        lines.append(f'    "{prefix}") COMPREPLY=( $(compgen -W "{" ".join(words)}" -- "$cur") ) ;;')
    lines += ["  esac", "}", f"complete -F _{COMMAND} {COMMAND}"]
    return "\n".join(lines) + "\n"


def zsh_completion(parser: argparse.ArgumentParser) -> str:
    lines = [
        f"#compdef {COMMAND}",
        "",
        f"_{COMMAND}() {{",
        '  local path="${(j: :)words[2,CURRENT-1]}"',
        "  local -a values",
        '  case "$path" in',
    ]
    for prefix, words in _arms(*command_tree(parser), ""):
        quoted = " ".join(f"'{word}'" for word in words)
        lines.append(f'    "{prefix}") values=({quoted}) ;;')
    lines += ['  esac', "  _describe 'command' values", "}", f"compdef _{COMMAND} {COMMAND}"]
    return "\n".join(lines) + "\n"
