import type { Assignment } from "./types.ts";

export function assertKnownRefs(input: {
  assignments: Assignment[];
  ppiIds: Set<string>;
  srcIds: Set<string>;
  knownKeys?: Set<string>;
}): void {
  const unknown: string[] = [];
  for (const assignment of input.assignments) {
    if (assignment.refKind && assignment.refId) {
      if (assignment.refKind === "pp_id" && !input.ppiIds.has(assignment.refId)) {
        unknown.push(`Unknown pp_id: ${assignment.refId}`);
      }
      if (assignment.refKind === "source_filename" && !input.srcIds.has(assignment.refId)) {
        unknown.push(`Unknown source_filename: ${assignment.refId}`);
      }
    }
    if (input.knownKeys) {
      for (const key of assignment.plannedR2Keys ?? []) {
        if (!input.knownKeys.has(key)) unknown.push(`Unknown planned_r2_key: ${key}`);
      }
    }
  }
  if (unknown.length > 0) {
    throw new Error(unknown.join("\n"));
  }
}
