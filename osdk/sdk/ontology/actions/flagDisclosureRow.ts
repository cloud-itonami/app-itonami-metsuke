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
    companyName: {
      displayName: 'CompanyName';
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
    fiscalYear: {
      displayName: 'FiscalYear';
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
    operatingIncomeGrowthPct: {
      displayName: 'OperatingIncomeGrowthPct';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    operatingMarginPct: {
      displayName: 'OperatingMarginPct';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    revenueGrowthPct: {
      displayName: 'RevenueGrowthPct';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalAssetsGrowthPct: {
      displayName: 'TotalAssetsGrowthPct';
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
   * Marks a fiscal disclosure row as flagged based on policy rule evaluation.
   */
  export interface Params {
    readonly companyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiscalYear: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatingIncomeGrowthPct?: ActionParam.PrimitiveType<'double'> | null;

    readonly operatingMarginPct?: ActionParam.PrimitiveType<'double'> | null;

    readonly revenueGrowthPct: ActionParam.PrimitiveType<'double'>;

    readonly totalAssetsGrowthPct?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a fiscal disclosure row as flagged based on policy rule evaluation.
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
 * Marks a fiscal disclosure row as flagged based on policy rule evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} companyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fiscalYear
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [operatingIncomeGrowthPct]
 * @param {ActionParam.PrimitiveType<"double">} [operatingMarginPct]
 * @param {ActionParam.PrimitiveType<"double">} revenueGrowthPct
 * @param {ActionParam.PrimitiveType<"double">} [totalAssetsGrowthPct]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagDisclosureRow extends ActionDefinition<flagDisclosureRow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagDisclosureRow';
    description: 'Marks a fiscal disclosure row as flagged based on policy rule evaluation.';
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
