export const REPO_FULL_NAME = "network-awai/app-agentgateway" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-agentgateway-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.agentgatewaymcprouter" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppAgentgateway" as const;
export const ONTOLOGY_DISPLAY_NAME = "Agent Gateway MCP Router Ontology" as const;
export const ONTOLOGY_SUMMARY = "Application-level MCP router ontology for the etzhayyim AI Agent Gateway, governing tool endpoint registration, agent session lifecycle, XRPC request routing, and backend service promotion across the" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "agentGatewayMcpRouterToRepositoryAnchor",
    "fromObject": "McpToolEndpoint",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "agentGatewayMcpRouterToCanonicalParent",
    "fromObject": "McpToolEndpoint",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/agent-gateway-mcp-router-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "McpToolEndpoint": "entityId",
  "AgentSession": "entityId",
  "BackendService": "entityId",
  "GatewayDeployment": "entityId",
  "XrpcRequest": "entityId",
  "McpMessage": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-tool-endpoint": {
    "objectType": "McpToolEndpoint",
    "primaryKey": "entityId"
  },
  "deactivate-tool-endpoint": {
    "objectType": "McpToolEndpoint",
    "primaryKey": "entityId"
  },
  "promote-backend-service": {
    "objectType": "BackendService",
    "primaryKey": "entityId"
  },
  "deploy-gateway-version": {
    "objectType": "GatewayDeployment",
    "primaryKey": "entityId"
  },
  "flag-errored-message": {
    "objectType": "McpMessage",
    "primaryKey": "entityId"
  },
  "terminate-agent-session": {
    "objectType": "AgentSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
