import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPermanentHold {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    holdReason: {
      displayName: 'HoldReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    holdTimestamp: {
      displayName: 'HoldTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isPermanent: {
      displayName: 'IsPermanent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    narrativeDraft: {
      displayName: 'NarrativeDraft';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewerNote: {
      displayName: 'ReviewerNote';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Appends a permanent hold entry to the ledger for a flagged disclosure row, preventing any auto-publish.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdReason: ActionParam.PrimitiveType<'string'>;

    readonly holdTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isPermanent: ActionParam.PrimitiveType<'boolean'>;

    readonly narrativeDraft?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewerNote?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a permanent hold entry to the ledger for a flagged disclosure row, preventing any auto-publish.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPermanentHold.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPermanentHold.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a permanent hold entry to the ledger for a flagged disclosure row, preventing any auto-publish.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} holdReason
 * @param {ActionParam.PrimitiveType<"timestamp">} holdTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} isPermanent
 * @param {ActionParam.PrimitiveType<"string">} [narrativeDraft]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [reviewerNote]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPermanentHold extends ActionDefinition<recordPermanentHold.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPermanentHold';
    description: 'Appends a permanent hold entry to the ledger for a flagged disclosure row, preventing any auto-publish.';
    displayName: 'Record Permanent Hold';
    modifiedEntities: {
      HoldLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPermanentHold.ParamsDefinition;
    rid: 'ri.action.record-permanent-hold';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-permanent-hold';

    signatures: recordPermanentHold.Signatures;
  };
  apiName: 'recordPermanentHold';
  type: 'action';
  unsanitizedApiName: 'record-permanent-hold';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPermanentHold: recordPermanentHold = {
  apiName: 'recordPermanentHold',
  type: 'action',
  unsanitizedApiName: 'record-permanent-hold',
  osdkMetadata: $osdkMetadata,
};
