// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Registry {
    struct Entry {
        bytes32 infohash;
        string metadataCID;
        address submitter;
        uint64 timestamp;
        uint16 license;
        bytes32 collectionId;
        bool withdrawn;
    }

    event Published(
        bytes32 indexed infohash,
        address indexed submitter,
        bytes32 indexed collectionId,
        string metadataCID,
        uint16 license,
        uint64 timestamp
    );
    event MetadataUpdated(bytes32 indexed infohash, address indexed submitter, string metadataCID, uint16 license);
    event Withdrawn(bytes32 indexed infohash, address indexed submitter);
    event Restored(bytes32 indexed infohash, address indexed moderator);
    event ModeratorChanged(address indexed moderator, bool enabled);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);

    error EmptyInfohash();
    error EmptyMetadata();
    error InvalidLicense(uint16 license);
    error AlreadyPublished(bytes32 infohash);
    error EntryNotFound(bytes32 infohash);
    error NotAuthorized(address caller);
    error AlreadyWithdrawn(bytes32 infohash);
    error NotWithdrawn(bytes32 infohash);
    error InvalidOwner();
    error OutOfRange(uint256 offset, uint256 total);

    uint16 public constant MAX_LICENSE = 6;

    address public owner;
    mapping(address => bool) public moderators;
    mapping(bytes32 => Entry) private _entries;
    mapping(bytes32 => uint256) private _entryIndexPlusOne;
    bytes32[] private _infohashes;

    constructor() {
        owner = msg.sender;
        emit OwnershipTransferred(address(0), msg.sender);
    }

    modifier onlyOwner() {
        if (msg.sender != owner) revert NotAuthorized(msg.sender);
        _;
    }

    function publish(
        bytes32 infohash,
        string calldata metadataCID,
        uint16 license,
        bytes32 collectionId
    ) external returns (uint256 index) {
        if (infohash == bytes32(0)) revert EmptyInfohash();
        if (bytes(metadataCID).length == 0) revert EmptyMetadata();
        if (license > MAX_LICENSE) revert InvalidLicense(license);
        if (_entryIndexPlusOne[infohash] != 0) revert AlreadyPublished(infohash);
        _infohashes.push(infohash);
        index = _infohashes.length - 1;
        _entryIndexPlusOne[infohash] = index + 1;
        _entries[infohash] = Entry({
            infohash: infohash,
            metadataCID: metadataCID,
            submitter: msg.sender,
            timestamp: uint64(block.timestamp),
            license: license,
            collectionId: collectionId,
            withdrawn: false
        });
        emit Published(infohash, msg.sender, collectionId, metadataCID, license, uint64(block.timestamp));
    }

    function updateMetadata(bytes32 infohash, string calldata metadataCID, uint16 license) external {
        if (bytes(metadataCID).length == 0) revert EmptyMetadata();
        if (license > MAX_LICENSE) revert InvalidLicense(license);
        Entry storage entry = _entries[infohash];
        if (entry.submitter == address(0)) revert EntryNotFound(infohash);
        if (msg.sender != entry.submitter && !moderators[msg.sender] && msg.sender != owner) {
            revert NotAuthorized(msg.sender);
        }
        entry.metadataCID = metadataCID;
        entry.license = license;
        emit MetadataUpdated(infohash, msg.sender, metadataCID, license);
    }

    function withdraw(bytes32 infohash) external {
        Entry storage entry = _entries[infohash];
        if (entry.submitter == address(0)) revert EntryNotFound(infohash);
        if (msg.sender != entry.submitter && !moderators[msg.sender] && msg.sender != owner) {
            revert NotAuthorized(msg.sender);
        }
        if (entry.withdrawn) revert AlreadyWithdrawn(infohash);
        entry.withdrawn = true;
        emit Withdrawn(infohash, msg.sender);
    }

    function restore(bytes32 infohash) external {
        Entry storage entry = _entries[infohash];
        if (entry.submitter == address(0)) revert EntryNotFound(infohash);
        if (!moderators[msg.sender] && msg.sender != owner) revert NotAuthorized(msg.sender);
        if (!entry.withdrawn) revert NotWithdrawn(infohash);
        entry.withdrawn = false;
        emit Restored(infohash, msg.sender);
    }

    function setModerator(address moderator, bool enabled) external onlyOwner {
        moderators[moderator] = enabled;
        emit ModeratorChanged(moderator, enabled);
    }

    function transferOwnership(address newOwner) external onlyOwner {
        if (newOwner == address(0)) revert InvalidOwner();
        emit OwnershipTransferred(owner, newOwner);
        owner = newOwner;
    }

    function entryCount() external view returns (uint256) {
        return _infohashes.length;
    }

    function entryAt(uint256 index) external view returns (Entry memory) {
        return _entries[_infohashes[index]];
    }

    function getEntry(bytes32 infohash) external view returns (Entry memory) {
        Entry memory entry = _entries[infohash];
        if (entry.submitter == address(0)) revert EntryNotFound(infohash);
        return entry;
    }

    function isPublished(bytes32 infohash) external view returns (bool) {
        return _entryIndexPlusOne[infohash] != 0;
    }

    function infohashes(uint256 offset, uint256 limit) external view returns (bytes32[] memory page) {
        uint256 total = _infohashes.length;
        if (offset > total) revert OutOfRange(offset, total);
        uint256 end = offset + limit;
        if (end > total) end = total;
        page = new bytes32[](end - offset);
        for (uint256 i = offset; i < end; i++) {
            page[i - offset] = _infohashes[i];
        }
    }
}
