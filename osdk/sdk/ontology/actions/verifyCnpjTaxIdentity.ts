import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCnpjTaxIdentity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cnpj: {
      displayName: 'Cnpj';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cnpjVerified: {
      displayName: 'CnpjVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    razaoSocial: {
      displayName: 'RazaoSocial';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    smePreferentialEligible: {
      displayName: 'SmePreferentialEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Verify the CNPJ of a registered entity against Receita Federal records and update the cnpjVerified flag.
   */
  export interface Params {
    readonly cnpj: ActionParam.PrimitiveType<'string'>;

    readonly cnpjVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly razaoSocial: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly smePreferentialEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify the CNPJ of a registered entity against Receita Federal records and update the cnpjVerified flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCnpjTaxIdentity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCnpjTaxIdentity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify the CNPJ of a registered entity against Receita Federal records and update the cnpjVerified flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cnpj
 * @param {ActionParam.PrimitiveType<"boolean">} [cnpjVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"string">} razaoSocial
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"boolean">} [smePreferentialEligible]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyCnpjTaxIdentity extends ActionDefinition<verifyCnpjTaxIdentity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCnpjTaxIdentity';
    description: 'Verify the CNPJ of a registered entity against Receita Federal records and update the cnpjVerified flag.';
    displayName: 'Verify CNPJ Tax Identity';
    modifiedEntities: {
      RegisteredEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCnpjTaxIdentity.ParamsDefinition;
    rid: 'ri.action.verify-cnpj-tax-identity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-cnpj-tax-identity';

    signatures: verifyCnpjTaxIdentity.Signatures;
  };
  apiName: 'verifyCnpjTaxIdentity';
  type: 'action';
  unsanitizedApiName: 'verify-cnpj-tax-identity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCnpjTaxIdentity: verifyCnpjTaxIdentity = {
  apiName: 'verifyCnpjTaxIdentity',
  type: 'action',
  unsanitizedApiName: 'verify-cnpj-tax-identity',
  osdkMetadata: $osdkMetadata,
};
