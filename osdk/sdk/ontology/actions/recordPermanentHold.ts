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
    holdTimestamp: {
      displayName: 'HoldTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    narrativeDraft: {
      displayName: 'NarrativeDraft';
      multiplicity: false;
      nullable: false;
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
   * Appends a permanent hold entry to the ledger for a flagged row, preventing auto-publication.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isPublished: ActionParam.PrimitiveType<'boolean'>;

    readonly narrativeDraft: ActionParam.PrimitiveType<'string'>;

    readonly reviewerNote?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a permanent hold entry to the ledger for a flagged row, preventing auto-publication.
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
 * Appends a permanent hold entry to the ledger for a flagged row, preventing auto-publication.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} holdTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} isPublished
 * @param {ActionParam.PrimitiveType<"string">} narrativeDraft
 * @param {ActionParam.PrimitiveType<"string">} [reviewerNote]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPermanentHold extends ActionDefinition<recordPermanentHold.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPermanentHold';
    description: 'Appends a permanent hold entry to the ledger for a flagged row, preventing auto-publication.';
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
