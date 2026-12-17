import pytest
from pytest_bdd import given, scenario, then, when

pytest.importorskip("kyber_py")
pytest.importorskip("cryptography")

from anna_cli.crypto import (  # noqa: E402
    decrypt,
    encrypt,
    generate_identity,
    public_key_of,
    secret_key_of,
)

MESSAGE = b"hola anna"


@scenario("../../specs/encryption.feature", "A recipient decrypts an envelope")
def test_recipient_decrypts():
    pass


@scenario("../../specs/encryption.feature", "Another identity cannot decrypt the envelope")
def test_other_identity_cannot_decrypt():
    pass


@given("an ML-KEM identity", target_fixture="identity")
def ml_kem_identity():
    return generate_identity()


@given("another ML-KEM identity", target_fixture="other")
def another_identity():
    return generate_identity()


@when("I encrypt a message to its public key", target_fixture="envelope")
def encrypt_to_identity(identity):
    return encrypt(MESSAGE, [public_key_of(identity)])


@when("I encrypt a message to the first public key", target_fixture="envelope")
def encrypt_to_first(identity, other):
    return encrypt(MESSAGE, [public_key_of(identity)])


@then("the identity can decrypt it back to the message")
def decrypts(identity, envelope):
    assert decrypt(envelope, secret_key_of(identity)) == MESSAGE


@then("the second identity cannot decrypt it")
def cannot_decrypt(other, envelope):
    with pytest.raises(Exception):
        decrypt(envelope, secret_key_of(other))
