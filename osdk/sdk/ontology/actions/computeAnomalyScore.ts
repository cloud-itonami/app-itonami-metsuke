import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeAnomalyScore {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compositeScore: {
      displayName: 'CompositeScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAboveThreshold: {
      displayName: 'IsAboveThreshold';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scoreTimestamp: {
      displayName: 'ScoreTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Calculates the composite anomaly score for a disclosure row against active policy rules.
   */
  export interface Params {
    readonly compositeScore: ActionParam.PrimitiveType<'double'>;

    readonly confidenceLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAboveThreshold?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scoreTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Calculates the composite anomaly score for a disclosure row against active policy rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeAnomalyScore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeAnomalyScore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Calculates the composite anomaly score for a disclosure row against active policy rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} compositeScore
 * @param {ActionParam.PrimitiveType<"double">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAboveThreshold]
 * @param {ActionParam.PrimitiveType<"timestamp">} scoreTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeAnomalyScore extends ActionDefinition<computeAnomalyScore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeAnomalyScore';
    description: 'Calculates the composite anomaly score for a disclosure row against active policy rules.';
    displayName: 'Compute Anomaly Score';
    modifiedEntities: {
      ScoreResult: {
        created: true;
        modified: false;
      };
    };
    parameters: computeAnomalyScore.ParamsDefinition;
    rid: 'ri.action.compute-anomaly-score';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-anomaly-score';

    signatures: computeAnomalyScore.Signatures;
  };
  apiName: 'computeAnomalyScore';
  type: 'action';
  unsanitizedApiName: 'compute-anomaly-score';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeAnomalyScore: computeAnomalyScore = {
  apiName: 'computeAnomalyScore',
  type: 'action',
  unsanitizedApiName: 'compute-anomaly-score',
  osdkMetadata: $osdkMetadata,
};
