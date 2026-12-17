// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {Collections} from "../src/Collections.sol";

contract CollectionsTest is Test {
    Collections internal collections;
    uint256 internal constant SIGNER_KEY = 0xA11CE;
    address internal signer;
    address internal bob = address(0xB0B);
    address internal carol = address(0xCA401);

    uint256 internal constant SECP256K1N =
        0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141;

    function setUp() public {
        collections = new Collections();
        signer = vm.addr(SIGNER_KEY);
    }

    function _sign(
        string memory name,
        string memory metadataCID,
        uint256 nonce,
        uint256 deadline
    ) internal view returns (bytes memory signature) {
        bytes32 digest = collections.hashCollection(name, metadataCID, nonce, deadline);
        (uint8 v, bytes32 r, bytes32 s) = vm.sign(SIGNER_KEY, digest);
        signature = abi.encodePacked(r, s, v);
    }

    function _create() internal returns (bytes32 id) {
        vm.prank(signer);
        id = collections.createCollection("research", "ipfs://meta");
    }

    function test_CreateCollectionAssignsOwnerRole() public {
        bytes32 id = _create();
        assertEq(uint8(collections.roleOf(id, signer)), uint8(Collections.Role.Owner));
        Collections.Collection memory collection = collections.getCollection(id);
        assertEq(collection.name, "research");
        assertEq(collection.metadataCID, "ipfs://meta");
        assertEq(collection.creator, signer);
        assertEq(collection.createdAt, uint64(block.timestamp));
        assertFalse(collection.archived);
        assertEq(collections.collectionCount(), 1);
        assertEq(collections.collectionAt(0).id, id);
        assertEq(collections.nonces(signer), 1);
    }

    function test_CollectionIdsAreUniquePerNonce() public {
        bytes32 first = _create();
        bytes32 second = _create();
        assertTrue(first != second);
        assertEq(collections.nonces(signer), 2);
    }

    function test_CreateRejectsEmptyInputs() public {
        vm.expectRevert(Collections.EmptyName.selector);
        vm.prank(signer);
        collections.createCollection("", "ipfs://meta");
        vm.expectRevert(Collections.EmptyMetadata.selector);
        vm.prank(signer);
        collections.createCollection("research", "");
    }

    function test_CreateSignedCollection() public {
        uint256 nonce = collections.nonces(signer);
        uint256 deadline = block.timestamp + 1 hours;
        bytes memory signature = _sign("research", "ipfs://meta", nonce, deadline);
        vm.prank(bob);
        bytes32 id = collections.createCollectionSigned("research", "ipfs://meta", nonce, deadline, signature);
        assertEq(uint8(collections.roleOf(id, signer)), uint8(Collections.Role.Owner));
        assertEq(collections.nonces(signer), nonce + 1);
    }

    function test_CreateSignedRejectsReplay() public {
        uint256 nonce = collections.nonces(signer);
        uint256 deadline = block.timestamp + 1 hours;
        bytes memory signature = _sign("research", "ipfs://meta", nonce, deadline);
        collections.createCollectionSigned("research", "ipfs://meta", nonce, deadline, signature);
        vm.expectRevert(abi.encodeWithSelector(Collections.InvalidNonce.selector, nonce, nonce + 1));
        collections.createCollectionSigned("research", "ipfs://meta", nonce, deadline, signature);
    }

    function test_CreateSignedRejectsExpiredDeadline() public {
        uint256 deadline = block.timestamp;
        vm.warp(deadline + 1);
        bytes memory signature = _sign("research", "ipfs://meta", 0, deadline);
        vm.expectRevert(abi.encodeWithSelector(Collections.ExpiredSignature.selector, deadline));
        collections.createCollectionSigned("research", "ipfs://meta", 0, deadline, signature);
    }

    function test_CreateSignedRejectsMalformedSignature() public {
        uint256 deadline = block.timestamp + 1 hours;
        vm.expectRevert(Collections.InvalidSignature.selector);
        collections.createCollectionSigned("research", "ipfs://meta", 0, deadline, new bytes(64));
    }

    function test_CreateSignedRejectsMalleableSignature() public {
        uint256 nonce = 0;
        uint256 deadline = block.timestamp + 1 hours;
        bytes32 digest = collections.hashCollection("research", "ipfs://meta", nonce, deadline);
        (uint8 v, bytes32 r, bytes32 s) = vm.sign(SIGNER_KEY, digest);
        bytes32 flippedS = bytes32(SECP256K1N - uint256(s));
        uint8 flippedV = v == 27 ? 28 : 27;
        vm.expectRevert(Collections.InvalidSignature.selector);
        collections.createCollectionSigned(
            "research",
            "ipfs://meta",
            nonce,
            deadline,
            abi.encodePacked(r, flippedS, flippedV)
        );
    }

    function test_OwnerCanGrantRoles() public {
        bytes32 id = _create();
        vm.startPrank(signer);
        collections.setRole(id, bob, Collections.Role.Editor);
        collections.setRole(id, carol, Collections.Role.Viewer);
        vm.stopPrank();
        assertEq(uint8(collections.roleOf(id, bob)), uint8(Collections.Role.Editor));
        assertEq(uint8(collections.roleOf(id, carol)), uint8(Collections.Role.Viewer));
        assertEq(collections.membersOf(id).length, 3);
    }

    function test_NonOwnerCannotGrantRoles() public {
        bytes32 id = _create();
        vm.prank(signer);
        collections.setRole(id, bob, Collections.Role.Editor);
        vm.expectRevert(abi.encodeWithSelector(Collections.NotAuthorized.selector, bob));
        vm.prank(bob);
        collections.setRole(id, carol, Collections.Role.Owner);
    }

    function test_EditorCanUpdateButNotGrant() public {
        bytes32 id = _create();
        vm.prank(signer);
        collections.setRole(id, bob, Collections.Role.Editor);
        vm.prank(bob);
        collections.updateCollection(id, "renamed", "ipfs://meta-2");
        assertEq(collections.getCollection(id).name, "renamed");

        vm.expectRevert(abi.encodeWithSelector(Collections.NotAuthorized.selector, bob));
        vm.prank(bob);
        collections.setRole(id, carol, Collections.Role.Viewer);
    }

    function test_ViewerCannotUpdate() public {
        bytes32 id = _create();
        vm.prank(signer);
        collections.setRole(id, carol, Collections.Role.Viewer);
        vm.expectRevert(abi.encodeWithSelector(Collections.NotAuthorized.selector, carol));
        vm.prank(carol);
        collections.updateCollection(id, "renamed", "ipfs://meta-2");
    }

    function test_LastOwnerCannotBeDemoted() public {
        bytes32 id = _create();
        vm.expectRevert(abi.encodeWithSelector(Collections.LastOwner.selector, id));
        vm.prank(signer);
        collections.setRole(id, signer, Collections.Role.Editor);
    }

    function test_SecondOwnerAllowsDemotion() public {
        bytes32 id = _create();
        vm.prank(signer);
        collections.setRole(id, bob, Collections.Role.Owner);
        vm.prank(signer);
        collections.setRole(id, signer, Collections.Role.Editor);
        assertEq(uint8(collections.roleOf(id, signer)), uint8(Collections.Role.Editor));
        assertEq(uint8(collections.roleOf(id, bob)), uint8(Collections.Role.Owner));
    }

    function test_ArchiveBlocksChanges() public {
        bytes32 id = _create();
        vm.prank(signer);
        collections.archiveCollection(id);
        assertTrue(collections.getCollection(id).archived);
        vm.expectRevert(abi.encodeWithSelector(Collections.CollectionIsArchived.selector, id));
        vm.prank(signer);
        collections.updateCollection(id, "renamed", "ipfs://meta-2");
        vm.expectRevert(abi.encodeWithSelector(Collections.CollectionIsArchived.selector, id));
        vm.prank(signer);
        collections.setRole(id, bob, Collections.Role.Viewer);
    }

    function test_MembersOfFiltersRemovedMembers() public {
        bytes32 id = _create();
        vm.startPrank(signer);
        collections.setRole(id, bob, Collections.Role.Viewer);
        collections.setRole(id, bob, Collections.Role.None);
        vm.stopPrank();
        address[] memory active = collections.membersOf(id);
        assertEq(active.length, 1);
        assertEq(active[0], signer);
    }

    function test_UnknownCollectionReverts() public {
        bytes32 id = keccak256("missing");
        vm.expectRevert(abi.encodeWithSelector(Collections.CollectionNotFound.selector, id));
        collections.getCollection(id);
        assertEq(uint8(collections.roleOf(id, signer)), uint8(Collections.Role.None));
    }

    function test_DomainSeparatorBindsChainAndContract() public {
        bytes32 separator = collections.domainSeparator();
        assertEq(
            separator,
            keccak256(
                abi.encode(
                    collections.EIP712_DOMAIN_TYPEHASH(),
                    collections.NAME_HASH(),
                    collections.VERSION_HASH(),
                    block.chainid,
                    address(collections)
                )
            )
        );
    }
}
