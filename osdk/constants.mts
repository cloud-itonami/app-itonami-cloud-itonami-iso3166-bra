export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-bra" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bramarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Bra" as const;
export const ONTOLOGY_DISPLAY_NAME = "Brazil Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Brazil's public-sector market-entry and procurement compliance domain, covering entity registration, statute compliance, culture catalog provenance, and market-entry phase governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bra-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegisteredEntity": "entityId",
  "StatuteProvision": "provisionId",
  "CultureCatalogEntry": "catalogEntryId",
  "MarketEntryPhase": "phaseId",
  "ComplianceRegistryRecord": "recordId",
  "MarketEntrySimScenario": "scenarioId"
} as const;
export const ACTION_BINDINGS = {
  "verify-cnpj-tax-identity": {
    "objectType": "RegisteredEntity",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "fulfill-compliance-obligation": {
    "objectType": "ComplianceRegistryRecord",
    "primaryKey": "recordId"
  },
  "register-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "catalogEntryId"
  },
  "run-market-entry-simulation": {
    "objectType": "MarketEntrySimScenario",
    "primaryKey": "scenarioId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
