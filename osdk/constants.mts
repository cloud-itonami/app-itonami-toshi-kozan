export const REPO_FULL_NAME = "cloud-itonami/app-itonami-toshi-kozan" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-toshi-kozan-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.toshikozanurbanmining" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiToshiKozan" as const;
export const ONTOLOGY_DISPLAY_NAME = "Toshi Kozan Urban Mining Reference" as const;
export const ONTOLOGY_SUMMARY = "Public reference ontology for the urban mining (toshi-kozan) domain, covering recoverable material catalogs, collection depots, safety handbooks, and acceptance policies — excluding physical pipeline" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "SafetyHandbook": "entityId",
  "DepotAcceptancePolicy": "entityId",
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
  "publish-safety-handbook": {
    "objectType": "SafetyHandbook",
    "primaryKey": "entityId"
  },
  "enforce-depot-acceptance-policy": {
    "objectType": "DepotAcceptancePolicy",
    "primaryKey": "entityId"
  },
  "declare-pipeline-boundary": {
    "objectType": "PipelineBoundary",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
