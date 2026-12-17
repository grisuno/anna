// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Collections {
    enum Role {
        None,
        Viewer,
        Editor,
        Owner
    }

    struct Collection {
        bytes32 id;
        address creator;
        string name;
        string metadataCID;
        uint64 createdAt;
        bool archived;
    }

    bytes32 public constant EIP712_DOMAIN_TYPEHASH =
        keccak256("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)");
    bytes32 public constant COLLECTION_TYPEHASH =
        keccak256("Collection(string name,string metadataCID,uint256 nonce,uint256 deadline)");
    bytes32 public constant NAME_HASH = keccak256("anna");
    bytes32 public constant VERSION_HASH = keccak256("1");

    event CollectionCreated(
        bytes32 indexed id,
        address indexed creator,
        string name,
        string metadataCID,
        uint64 createdAt
    );
    event CollectionUpdated(bytes32 indexed id, address indexed editor, string name, string metadataCID);
    event MemberChanged(bytes32 indexed id, address indexed member, uint8 role, address indexed changedBy);
    event CollectionArchived(bytes32 indexed id, address indexed archivedBy);

    error EmptyName();
    error EmptyMetadata();
    error CollectionNotFound(bytes32 id);
    error CollectionExists(bytes32 id);
    error NotAuthorized(address caller);
    error LastOwner(bytes32 id);
    error InvalidSignature();
    error ExpiredSignature(uint256 deadline);
    error InvalidNonce(uint256 provided, uint256 expected);
    error CollectionIsArchived(bytes32 id);
    error InvalidMember();

    mapping(bytes32 => Collection) private _collections;
    mapping(bytes32 => mapping(address => Role)) private _roles;
    mapping(bytes32 => address[]) private _members;
    mapping(bytes32 => uint256) private _ownerCount;
    mapping(bytes32 => uint256) private _idIndexPlusOne;
    bytes32[] private _ids;
    mapping(address => uint256) public nonces;

    uint256 private constant _SECP256K1N_DIV_2 =
        0x7fffffffffffffffffffffffffffffff5d576e7357a4501ddfe92f46681b20a0;

    function createCollection(string calldata name, string calldata metadataCID) external returns (bytes32 id) {
        uint256 nonce = nonces[msg.sender];
        nonces[msg.sender] = nonce + 1;
        id = _create(msg.sender, name, metadataCID, nonce);
    }

    function createCollectionSigned(
        string calldata name,
        string calldata metadataCID,
        uint256 nonce,
        uint256 deadline,
        bytes calldata signature
    ) external returns (bytes32 id) {
        if (block.timestamp > deadline) revert ExpiredSignature(deadline);
        address signer = _recover(hashCollection(name, metadataCID, nonce, deadline), signature);
        if (nonce != nonces[signer]) revert InvalidNonce(nonce, nonces[signer]);
        nonces[signer] = nonce + 1;
        id = _create(signer, name, metadataCID, nonce);
    }

    function setRole(bytes32 id, address member, Role role) external {
        Collection storage collection = _collections[id];
        if (collection.creator == address(0)) revert CollectionNotFound(id);
        if (collection.archived) revert CollectionIsArchived(id);
        if (_roles[id][msg.sender] != Role.Owner) revert NotAuthorized(msg.sender);
        if (member == address(0)) revert InvalidMember();
        Role previous = _roles[id][member];
        if (previous == Role.Owner && role != Role.Owner) {
            if (_ownerCount[id] == 1) revert LastOwner(id);
            _ownerCount[id]--;
        }
        if (previous != Role.Owner && role == Role.Owner) _ownerCount[id]++;
        if (previous == Role.None && role != Role.None) _members[id].push(member);
        _roles[id][member] = role;
        emit MemberChanged(id, member, uint8(role), msg.sender);
    }

    function updateCollection(bytes32 id, string calldata name, string calldata metadataCID) external {
        Collection storage collection = _collections[id];
        if (collection.creator == address(0)) revert CollectionNotFound(id);
        if (collection.archived) revert CollectionIsArchived(id);
        if (bytes(name).length == 0) revert EmptyName();
        if (bytes(metadataCID).length == 0) revert EmptyMetadata();
        Role role = _roles[id][msg.sender];
        if (role != Role.Editor && role != Role.Owner) revert NotAuthorized(msg.sender);
        collection.name = name;
        collection.metadataCID = metadataCID;
        emit CollectionUpdated(id, msg.sender, name, metadataCID);
    }

    function archiveCollection(bytes32 id) external {
        Collection storage collection = _collections[id];
        if (collection.creator == address(0)) revert CollectionNotFound(id);
        if (collection.archived) revert CollectionIsArchived(id);
        if (_roles[id][msg.sender] != Role.Owner) revert NotAuthorized(msg.sender);
        collection.archived = true;
        emit CollectionArchived(id, msg.sender);
    }

    function getCollection(bytes32 id) external view returns (Collection memory) {
        Collection memory collection = _collections[id];
        if (collection.creator == address(0)) revert CollectionNotFound(id);
        return collection;
    }

    function roleOf(bytes32 id, address member) external view returns (Role) {
        return _roles[id][member];
    }

    function collectionCount() external view returns (uint256) {
        return _ids.length;
    }

    function collectionAt(uint256 index) external view returns (Collection memory) {
        return _collections[_ids[index]];
    }

    function membersOf(bytes32 id) external view returns (address[] memory active) {
        address[] storage all = _members[id];
        uint256 count;
        for (uint256 i = 0; i < all.length; i++) {
            if (_roles[id][all[i]] != Role.None) count++;
        }
        active = new address[](count);
        uint256 j;
        for (uint256 i = 0; i < all.length; i++) {
            if (_roles[id][all[i]] != Role.None) active[j++] = all[i];
        }
    }

    function domainSeparator() public view returns (bytes32) {
        return
            keccak256(
                abi.encode(EIP712_DOMAIN_TYPEHASH, NAME_HASH, VERSION_HASH, block.chainid, address(this))
            );
    }

    function hashCollection(
        string calldata name,
        string calldata metadataCID,
        uint256 nonce,
        uint256 deadline
    ) public view returns (bytes32) {
        return
            keccak256(
                abi.encodePacked(
                    "\x19\x01",
                    domainSeparator(),
                    keccak256(
                        abi.encode(
                            COLLECTION_TYPEHASH,
                            keccak256(bytes(name)),
                            keccak256(bytes(metadataCID)),
                            nonce,
                            deadline
                        )
                    )
                )
            );
    }

    function _create(
        address creator,
        string calldata name,
        string calldata metadataCID,
        uint256 nonce
    ) private returns (bytes32 id) {
        if (bytes(name).length == 0) revert EmptyName();
        if (bytes(metadataCID).length == 0) revert EmptyMetadata();
        id = keccak256(abi.encode(creator, nonce, block.chainid, address(this)));
        if (_idIndexPlusOne[id] != 0) revert CollectionExists(id);
        _collections[id] = Collection({
            id: id,
            creator: creator,
            name: name,
            metadataCID: metadataCID,
            createdAt: uint64(block.timestamp),
            archived: false
        });
        _ids.push(id);
        _idIndexPlusOne[id] = _ids.length;
        _roles[id][creator] = Role.Owner;
        _members[id].push(creator);
        _ownerCount[id] = 1;
        emit CollectionCreated(id, creator, name, metadataCID, uint64(block.timestamp));
    }

    function _recover(bytes32 digest, bytes calldata signature) private pure returns (address signer) {
        if (signature.length != 65) revert InvalidSignature();
        bytes32 r = bytes32(signature[0:32]);
        bytes32 s = bytes32(signature[32:64]);
        uint8 v = uint8(signature[64]);
        if (v < 27) v += 27;
        if (v != 27 && v != 28) revert InvalidSignature();
        if (uint256(s) > _SECP256K1N_DIV_2) revert InvalidSignature();
        signer = ecrecover(digest, v, r, s);
        if (signer == address(0)) revert InvalidSignature();
    }
}
