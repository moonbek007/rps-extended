import { hmac } from "@noble/hashes/hmac.js";
import { sha3_256 } from "@noble/hashes/sha3.js";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";

export function computeHmacSha3(keyHex: string, message: string): string {
  const keyBytes = hexToBytes(keyHex);
  const messageBytes = new TextEncoder().encode(message);
  const mac = hmac(sha3_256, keyBytes, messageBytes);
  return bytesToHex(mac);
}
