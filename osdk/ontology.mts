import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-metsuke under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFiscalDisclosureRow = defineObject({
  apiName: "FiscalDisclosureRow",
  displayName: "Fiscal Disclosure Row",
  pluralDisplayName: "Fiscal Disclosure Rows",
  description: "A single company-fiscal-year row of financial-disclosure metrics subject to anomaly screening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    fiscalYear: str(),
    revenueGrowthPct: dbl(),
    operatingIncomeGrowthPct: dbl(),
    totalAssetsGrowthPct: dbl(),
    operatingMarginPct: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDetectionRun = defineObject({
  apiName: "DetectionRun",
  displayName: "Detection Run",
  pluralDisplayName: "Detection Runs",
  description: "A single execution of the anomaly-detection pipeline across a set of fiscal disclosure rows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    pipelineVersion: str(),
    rowsScanned: int(),
    rowsFlagged: int(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyRule = defineObject({
  apiName: "PolicyRule",
  displayName: "Policy Rule",
  pluralDisplayName: "Policy Rules",
  description: "A statistical policy rule defining a multi-metric co-movement pattern that triggers flagging.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    thresholdRevenueGrowth: dbl(),
    thresholdOperatingIncomeGrowth: dbl(),
    thresholdTotalAssetsGrowth: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScoreResult = defineObject({
  apiName: "ScoreResult",
  displayName: "Score Result",
  pluralDisplayName: "Score Results",
  description: "The composite anomaly score computed for a single fiscal disclosure row against active policy rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    compositeScore: dbl(),
    scoreTimestamp: ts(),
    confidenceLevel: dbl(),
    isAboveThreshold: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoldLedgerEntry = defineObject({
  apiName: "HoldLedgerEntry",
  displayName: "Hold Ledger Entry",
  pluralDisplayName: "Hold Ledger Entrys",
  description: "An append-only ledger entry recording that a flagged row is permanently held and never auto-published.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    holdTimestamp: ts(),
    narrativeDraft: str(),
    isPublished: bool(),
    reviewerNote: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexiconTerm = defineObject({
  apiName: "LexiconTerm",
  displayName: "Lexicon Term",
  pluralDisplayName: "Lexicon Terms",
  description: "A term in the domain lexicon used by the detection pipeline for consistent metric interpretation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    termName: str(),
    termDefinition: str(),
    isDeprecated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRowScannedByRun = defineLink({
  apiName: "rowScannedByRun",
  one: {
    object: objFiscalDisclosureRow,
    metadata: {
      apiName: "scanningRuns",
      displayName: "scanningRuns",
      pluralDisplayName: "scanningRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDetectionRun,
    metadata: {
      apiName: "scannedRows",
      displayName: "scannedRows",
      pluralDisplayName: "scannedRows",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunAppliedRules = defineLink({
  apiName: "runAppliedRules",
  one: {
    object: objDetectionRun,
    metadata: {
      apiName: "appliedRules",
      displayName: "appliedRules",
      pluralDisplayName: "appliedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyRule,
    metadata: {
      apiName: "applyingRuns",
      displayName: "applyingRuns",
      pluralDisplayName: "applyingRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRowScoredByResult = defineLink({
  apiName: "rowScoredByResult",
  one: {
    object: objFiscalDisclosureRow,
    metadata: {
      apiName: "scoreResults",
      displayName: "scoreResults",
      pluralDisplayName: "scoreResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScoreResult,
    metadata: {
      apiName: "scoredRow",
      displayName: "scoredRow",
      pluralDisplayName: "scoredRow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlaggedRowHeldInLedger = defineLink({
  apiName: "flaggedRowHeldInLedger",
  one: {
    object: objFiscalDisclosureRow,
    metadata: {
      apiName: "holdEntries",
      displayName: "holdEntries",
      pluralDisplayName: "holdEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHoldLedgerEntry,
    metadata: {
      apiName: "heldRow",
      displayName: "heldRow",
      pluralDisplayName: "heldRow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunUsedLexicon = defineLink({
  apiName: "runUsedLexicon",
  one: {
    object: objDetectionRun,
    metadata: {
      apiName: "lexiconTerms",
      displayName: "lexiconTerms",
      pluralDisplayName: "lexiconTerms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLexiconTerm,
    metadata: {
      apiName: "referencingRuns",
      displayName: "referencingRuns",
      pluralDisplayName: "referencingRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFlagDisclosureRow = defineCreateObjectAction({
  objectType: objFiscalDisclosureRow,
  apiName: "flag-disclosure-row",
  displayName: "Flag Disclosure Row",
  description: "Marks a fiscal disclosure row as flagged based on policy rule evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    companyName: reqStr(),
    fiscalYear: reqStr(),
    revenueGrowthPct: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateDetectionRun = defineCreateObjectAction({
  objectType: objDetectionRun,
  apiName: "initiate-detection-run",
  displayName: "Initiate Detection Run",
  description: "Creates a new detection run record and begins scanning disclosure rows.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    pipelineVersion: reqStr(),
    rowsScanned: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeAnomalyScore = defineCreateObjectAction({
  objectType: objScoreResult,
  apiName: "compute-anomaly-score",
  displayName: "Compute Anomaly Score",
  description: "Calculates the composite anomaly score for a disclosure row against active policy rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    compositeScore: reqDbl(),
    scoreTimestamp: reqTs(),
    confidenceLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPermanentHold = defineCreateObjectAction({
  objectType: objHoldLedgerEntry,
  apiName: "record-permanent-hold",
  displayName: "Record Permanent Hold",
  description: "Appends a permanent hold entry to the ledger for a flagged row, preventing auto-publication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    holdTimestamp: reqTs(),
    narrativeDraft: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivatePolicyRule = defineCreateObjectAction({
  objectType: objPolicyRule,
  apiName: "deactivate-policy-rule",
  displayName: "Deactivate Policy Rule",
  description: "Sets a policy rule to inactive status, removing it from future detection runs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    thresholdRevenueGrowth: reqDbl(),
    thresholdOperatingIncomeGrowth: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
