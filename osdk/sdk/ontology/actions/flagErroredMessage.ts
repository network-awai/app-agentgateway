import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagErroredMessage {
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
    errorCode: {
      displayName: 'ErrorCode';
      multiplicity: false;
      nullable: true;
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
    isErrored: {
      displayName: 'IsErrored';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    messageType: {
      displayName: 'MessageType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    payloadSizeBytes: {
      displayName: 'PayloadSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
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
    routedToServiceId: {
      displayName: 'RoutedToServiceId';
      multiplicity: false;
      nullable: true;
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
   * Flags an MCP message as errored, recording the error code and triggering diagnostic review.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly errorCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isErrored: ActionParam.PrimitiveType<'boolean'>;

    readonly messageType: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly payloadSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly receivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly routedToServiceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags an MCP message as errored, recording the error code and triggering diagnostic review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagErroredMessage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagErroredMessage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags an MCP message as errored, recording the error code and triggering diagnostic review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [errorCode]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isErrored
 * @param {ActionParam.PrimitiveType<"string">} messageType
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} payloadSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [routedToServiceId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagErroredMessage extends ActionDefinition<flagErroredMessage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagErroredMessage';
    description: 'Flags an MCP message as errored, recording the error code and triggering diagnostic review.';
    displayName: 'Flag Errored Message';
    modifiedEntities: {
      McpMessage: {
        created: true;
        modified: false;
      };
    };
    parameters: flagErroredMessage.ParamsDefinition;
    rid: 'ri.action.flag-errored-message';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-errored-message';

    signatures: flagErroredMessage.Signatures;
  };
  apiName: 'flagErroredMessage';
  type: 'action';
  unsanitizedApiName: 'flag-errored-message';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagErroredMessage: flagErroredMessage = {
  apiName: 'flagErroredMessage',
  type: 'action',
  unsanitizedApiName: 'flag-errored-message',
  osdkMetadata: $osdkMetadata,
};
