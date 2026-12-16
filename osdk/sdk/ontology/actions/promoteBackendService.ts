import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteBackendService {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    healthCheckUrl: {
      displayName: 'HealthCheckUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isPromoted: {
      displayName: 'IsPromoted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    promotedAt: {
      displayName: 'PromotedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    responseTimeMs: {
      displayName: 'ResponseTimeMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    serviceName: {
      displayName: 'ServiceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceUrl: {
      displayName: 'ServiceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Promotes a backend service to active routing status, enabling it to receive MCP tool call requests from the gateway.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly healthCheckUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly isPromoted: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly promotedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly responseTimeMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly serviceName: ActionParam.PrimitiveType<'string'>;

    readonly serviceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a backend service to active routing status, enabling it to receive MCP tool call requests from the gateway.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteBackendService.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteBackendService.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a backend service to active routing status, enabling it to receive MCP tool call requests from the gateway.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [healthCheckUrl]
 * @param {ActionParam.PrimitiveType<"boolean">} isPromoted
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [promotedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [responseTimeMs]
 * @param {ActionParam.PrimitiveType<"string">} serviceName
 * @param {ActionParam.PrimitiveType<"string">} serviceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteBackendService extends ActionDefinition<promoteBackendService.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteBackendService';
    description: 'Promotes a backend service to active routing status, enabling it to receive MCP tool call requests from the gateway.';
    displayName: 'Promote Backend Service';
    modifiedEntities: {
      BackendService: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteBackendService.ParamsDefinition;
    rid: 'ri.action.promote-backend-service';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-backend-service';

    signatures: promoteBackendService.Signatures;
  };
  apiName: 'promoteBackendService';
  type: 'action';
  unsanitizedApiName: 'promote-backend-service';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteBackendService: promoteBackendService = {
  apiName: 'promoteBackendService',
  type: 'action',
  unsanitizedApiName: 'promote-backend-service',
  osdkMetadata: $osdkMetadata,
};
