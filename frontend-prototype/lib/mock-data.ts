// Mock fixtures for the UI prototype.
// Every value below is a fixture for design review. None is derived from a real
// key, ledger entry, or mailbox envelope. Nothing here is fetched, signed or
// submitted. Shapes mirror lib/protocol-types.ts so the UI mock is honest about
// the wire format.
import type {
  DealPayload,
  EventType,
  Hash,
  HealthResponse,
  IsoUtc,
  LedgerEntry,
  Pubkey,
  Sig,
} from "./protocol-types";

export const MOCK_NOTE =
  "Mock data. Not authoritative. No API calls, signing, or ledger writes.";

// ---------------------------------------------------------------- pubkeys
// Fixtures formatted to match base64(SPKI DER) — 60 chars, 44 bytes.
export const MOCK_PUBKEYS = {
  alice: "MCowBQYDK2VwAyEAGb9ECWmEzf6FQbrBZ9w7lshQhqowtrbLDFw4rXAxZuE=" as Pubkey,
  bob: "MCowBQYDK2VwAyEAc0m5sMye8R5q9e2kC2yQr9l4pJ1oQf3l9nR8lRkQ2gE=" as Pubkey,
  carol: "MCowBQYDK2VwAyEAk7v6Qy1u3T5n7W9p2r4s6t8v0x2z4b6c8d0e2f4g6hE=" as Pubkey,
} as const;

// ---------------------------------------------------------------- hashes
const hex = (prefix: string): Hash =>
  (prefix + "0".repeat(64)).slice(0, 64) as Hash;

export const MOCK_HASHES = {
  deal1: hex("aa11"),
  deal2: hex("bb22"),
  deal3: hex("cc33"),
  criteria: hex("dd44"),
  event1: hex("ee55"),
  event2: hex("ee66"),
  receipt1: hex("ff66"),
  prev: hex("0011"),
  keyId: hex("7788"),
  checkpoint: hex("99aa"),
} as const;

// 64 raw bytes -> 88-char base64. Obviously placeholder.
export const MOCK_SIG = ("A".repeat(86) + "==") as Sig;

// ---------------------------------------------------------------- timestamps
export const MOCK_TIMESTAMPS = {
  dealCreated: "2025-01-15T10:00:00.000Z" as IsoUtc,
  dealConsented: "2025-01-15T10:05:00.000Z" as IsoUtc,
  escrowFunded: "2025-01-15T10:10:00.000Z" as IsoUtc,
  deliverableSubmitted: "2025-01-16T09:30:00.000Z" as IsoUtc,
  dealAccepted: "2025-01-16T14:00:00.000Z" as IsoUtc,
  disputeOpened: "2025-01-17T08:15:00.000Z" as IsoUtc,
} as const;

// ---------------------------------------------------------------- deals
export interface MockDeal extends DealPayload {
  /** Last observed event type. State derivation belongs to Step 3. */
  last_event: EventType;
}

export const MOCK_DEALS: readonly MockDeal[] = [
  {
    deal_id: "D-104",
    buyer: MOCK_PUBKEYS.alice,
    seller: MOCK_PUBKEYS.bob,
    amount: 250000,
    criteria_hash: MOCK_HASHES.criteria,
    deadline: "2025-01-20T00:00:00.000Z",
    last_event: "DealConsented",
  },
  {
    deal_id: "D-105",
    buyer: MOCK_PUBKEYS.bob,
    seller: MOCK_PUBKEYS.carol,
    amount: 480000,
    criteria_hash: MOCK_HASHES.deal2,
    deadline: "2025-01-25T00:00:00.000Z",
    last_event: "DeliverableSubmitted",
  },
  {
    deal_id: "D-106",
    buyer: MOCK_PUBKEYS.carol,
    seller: MOCK_PUBKEYS.alice,
    amount: 120000,
    criteria_hash: MOCK_HASHES.deal3,
    deadline: "2025-01-18T00:00:00.000Z",
    last_event: "DisputeOpened",
  },
];

