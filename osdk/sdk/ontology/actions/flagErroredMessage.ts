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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    direction: {
      displayName: 'Direction';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isError: {
      displayName: 'IsError';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    messageType: {
      displayName: 'MessageType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    payloadSizeBytes: {
      displayName: 'PayloadSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sentAt: {
      displayName: 'SentAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Flag an MCP message as an error for diagnostic review and potential retry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly direction: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isError?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly messageType: ActionParam.PrimitiveType<'string'>;

    readonly payloadSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly sentAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag an MCP message as an error for diagnostic review and potential retry.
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
 * Flag an MCP message as an error for diagnostic review and potential retry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} direction
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isError]
 * @param {ActionParam.PrimitiveType<"string">} messageType
 * @param {ActionParam.PrimitiveType<"integer">} payloadSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [sentAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagErroredMessage extends ActionDefinition<flagErroredMessage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagErroredMessage';
    description: 'Flag an MCP message as an error for diagnostic review and potential retry.';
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
