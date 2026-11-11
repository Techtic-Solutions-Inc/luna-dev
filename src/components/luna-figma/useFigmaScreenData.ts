/** luna-spec-codegen: data-hook — wire API data here; do not restyle.
 * Consumed reads (role read, non-empty fields) use resolveBoundRead from
 * figmaMockReads.ts inside loadReads.
 */
"use client";

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { type ApiError } from "../../lib/apiRequest";
import { fetchContractRead, submitContractWrite } from "../../lib/api/contractClient";
import { clearReadPayloads, publishReadPayload } from "./figmaDisplay";
import {
  fieldErrorsFromResponse,
  figmaReadOperations,
  figmaWriteOperation,
  requestBodyFor,
  validateValues,
  valuesFromResponse,
  type FigmaFieldValue,
  type FigmaFieldValues,
} from "./figmaFieldContract";
import { figmaFieldA11y, getFigmaFieldErrors, setFigmaFieldErrors } from "./figmaFieldErrors";
import { resolveBoundRead } from "./figmaMockReads";

const AUTH_TOKEN_KEY = "token";
const REMEMBER_EMAIL_KEY = "luna_remember_email";

export type FigmaFieldBinding = {
  value?: string;
  checked?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
};

export type FigmaActionBinding = {
  onClick?: (event: { preventDefault: () => void }) => void;
  onKeyDown?: (event: KeyboardEvent) => void;
  role?: string;
  tabIndex?: number;
  disabled?: boolean;
  "aria-busy"?: boolean;
};

// ── Dialog state ────────────────────────────────────────────────────────────
const _dialogListeners = new Set<(actionId: string | null) => void>();
const _dialogHosts = new Map<string, number>();

export function openFigmaDialog(actionId: string): void {
  _dialogListeners.forEach((fn) => fn(actionId));
}

export function hasFigmaDialog(actionId: string): boolean {
  return (_dialogHosts.get(actionId) ?? 0) > 0;
}

export function closeFigmaDialog(): void {
  _dialogListeners.forEach((fn) => fn(null));
}

export function useDialogState(actionId: string): { isOpen: boolean; close: () => void } {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const listener = (id: string | null) => setIsOpen(id === actionId);
    _dialogListeners.add(listener);
    _dialogHosts.set(actionId, (_dialogHosts.get(actionId) ?? 0) + 1);
    return () => {
      _dialogListeners.delete(listener);
      _dialogHosts.set(actionId, (_dialogHosts.get(actionId) ?? 1) - 1);
    };
  }, [actionId]);
  return { isOpen, close: closeFigmaDialog };
}

export function useCurrentUser(): { name: string; avatarUrl: string } {
  return { name: "", avatarUrl: "" };
}

// ── Route → frame ─────────────────────────────────────────────────────────────
function frameIdForRoute(routePath: string): string | null {
  switch (routePath) {
    case "":
    case "home":
      return "2241:1459";
    case "sign-up":
      return "1006:1333";
    case "sign-in":
      return "998:1024";
    default:
      return null;
  }
}

type ScreenDataContextValue = {
  routePath: string;
  frameId: string | null;
  values: FigmaFieldValues;
  setFieldValue: (field: string, value: FigmaFieldValue) => void;
  loaded: boolean;
  readStatus: string;
  submit: (submitNodeId: string) => Promise<void>;
  submitting: boolean;
};

const ScreenDataContext = createContext<ScreenDataContextValue | null>(null);

const emptyScreenContext: ScreenDataContextValue = {
  routePath: "",
  frameId: null,
  values: {},
  setFieldValue: () => undefined,
  loaded: true,
  readStatus: "",
  submit: async () => undefined,
  submitting: false,
};

let activeScreenContext: ScreenDataContextValue = emptyScreenContext;

function readScreenContext(): ScreenDataContextValue {
  return activeScreenContext;
}

function unwrapPayload(payload: unknown): unknown {
  if (payload !== null && typeof payload === "object" && "data" in (payload as object)) {
    return (payload as { data: unknown }).data;
  }
  return payload;
}

async function loadReads(frameId: string): Promise<string> {
  const ops = figmaReadOperations(frameId);
  const messages: string[] = [];
  for (const op of ops) {
  if (frameId === "998:1024" && op.method === "GET" && op.path === "/api/auth/logout") {
      continue;
    }
    const resolution = resolveBoundRead(op);
    if (resolution.mode === "missing") {
      messages.push(resolution.diagnostic);
      continue;
    }
    if (resolution.mode === "mock") {
      publishReadPayload(op.method, op.path, resolution.body);
      valuesFromResponse(op, unwrapPayload(resolution.body));
      continue;
    }
    try {
      const body = await fetchContractRead(op);
      publishReadPayload(op.method, op.path, body);
      valuesFromResponse(op, unwrapPayload(body));
    } catch (err: unknown) {
      const status = (err as ApiError).status;
      if (status === 401) {
        localStorage.removeItem(AUTH_TOKEN_KEY);
        clearReadPayloads();
      }
      messages.push(String(err));
      globalThis.console.error(`[Luna] ${op.method} ${op.path}`, err);
    }
  }
  return messages.join(" ");
}