// ---------------------------------------------------------------- account
// Labels mirror skillx-web/src/views/account.ts.
export type AccountAmountKey =
  | "received_issued"
  | "received_treasury"
  | "received_escrow"
  | "deposited_escrow"
  | "appeal_fees";

export const ACCOUNT_AMOUNT_LABELS: Record<AccountAmountKey, string> = {
  received_issued: "Received (currency issuance)",
  received_treasury: "Received (treasury)",
  received_escrow: "Received (escrow payout)",
  deposited_escrow: "Deposited (escrow)",
  appeal_fees: "Appeal fees",
};

export const MOCK_ACCOUNT_TOTALS: ReadonlyArray<{
  key: AccountAmountKey;
  amount: number;
}> = [
  { key: "received_issued", amount: 0 },
  { key: "received_treasury", amount: 125000 },
  { key: "received_escrow", amount: 480000 },
  { key: "deposited_escrow", amount: 320000 },
  { key: "appeal_fees", amount: 15000 },
];

// ---------------------------------------------------------------- ledger
export const MOCK_LEDGER_ENTRIES: readonly LedgerEntry[] = [
  {
    event: {
      type: "DealCreated",
      version: 1,
      payload: {
        deal_id: "D-104",
        buyer: MOCK_PUBKEYS.alice,
        seller: MOCK_PUBKEYS.bob,
        amount: 250000,
        criteria_hash: MOCK_HASHES.criteria,
        deadline: "2025-01-20T00:00:00.000Z",
      },
      signer: MOCK_PUBKEYS.alice,
      timestamp: MOCK_TIMESTAMPS.dealCreated,
      prevHash: MOCK_HASHES.prev,
      signature: MOCK_SIG,
    },
    receipt: {
      sequence: 42,
      eventHash: MOCK_HASHES.event1,
      previousReceiptHash: MOCK_HASHES.prev,
      acceptedAt: MOCK_TIMESTAMPS.dealCreated,
      keyId: MOCK_HASHES.keyId,
      signature: MOCK_SIG,
    },
  },
  {
    event: {
      type: "DealConsented",
      version: 1,
      payload: { deal_id: "D-104" },
      signer: MOCK_PUBKEYS.bob,
      timestamp: MOCK_TIMESTAMPS.dealConsented,
      prevHash: MOCK_HASHES.event1,
      signature: MOCK_SIG,
    },
    receipt: {
      sequence: 43,
      eventHash: MOCK_HASHES.event2,
      previousReceiptHash: MOCK_HASHES.receipt1,
      acceptedAt: MOCK_TIMESTAMPS.dealConsented,
      keyId: MOCK_HASHES.keyId,
      signature: MOCK_SIG,
    },
  },
];

// ---------------------------------------------------------------- jury
export interface MockJuryCase {
  deal_id: string;
  opened_at: IsoUtc;
  last_event: EventType;
}

export const MOCK_JURY_CASES: readonly MockJuryCase[] = [
  {
    deal_id: "D-106",
    opened_at: MOCK_TIMESTAMPS.disputeOpened,
    last_event: "DisputeOpened",
  },
];

// ---------------------------------------------------------------- messages
// Minimal shape until the mailbox protocol lands in Step 3.
export interface MockMessage {
  id: string;
  from: Pubkey;
  receivedAt: IsoUtc;
  preview: string;
}

export const MOCK_MESSAGES: readonly MockMessage[] = [
  {
    id: "msg-1",
    from: MOCK_PUBKEYS.bob,
    receivedAt: "2025-01-15T10:06:00.000Z",
    preview: "Deal D-104 consent confirmed.",
  },
  {
    id: "msg-2",
    from: MOCK_PUBKEYS.carol,
    receivedAt: "2025-01-17T08:16:00.000Z",
    preview: "Dispute opened on D-106.",
  },
];

// ---------------------------------------------------------------- health
export const MOCK_HEALTH: HealthResponse = {
  ok: true,
  readOnly: true,
  tip: 43,
};
