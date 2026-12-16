<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-metsuke — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-metsuke-v1`
- **Display Name**: Metsuke Anomaly Detection Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `metsukeAnomalyDetectionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `metsukeAnomalyDetectionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DetectionRun` (PK: `entityId`) — A single invocation of the metsuke statistical pipeline against a set of fiscal disclosure rows for a given company and fiscal year.
- `FiscalDisclosureRow` (PK: `entityId`) — A single row of a public company's financial disclosure data, containing metrics such as revenue, operating income, and total assets.
- `PolicyRule` (PK: `entityId`) — A governance rule that defines thresholds or conditions under which a fiscal disclosure row should be flagged or held.
- `HoldLedgerEntry` (PK: `entityId`) — An append-only ledger record that permanently holds a flagged fiscal disclosure row, preventing any auto-publish or external disclosure.
- `LexiconTerm` (PK: `entityId`) — A term in the metsuke lexicon used to classify, describe, or annotate financial disclosure patterns and anomaly types.
- `ScoreResult` (PK: `entityId`) — The output of the anomaly scoring pipeline for a single fiscal disclosure row, containing the computed anomaly score and contributing factors.
