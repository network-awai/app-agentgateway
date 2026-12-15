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
  description: "Common governed interface for network-awai/app-agentgateway under ADR-2608130100 and ADR-0093.",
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

export const objMcpToolEndpoint = defineObject({
  apiName: "McpToolEndpoint",
  displayName: "MCP Tool Endpoint",
  pluralDisplayName: "MCP Tool Endpoints",
  description: "A registered MCP tool endpoint that AI agents can discover and invoke through the gateway.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    toolId: str(),
    displayName: str(),
    description: str(),
    inputSchema: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentSession = defineObject({
  apiName: "AgentSession",
  displayName: "Agent Session",
  pluralDisplayName: "Agent Sessions",
  description: "A session representing an AI agent's connection to the gateway, tracking its tool discovery and invocation state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentId: str(),
    protocolVersion: str(),
    discoveredToolCount: int(),
    invocationCount: int(),
    isActive: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcRequest = defineObject({
  apiName: "XrpcRequest",
  displayName: "XRPC Request",
  pluralDisplayName: "XRPC Requests",
  description: "An AT Protocol XRPC request routed through the gateway, representing the transport layer for MCP messages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    method: str(),
    payloadSizeBytes: int(),
    responseTimeMs: dbl(),
    isSuccessful: bool(),
    receivedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBackendService = defineObject({
  apiName: "BackendService",
  displayName: "Backend Service",
  pluralDisplayName: "Backend Services",
  description: "A downstream service that the gateway routes MCP tool calls to for execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceId: str(),
    endpointUrl: str(),
    supportedToolCount: int(),
    isHealthy: bool(),
    avgLatencyMs: dbl(),
    lastHealthCheckAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGatewayDeployment = defineObject({
  apiName: "GatewayDeployment",
  displayName: "Gateway Deployment",
  pluralDisplayName: "Gateway Deployments",
  description: "A Cloudflare Worker deployment instance of the agent gateway application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentId: str(),
    environment: str(),
    version: str(),
    isLive: bool(),
    deployedAt: ts(),
    requestCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpMessage = defineObject({
  apiName: "McpMessage",
  displayName: "MCP Message",
  pluralDisplayName: "MCP Messages",
  description: "A single MCP protocol message (JSON-RPC 2.0) exchanged between an agent and the gateway.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    messageType: str(),
    direction: str(),
    payloadSizeBytes: int(),
    isError: bool(),
    sentAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionUsesTool = defineLink({
  apiName: "sessionUsesTool",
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

export const linkToolRoutedToService = defineLink({
  apiName: "toolRoutedToService",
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

export const linkRequestCarriesMessage = defineLink({
  apiName: "requestCarriesMessage",
  one: {
    object: objXrpcRequest,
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
      apiName: "requests",
      displayName: "requests",
      pluralDisplayName: "requests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentHostsService = defineLink({
  apiName: "deploymentHostsService",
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

export const linkSessionSendsRequest = defineLink({
  apiName: "sessionSendsRequest",
  one: {
    object: objAgentSession,
    metadata: {
      apiName: "requests",
      displayName: "requests",
      pluralDisplayName: "requests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcRequest,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterToolEndpoint = defineCreateObjectAction({
  objectType: objMcpToolEndpoint,
  apiName: "register-tool-endpoint",
  displayName: "Register Tool Endpoint",
  description: "Register a new MCP tool endpoint in the gateway's tool catalog, making it discoverable by AI agents.",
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
  description: "Mark a tool endpoint as inactive, preventing further invocations while preserving its registration record.",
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

export const actionTerminateAgentSession = defineCreateObjectAction({
  objectType: objAgentSession,
  apiName: "terminate-agent-session",
  displayName: "Terminate Agent Session",
  description: "Close an active agent session, releasing resources and recording final session metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentId: reqStr(),
    protocolVersion: reqStr(),
    discoveredToolCount: reqInt(),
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
  description: "Mark a backend service as healthy and eligible to receive routed MCP tool calls.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceId: reqStr(),
    endpointUrl: reqStr(),
    supportedToolCount: reqInt(),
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
  description: "Create a new deployment record for the agent gateway and mark it as live, replacing the previous active deployment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentId: reqStr(),
    environment: reqStr(),
    version: reqStr(),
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
  description: "Flag an MCP message as an error for diagnostic review and potential retry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    messageType: reqStr(),
    direction: reqStr(),
    payloadSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
