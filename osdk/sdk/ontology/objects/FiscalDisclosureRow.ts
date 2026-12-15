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
    | 'companyName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fiscalYear'
    | 'governanceStatus'
    | 'operatingIncomeGrowthPct'
    | 'operatingMarginPct'
    | 'revenueGrowthPct'
    | 'totalAssetsGrowthPct'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly holdEntries: HoldLedgerEntry.ObjectSet;
    readonly scanningRuns: DetectionRun.ObjectSet;
    readonly scoreResults: ScoreResult.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompanyName'
     */
    readonly companyName: $PropType['string'] | undefined;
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
     *   display name: 'FiscalYear'
     */
    readonly fiscalYear: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatingIncomeGrowthPct'
     */
    readonly operatingIncomeGrowthPct: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatingMarginPct'
     */
    readonly operatingMarginPct: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevenueGrowthPct'
     */
    readonly revenueGrowthPct: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalAssetsGrowthPct'
     */
    readonly totalAssetsGrowthPct: $PropType['double'] | undefined;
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
    description: 'A single company-fiscal-year row of financial-disclosure metrics subject to anomaly screening.';
    displayName: 'Fiscal Disclosure Row';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      holdEntries: $ObjectMetadata.Link<HoldLedgerEntry, true>;
      scanningRuns: $ObjectMetadata.Link<DetectionRun, true>;
      scoreResults: $ObjectMetadata.Link<ScoreResult, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompanyName'
       */
      companyName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FiscalYear'
       */
      fiscalYear: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatingIncomeGrowthPct'
       */
      operatingIncomeGrowthPct: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatingMarginPct'
       */
      operatingMarginPct: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevenueGrowthPct'
       */
      revenueGrowthPct: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAssetsGrowthPct'
       */
      totalAssetsGrowthPct: $PropertyDef<'double', 'nullable', 'single'>;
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
