export const REPO_FULL_NAME = "network-awai/app-agentgateway" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-agentgateway-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.agentgatewaymcp" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppAgentgateway" as const;
export const ONTOLOGY_DISPLAY_NAME = "Agent Gateway MCP Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the application-level MCP router that bridges AI agents to etzhayyim ecosystem tools via AT Protocol XRPC and JSON-RPC 2.0." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/agent-gateway-mcp-osdk/1" as const;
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
  "XrpcRequest": "entityId",
  "BackendService": "entityId",
  "GatewayDeployment": "entityId",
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
  "terminate-agent-session": {
    "objectType": "AgentSession",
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
