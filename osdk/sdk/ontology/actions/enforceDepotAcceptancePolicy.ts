import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceDepotAcceptancePolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acceptanceLevel: {
      displayName: 'AcceptanceLevel';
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
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: true;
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
    isCurrentlyActive: {
      displayName: 'IsCurrentlyActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyCode: {
      displayName: 'PolicyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    restrictions: {
      displayName: 'Restrictions';
      multiplicity: false;
      nullable: false;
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
   * Sets a depot acceptance policy to active status, linking it to the applicable depot and material category.
   */
  export interface Params {
    readonly acceptanceLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrentlyActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyCode: ActionParam.PrimitiveType<'string'>;

    readonly restrictions: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a depot acceptance policy to active status, linking it to the applicable depot and material category.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceDepotAcceptancePolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceDepotAcceptancePolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a depot acceptance policy to active status, linking it to the applicable depot and material category.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} acceptanceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrentlyActive]
 * @param {ActionParam.PrimitiveType<"string">} policyCode
 * @param {ActionParam.PrimitiveType<"string">} restrictions
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceDepotAcceptancePolicy extends ActionDefinition<enforceDepotAcceptancePolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceDepotAcceptancePolicy';
    description: 'Sets a depot acceptance policy to active status, linking it to the applicable depot and material category.';
    displayName: 'Enforce Depot Acceptance Policy';
    modifiedEntities: {
      DepotAcceptancePolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceDepotAcceptancePolicy.ParamsDefinition;
    rid: 'ri.action.enforce-depot-acceptance-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-depot-acceptance-policy';

    signatures: enforceDepotAcceptancePolicy.Signatures;
  };
  apiName: 'enforceDepotAcceptancePolicy';
  type: 'action';
  unsanitizedApiName: 'enforce-depot-acceptance-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceDepotAcceptancePolicy: enforceDepotAcceptancePolicy = {
  apiName: 'enforceDepotAcceptancePolicy',
  type: 'action',
  unsanitizedApiName: 'enforce-depot-acceptance-policy',
  osdkMetadata: $osdkMetadata,
};
