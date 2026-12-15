import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CollectionDepot } from './CollectionDepot.js';
import type { RecoverableMaterial } from './RecoverableMaterial.js';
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

export namespace DepotAcceptancePolicy {
  export type PropertyKeys =
    | 'acceptanceLevel'
    | 'createdAt'
    | 'effectiveFrom'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCurrentlyActive'
    | 'policyCode'
    | 'restrictions'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applicableDepots: $SingleLinkAccessor<CollectionDepot>;
    readonly coveredMaterials: RecoverableMaterial.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AcceptanceLevel'
     */
    readonly acceptanceLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveFrom'
     */
    readonly effectiveFrom: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCurrentlyActive'
     */
    readonly isCurrentlyActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyCode'
     */
    readonly policyCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Restrictions'
     */
    readonly restrictions: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DepotAcceptancePolicy, DepotAcceptancePolicy.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DepotAcceptancePolicy.Props = keyof DepotAcceptancePolicy.Props,
  > = $Osdk.Instance<DepotAcceptancePolicy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DepotAcceptancePolicy.Props = keyof DepotAcceptancePolicy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DepotAcceptancePolicy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DepotAcceptancePolicy';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DepotAcceptancePolicy.ObjectSet;
    props: DepotAcceptancePolicy.Props;
    linksType: DepotAcceptancePolicy.Links;
    strictProps: DepotAcceptancePolicy.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DepotAcceptancePolicy';
    description: 'A policy record declaring that a specific collection depot accepts a specific material category. This is the join between depots and materials in the public reference layer.';
    displayName: 'Depot Acceptance Policy';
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
      applicableDepots: $ObjectMetadata.Link<CollectionDepot, false>;
      coveredMaterials: $ObjectMetadata.Link<RecoverableMaterial, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AcceptanceLevel'
       */
      acceptanceLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveFrom'
       */
      effectiveFrom: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCurrentlyActive'
       */
      isCurrentlyActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyCode'
       */
      policyCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Restrictions'
       */
      restrictions: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DepotAcceptancePolicy';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DepotAcceptancePolicy = {
  type: 'object',
  apiName: 'DepotAcceptancePolicy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DepotAcceptancePolicy',
  },
} satisfies DepotAcceptancePolicy & { internalDoNotUseMetadata: { rid: string } } as DepotAcceptancePolicy;
