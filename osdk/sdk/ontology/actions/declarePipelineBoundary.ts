import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace declarePipelineBoundary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundaryLabel: {
      displayName: 'BoundaryLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentMechanism: {
      displayName: 'ConsentMechanism';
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
    declaredAt: {
      displayName: 'DeclaredAt';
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
    excludedOperations: {
      displayName: 'ExcludedOperations';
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Declares or updates a boundary record documenting which pipeline operations are excluded from the public reference layer.
   */
  export interface Params {
    readonly boundaryLabel: ActionParam.PrimitiveType<'string'>;

    readonly consentMechanism: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly excludedOperations: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Declares or updates a boundary record documenting which pipeline operations are excluded from the public reference layer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: declarePipelineBoundary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<declarePipelineBoundary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Declares or updates a boundary record documenting which pipeline operations are excluded from the public reference layer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundaryLabel
 * @param {ActionParam.PrimitiveType<"string">} consentMechanism
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [declaredAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} excludedOperations
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforced]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface declarePipelineBoundary extends ActionDefinition<declarePipelineBoundary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'declarePipelineBoundary';
    description: 'Declares or updates a boundary record documenting which pipeline operations are excluded from the public reference layer.';
    displayName: 'Declare Pipeline Boundary';
    modifiedEntities: {
      PipelineBoundary: {
        created: true;
        modified: false;
      };
    };
    parameters: declarePipelineBoundary.ParamsDefinition;
    rid: 'ri.action.declare-pipeline-boundary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'declare-pipeline-boundary';

    signatures: declarePipelineBoundary.Signatures;
  };
  apiName: 'declarePipelineBoundary';
  type: 'action';
  unsanitizedApiName: 'declare-pipeline-boundary';
  osdkMetadata: typeof $osdkMetadata;
}

export const declarePipelineBoundary: declarePipelineBoundary = {
  apiName: 'declarePipelineBoundary',
  type: 'action',
  unsanitizedApiName: 'declare-pipeline-boundary',
  osdkMetadata: $osdkMetadata,
};
