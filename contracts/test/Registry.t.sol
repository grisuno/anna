// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {Registry} from "../src/Registry.sol";

contract RegistryTest is Test {
    Registry internal registry;
    address internal alice = address(0xA11CE);
    address internal bob = address(0xB0B);
    address internal moderator = address(0xCAFE);
    bytes32 internal constant INFOHASH = keccak256("magnet-one");
    bytes32 internal constant COLLECTION_ID = keccak256("collection-one");

    event Published(
        bytes32 indexed infohash,
        address indexed submitter,
        bytes32 indexed collectionId,
        string metadataCID,
        uint16 license,
        uint64 timestamp
    );

    function setUp() public {
        registry = new Registry();
    }

    function _publish(address who, bytes32 infohash) internal returns (uint256 index) {
        vm.prank(who);
        index = registry.publish(infohash, "ipfs://metadata", 1, COLLECTION_ID);
    }

    function test_PublishStoresEntryAndEmits() public {
        vm.warp(1_700_000_000);
        vm.expectEmit(true, true, true, true, address(registry));
        emit Published(INFOHASH, alice, COLLECTION_ID, "ipfs://metadata", 1, uint64(block.timestamp));
        uint256 index = _publish(alice, INFOHASH);
        assertEq(index, 0);
        assertEq(registry.entryCount(), 1);
        Registry.Entry memory entry = registry.getEntry(INFOHASH);
        assertEq(entry.infohash, INFOHASH);
        assertEq(entry.metadataCID, "ipfs://metadata");
        assertEq(entry.submitter, alice);
        assertEq(entry.license, 1);
        assertEq(entry.collectionId, COLLECTION_ID);
        assertEq(entry.timestamp, uint64(block.timestamp));
        assertFalse(entry.withdrawn);
        assertTrue(registry.isPublished(INFOHASH));
    }

    function test_PublishRejectsDuplicateInfohash() public {
        _publish(alice, INFOHASH);
        vm.expectRevert(abi.encodeWithSelector(Registry.AlreadyPublished.selector, INFOHASH));
        _publish(bob, INFOHASH);
    }

    function test_PublishRejectsEmptyInfohash() public {
        vm.expectRevert(Registry.EmptyInfohash.selector);
        vm.prank(alice);
        registry.publish(bytes32(0), "ipfs://metadata", 0, bytes32(0));
    }

    function test_PublishRejectsEmptyMetadata() public {
        vm.expectRevert(Registry.EmptyMetadata.selector);
        vm.prank(alice);
        registry.publish(INFOHASH, "", 0, bytes32(0));
    }

    function test_PublishRejectsOutOfRangeLicense() public {
        vm.expectRevert(abi.encodeWithSelector(Registry.InvalidLicense.selector, uint16(7)));
        vm.prank(alice);
        registry.publish(INFOHASH, "ipfs://metadata", 7, bytes32(0));
    }

    function testFuzz_PublishAnyInfohash(bytes32 infohash, uint16 license) public {
        vm.assume(infohash != bytes32(0));
        license = uint16(bound(uint256(license), 0, registry.MAX_LICENSE()));
        vm.prank(alice);
        registry.publish(infohash, "ipfs://metadata", license, bytes32(0));
        assertTrue(registry.isPublished(infohash));
        assertEq(registry.getEntry(infohash).license, license);
    }

    function test_Pagination() public {
        bytes32[] memory expected = new bytes32[](5);
        for (uint256 i = 0; i < 5; i++) {
            expected[i] = keccak256(abi.encode("magnet", i));
            _publish(alice, expected[i]);
        }
        bytes32[] memory page = registry.infohashes(1, 2);
        assertEq(page.length, 2);
        assertEq(page[0], expected[1]);
        assertEq(page[1], expected[2]);
        bytes32[] memory tail = registry.infohashes(4, 10);
        assertEq(tail.length, 1);
        assertEq(tail[0], expected[4]);
        bytes32[] memory empty = registry.infohashes(5, 1);
        assertEq(empty.length, 0);
        vm.expectRevert(abi.encodeWithSelector(Registry.OutOfRange.selector, 10, 5));
        registry.infohashes(10, 1);
        assertEq(registry.entryAt(0).infohash, expected[0]);
    }

    function test_UpdateMetadataOnlySubmitterOrModerator() public {
        _publish(alice, INFOHASH);
        vm.prank(alice);
        registry.updateMetadata(INFOHASH, "ipfs://updated", 2);
        assertEq(registry.getEntry(INFOHASH).metadataCID, "ipfs://updated");
        assertEq(registry.getEntry(INFOHASH).license, 2);

        vm.expectRevert(abi.encodeWithSelector(Registry.NotAuthorized.selector, bob));
        vm.prank(bob);
        registry.updateMetadata(INFOHASH, "ipfs://hijack", 0);

        registry.setModerator(moderator, true);
        vm.prank(moderator);
        registry.updateMetadata(INFOHASH, "ipfs://moderated", 3);
        assertEq(registry.getEntry(INFOHASH).metadataCID, "ipfs://moderated");
    }

    function test_UpdateMetadataRejectsUnknownEntry() public {
        vm.expectRevert(abi.encodeWithSelector(Registry.EntryNotFound.selector, INFOHASH));
        vm.prank(alice);
        registry.updateMetadata(INFOHASH, "ipfs://metadata", 0);
    }

    function test_WithdrawAndRestore() public {
        _publish(alice, INFOHASH);
        vm.prank(alice);
        registry.withdraw(INFOHASH);
        assertTrue(registry.getEntry(INFOHASH).withdrawn);

        vm.expectRevert(abi.encodeWithSelector(Registry.AlreadyWithdrawn.selector, INFOHASH));
        vm.prank(alice);
        registry.withdraw(INFOHASH);

        vm.expectRevert(abi.encodeWithSelector(Registry.NotAuthorized.selector, bob));
        vm.prank(bob);
        registry.restore(INFOHASH);

        registry.setModerator(moderator, true);
        vm.prank(moderator);
        registry.restore(INFOHASH);
        assertFalse(registry.getEntry(INFOHASH).withdrawn);

        vm.expectRevert(abi.encodeWithSelector(Registry.NotWithdrawn.selector, INFOHASH));
        vm.prank(moderator);
        registry.restore(INFOHASH);
    }

    function test_ModeratorManagementOnlyOwner() public {
        registry.setModerator(moderator, true);
        assertTrue(registry.moderators(moderator));
        registry.setModerator(moderator, false);
        assertFalse(registry.moderators(moderator));

        vm.expectRevert(abi.encodeWithSelector(Registry.NotAuthorized.selector, alice));
        vm.prank(alice);
        registry.setModerator(alice, true);
    }

    function test_TransferOwnership() public {
        registry.transferOwnership(alice);
        assertEq(registry.owner(), alice);
        vm.expectRevert(abi.encodeWithSelector(Registry.NotAuthorized.selector, address(this)));
        registry.setModerator(address(this), true);

        vm.expectRevert(Registry.InvalidOwner.selector);
        vm.prank(alice);
        registry.transferOwnership(address(0));
    }
}
