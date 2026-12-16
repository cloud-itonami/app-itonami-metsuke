import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DetectionRun } from './DetectionRun.js';
import type { ScoreResult } from './ScoreResult.js';
import type { HoldLedgerEntry } from './HoldLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FiscalDisclosureRow {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'companyCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fiscalYearLabel'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'operatingIncomeYen'
    | 'repositoryAnchorId'
    | 'revenueGrowthPct'
    | 'revenueYen'
    | 'totalAssetsYen'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly holdEntries: HoldLedgerEntry.ObjectSet;
    readonly parentRun: $SingleLinkAccessor<DetectionRun>;
    readonly scoreResults: ScoreResult.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompanyCode'
     */
    readonly companyCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FiscalYearLabel'
     */
    readonly fiscalYearLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatingIncomeYen'
     */
    readonly operatingIncomeYen: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevenueGrowthPct'
     */
    readonly revenueGrowthPct: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevenueYen'
     */
    readonly revenueYen: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalAssetsYen'
     */
    readonly totalAssetsYen: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FiscalDisclosureRow, FiscalDisclosureRow.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FiscalDisclosureRow.Props = keyof FiscalDisclosureRow.Props,
  > = $Osdk.Instance<FiscalDisclosureRow, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FiscalDisclosureRow.Props = keyof FiscalDisclosureRow.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FiscalDisclosureRow extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FiscalDisclosureRow';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FiscalDisclosureRow.ObjectSet;
    props: FiscalDisclosureRow.Props;
    linksType: FiscalDisclosureRow.Links;
    strictProps: FiscalDisclosureRow.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FiscalDisclosureRow';
    description: "A single row of a public company's financial disclosure data, containing metrics such as revenue, operating income, and total assets.";
    displayName: 'Fiscal Disclosure Row';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      holdEntries: $ObjectMetadata.Link<HoldLedgerEntry, true>;
      parentRun: $ObjectMetadata.Link<DetectionRun, false>;
      scoreResults: $ObjectMetadata.Link<ScoreResult, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompanyCode'
       */
      companyCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FiscalYearLabel'
       */
      fiscalYearLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatingIncomeYen'
       */
      operatingIncomeYen: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevenueGrowthPct'
       */
      revenueGrowthPct: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevenueYen'
       */
      revenueYen: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAssetsYen'
       */
      totalAssetsYen: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FiscalDisclosureRow';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FiscalDisclosureRow = {
  type: 'object',
  apiName: 'FiscalDisclosureRow',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FiscalDisclosureRow',
  },
} satisfies FiscalDisclosureRow & { internalDoNotUseMetadata: { rid: string } } as FiscalDisclosureRow;
