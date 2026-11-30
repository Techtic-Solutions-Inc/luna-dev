export type ListUnwrapKey = "data" | "items" | "results";

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/** Extract list rows from a GET envelope using the contract list_unwrap_key. */
export function unwrapListFromResponse(
  payload: unknown,
  listUnwrapKey: ListUnwrapKey | null,
): unknown[] {
  if (!listUnwrapKey) {
    return [];
  }
  const root = asRecord(payload);
  if (!root) {
    return [];
  }
  let node: unknown = root;
  const inner = asRecord(root.data);
  if (inner) {
    node = inner;
  }
  const bucket = asRecord(node) ?? root;
  const list = bucket[listUnwrapKey];
  return Array.isArray(list) ? list : [];
}