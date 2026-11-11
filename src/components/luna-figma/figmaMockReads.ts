/** luna-spec-codegen: owned-layout */
// Explicit mock bodies for consumed application-data reads.
// DEVELOPMENT ONLY: production builds never load figmaMockReads.fixtures.ts.

const isNonProduction =
  (typeof import.meta !== "undefined" && import.meta.env && !import.meta.env.PROD) ||
  (typeof process !== "undefined" &&
    typeof process.env !== "undefined" &&
    process.env.NODE_ENV !== "production");

let mockBoundReadsTable: Readonly<Record<string, unknown>> | null = null;
let mockLoadStarted = false;

function ensureMockFixturesLoaded(): void {
  if (!isNonProduction || mockLoadStarted) {
    return;
  }
  mockLoadStarted = true;
  void import("./figmaMockReads.fixtures")
    .then((mod) => {
      mockBoundReadsTable = mod.MOCK_BOUND_READS;
    })
    .catch(() => {
      mockBoundReadsTable = {};
    });
}

const MOCK_FLAG_ENABLED = new Set(["true", "1", "yes"]);
const MOCK_FLAG_DISABLED = new Set(["false", "0", "no"]);
let mockFlagWarned = false;

/** Enabled for true/1/yes after trim and lowercase. Unset and empty stay off. */
export function mockBoundReadsEnabled(): boolean {
  if (!isNonProduction) {
    return false;
  }
  const raw = import.meta.env.VITE_MOCK_DATA;
  if (typeof raw !== "string") {
    return false;
  }
  const normalized = raw.trim().toLowerCase();
  if (normalized === "" || MOCK_FLAG_DISABLED.has(normalized)) {
    return false;
  }
  if (MOCK_FLAG_ENABLED.has(normalized)) {
    ensureMockFixturesLoaded();
    return true;
  }
  if (!mockFlagWarned) {
    mockFlagWarned = true;
    globalThis.console.warn(
      `[Luna mock-data] Invalid VITE_MOCK_DATA value ${JSON.stringify(raw)}. Expected true/false, 1/0, yes/no.`,
    );
  }
  return false;
}

export type BoundReadResolution =
  | { readonly mode: "network" }
  | { readonly mode: "mock"; readonly body: unknown }
  | { readonly mode: "missing"; readonly diagnostic: string };

/**
 * Source for one contract read.
 *
 * Only a read with bound fields can return "mock" or "missing". Empty-field
 * GETs, writes, login, and logout stay on "network".
 * "missing" means do not fetch and do not invent values.
 */
export function resolveBoundRead(op: {
  readonly method: string;
  readonly path: string;
  readonly role: string;
  readonly fields: readonly unknown[];
}): BoundReadResolution {
  if (op.role !== "read" || op.fields.length === 0 || !mockBoundReadsEnabled()) {
    return { mode: "network" };
  }
  ensureMockFixturesLoaded();
  const table = isNonProduction ? (mockBoundReadsTable ?? {}) : {};
  const body = table[`${op.method} ${op.path}`];
  if (body !== undefined) {
    return { mode: "mock", body };
  }
  return {
    mode: "missing",
    diagnostic: `No mock application data for ${op.method} ${op.path}. Bound fields stay empty.`,
  };
}
