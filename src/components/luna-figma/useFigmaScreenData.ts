/** luna-spec-codegen: data-hook — wire API data here; do not restyle.
 * Consumed reads (role read, non-empty fields) use resolveBoundRead from
 * figmaMockReads.ts inside loadReads.
 */
"use client";

import {
  createContext,
  createElement,
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { getRealEstateProfessionalBlogById } from "../../api/blog";
import { API_PATHS } from "../../api/routes";
import {
  getRealEstateProfessionalAuthLogout,
  getRealEstateProfessionalContent,
  getRealEstateProfessionalContentLibrarySearch,
  getRealEstateProfessionalUltimateMindAiCredits,
  registerContentListInvalidation,
  unwrapRealEstateProfessionalContentItems,
} from "../../api/realEstateProfessional";
import { getHealth, getMetrics } from "../../api/system";
import { ApiError, clearAccessToken } from "../../api/client";
import { figmaReadOperations, type FigmaOperation } from "./figmaFieldContract";
import { resolveBoundRead } from "./figmaMockReads";
import {
  clearReadPayloads,
  configureFigmaPagination,
  figmaPageParams,
  publishReadPayload,
  setFigmaPage,
  useFigmaRequestedPage,
} from "./figmaDisplay";

export type FigmaFieldBinding = {
  value?: string;
  onChange?: (event: { target: { value: string } }) => void;
  "aria-label"?: string;
};

export type FigmaActionBinding = {
  onClick?: (event: { preventDefault: () => void }) => void | Promise<void>;
  type?: "button";
  disabled?: boolean;
  role?: string;
  tabIndex?: number;
};

const FRAME_ID = "3047:21237";
const CONTENT_PATH = API_PATHS.REP_CONTENT;
const SEARCH_PATH = API_PATHS.REP_CONTENT_LIBRARY_SEARCH;
const LOGOUT_PATH = API_PATHS.REP_AUTH_LOGOUT;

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

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function listItems(payload: unknown): unknown[] {
  return unwrapRealEstateProfessionalContentItems(payload);
}

function blogIdFromContentItem(item: unknown): string | null {
  const record = asRecord(item);
  if (!record) {
    return null;
  }
  const id = record.blog_id ?? record.id;
  return typeof id === "string" && id.trim() !== "" ? id : null;
}

async function prefetchBlogDetailForItems(items: unknown[]): Promise<void> {
  if (items.length === 0) {
    return;
  }
  const blogId = blogIdFromContentItem(items[0]);
  if (!blogId) {
    return;
  }
  try {
    await getRealEstateProfessionalBlogById(blogId);
  } catch (err: unknown) {
    if (process.env.NODE_ENV !== "production") {
      globalThis.console.warn("[Luna] GET blog detail failed:", err);
    }
  }
}

function enrichAiCredits(payload: unknown): unknown {
  const body = asRecord(payload);
  if (!body) {
    return payload;
  }
  const data = asRecord(body.data) ?? body;
  const usageRows = data.ai_credit_usage;
  const first = Array.isArray(usageRows) ? asRecord(usageRows[0]) : null;
  const usage = first?.usage ?? data.usage ?? data.current_usage;
  const limit = first?.limit ?? data.limit ?? data.max_credits;
  const user = asRecord(data.user);
  const fullName =
    (typeof data.full_name === "string" && data.full_name) ||
    (typeof data.name === "string" && data.name) ||
    (typeof user?.name === "string" ? user.name : undefined);
  const avatar =
    (typeof data.avatar_url === "string" && data.avatar_url) ||
    (typeof user?.avatar_url === "string" ? user.avatar_url : undefined);
  let creditsLabel: string | undefined;
  if (typeof usage === "number" && typeof limit === "number") {
    creditsLabel = `${usage.toLocaleString("en-US")} / ${limit.toLocaleString("en-US")}`;
  }
  return {
    ...body,
    data: {
      ...data,
      ...(fullName ? { full_name: fullName } : {}),
      ...(avatar ? { avatar_url: avatar } : {}),
      ...(creditsLabel ? { credits_label: creditsLabel } : {}),
    },
  };
}

function matchesSearch(item: unknown, query: string): boolean {
  const record = asRecord(item);
  if (!record || !query) {
    return true;
  }
  const haystack = [record.name, record.title, record.description, record.city]
    .filter((part): part is string => typeof part === "string")
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

function filterContentPayload(payload: unknown, query: string): unknown {
  const body = asRecord(payload);
  if (!body) {
    return payload;
  }
  const data = asRecord(body.data) ?? body;
  const items = listItems(payload);
  const trimmed = query.trim();
  if (!trimmed) {
    return payload;
  }
  return {
    ...body,
    data: {
      ...data,
      items: items.filter((item) => matchesSearch(item, trimmed)),
    },
  };
}

type ScreenContextValue = {
  bound: string;
  loaded: boolean;
  loading: boolean;
  error: string | null;
  statusMessage: string;
  fieldProps: (field: string) => FigmaFieldBinding;
  actionProps: (action: string) => FigmaActionBinding;
  values: Record<string, string>;
  submit: () => Promise<void>;
};

const ScreenCtx = createContext<ScreenContextValue | null>(null);

let screenCtxValue: ScreenContextValue | null = null;

const defaultScreen: ScreenContextValue = {
  bound: `GET ${CONTENT_PATH}`,
  loaded: false,
  loading: false,
  error: null,
  statusMessage: "",
  fieldProps: () => ({}),
  actionProps: () => ({}),
  values: {},
  submit: async () => {},
};

async function fetchOperation(op: FigmaOperation): Promise<unknown> {
  switch (op.path) {
    case API_PATHS.REP_CONTENT:
      return getRealEstateProfessionalContent(figmaPageParams());
    case API_PATHS.REP_CONTENT_LIBRARY_SEARCH:
      return getRealEstateProfessionalContentLibrarySearch();
    case API_PATHS.REP_AUTH_LOGOUT:
      return getRealEstateProfessionalAuthLogout();
    case API_PATHS.HEALTH:
      return getHealth();
    case API_PATHS.METRICS:
      return getMetrics();
    case API_PATHS.REP_AI_CREDITS:
      return getRealEstateProfessionalUltimateMindAiCredits();
    default:
      throw new Error(`Unsupported read path: ${op.method} ${op.path}`);
  }
}

function publishOperation(op: FigmaOperation, raw: unknown, searchQuery: string): void {
  let body = raw;
  if (op.path === CONTENT_PATH) {
    body = filterContentPayload(raw, searchQuery);
  }
  if (op.path.includes("ultimate-mind/ai-credits")) {
    body = enrichAiCredits(body);
  }
  publishReadPayload(op.method, op.path, body);
}

export function FigmaScreenDataProvider({
  routePath,
  children,
}: {
  routePath?: string;
  children?: ReactNode;
}) {
  const screen = useScreenData(routePath);
  screenCtxValue = screen;
  useEffect(() => {
    return () => {
      clearReadPayloads();
    };
  }, [routePath]);
  return createElement(
    Fragment,
    null,
    createElement(
      "span",
      { className: "sr-only", "aria-live": "polite" as const },
      screen.statusMessage,
    ),
    createElement(ScreenCtx.Provider, { value: screen }, children),
  );
}

export function figmaFieldProps(field: string): FigmaFieldBinding {
  return screenCtxValue?.fieldProps(field) ?? {};
}

export function figmaActionProps(action: string): FigmaActionBinding {
  return screenCtxValue?.actionProps(action) ?? {};
}

export function figmaUnresolvedActionProps(actionId: string): FigmaActionBinding {
  return {
    onClick: () => {
      if (process.env.NODE_ENV !== "production") {
        globalThis.console.warn(
          "[luna] unresolved action clicked:",
          actionId,
          "— no prototype reaction or submit binding found; wire manually.",
        );
      }
    },
  };
}

export function useFigmaScreenData(): ScreenContextValue {
  const ctx = useContext(ScreenCtx);
  return ctx ?? defaultScreen;
}

function useScreenData(_routePath?: string): ScreenContextValue {
  const requestedPage = useFigmaRequestedPage();
  const [iconbutton, setIconbutton] = useState("");
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [itemCount, setItemCount] = useState<number | null>(null);
  const [logoutBusy, setLogoutBusy] = useState(false);
  const contentSnapshot = useRef<unknown>(null);
  const searchDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    configureFigmaPagination({ pageSize: 6 });
  }, []);

  const loadReadsRef = useRef<(searchQuery: string, signal: AbortSignal) => Promise<void>>(
    async () => {},
  );

  const loadReads = useCallback(
    async (searchQuery: string, signal: AbortSignal) => {
      setLoading(true);
      setError(null);
      const ops = figmaReadOperations(FRAME_ID);
      let hadError: string | null = null;
      let contentItems = 0;

      for (const op of ops) {
        if (op.path === LOGOUT_PATH) {
          continue;
        }
        const resolved = resolveBoundRead(op);
        if (resolved.mode === "missing") {
          if (process.env.NODE_ENV !== "production") {
            globalThis.console.info("[luna]", resolved.diagnostic);
          }
          continue;
        }
        try {
          if (resolved.mode === "mock") {
            publishOperation(op, resolved.body, searchQuery);
            if (op.path === CONTENT_PATH) {
              contentSnapshot.current = resolved.body;
              const items = listItems(resolved.body);
              contentItems = items.length;
              if (!signal.aborted && items.length > 0) {
                void prefetchBlogDetailForItems(items);
              }
            }
            continue;
          }
          const body = await fetchOperation(op);
          if (signal.aborted) {
            return;
          }
          if (op.path === CONTENT_PATH) {
            contentSnapshot.current = body;
            const items = listItems(body);
            contentItems = items.length;
            if (!signal.aborted && items.length > 0) {
              void prefetchBlogDetailForItems(items);
            }
          }
          publishOperation(op, body, searchQuery);
        } catch (err: unknown) {
          if (signal.aborted) {
            return;
          }
          if (err instanceof ApiError && err.status === 401) {
            clearReadPayloads();
          }
          const message = err instanceof Error ? err.message : String(err);
          hadError = hadError ?? message;
          globalThis.console.error(`[Luna] ${op.method} ${op.path} failed:`, err);
        }
      }

      if (!signal.aborted) {
        setItemCount(contentItems);
        setError(hadError);
        setLoaded(true);
        setLoading(false);
      }
    },
    [],
  );

  loadReadsRef.current = loadReads;

  useEffect(() => {
    const controller = new AbortController();
    void loadReads(iconbutton, controller.signal);
    return () => controller.abort();
  }, [iconbutton, requestedPage, loadReads]);

  useEffect(() => {
    return registerContentListInvalidation(() => {
      const controller = new AbortController();
      void loadReadsRef.current(iconbutton, controller.signal);
    });
  }, [iconbutton]);

  useEffect(() => {
    if (searchDebounce.current) {
      clearTimeout(searchDebounce.current);
    }
    if (!iconbutton.trim()) {
      return;
    }
    searchDebounce.current = setTimeout(() => {
      void (async () => {
        try {
          const body = await getRealEstateProfessionalContentLibrarySearch();
          publishReadPayload("GET", SEARCH_PATH, body);
          if (contentSnapshot.current) {
            const searchItems = listItems(body);
            const merged = searchItems.length > 0 ? body : contentSnapshot.current;
            publishOperation(
              {
                method: "GET",
                path: CONTENT_PATH,
                role: "read",
                fields: [],
                unboundRequired: [],
                responseUnwrap: null,
                submitNodeId: null,
              },
              filterContentPayload(merged, iconbutton),
              iconbutton,
            );
            setItemCount(listItems(filterContentPayload(merged, iconbutton)).length);
          }
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : String(err);
          setError((prev) => prev ?? message);
        }
      })();
    }, 350);
    return () => {
      if (searchDebounce.current) {
        clearTimeout(searchDebounce.current);
      }
    };
  }, [iconbutton]);

  const statusMessage = useMemo(() => {
    if (loading && !loaded) {
      return "Loading content library.";
    }
    if (error) {
      return `Content library could not be loaded. ${error}`;
    }
    if (loaded && itemCount === 0) {
      return iconbutton.trim()
        ? "No content matches your search."
        : "No content is available.";
    }
  if (loading) {
      return "Updating content library.";
    }
    return "";
  }, [loading, loaded, error, itemCount, iconbutton]);

  const fieldProps = useCallback(
    (field: string): FigmaFieldBinding => {
      if (field === "iconbutton") {
        return {
          value: iconbutton,
          "aria-label": "Search",
          onChange: (event) => setIconbutton(event.target.value),
        };
      }
      return {};
    },
    [iconbutton],
  );

  const actionProps = useCallback(
    (action: string): FigmaActionBinding => {
      if (action === "act_logout") {
        return {
          type: "button",
          disabled: logoutBusy,
          onClick: async (event) => {
            event.preventDefault();
            if (logoutBusy) {
              return;
            }
            setLogoutBusy(true);
            try {
              await getRealEstateProfessionalAuthLogout();
            } catch (err: unknown) {
              globalThis.console.error("[Luna] logout failed:", err);
            } finally {
              clearReadPayloads();
              clearAccessToken();
              setLogoutBusy(false);
              if (typeof window !== "undefined") {
                window.location.assign("/sign-in");
              }
            }
          },
        };
      }
      if (action === "act_load_more") {
        return {
          type: "button",
          onClick: (event) => {
            event.preventDefault();
            setFigmaPage(requestedPage + 1);
          },
        };
      }
      return {
        onClick: (event) => {
          event.preventDefault();
          if (hasFigmaDialog(action)) {
            openFigmaDialog(action);
            return;
          }
          if (process.env.NODE_ENV !== "production") {
            globalThis.console.warn("[luna] action has no behavior yet:", action);
          }
        },
      };
    },
    [logoutBusy, requestedPage],
  );

  return {
    bound: `GET ${CONTENT_PATH}`,
    values: { iconbutton },
    loaded,
    loading,
    error,
    statusMessage,
    fieldProps,
    actionProps,
    submit: async () => {},
  };
}