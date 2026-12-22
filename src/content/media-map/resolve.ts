import type { ColumnNames } from "./columns.ts";
import { parseCsv } from "./csv.ts";
import type { Assignment, Resolution, Slot } from "./types.ts";

const APPROVED = new Set(["true", "yes", "y", "1"]);

export type ResolveContext = {
  slots: Slot[];
  assignments: Assignment[];
  ppiCsv: string;
  provisionalCsv: string;
  columns: ColumnNames;
  env: Record<string, string | undefined>;
};

export function resolveSlot(slotId: string, context: ResolveContext): Resolution {
  const slot = context.slots.find((item) => item.id === slotId);
  if (!slot) throw new Error(`Unknown slot: ${slotId}`);
  const assignment = context.assignments.find((item) => item.slotId === slotId);
  if (!assignment) throw new Error(`No assignment for slot: ${slotId}`);

  const ppi = parseCsv(context.ppiCsv, context.columns);
  const provisional = parseCsv(context.provisionalCsv, context.columns);
  const ppRow =
    assignment.refKind === "pp_id" && assignment.refId
      ? ppi.rows.find((row) => row[context.columns.ppi.ppId] === assignment.refId)
      : undefined;
  const provisionalRow = findProvisional(provisional.rows, assignment, context.columns);

  const r2Key = (ppRow?.[context.columns.ppi.r2Key] ?? "").trim();
  const approved = ppRow ? isApproved(ppRow[context.columns.ppi.kevinApproved] ?? "") : false;

  // MEDIA_SOURCE defaults to local. An approved PPI key is not requested until the flag is r2.
  const mediaSource = (context.env.MEDIA_SOURCE ?? "local").trim().toLowerCase();
  if (approved && r2Key && mediaSource === "r2") {
    const base = (context.env.R2_PUBLIC_BASE ?? "").trim();
    if (!base) {
      throw new Error("R2_PUBLIC_BASE is required to resolve an approved r2_key");
    }
    return {
      slotId,
      url: joinPublic(base, r2Key),
      origin: "r2",
      provisional: false,
      r2Status: "resolved",
      refId: assignment.refId,
    };
  }

  const planned = (provisionalRow?.[context.columns.provisional.plannedR2Key] ?? "").trim();
  const url = assignment.provisionalPath || planned || slot.currentAsset;
  if (!url) throw new Error(`No provisional path for slot: ${slotId}`);

  const uploaded =
    (provisionalRow?.[context.columns.provisional.r2Status] ?? "").trim().toLowerCase() ===
    "uploaded";
  const withheld = (r2Key && !approved) || uploaded;

  return {
    slotId,
    url,
    origin: "provisional",
    provisional: true,
    r2Status: withheld ? "withheld-unapproved" : "unresolved-on-R2",
    refId: assignment.refId,
  };
}

function findProvisional(
  rows: Record<string, string>[],
  assignment: Assignment,
  columns: ColumnNames,
): Record<string, string> | undefined {
  const plannedHeader = columns.provisional.plannedR2Key;
  const fileHeader = columns.provisional.sourceFilename;
  if (assignment.plannedR2Key) {
    const byKey = rows.find((row) => row[plannedHeader] === assignment.plannedR2Key);
    if (byKey) return byKey;
  }
  if (assignment.sourceFilename) {
    return rows.find((row) => row[fileHeader] === assignment.sourceFilename);
  }
  return undefined;
}

function isApproved(value: string): boolean {
  return APPROVED.has(value.trim().toLowerCase());
}

function joinPublic(base: string, key: string): string {
  return `${base.replace(/\/+$/, "")}/${key.replace(/^\/+/, "")}`;
}
