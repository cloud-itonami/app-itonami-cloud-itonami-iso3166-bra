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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-bra under ADR-2608130100 and ADR-0093.",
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

export const objRegisteredEntity = defineObject({
  apiName: "RegisteredEntity",
  displayName: "Registered Entity",
  pluralDisplayName: "Registered Entitys",
  description: "A legal entity registered for public-sector market entry in Brazil, tracked by CNPJ and ISO3166-BRA jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cnpj: str(),
    razaoSocial: str(),
    iso3166Code: str(),
    registrationDate: ts(),
    cnpjVerified: bool(),
    smePreferentialEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A single legal provision from Brazilian statute catalogs governing market-entry or procurement compliance.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    statuteCode: str(),
    articleNumber: str(),
    provisionText: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    isBinding: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single entry in the national regional-culture catalog for Brazil, covering dishes, crafts, festivals, and heritage.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    category: str(),
    namePtBr: str(),
    nameEnUs: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summary: str(),
    provisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A phase in the market-entry lifecycle for an entity, governed by the compliance governor.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    governorDecision: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRegistryRecord = defineObject({
  apiName: "ComplianceRegistryRecord",
  displayName: "Compliance Registry Record",
  pluralDisplayName: "Compliance Registry Records",
  description: "An immutable record in the compliance registry tracking entity obligations and audit events.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    obligationType: str(),
    deadline: ts(),
    fulfilled: bool(),
    auditLedgerHash: str(),
    lastModifiedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntrySimScenario = defineObject({
  apiName: "MarketEntrySimScenario",
  displayName: "Market-Entry Simulation Scenario",
  pluralDisplayName: "Market-Entry Simulation Scenarios",
  description: "A simulation scenario used to model market-entry outcomes under different compliance and regulatory conditions.",
  primaryKeyPropertyApiName: "scenarioId",
  titlePropertyApiName: "scenarioId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scenarioId: str(),
    scenarioName: str(),
    simulatedEntities: int(),
    outcomeProbability: dbl(),
    crossBorderFrictionScore: dbl(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityStatuteProvision = defineLink({
  apiName: "entityStatuteProvision",
  one: {
    object: objRegisteredEntity,
    metadata: {
      apiName: "statuteProvisions",
      displayName: "statuteProvisions",
      pluralDisplayName: "statuteProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "governingEntities",
      displayName: "governingEntities",
      pluralDisplayName: "governingEntities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityMarketEntryPhase = defineLink({
  apiName: "entityMarketEntryPhase",
  one: {
    object: objRegisteredEntity,
    metadata: {
      apiName: "marketEntryPhases",
      displayName: "marketEntryPhases",
      pluralDisplayName: "marketEntryPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityComplianceRecord = defineLink({
  apiName: "entityComplianceRecord",
  one: {
    object: objRegisteredEntity,
    metadata: {
      apiName: "complianceRecords",
      displayName: "complianceRecords",
      pluralDisplayName: "complianceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRegistryRecord,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteProvisionCultureEntry = defineLink({
  apiName: "statuteProvisionCultureEntry",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "cultureEntries",
      displayName: "cultureEntries",
      pluralDisplayName: "cultureEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "referencingProvisions",
      displayName: "referencingProvisions",
      pluralDisplayName: "referencingProvisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provisionId",
});

export const linkMarketEntryPhaseSimScenario = defineLink({
  apiName: "marketEntryPhaseSimScenario",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "simScenarios",
      displayName: "simScenarios",
      pluralDisplayName: "simScenarios",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntrySimScenario,
    metadata: {
      apiName: "simulatedPhase",
      displayName: "simulatedPhase",
      pluralDisplayName: "simulatedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionVerifyCnpjTaxIdentity = defineCreateObjectAction({
  objectType: objRegisteredEntity,
  apiName: "verify-cnpj-tax-identity",
  displayName: "Verify CNPJ Tax Identity",
  description: "Verify the CNPJ of a registered entity against Receita Federal records and update the cnpjVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cnpj: reqStr(),
    razaoSocial: reqStr(),
    iso3166Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Advance the market-entry phase to the next stage, recording the governor decision and completion timestamp.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceRegistryRecord,
  apiName: "fulfill-compliance-obligation",
  displayName: "Fulfill Compliance Obligation",
  description: "Mark a compliance obligation as fulfilled and append the audit ledger entry with its hash.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    obligationType: reqStr(),
    deadline: reqTs(),
    fulfilled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "register-culture-catalog-entry",
  displayName: "Register Culture Catalog Entry",
  description: "Register a new culture catalog entry with mandatory source URL and retrieved-at provenance; reject if no spec-basis exists.",
  status: "active",
  parameterConfiguration: {
    catalogEntryId: reqStr(),
    category: reqStr(),
    namePtBr: reqStr(),
    nameEnUs: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunMarketEntrySimulation = defineCreateObjectAction({
  objectType: objMarketEntrySimScenario,
  apiName: "run-market-entry-simulation",
  displayName: "Run Market-Entry Simulation",
  description: "Execute a market-entry simulation scenario and compute the outcome probability and cross-border friction score.",
  status: "active",
  parameterConfiguration: {
    scenarioId: reqStr(),
    scenarioName: reqStr(),
    simulatedEntities: reqInt(),
    outcomeProbability: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
