// Wire-format types copied from skillx-web/src/types.ts.
// Copied rather than imported to keep frontend-prototype/ self-contained.
export type Pubkey = string; // Base64 of the Ed25519 SPKI DER (44 bytes)
export type Hash = string; // 64 characters lowercase hex
export type Sig = string; // Base64 of 64 raw Ed25519 signature bytes
export type IsoUtc = string; // YYYY-MM-DDTHH:mm:ss.sssZ

export type EventType =
  | "AccountCreated"
  | "DealCreated"
  | "DealConsented"
  | "EscrowFunded"
  | "DeliverableSubmitted"
  | "PrecheckCompleted"
  | "DealAccepted"
  | "DealRejected"
  | "DisputeOpened"
  | "JuryAssigned"
  | "JuryVoted"
  | "DisputeResolved"
  | "EscrowReleased"
  | "FeeBurned"
  | "ReputationEvent"
  | "TreasurySpend"
  | "CurrencyIssued"
  | "AccountInvited"
  | "KeyRotated"
  | "DealAutoAccepted"
  | "DealExpired"
  | "AppealOpened"
  | "JurorReplaced"
  | "AppealFeeSettled"
  | "EvidenceRevealed"
  | "RelayKeyRotated"
  | "PolicyUpdated";

export interface SignedEvent {
  type: EventType;
  version: 1;
  payload: Record<string, unknown>;
  signer: Pubkey;
  timestamp: IsoUtc;
  prevHash: Hash | null;
  signature: Sig;
}

export interface Receipt {
  sequence: number;
  eventHash: Hash;
  previousReceiptHash: Hash | null;
  acceptedAt: IsoUtc;
  keyId: Hash;
  signature: Sig;
}

export interface LedgerEntry {
  event: SignedEvent;
  receipt: Receipt;
}

export interface DealPayload {
  deal_id: string;
  buyer: Pubkey;
  seller: Pubkey;
  amount: number;
  criteria_hash: Hash;
  deadline: IsoUtc;
}

export interface HealthResponse {
  ok: true;
  readOnly: boolean;
  tip: number;
}
