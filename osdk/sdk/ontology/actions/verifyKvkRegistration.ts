import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyKvkRegistration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    kvkNumber: {
      displayName: 'KvkNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    legalForm: {
      displayName: 'LegalForm';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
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
   * Verify a KVK registration record against official Dutch Chamber of Commerce records and update the isVerified flag.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly kvkNumber: ActionParam.PrimitiveType<'string'>;

    readonly legalForm?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify a KVK registration record against official Dutch Chamber of Commerce records and update the isVerified flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyKvkRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyKvkRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify a KVK registration record against official Dutch Chamber of Commerce records and update the isVerified flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"string">} kvkNumber
 * @param {ActionParam.PrimitiveType<"string">} [legalForm]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} [registrationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyKvkRegistration extends ActionDefinition<verifyKvkRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyKvkRegistration';
    description: 'Verify a KVK registration record against official Dutch Chamber of Commerce records and update the isVerified flag.';
    displayName: 'Verify KVK Registration';
    modifiedEntities: {
      KvkRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyKvkRegistration.ParamsDefinition;
    rid: 'ri.action.verify-kvk-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-kvk-registration';

    signatures: verifyKvkRegistration.Signatures;
  };
  apiName: 'verifyKvkRegistration';
  type: 'action';
  unsanitizedApiName: 'verify-kvk-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyKvkRegistration: verifyKvkRegistration = {
  apiName: 'verifyKvkRegistration',
  type: 'action',
  unsanitizedApiName: 'verify-kvk-registration',
  osdkMetadata: $osdkMetadata,
};
