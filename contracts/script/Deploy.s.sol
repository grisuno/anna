// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console2} from "forge-std/Script.sol";
import {Registry} from "../src/Registry.sol";
import {Collections} from "../src/Collections.sol";

contract Deploy is Script {
    function run() external returns (Registry registry, Collections collections) {
        vm.startBroadcast();
        registry = new Registry();
        collections = new Collections();
        vm.stopBroadcast();
        console2.log("Registry", address(registry));
        console2.log("Collections", address(collections));
    }
}
