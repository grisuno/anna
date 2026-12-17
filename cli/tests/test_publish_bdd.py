import pytest
from pytest_bdd import given, scenario, then, when

from anna_cli.main import main

MAGNET = "magnet:?xt=urn:btih:" + "11" * 20


@pytest.fixture
def context():
    return {}


@scenario(
    "../../specs/publish.feature",
    "A dry run shows the publish calldata without touching the chain",
)
def test_publish_dry_run():
    pass


@scenario("../../specs/publish.feature", "An invalid magnet is rejected before any RPC call")
def test_publish_invalid_magnet():
    pass


@when("I run publish in dry-run mode")
def run_publish_dry_run(context, capsys):
    context["code"] = main(
        [
            "publish",
            MAGNET,
            "--registry",
            "0x" + "00" * 20,
            "--metadata-cid",
            "ipfs://meta",
            "--dry-run",
        ]
    )
    captured = capsys.readouterr()
    context["out"] = captured.out
    context["err"] = captured.err


@when("I run publish with an invalid magnet")
def run_publish_invalid(context, capsys):
    context["code"] = main(
        ["publish", "not-a-magnet", "--registry", "0x" + "00" * 20, "--metadata-cid", "ipfs://meta"]
    )
    captured = capsys.readouterr()
    context["out"] = captured.out
    context["err"] = captured.err


@then("the command exits successfully")
def exits_successfully(context):
    assert context["code"] == 0


@then("the output contains the publish selector")
def output_has_selector(context):
    assert "0x400e9743" in context["out"]


@then("the command exits with an error")
def exits_with_error(context):
    assert context["code"] == 1


@then("the error mentions a magnet URI")
def error_mentions_magnet(context):
    assert "not a magnet URI" in context["err"]
