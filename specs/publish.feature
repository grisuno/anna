Feature: Publishing magnets to the registry index
  The registry is append-only per infohash and the index can always be rebuilt from events.

  Scenario: A dry run shows the publish calldata without touching the chain
    When I run publish in dry-run mode
    Then the command exits successfully
    And the output contains the publish selector

  Scenario: An invalid magnet is rejected before any RPC call
    When I run publish with an invalid magnet
    Then the command exits with an error
    And the error mentions a magnet URI
