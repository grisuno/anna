Feature: End-to-end encryption with post-quantum KEMs
  Metadata and files are encrypted in the client; the chain only sees content identifiers.

  Scenario: A recipient decrypts an envelope
    Given an ML-KEM identity
    When I encrypt a message to its public key
    Then the identity can decrypt it back to the message

  Scenario: Another identity cannot decrypt the envelope
    Given an ML-KEM identity
    And another ML-KEM identity
    When I encrypt a message to the first public key
    Then the second identity cannot decrypt it
