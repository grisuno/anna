import { trackerUrlFor } from "./magnet";

export const LICENSES = [
  "unknown",
  "cc0",
  "cc-by",
  "cc-by-sa",
  "mit",
  "apache-2.0",
  "proprietary",
] as const;

export const ROLE_NAMES = ["none", "viewer", "editor", "owner"] as const;

function defaultGateway(): string {
  if (typeof window === "undefined") return "http://127.0.0.1:8787";
  if (window.location.port === "5173") return "http://127.0.0.1:8787";
  return window.location.origin;
}

export const GATEWAY_URL = (
  (import.meta.env.VITE_GATEWAY_URL as string | undefined) ?? defaultGateway()
).replace(/\/$/, "");

export const REGISTRY_ADDRESS = ((import.meta.env.VITE_REGISTRY_ADDRESS as string | undefined) ??
  "0x0000000000000000000000000000000000000000") as `0x${string}`;

export const COLLECTIONS_ADDRESS = ((import.meta.env.VITE_COLLECTIONS_ADDRESS as
  | string
  | undefined) ?? "0x0000000000000000000000000000000000000000") as `0x${string}`;

export const TARGET_CHAIN_ID = Number(import.meta.env.VITE_CHAIN_ID ?? 84532);

export const TRACKER_URLS = [
  trackerUrlFor(GATEWAY_URL),
  ...((import.meta.env.VITE_TRACKER_URLS as string | undefined) ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean),
];

export const ZERO_COLLECTION = ("0x" + "00".repeat(32)) as `0x${string}`;
