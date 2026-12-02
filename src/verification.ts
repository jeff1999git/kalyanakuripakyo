export function isApprovedHash(value: string) {
  return /^[a-f0-9]{64}$/i.test(value.trim())
}

export async function verifyInvitation(payload: string, approvedHash: string) {
  if (!isApprovedHash(approvedHash)) {
    throw new Error('Configure a valid SHA-256 invitation hash.')
  }

  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(payload))
  const scannedHash = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('')

  return scannedHash === approvedHash.trim().toLowerCase()
}

export interface ScanGate {
  claimed: boolean
}

export function claimDetection(gate: ScanGate) {
  if (gate.claimed) return false
  gate.claimed = true
  return true
}
