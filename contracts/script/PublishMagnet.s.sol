// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console2} from "forge-std/Script.sol";
import {Registry} from "../src/Registry.sol";

contract PublishMagnet is Script {
    function run() external returns (uint256 index) {
        address registryAddress = vm.envAddress("REGISTRY_ADDRESS");
        bytes32 infohash = vm.envBytes32("INFOHASH");
        string memory metadataCID = vm.envString("METADATA_CID");
        uint16 license = uint16(vm.envUint("LICENSE"));
        bytes32 collectionId = vm.envOr("COLLECTION_ID", bytes32(0));

        vm.startBroadcast();
        index = Registry(registryAddress).publish(infohash, metadataCID, license, collectionId);
        vm.stopBroadcast();
        console2.log("Published index", index);
    }
}
