/** Column headers for the two registry inputs. Change them here when the real files land. */
export type ColumnNames = {
  ppi: {
    ppId: string;
    r2Key: string;
    kevinApproved: string;
    originalFilename: string;
  };
  provisional: {
    sourceFilename: string;
    projectSlug: string;
    plannedR2Key: string;
    r2Status: string;
    altText: string;
    role: string;
  };
};

/** Headers on provisional-selects-v1.csv. Path columns are not listed and are never read. */
export const columnNames: ColumnNames = {
  ppi: {
    ppId: "pp_id",
    r2Key: "r2_key",
    kevinApproved: "kevin_approved",
    originalFilename: "original_filename",
  },
  provisional: {
    sourceFilename: "source_filename",
    projectSlug: "project_slug",
    plannedR2Key: "planned_r2_key",
    r2Status: "r2_status",
    altText: "alt_text",
    role: "role",
  },
};
