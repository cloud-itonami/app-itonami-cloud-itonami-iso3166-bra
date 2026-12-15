import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runMarketEntrySimulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crossBorderFrictionScore: {
      displayName: 'CrossBorderFrictionScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    outcomeProbability: {
      displayName: 'OutcomeProbability';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scenarioId: {
      displayName: 'ScenarioId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scenarioName: {
      displayName: 'ScenarioName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    simulatedEntities: {
      displayName: 'SimulatedEntities';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Execute a market-entry simulation scenario and compute the outcome probability and cross-border friction score.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crossBorderFrictionScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outcomeProbability: ActionParam.PrimitiveType<'double'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scenarioId: ActionParam.PrimitiveType<'string'>;

    readonly scenarioName: ActionParam.PrimitiveType<'string'>;

    readonly simulatedEntities: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a market-entry simulation scenario and compute the outcome probability and cross-border friction score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runMarketEntrySimulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runMarketEntrySimulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a market-entry simulation scenario and compute the outcome probability and cross-border friction score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [crossBorderFrictionScore]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} outcomeProbability
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"string">} scenarioId
 * @param {ActionParam.PrimitiveType<"string">} scenarioName
 * @param {ActionParam.PrimitiveType<"integer">} simulatedEntities
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runMarketEntrySimulation extends ActionDefinition<runMarketEntrySimulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runMarketEntrySimulation';
    description: 'Execute a market-entry simulation scenario and compute the outcome probability and cross-border friction score.';
    displayName: 'Run Market-Entry Simulation';
    modifiedEntities: {
      MarketEntrySimScenario: {
        created: true;
        modified: false;
      };
    };
    parameters: runMarketEntrySimulation.ParamsDefinition;
    rid: 'ri.action.run-market-entry-simulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-market-entry-simulation';

    signatures: runMarketEntrySimulation.Signatures;
  };
  apiName: 'runMarketEntrySimulation';
  type: 'action';
  unsanitizedApiName: 'run-market-entry-simulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runMarketEntrySimulation: runMarketEntrySimulation = {
  apiName: 'runMarketEntrySimulation',
  type: 'action',
  unsanitizedApiName: 'run-market-entry-simulation',
  osdkMetadata: $osdkMetadata,
};
