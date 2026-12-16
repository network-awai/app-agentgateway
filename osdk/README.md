<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-agentgateway — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-agentgateway-v1`
- **Display Name**: Agent Gateway MCP Router Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `agentGatewayMcpRouterToRepositoryAnchor` -> `gov.RepositoryAnchor`, `agentGatewayMcpRouterToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `McpToolEndpoint` (PK: `entityId`) — A registered MCP tool endpoint discoverable by AI agents through the gateway's tools/list interface.
- `AgentSession` (PK: `entityId`) — An active session representing an AI agent's connection to the gateway for tool discovery and invocation.
- `BackendService` (PK: `entityId`) — A downstream service that provides tool implementations and is eligible for promotion to active routing.
- `GatewayDeployment` (PK: `entityId`) — A versioned deployment artifact of the agent gateway worker, tracking release lifecycle and provenance.
- `XrpcRequest` (PK: `entityId`) — An individual AT Protocol XRPC request processed by the gateway, representing the transport layer for MCP operations.
- `McpMessage` (PK: `entityId`) — A JSON-RPC 2.0 message exchanged over the MCP protocol, representing individual tool calls, tool listings, or protocol handshakes.
