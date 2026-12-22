from importlib.metadata import PackageNotFoundError, version

try:
    __version__ = version("anna-p2p")
except PackageNotFoundError:
    __version__ = "0.0.0"
