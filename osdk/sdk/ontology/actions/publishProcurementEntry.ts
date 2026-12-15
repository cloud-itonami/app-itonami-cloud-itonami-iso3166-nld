import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishProcurementEntry {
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
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isCrossBorder: {
      displayName: 'IsCrossBorder';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registryStatus: {
      displayName: 'RegistryStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tenderReference: {
      displayName: 'TenderReference';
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
   * Publish a new procurement registry entry with tender reference, estimated value, and publication date.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCrossBorder?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registryStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly tenderReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish a new procurement registry entry with tender reference, estimated value, and publication date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishProcurementEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishProcurementEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish a new procurement registry entry with tender reference, estimated value, and publication date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCrossBorder]
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"string">} [registryStatus]
 * @param {ActionParam.PrimitiveType<"string">} tenderReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishProcurementEntry extends ActionDefinition<publishProcurementEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishProcurementEntry';
    description: 'Publish a new procurement registry entry with tender reference, estimated value, and publication date.';
    displayName: 'Publish Procurement Registry Entry';
    modifiedEntities: {
      ProcurementRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: publishProcurementEntry.ParamsDefinition;
    rid: 'ri.action.publish-procurement-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-procurement-entry';

    signatures: publishProcurementEntry.Signatures;
  };
  apiName: 'publishProcurementEntry';
  type: 'action';
  unsanitizedApiName: 'publish-procurement-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishProcurementEntry: publishProcurementEntry = {
  apiName: 'publishProcurementEntry',
  type: 'action',
  unsanitizedApiName: 'publish-procurement-entry',
  osdkMetadata: $osdkMetadata,
};
