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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-nld under ADR-2608130100 and ADR-0093.",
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

export const objStatutoryObligation = defineObject({
  apiName: "StatutoryObligation",
  displayName: "Statutory Obligation",
  pluralDisplayName: "Statutory Obligations",
  description: "A legal or regulatory obligation derived from Dutch statute or EU directive that governs market-entry or procurement activity in the Netherlands.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteCode: str(),
    obligationText: str(),
    effectiveDate: ts(),
    isEnforceable: bool(),
    sourceUrl: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKvkRegistration = defineObject({
  apiName: "KvkRegistration",
  displayName: "KVK Registration",
  pluralDisplayName: "KVK Registrations",
  description: "A Dutch Chamber of Commerce (Kamer van Koophandel) registration record for a business entity operating in or entering the Dutch market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kvkNumber: str(),
    registrationDate: ts(),
    isVerified: bool(),
    legalForm: str(),
    registrationStatus: str(),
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
  description: "A defined phase in the market-entry lifecycle for a business entity seeking to operate in the Dutch public-sector market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isCompleted: bool(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalCultureItem = defineObject({
  apiName: "RegionalCultureItem",
  displayName: "Regional Culture Item",
  pluralDisplayName: "Regional Culture Items",
  description: "A catalog entry for a Dutch national dish, protected product, beverage, craft, festival, or heritage site, sourced from the country-level regional-culture catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    category: str(),
    retrievedAt: ts(),
    sourceUrl: str(),
    summaryText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The governance entity responsible for enforcing market-entry compliance rules and maintaining the audit ledger for the Netherlands domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    iso3166Code: str(),
    auditLedgerEnabled: bool(),
    lastAuditAt: ts(),
    governorVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistryEntry = defineObject({
  apiName: "ProcurementRegistryEntry",
  displayName: "Procurement Registry Entry",
  pluralDisplayName: "Procurement Registry Entrys",
  description: "A record in the procurement registry tracking a public-sector tender or procurement opportunity relevant to market-entry compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tenderReference: str(),
    estimatedValue: dbl(),
    publicationDate: ts(),
    isCrossBorder: bool(),
    registryStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernsStatutoryObligation = defineLink({
  apiName: "governsStatutoryObligation",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "governedObligations",
      displayName: "governedObligations",
      pluralDisplayName: "governedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "governingEntity",
      displayName: "governingEntity",
      pluralDisplayName: "governingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRequiresKvkRegistration = defineLink({
  apiName: "requiresKvkRegistration",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "requiredRegistrations",
      displayName: "requiredRegistrations",
      pluralDisplayName: "requiredRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKvkRegistration,
    metadata: {
      apiName: "supportingPhase",
      displayName: "supportingPhase",
      pluralDisplayName: "supportingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogsRegionalCulture = defineLink({
  apiName: "catalogsRegionalCulture",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "catalogedItems",
      displayName: "catalogedItems",
      pluralDisplayName: "catalogedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionalCultureItem,
    metadata: {
      apiName: "catalogingGovernor",
      displayName: "catalogingGovernor",
      pluralDisplayName: "catalogingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksProcurementEntry = defineLink({
  apiName: "tracksProcurementEntry",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "trackedEntries",
      displayName: "trackedEntries",
      pluralDisplayName: "trackedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistryEntry,
    metadata: {
      apiName: "trackingPhase",
      displayName: "trackingPhase",
      pluralDisplayName: "trackingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationCoversProcurement = defineLink({
  apiName: "obligationCoversProcurement",
  one: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "coveredEntries",
      displayName: "coveredEntries",
      pluralDisplayName: "coveredEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistryEntry,
    metadata: {
      apiName: "coveringObligation",
      displayName: "coveringObligation",
      pluralDisplayName: "coveringObligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyKvkRegistration = defineCreateObjectAction({
  objectType: objKvkRegistration,
  apiName: "verify-kvk-registration",
  displayName: "Verify KVK Registration",
  description: "Verify a KVK registration record against official Dutch Chamber of Commerce records and update the isVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kvkNumber: reqStr(),
    registrationDate: reqTs(),
    isVerified: reqBool(),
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
  description: "Mark the current market-entry phase as completed and record the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCultureItem = defineCreateObjectAction({
  objectType: objRegionalCultureItem,
  apiName: "register-culture-item",
  displayName: "Register Culture Catalog Item",
  description: "Add a new regional-culture catalog item with mandatory source URL and retrieval timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    category: reqStr(),
    retrievedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "run-compliance-audit",
  displayName: "Run Compliance Audit",
  description: "Trigger an audit event against the compliance governor, updating the lastAuditAt timestamp and audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    iso3166Code: reqStr(),
    auditLedgerEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishProcurementEntry = defineCreateObjectAction({
  objectType: objProcurementRegistryEntry,
  apiName: "publish-procurement-entry",
  displayName: "Publish Procurement Registry Entry",
  description: "Publish a new procurement registry entry with tender reference, estimated value, and publication date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tenderReference: reqStr(),
    estimatedValue: reqDbl(),
    publicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
