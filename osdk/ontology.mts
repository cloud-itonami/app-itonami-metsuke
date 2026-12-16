import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDetectionRun = defineObject({
  apiName: "DetectionRun",
  displayName: "Detection Run",
  pluralDisplayName: "Detection Runs",
  description: "A single invocation of the metsuke statistical pipeline against a set of fiscal disclosure rows for a given company and fiscal year.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    targetCompanyCode: str(),
    fiscalYearLabel: str(),
    pipelineStatus: str(),
    rowsScanned: int(),
    anomaliesFlagged: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFiscalDisclosureRow = defineObject({
  apiName: "FiscalDisclosureRow",
  displayName: "Fiscal Disclosure Row",
  pluralDisplayName: "Fiscal Disclosure Rows",
  description: "A single row of a public company's financial disclosure data, containing metrics such as revenue, operating income, and total assets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyCode: str(),
    fiscalYearLabel: str(),
    revenueYen: dbl(),
    operatingIncomeYen: dbl(),
    totalAssetsYen: dbl(),
    revenueGrowthPct: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyRule = defineObject({
  apiName: "PolicyRule",
  displayName: "Policy Rule",
  pluralDisplayName: "Policy Rules",
  description: "A governance rule that defines thresholds or conditions under which a fiscal disclosure row should be flagged or held.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleCategory: str(),
    thresholdValue: dbl(),
    isActive: bool(),
    activationTimestamp: ts(),
    deactivationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoldLedgerEntry = defineObject({
  apiName: "HoldLedgerEntry",
  displayName: "Hold Ledger Entry",
  pluralDisplayName: "Hold Ledger Entrys",
  description: "An append-only ledger record that permanently holds a flagged fiscal disclosure row, preventing any auto-publish or external disclosure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    holdTimestamp: ts(),
    holdReason: str(),
    isPermanent: bool(),
    narrativeDraft: str(),
    reviewerNote: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexiconTerm = defineObject({
  apiName: "LexiconTerm",
  displayName: "Lexicon Term",
  pluralDisplayName: "Lexicon Terms",
  description: "A term in the metsuke lexicon used to classify, describe, or annotate financial disclosure patterns and anomaly types.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    termJapanese: str(),
    termRomaji: str(),
    termCategory: str(),
    definition: str(),
    isCanonical: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScoreResult = defineObject({
  apiName: "ScoreResult",
  displayName: "Score Result",
  pluralDisplayName: "Score Results",
  description: "The output of the anomaly scoring pipeline for a single fiscal disclosure row, containing the computed anomaly score and contributing factors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    anomalyScore: dbl(),
    scoreTimestamp: ts(),
    contributingFactors: str(),
    isAboveThreshold: bool(),
    confidenceLevel: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRunContainsDisclosureRow = defineLink({
  apiName: "runContainsDisclosureRow",
  one: {
    object: objDetectionRun,
    metadata: {
      apiName: "rowsScannedViaRunContainsDisclosureRow",
      displayName: "rowsScannedViaRunContainsDisclosureRow",
      pluralDisplayName: "rowsScannedViaRunContainsDisclosureRow",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFiscalDisclosureRow,
    metadata: {
      apiName: "parentRun",
      displayName: "parentRun",
      pluralDisplayName: "parentRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRowScoredBy = defineLink({
  apiName: "rowScoredBy",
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

export const linkRowHeldByLedger = defineLink({
  apiName: "rowHeldByLedger",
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

export const linkRunGovernedByPolicy = defineLink({
  apiName: "runGovernedByPolicy",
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
      apiName: "governingRun",
      displayName: "governingRun",
      pluralDisplayName: "governingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScoreAnnotatedByTerm = defineLink({
  apiName: "scoreAnnotatedByTerm",
  one: {
    object: objScoreResult,
    metadata: {
      apiName: "annotatingTerms",
      displayName: "annotatingTerms",
      pluralDisplayName: "annotatingTerms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLexiconTerm,
    metadata: {
      apiName: "annotatedScore",
      displayName: "annotatedScore",
      pluralDisplayName: "annotatedScore",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "metsukeAnomalyDetectionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "metsukeAnomalyDetectionGovernedRecords",
      displayName: "metsukeAnomalyDetectionGovernedRecords",
      pluralDisplayName: "metsukeAnomalyDetectionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDetectionRun,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "metsukeAnomalyDetectionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "metsukeAnomalyDetectionDomainItems",
      displayName: "metsukeAnomalyDetectionDomainItems",
      pluralDisplayName: "metsukeAnomalyDetectionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDetectionRun,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateDetectionRun = defineCreateObjectAction({
  objectType: objDetectionRun,
  apiName: "initiate-detection-run",
  displayName: "Initiate Detection Run",
  description: "Creates a new DetectionRun for a specified company and fiscal year, triggering the metsuke statistical pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    targetCompanyCode: reqStr(),
    fiscalYearLabel: reqStr(),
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
  description: "Computes the anomaly score for a fiscal disclosure row based on active policy rules and historical baselines.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    anomalyScore: reqDbl(),
    scoreTimestamp: reqTs(),
    contributingFactors: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagDisclosureRow = defineCreateObjectAction({
  objectType: objFiscalDisclosureRow,
  apiName: "flag-disclosure-row",
  displayName: "Flag Disclosure Row",
  description: "Marks a fiscal disclosure row as flagged when its anomaly score exceeds the active policy threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    companyCode: reqStr(),
    fiscalYearLabel: reqStr(),
    revenueYen: reqDbl(),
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
  description: "Appends a permanent hold entry to the ledger for a flagged disclosure row, preventing any auto-publish.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    holdTimestamp: reqTs(),
    holdReason: reqStr(),
    isPermanent: reqBool(),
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
  description: "Deactivates a policy rule, recording the deactivation timestamp and invalidating the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    ruleCategory: reqStr(),
    thresholdValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
