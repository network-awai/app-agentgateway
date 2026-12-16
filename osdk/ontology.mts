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

export const objMcpToolEndpoint = defineObject({
  apiName: "McpToolEndpoint",
  displayName: "MCP Tool Endpoint",
  pluralDisplayName: "MCP Tool Endpoints",
  description: "A registered MCP tool endpoint discoverable by AI agents through the gateway's tools/list interface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    toolId: str(),
    displayName: str(),
    description: str(),
    inputSchemaHash: str(),
    isActive: bool(),
    registeredAt: ts(),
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

export const objAgentSession = defineObject({
  apiName: "AgentSession",
  displayName: "Agent Session",
  pluralDisplayName: "Agent Sessions",
  description: "An active session representing an AI agent's connection to the gateway for tool discovery and invocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentDid: str(),
    sessionToken: str(),
    startedAt: ts(),
    lastActivityAt: ts(),
    isActive: bool(),
    toolCallCount: int(),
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

export const objBackendService = defineObject({
  apiName: "BackendService",
  displayName: "Backend Service",
  pluralDisplayName: "Backend Services",
  description: "A downstream service that provides tool implementations and is eligible for promotion to active routing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceUrl: str(),
    serviceName: str(),
    isPromoted: bool(),
    promotedAt: ts(),
    healthCheckUrl: str(),
    responseTimeMs: dbl(),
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

export const objGatewayDeployment = defineObject({
  apiName: "GatewayDeployment",
  displayName: "Gateway Deployment",
  pluralDisplayName: "Gateway Deployments",
  description: "A versioned deployment artifact of the agent gateway worker, tracking release lifecycle and provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    version: str(),
    deployedAt: ts(),
    isCurrent: bool(),
    wasmDigest: str(),
    deploymentRegion: str(),
    rollbackAvailable: bool(),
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

export const objXrpcRequest = defineObject({
  apiName: "XrpcRequest",
  displayName: "XRPC Request",
  pluralDisplayName: "XRPC Requests",
  description: "An individual AT Protocol XRPC request processed by the gateway, representing the transport layer for MCP operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    method: str(),
    requestSizeBytes: int(),
    responseSizeBytes: int(),
    latencyMs: dbl(),
    status: str(),
    processedAt: ts(),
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

export const objMcpMessage = defineObject({
  apiName: "McpMessage",
  displayName: "MCP Message",
  pluralDisplayName: "MCP Messages",
  description: "A JSON-RPC 2.0 message exchanged over the MCP protocol, representing individual tool calls, tool listings, or protocol handshakes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    messageType: str(),
    payloadSizeBytes: int(),
    isErrored: bool(),
    errorCode: str(),
    routedToServiceId: str(),
    receivedAt: ts(),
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

export const linkSessionToolEndpoint = defineLink({
  apiName: "sessionToolEndpoint",
  one: {
    object: objAgentSession,
    metadata: {
      apiName: "toolEndpoints",
      displayName: "toolEndpoints",
      pluralDisplayName: "toolEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpToolEndpoint,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEndpointBackendService = defineLink({
  apiName: "endpointBackendService",
  one: {
    object: objMcpToolEndpoint,
    metadata: {
      apiName: "backendServices",
      displayName: "backendServices",
      pluralDisplayName: "backendServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBackendService,
    metadata: {
      apiName: "toolEndpoints",
      displayName: "toolEndpoints",
      pluralDisplayName: "toolEndpoints",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMessageXrpcRequest = defineLink({
  apiName: "messageXrpcRequest",
  one: {
    object: objMcpMessage,
    metadata: {
      apiName: "xrpcRequests",
      displayName: "xrpcRequests",
      pluralDisplayName: "xrpcRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcRequest,
    metadata: {
      apiName: "messages",
      displayName: "messages",
      pluralDisplayName: "messages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentBackendService = defineLink({
  apiName: "deploymentBackendService",
  one: {
    object: objGatewayDeployment,
    metadata: {
      apiName: "backendServices",
      displayName: "backendServices",
      pluralDisplayName: "backendServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBackendService,
    metadata: {
      apiName: "deployments",
      displayName: "deployments",
      pluralDisplayName: "deployments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionMcpMessage = defineLink({
  apiName: "sessionMcpMessage",
  one: {
    object: objAgentSession,
    metadata: {
      apiName: "messages",
      displayName: "messages",
      pluralDisplayName: "messages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpMessage,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "agentGatewayMcpRouterToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "agentGatewayMcpRouterGovernedRecords",
      displayName: "agentGatewayMcpRouterGovernedRecords",
      pluralDisplayName: "agentGatewayMcpRouterGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpToolEndpoint,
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
  apiName: "agentGatewayMcpRouterToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "agentGatewayMcpRouterDomainItems",
      displayName: "agentGatewayMcpRouterDomainItems",
      pluralDisplayName: "agentGatewayMcpRouterDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpToolEndpoint,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterToolEndpoint = defineCreateObjectAction({
  objectType: objMcpToolEndpoint,
  apiName: "register-tool-endpoint",
  displayName: "Register Tool Endpoint",
  description: "Registers a new MCP tool endpoint with the gateway, making it discoverable via tools/list and routable via tools/call.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    toolId: reqStr(),
    displayName: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateToolEndpoint = defineCreateObjectAction({
  objectType: objMcpToolEndpoint,
  apiName: "deactivate-tool-endpoint",
  displayName: "Deactivate Tool Endpoint",
  description: "Deactivates a tool endpoint so it is no longer discoverable or routable, preventing further tool invocations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    toolId: reqStr(),
    displayName: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteBackendService = defineCreateObjectAction({
  objectType: objBackendService,
  apiName: "promote-backend-service",
  displayName: "Promote Backend Service",
  description: "Promotes a backend service to active routing status, enabling it to receive MCP tool call requests from the gateway.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceUrl: reqStr(),
    serviceName: reqStr(),
    isPromoted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployGatewayVersion = defineCreateObjectAction({
  objectType: objGatewayDeployment,
  apiName: "deploy-gateway-version",
  displayName: "Deploy Gateway Version",
  description: "Deploys a new version of the agent gateway worker, updating the WASM artifact and routing configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    version: reqStr(),
    deployedAt: reqTs(),
    isCurrent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagErroredMessage = defineCreateObjectAction({
  objectType: objMcpMessage,
  apiName: "flag-errored-message",
  displayName: "Flag Errored Message",
  description: "Flags an MCP message as errored, recording the error code and triggering diagnostic review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    messageType: reqStr(),
    payloadSizeBytes: reqInt(),
    isErrored: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTerminateAgentSession = defineCreateObjectAction({
  objectType: objAgentSession,
  apiName: "terminate-agent-session",
  displayName: "Terminate Agent Session",
  description: "Terminates an active agent session, invalidating the session token and preventing further tool invocations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentDid: reqStr(),
    sessionToken: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
