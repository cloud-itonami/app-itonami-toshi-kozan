import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-toshi-kozan under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRecoverableMaterial = defineObject({
  apiName: "RecoverableMaterial",
  displayName: "Recoverable Material",
  pluralDisplayName: "Recoverable Materials",
  description: "A catalog entry for a material recoverable from e-waste, registered in the public reference layer. Category is validated against 7 permitted values. No float grades or valuation da",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chemicalSymbol: str(),
    materialName: str(),
    category: str(),
    hazardClass: str(),
    isPubliclyListed: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionDepot = defineObject({
  apiName: "CollectionDepot",
  displayName: "Collection Depot",
  pluralDisplayName: "Collection Depots",
  description: "A physical collection point (depot) where e-waste can be dropped off. Location is expressed as a coarse region string (e.g. JP-13) — precise coordinates and throughput data are in",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    depotName: str(),
    regionCode: str(),
    operatorId: str(),
    acceptancePolicy: str(),
    isActive: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyHandbook = defineObject({
  apiName: "SafetyHandbook",
  displayName: "Safety Handbook",
  pluralDisplayName: "Safety Handbooks",
  description: "A public safety handbook or guidance document governing the handling of specific material categories or depot operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handbookTitle: str(),
    version: str(),
    applicableCategories: str(),
    isMandatory: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDepotAcceptancePolicy = defineObject({
  apiName: "DepotAcceptancePolicy",
  displayName: "Depot Acceptance Policy",
  pluralDisplayName: "Depot Acceptance Policys",
  description: "A policy record declaring that a specific collection depot accepts a specific material category. This is the join between depots and materials in the public reference layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyCode: str(),
    acceptanceLevel: str(),
    restrictions: str(),
    effectiveFrom: ts(),
    isCurrentlyActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineBoundary = defineObject({
  apiName: "PipelineBoundary",
  displayName: "Pipeline Boundary",
  pluralDisplayName: "Pipeline Boundarys",
  description: "A declarative record marking the boundary between the public reference layer (this ontology) and the physical pipeline (etzhayyim side). Documents what is explicitly excluded from",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryLabel: str(),
    excludedOperations: str(),
    consentMechanism: str(),
    isEnforced: bool(),
    declaredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDepotAcceptsMaterial = defineLink({
  apiName: "depotAcceptsMaterial",
  one: {
    object: objCollectionDepot,
    metadata: {
      apiName: "acceptedMaterials",
      displayName: "acceptedMaterials",
      pluralDisplayName: "acceptedMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoverableMaterial,
    metadata: {
      apiName: "acceptingDepots",
      displayName: "acceptingDepots",
      pluralDisplayName: "acceptingDepots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaterialCoveredByHandbook = defineLink({
  apiName: "materialCoveredByHandbook",
  one: {
    object: objRecoverableMaterial,
    metadata: {
      apiName: "governingHandbooks",
      displayName: "governingHandbooks",
      pluralDisplayName: "governingHandbooks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyHandbook,
    metadata: {
      apiName: "coveredMaterials",
      displayName: "coveredMaterials",
      pluralDisplayName: "coveredMaterials",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDepotGovernedByPolicy = defineLink({
  apiName: "depotGovernedByPolicy",
  one: {
    object: objCollectionDepot,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDepotAcceptancePolicy,
    metadata: {
      apiName: "applicableDepots",
      displayName: "applicableDepots",
      pluralDisplayName: "applicableDepots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyCoversMaterial = defineLink({
  apiName: "policyCoversMaterial",
  one: {
    object: objDepotAcceptancePolicy,
    metadata: {
      apiName: "coveredMaterials",
      displayName: "coveredMaterials",
      pluralDisplayName: "coveredMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoverableMaterial,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBoundaryExcludesOperation = defineLink({
  apiName: "boundaryExcludesOperation",
  one: {
    object: objPipelineBoundary,
    metadata: {
      apiName: "excludedDepots",
      displayName: "excludedDepots",
      pluralDisplayName: "excludedDepots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionDepot,
    metadata: {
      apiName: "governingBoundary",
      displayName: "governingBoundary",
      pluralDisplayName: "governingBoundary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMaterialCatalogEntry = defineCreateObjectAction({
  objectType: objRecoverableMaterial,
  apiName: "register-material-catalog-entry",
  displayName: "Register Material Catalog Entry",
  description: "Registers a new recoverable material into the public reference catalog, validating the category against the 7 permitted values.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chemicalSymbol: reqStr(),
    materialName: reqStr(),
    category: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCollectionDepot = defineCreateObjectAction({
  objectType: objCollectionDepot,
  apiName: "activate-collection-depot",
  displayName: "Activate Collection Depot",
  description: "Marks a collection depot as operational and records the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    depotName: reqStr(),
    regionCode: reqStr(),
    operatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSafetyHandbook = defineCreateObjectAction({
  objectType: objSafetyHandbook,
  apiName: "publish-safety-handbook",
  displayName: "Publish Safety Handbook",
  description: "Publishes a new version of a safety handbook and sets the publishedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handbookTitle: reqStr(),
    version: reqStr(),
    applicableCategories: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceDepotAcceptancePolicy = defineCreateObjectAction({
  objectType: objDepotAcceptancePolicy,
  apiName: "enforce-depot-acceptance-policy",
  displayName: "Enforce Depot Acceptance Policy",
  description: "Sets a depot acceptance policy to active status, linking it to the applicable depot and material category.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyCode: reqStr(),
    acceptanceLevel: reqStr(),
    restrictions: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeclarePipelineBoundary = defineCreateObjectAction({
  objectType: objPipelineBoundary,
  apiName: "declare-pipeline-boundary",
  displayName: "Declare Pipeline Boundary",
  description: "Declares or updates a boundary record documenting which pipeline operations are excluded from the public reference layer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryLabel: reqStr(),
    excludedOperations: reqStr(),
    consentMechanism: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