function responseMessage(body: unknown): string | null {
  const record = body !== null && typeof body === "object" ? (body as Record<string, unknown>) : null;
  const message = record?.message;
  return typeof message === "string" && message.trim() !== "" ? message : null;
}

function accessTokenFromBody(body: unknown): string | null {
  const record = body !== null && typeof body === "object" ? (body as Record<string, unknown>) : null;
  const data = record?.data !== null && typeof record?.data === "object" ? (record?.data as Record<string, unknown>) : record;
  const accessToken = data?.accessToken;
  if (typeof accessToken === "string" && accessToken.length > 0) {
    return accessToken;
  }
  const legacyToken = data?.token;
  return typeof legacyToken === "string" && legacyToken.length > 0 ? legacyToken : null;
}

export function FigmaScreenDataProvider({
  routePath = "",
  children,
}: {
  routePath?: string;
  children?: ReactNode;
}) {
  const frameId = frameIdForRoute(routePath);
  const [values, setValues] = useState<FigmaFieldValues>({});
  const [loaded, setLoaded] = useState(false);
  const [readStatus, setReadStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const setFieldValue = useCallback((field: string, value: FigmaFieldValue) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setFigmaFieldErrors({});
  }, []);

  useEffect(() => {
    clearReadPayloads();
    setFigmaFieldErrors({});
    setValues({});
    if (!frameId) {
      setLoaded(true);
      return;
    }
    let cancelled = false;
    setLoaded(false);
    setReadStatus("");
    void loadReads(frameId).then((message) => {
      if (cancelled) return;
      if (message) {
        setReadStatus(message);
      }
      setLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, [routePath, frameId]);

  useEffect(() => {
    if (routePath !== "sign-in") return;
    const remembered = localStorage.getItem(REMEMBER_EMAIL_KEY);
    const rememberMe = localStorage.getItem("luna_remember_me") === "1";
    if (remembered || rememberMe) {
      setValues((prev) => ({
        ...prev,
        ...(remembered ? { email: remembered } : {}),
        ...(rememberMe ? { "remember-me": true } : {}),
      }));
    }
  }, [routePath]);

  const submit = useCallback(
    async (submitNodeId: string) => {
      if (!frameId) return;
      const op = figmaWriteOperation(frameId);
      if (!op || op.submitNodeId !== submitNodeId) {
        return;
      }
      const errors = validateValues(op, values);
      if (Object.keys(errors).length > 0) {
        setFigmaFieldErrors(errors);
        return;
      }
      setSubmitting(true);
      setReadStatus("");
      try {
        const body = await submitContractWrite(op, requestBodyFor(op, values));
        setFigmaFieldErrors({});
        if (frameId === "998:1024") {
          const token = accessTokenFromBody(body);
          if (token) {
            localStorage.setItem(AUTH_TOKEN_KEY, token);
          }
          if (values["remember-me"] === true && typeof values.email === "string") {
            localStorage.setItem(REMEMBER_EMAIL_KEY, values.email);
            localStorage.setItem("luna_remember_me", "1");
          } else {
            localStorage.removeItem(REMEMBER_EMAIL_KEY);
            localStorage.removeItem("luna_remember_me");
          }
          setReadStatus(responseMessage(body) ?? "Signed in.");
          globalThis.history.pushState(null, "", "/home");
          globalThis.dispatchEvent(new PopStateEvent("popstate"));
          return;
        }
        if (frameId === "1006:1333") {
          const successMessage = responseMessage(body) ?? "Account created. You can sign in now.";
          setReadStatus(successMessage);
          globalThis.history.pushState(null, "", "/sign-in");
          globalThis.dispatchEvent(new PopStateEvent("popstate"));
        }
      } catch (err: unknown) {
        const apiErr = err as ApiError;
        if (apiErr.status === 401) {
          localStorage.removeItem(AUTH_TOKEN_KEY);
          clearReadPayloads();
        }
        const serverErrors = fieldErrorsFromResponse(op, apiErr.body);
        const envelopeMessage = responseMessage(apiErr.body);
        if (Object.keys(serverErrors).length > 0) {
          setFigmaFieldErrors(serverErrors);
        } else if (frameId === "998:1024" && apiErr.status) {
          const fallback =
            envelopeMessage ??
            (apiErr.status === 404
              ? "No account found for this email."
              : apiErr.status === 403
                ? "This account is not active."
                : "Invalid email or password.");
          if (apiErr.status === 404) {
            setFigmaFieldErrors({ email: fallback });
          } else {
            setFigmaFieldErrors({ password: fallback });
          }
        } else if (envelopeMessage) {
          setReadStatus(envelopeMessage);
        } else if (Object.keys(serverErrors).length === 0) {
          setReadStatus(String(err));
        }
      } finally {
        setSubmitting(false);
      }
    },
    [frameId, values],
  );

  const ctx = useMemo<ScreenDataContextValue>(
    () => ({
      routePath,
      frameId,
      values,
      setFieldValue,
      loaded,
      readStatus,
      submit,
      submitting,
    }),
    [routePath, frameId, values, setFieldValue, loaded, readStatus, submit, submitting],
  );

  activeScreenContext = ctx;
  return createElement(ScreenDataContext.Provider, { value: ctx }, children);
}

export function figmaFieldProps(field: string): FigmaFieldBinding {
  const ctx = readScreenContext();
  const a11y = figmaFieldA11y(getFigmaFieldErrors(), field);
  const raw = ctx.values[field];
  const isCheckbox = field === "remember-me" || field.includes("agree");
  if (isCheckbox) {
    return {
      checked: raw === true,
      onChange: (event) => {
        const target = event.target;
        if (target instanceof HTMLInputElement) {
          ctx.setFieldValue(field, target.checked);
        }
      },
      ...a11y,
    };
  }
  return {
    value: typeof raw === "string" ? raw : raw === undefined ? "" : String(raw),
    onChange: (event) => {
      ctx.setFieldValue(field, event.target.value);
    },
    ...a11y,
  };
}

function submitControlProps(submitNodeId: string): FigmaActionBinding {
  const ctx = readScreenContext();
  const frameId = ctx.frameId;
  const op = frameId ? figmaWriteOperation(frameId) : undefined;
  const termsOk =
    frameId !== "1006:1333" ||
    ctx.values["i-have-read-and-agree-to-the-terms-of-use-and-privacy-policy"] === true;
  const isBoundSubmit = op?.submitNodeId === submitNodeId;
  return {
    disabled: !isBoundSubmit || ctx.submitting || !termsOk,
    "aria-busy": ctx.submitting,
    onClick: (event) => {
      event.preventDefault();
      if (!isBoundSubmit) return;
      void ctx.submit(submitNodeId);
    },
  };
}

export function figmaActionProps(action: string): FigmaActionBinding {
  const ctx = readScreenContext();
  const op = ctx.frameId ? figmaWriteOperation(ctx.frameId) : undefined;
  if (op?.submitNodeId === action) {
    return submitControlProps(action);
  }
  return {
    onClick: (event) => {
      event.preventDefault();
      if (hasFigmaDialog(action)) {
        openFigmaDialog(action);
        return;
      }
      if (import.meta.env.DEV) {
        globalThis.console.warn("[luna] action has no behavior yet:", action);
      }
    },
  };
}

const HOME_NAV_ACTIONS: Readonly<Record<string, string>> = {
  "2241:1738": "sign-up",
  "2241:1732": "sign-up",
  "3321:20568": "sign-in",
  "3654:11567": "sign-up",
  "2738:13270": "#contact",
};

function navigateClientRoute(segment: string) {
  if (segment.startsWith("#")) {
    const targetId = segment.slice(1);
    const section = globalThis.document.getElementById(targetId);
    section?.scrollIntoView({ block: "start" });
    const firstField = section?.querySelector<HTMLInputElement>('input[data-figma-field="first-name"]');
    firstField?.focus();
    return;
  }
  const path = segment.startsWith("/") ? segment : `/${segment}`;
  globalThis.history.pushState(null, "", path);
  globalThis.dispatchEvent(new PopStateEvent("popstate"));
}

export function figmaUnresolvedActionProps(actionId: string): FigmaActionBinding {
  const route = HOME_NAV_ACTIONS[actionId];
  return {
    onClick: () => {
      if (route) {
        navigateClientRoute(route);
        return;
      }
      if (import.meta.env.DEV) {
        globalThis.console.warn(
          "[luna] unresolved action clicked:",
          actionId,
          "— no prototype reaction or submit binding found; wire manually.",
        );
      }
    },
    onKeyDown: route
      ? (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            navigateClientRoute(route);
          }
        }
      : undefined,
    role: route ? "button" : undefined,
    tabIndex: route ? 0 : undefined,
  };
}

export function useFigmaScreenData() {
  const ctx = useContext(ScreenDataContext) ?? emptyScreenContext;
  const frameId = ctx.frameId;
  const boundParts =
    frameId === null
      ? []
      : [
          ...figmaReadOperations(frameId)
            .filter((op) => !(frameId === "998:1024" && op.path === "/api/auth/logout"))
            .map((op) => `${op.method} ${op.path}`),
        ];
  const writeOp = frameId ? figmaWriteOperation(frameId) : undefined;
  if (writeOp) {
    boundParts.push(`${writeOp.method} ${writeOp.path}`);
  }
  const bound = boundParts.join(", ");
  return {
    bound,
    values: ctx.values,
    submit: ctx.submit,
    loaded: ctx.loaded,
    error: ctx.readStatus || undefined,
    submitting: ctx.submitting,
    statusMessage: [
      !ctx.loaded && ctx.frameId === "2241:1459" ? "Loading home content." : "",
      ctx.readStatus,
      ctx.submitting ? "Submitting…" : "",
    ]
      .filter(Boolean)
      .join(" "),
  };
}
