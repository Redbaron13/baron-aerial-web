export type SlotType = "still" | "video" | "scrubber" | "hero" | "gallery";

export type SlotPresence = "live" | "planned";

export type Slot = {
  id: string;
  route: string;
  file: string;
  component: string;
  section: string;
  /** Verbatim text from the site source. Empty when the slot is not on the site yet. */
  copy: string;
  currentAsset: string | null;
  poster?: string | null;
  type: SlotType;
  aspect: string | null;
  presence: "live" | "planned" | "new-page";
};

export type AssignmentStatus = "keep-current" | "swap-candidate" | "new-media" | "unassigned";

export type Assignment = {
  slotId: string;
  status: AssignmentStatus;
  refKind: "pp_id" | "source_filename" | null;
  refId: string | null;
  sourceFilename: string | null;
  plannedR2Key: string | null;
  plannedR2Keys: string[];
  provisionalPath: string | null;
  alt: string | null;
  note: string;
};

export type Resolution = {
  slotId: string;
  url: string;
  origin: "r2" | "provisional" | "current";
  provisional: boolean;
  r2Status: "resolved" | "unresolved-on-R2" | "withheld-unapproved";
  refId: string | null;
};
