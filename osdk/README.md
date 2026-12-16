<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-toshi-kozan — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-toshi-kozan-v1`
- **Display Name**: Toshi Kozan Urban Mining Reference
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `toshiKozanUrbanMiningToRepositoryAnchor` -> `gov.RepositoryAnchor`, `toshiKozanUrbanMiningToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `RecoverableMaterial` (PK: `entityId`) — A catalog entry for a material that can be recovered from e-waste, validated against the seven-category taxonomy defined in kotoba/src/types.ts.
- `CollectionDepot` (PK: `entityId`) — A physical collection point for e-waste intake, represented as a public reference record with coarse regional location (no precise coordinates).
- `DepotAcceptancePolicy` (PK: `entityId`) — A policy record declaring which material categories a specific collection depot will accept.
- `SafetyHandbook` (PK: `entityId`) — A published safety document governing handling procedures for specific material categories at collection depots.
- `PipelineBoundary` (PK: `entityId`) — A boundary marker distinguishing the public reference surface (this repo) from the physical pipeline (etzhayyim side), enforcing that custody, PII, and settlement data never cross
