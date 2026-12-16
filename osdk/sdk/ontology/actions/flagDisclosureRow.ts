import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagDisclosureRow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    companyCode: {
      displayName: 'CompanyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fiscalYearLabel: {
      displayName: 'FiscalYearLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatingIncomeYen: {
      displayName: 'OperatingIncomeYen';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revenueGrowthPct: {
      displayName: 'RevenueGrowthPct';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    revenueYen: {
      displayName: 'RevenueYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalAssetsYen: {
      displayName: 'TotalAssetsYen';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a fiscal disclosure row as flagged when its anomaly score exceeds the active policy threshold.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly companyCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiscalYearLabel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatingIncomeYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revenueGrowthPct?: ActionParam.PrimitiveType<'double'> | null;

    readonly revenueYen: ActionParam.PrimitiveType<'double'>;

    readonly totalAssetsYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a fiscal disclosure row as flagged when its anomaly score exceeds the active policy threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagDisclosureRow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagDisclosureRow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a fiscal disclosure row as flagged when its anomaly score exceeds the active policy threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} companyCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fiscalYearLabel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} [operatingIncomeYen]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [revenueGrowthPct]
 * @param {ActionParam.PrimitiveType<"double">} revenueYen
 * @param {ActionParam.PrimitiveType<"double">} [totalAssetsYen]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagDisclosureRow extends ActionDefinition<flagDisclosureRow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagDisclosureRow';
    description: 'Marks a fiscal disclosure row as flagged when its anomaly score exceeds the active policy threshold.';
    displayName: 'Flag Disclosure Row';
    modifiedEntities: {
      FiscalDisclosureRow: {
        created: true;
        modified: false;
      };
    };
    parameters: flagDisclosureRow.ParamsDefinition;
    rid: 'ri.action.flag-disclosure-row';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-disclosure-row';

    signatures: flagDisclosureRow.Signatures;
  };
  apiName: 'flagDisclosureRow';
  type: 'action';
  unsanitizedApiName: 'flag-disclosure-row';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagDisclosureRow: flagDisclosureRow = {
  apiName: 'flagDisclosureRow',
  type: 'action',
  unsanitizedApiName: 'flag-disclosure-row',
  osdkMetadata: $osdkMetadata,
};
