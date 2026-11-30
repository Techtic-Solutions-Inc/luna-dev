/** Content Library (3047:21237) display bindings — sample rows/cards map to GET content items. */
import type { FigmaDisplayBinding } from "./figmaDisplay";

const FRAME = "3047:21237";
const CONTENT_OP = "GET /api/v1/real-estate-professional/content";
const SEARCH_OP = "GET /api/v1/real-estate-professional/content-library/search";
const AI_CREDITS_OP =
  "GET /api/v1/real-estate-professional/ultimate-mind/ai-credits";

const cardRoots = [
  "3047:21254",
  "3047:21258",
  "3047:21262",
  "3047:21266",
  "3047:21270",
  "3047:21274",
  "3047:21277",
  "3047:21281",
  "3047:21285",
  "3047:21289",
  "3047:21293",
  "3047:21297",
  "3047:21301",
  "3047:21305",
  "3047:21309",
  "3047:21313",
  "3047:21317",
  "3047:21321",
  "3047:21324",
  "3047:21328",
] as const;

const titleNodes = [
  "I3047:21257;741:2399",
  "I3047:21261;741:2399",
  "I3047:21265;741:2399",
  "I3047:21269;741:2399",
  "I3047:21273;741:2399",
  "I3047:21276;741:2399",
  "I3047:21280;741:2399",
  "I3047:21284;741:2399",
  "I3047:21288;741:2399",
  "I3047:21292;741:2399",
  "I3047:21296;741:2399",
  "I3047:21300;741:2399",
  "I3047:21304;741:2399",
  "I3047:21308;741:2399",
  "I3047:21312;741:2399",
  "I3047:21316;741:2399",
  "I3047:21320;741:2399",
  "I3047:21323;741:2399",
  "I3047:21327;741:2399",
  "I3047:21331;741:2399",
] as const;

function binding(
  partial: Omit<FigmaDisplayBinding, "frameId" | "evidence"> & { evidence?: string },
): FigmaDisplayBinding {
  return {
    frameId: FRAME,
    evidence: "JAW-9796 content library display contract",
    ...partial,
  };
}

const generated: Record<string, FigmaDisplayBinding> = {};

cardRoots.forEach((nodeId, index) => {
  generated[nodeId] = binding({
    nodeId,
    operation: CONTENT_OP,
    responseUnwrap: null,
    path: ["data", "items", index],
    kind: "item",
    valueType: null,
    format: null,
  });
  const titleId = titleNodes[index];
  if (titleId) {
    generated[titleId] = binding({
      nodeId: titleId,
      operation: CONTENT_OP,
      responseUnwrap: null,
      path: ["data", "items", index, "name"],
      kind: "text",
      valueType: "string",
      format: null,
    });
  }
});

generated["I3047:21447;1226:1920"] = binding({
  nodeId: "I3047:21447;1226:1920",
  operation: AI_CREDITS_OP,
  responseUnwrap: null,
  path: ["data", "full_name"],
  kind: "text",
  valueType: "string",
  format: null,
});

generated["I3047:21447;1237:2195"] = binding({
  nodeId: "I3047:21447;1237:2195",
  operation: AI_CREDITS_OP,
  responseUnwrap: null,
  path: ["data", "credits_label"],
  kind: "text",
  valueType: "string",
  format: null,
});

generated.avatar_url = binding({
  nodeId: "avatar_url",
  operation: AI_CREDITS_OP,
  responseUnwrap: null,
  path: ["data", "avatar_url"],
  kind: "text",
  valueType: "string",
  format: null,
});

export const FIGMA_DISPLAY_BINDINGS_CONTENT: Readonly<Record<string, FigmaDisplayBinding>> =
  generated;

export const FIGMA_DISPLAY_OPERATIONS_CONTENT: Readonly<Record<string, readonly string[]>> = {
  [FRAME]: [
    CONTENT_OP,
    SEARCH_OP,
    AI_CREDITS_OP,
    "GET /api/v1/health",
    "GET /api/v1/metrics",
  ],
};