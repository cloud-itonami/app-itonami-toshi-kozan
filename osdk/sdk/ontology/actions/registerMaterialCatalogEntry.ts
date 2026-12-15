import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMaterialCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    category: {
      displayName: 'Category';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chemicalSymbol: {
      displayName: 'ChemicalSymbol';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hazardClass: {
      displayName: 'HazardClass';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isPubliclyListed: {
      displayName: 'IsPubliclyListed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    materialName: {
      displayName: 'MaterialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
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
   * Registers a new recoverable material into the public reference catalog, validating the category against the 7 permitted values.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly chemicalSymbol: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardClass?: ActionParam.PrimitiveType<'string'> | null;

    readonly isPubliclyListed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materialName: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new recoverable material into the public reference catalog, validating the category against the 7 permitted values.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMaterialCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMaterialCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new recoverable material into the public reference catalog, validating the category against the 7 permitted values.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"string">} chemicalSymbol
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [hazardClass]
 * @param {ActionParam.PrimitiveType<"boolean">} [isPubliclyListed]
 * @param {ActionParam.PrimitiveType<"string">} materialName
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMaterialCatalogEntry extends ActionDefinition<registerMaterialCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMaterialCatalogEntry';
    description: 'Registers a new recoverable material into the public reference catalog, validating the category against the 7 permitted values.';
    displayName: 'Register Material Catalog Entry';
    modifiedEntities: {
      RecoverableMaterial: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMaterialCatalogEntry.ParamsDefinition;
    rid: 'ri.action.register-material-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-material-catalog-entry';

    signatures: registerMaterialCatalogEntry.Signatures;
  };
  apiName: 'registerMaterialCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'register-material-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMaterialCatalogEntry: registerMaterialCatalogEntry = {
  apiName: 'registerMaterialCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'register-material-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
