export const REPO_FULL_NAME = "cloud-itonami/app-itonami-toshi-kozan" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-toshi-kozan-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.toshikozanurbanmining" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiToshiKozan" as const;
export const ONTOLOGY_DISPLAY_NAME = "Toshi Kozan Urban Mining Reference" as const;
export const ONTOLOGY_SUMMARY = "Public reference ontology for the urban mining (toshi-kozan) domain, governing recoverable material catalogs, collection depots, safety handbooks, and pipeline boundaries without physical custody or P" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "toshiKozanUrbanMiningToRepositoryAnchor",
    "fromObject": "RecoverableMaterial",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "toshiKozanUrbanMiningToCanonicalParent",
    "fromObject": "RecoverableMaterial",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/toshi-kozan-urban-mining-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RecoverableMaterial": "entityId",
  "CollectionDepot": "entityId",
  "DepotAcceptancePolicy": "entityId",
  "SafetyHandbook": "entityId",
  "PipelineBoundary": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-material-catalog-entry": {
    "objectType": "RecoverableMaterial",
    "primaryKey": "entityId"
  },
  "activate-collection-depot": {
    "objectType": "CollectionDepot",
    "primaryKey": "entityId"
  },
  "enforce-depot-acceptance-policy": {
    "objectType": "DepotAcceptancePolicy",
    "primaryKey": "entityId"
  },
  "publish-safety-handbook": {
    "objectType": "SafetyHandbook",
    "primaryKey": "entityId"
  },
  "declare-pipeline-boundary": {
    "objectType": "PipelineBoundary",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
