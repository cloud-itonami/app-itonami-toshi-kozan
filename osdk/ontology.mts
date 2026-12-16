import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRecoverableMaterial = defineObject({
  apiName: "RecoverableMaterial",
  displayName: "Recoverable Material",
  pluralDisplayName: "Recoverable Materials",
  description: "A catalog entry for a material that can be recovered from e-waste, validated against the seven-category taxonomy defined in kotoba/src/types.ts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialSymbol: str(),
    materialName: str(),
    category: str(),
    isEgressPermitted: bool(),
    catalogedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionDepot = defineObject({
  apiName: "CollectionDepot",
  displayName: "Collection Depot",
  pluralDisplayName: "Collection Depots",
  description: "A physical collection point for e-waste intake, represented as a public reference record with coarse regional location (no precise coordinates).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    depotName: str(),
    regionCode: str(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDepotAcceptancePolicy = defineObject({
  apiName: "DepotAcceptancePolicy",
  displayName: "Depot Acceptance Policy",
  pluralDisplayName: "Depot Acceptance Policys",
  description: "A policy record declaring which material categories a specific collection depot will accept.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    acceptedCategories: str(),
    isEnforced: bool(),
    enforcedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyHandbook = defineObject({
  apiName: "SafetyHandbook",
  displayName: "Safety Handbook",
  pluralDisplayName: "Safety Handbooks",
  description: "A published safety document governing handling procedures for specific material categories at collection depots.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handbookTitle: str(),
    applicableCategories: str(),
    isPublished: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineBoundary = defineObject({
  apiName: "PipelineBoundary",
  displayName: "Pipeline Boundary",
  pluralDisplayName: "Pipeline Boundarys",
  description: "A boundary marker distinguishing the public reference surface (this repo) from the physical pipeline (etzhayyim side), enforcing that custody, PII, and settlement data never cross",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryName: str(),
    publicSurfaceScope: str(),
    pipelineScope: str(),
    isDeclared: bool(),
    declaredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "governedDepots",
      displayName: "governedDepots",
      pluralDisplayName: "governedDepots",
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
      apiName: "coveringPolicies",
      displayName: "coveringPolicies",
      pluralDisplayName: "coveringPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHandbookAppliesToDepot = defineLink({
  apiName: "handbookAppliesToDepot",
  one: {
    object: objSafetyHandbook,
    metadata: {
      apiName: "applicableDepots",
      displayName: "applicableDepots",
      pluralDisplayName: "applicableDepots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionDepot,
    metadata: {
      apiName: "governedHandbooks",
      displayName: "governedHandbooks",
      pluralDisplayName: "governedHandbooks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBoundaryEncompassesDepot = defineLink({
  apiName: "boundaryEncompassesDepot",
  one: {
    object: objPipelineBoundary,
    metadata: {
      apiName: "encompassedDepots",
      displayName: "encompassedDepots",
      pluralDisplayName: "encompassedDepots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionDepot,
    metadata: {
      apiName: "encompassingBoundary",
      displayName: "encompassingBoundary",
      pluralDisplayName: "encompassingBoundary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "toshiKozanUrbanMiningToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "toshiKozanUrbanMiningGovernedRecords",
      displayName: "toshiKozanUrbanMiningGovernedRecords",
      pluralDisplayName: "toshiKozanUrbanMiningGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoverableMaterial,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "toshiKozanUrbanMiningToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "toshiKozanUrbanMiningDomainItems",
      displayName: "toshiKozanUrbanMiningDomainItems",
      pluralDisplayName: "toshiKozanUrbanMiningDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoverableMaterial,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterMaterialCatalogEntry = defineCreateObjectAction({
  objectType: objRecoverableMaterial,
  apiName: "register-material-catalog-entry",
  displayName: "Register Material Catalog Entry",
  description: "Registers a new recoverable material into the public catalog, validating the category against the seven-value taxonomy and setting egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialSymbol: reqStr(),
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
  description: "Activates a collection depot for public reference, setting the isActive flag and recording the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    depotName: reqStr(),
    regionCode: reqStr(),
    isActive: reqBool(),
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
  description: "Toggles enforcement of a depot acceptance policy and updates the enforcement timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    acceptedCategories: reqStr(),
    isEnforced: reqBool(),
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
  description: "Publishes a safety handbook to the public reference surface, marking it as published and recording the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handbookTitle: reqStr(),
    applicableCategories: reqStr(),
    isPublished: reqBool(),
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
  description: "Formally declares a pipeline boundary, documenting the separation between public reference and physical pipeline scopes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryName: reqStr(),
    publicSurfaceScope: reqStr(),
    pipelineScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
