import pytest

from anna_cli.bridge import BridgeError, md5_from_metadata_cid, normalize_md5, with_md5

MD5 = "0c32068adef42521e257df1358dace57"


def test_normalize_md5():
    assert normalize_md5("  " + MD5.upper() + " ") == MD5
    with pytest.raises(BridgeError):
        normalize_md5("nope")


def test_with_md5_appends_fragment():
    assert with_md5("ipfs://bafy", MD5) == f"ipfs://bafy#md5={MD5}"


def test_with_md5_keeps_other_fragment_params():
    assert with_md5("ipfs://bafy#x=1", MD5) == f"ipfs://bafy#x=1&md5={MD5}"


def test_with_md5_replaces_existing_value():
    result = with_md5(f"ipfs://bafy#md5={'a' * 32}&x=1", MD5)
    assert result == f"ipfs://bafy#x=1&md5={MD5}"


def test_with_md5_rejects_empty_cid():
    with pytest.raises(BridgeError):
        with_md5("  ", MD5)


def test_md5_from_metadata_cid():
    assert md5_from_metadata_cid(f"ipfs://bafy#x=1&md5={MD5}") == MD5
    assert md5_from_metadata_cid("ipfs://bafy") is None
    assert md5_from_metadata_cid("ipfs://bafy#md5=nothex") is None
    assert md5_from_metadata_cid("") is None
