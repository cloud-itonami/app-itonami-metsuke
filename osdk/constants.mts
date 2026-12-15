export const REPO_FULL_NAME = "cloud-itonami/app-itonami-metsuke" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-metsuke-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.metsukeanomalydetection" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMetsuke" as const;
export const ONTOLOGY_DISPLAY_NAME = "Metsuke Anomaly Detection Ontology" as const;
export const ONTOLOGY_SUMMARY = "Statistical anomaly-detection ontology for public-company financial disclosures, modeling flagged fiscal-year rows, detection runs, policy rules, scoring results, and the append-only hold ledger." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/metsuke-anomaly-detection-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FiscalDisclosureRow": "entityId",
  "DetectionRun": "entityId",
  "PolicyRule": "entityId",
  "ScoreResult": "entityId",
  "HoldLedgerEntry": "entityId",
  "LexiconTerm": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "flag-disclosure-row": {
    "objectType": "FiscalDisclosureRow",
    "primaryKey": "entityId"
  },
  "initiate-detection-run": {
    "objectType": "DetectionRun",
    "primaryKey": "entityId"
  },
  "compute-anomaly-score": {
    "objectType": "ScoreResult",
    "primaryKey": "entityId"
  },
  "record-permanent-hold": {
    "objectType": "HoldLedgerEntry",
    "primaryKey": "entityId"
  },
  "deactivate-policy-rule": {
    "objectType": "PolicyRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
