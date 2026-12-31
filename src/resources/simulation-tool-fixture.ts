// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class SimulationToolFixture extends APIResource {
  /**
   * Create-or-replace by scope: one fixture per (tool, argument match) for every
   * test, plus one per (tool, argument match) for a flow variant, for a flow, and
   * for an agent whose device brings the tool. Setting the same scope twice replaces
   * the response, so CI can apply fixtures idempotently. During Roark test calls the
   * tool answers with the fixture verbatim instead of generating a response; real
   * callers are never affected. The narrower scope is tried first: variant, flow,
   * agent, then the tool itself, and within a scope the fixture whose
   * `argumentMatch` names the most arguments wins. With `responses`, the fixture
   * answers its calls within one simulation in order. With an `outcome` other than
   * ANSWERS the tool fails, says nothing in time, or cannot be reached. An agent
   * hosted on Roark uses the fixtures of a tool that is mocked in tests (`inTests`
   * on the tool).
   *
   * @example
   * ```ts
   * const simulationToolFixture =
   *   await client.simulationToolFixture.create({
   *     toolName: 'lookup_availability',
   *   });
   * ```
   */
  create(
    body: SimulationToolFixtureCreateParams,
    options?: RequestOptions,
  ): APIPromise<SimulationToolFixtureCreateResponse> {
    return this._client.post('/v1/simulation/tool-fixture', { body, ...options });
  }

  /**
   * Change the response, the answers in order, the outcome and its message, the
   * description, or the enabled state of an existing fixture.
   *
   * @example
   * ```ts
   * const simulationToolFixture =
   *   await client.simulationToolFixture.update(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  update(
    fixtureID: string,
    body: SimulationToolFixtureUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SimulationToolFixtureUpdateResponse> {
    return this._client.put(path`/v1/simulation/tool-fixture/${fixtureID}`, { body, ...options });
  }

  /**
   * All deterministic tool responses configured for this project, optionally
   * filtered by tool.
   *
   * @example
   * ```ts
   * const simulationToolFixtures =
   *   await client.simulationToolFixture.list();
   * ```
   */
  list(
    query: SimulationToolFixtureListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SimulationToolFixtureListResponse> {
    return this._client.get('/v1/simulation/tool-fixture', { query, ...options });
  }

  /**
   * The tool goes back to its other fixtures in test calls. With none left, an agent
   * you host gets scenario-aware generated responses, and a mocked tool of an agent
   * hosted on Roark answers 'Done.'.
   *
   * @example
   * ```ts
   * const simulationToolFixture =
   *   await client.simulationToolFixture.delete(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  delete(fixtureID: string, options?: RequestOptions): APIPromise<SimulationToolFixtureDeleteResponse> {
    return this._client.delete(path`/v1/simulation/tool-fixture/${fixtureID}`, options);
  }
}

export interface SimulationToolFixtureCreateResponse {
  /**
   * A deterministic tool response for Roark test calls: where the scenario-aware
   * model makes mocked tools plausible, a fixture makes one exact, so a simulation
   * can force the branch under test. Never applies to real callers.
   */
  data: SimulationToolFixtureCreateResponse.Data;
}

export namespace SimulationToolFixtureCreateResponse {
  /**
   * A deterministic tool response for Roark test calls: where the scenario-aware
   * model makes mocked tools plausible, a fixture makes one exact, so a simulation
   * can force the branch under test. Never applies to real callers.
   */
  export interface Data {
    id: string;

    /**
     * The agent whose device brings the tool. Null when it is not for one agent. A
     * fixture with no variant, flow or agent is the tool's own, and answers in every
     * test.
     */
    agentId: string | null;

    /**
     * Argument values a tool call must carry, by argument name (a dotted path such as
     * `address.postcode` reaches into nested objects). Values compare as text,
     * ignoring case and spacing, so `4417` matches `"4417"`. Extra arguments never
     * matter. Empty matches any call. At most 20 arguments and 1 KB as JSON.
     */
    argumentMatch: { [key: string]: string | number | boolean | null };

    /**
     * ISO 8601.
     */
    createdAt: string;

    /**
     * The flow this fixture is for, in every variant of it. Null when it is not for
     * one flow.
     */
    customerFlowId: string | null;

    /**
     * The flow variant this fixture is pinned to. Null when it is not for one variant.
     */
    customerFlowVariantId: string | null;

    /**
     * Why this fixture exists.
     */
    description: string | null;

    enabled: boolean;

    /**
     * Why the tool failed, as the agent is told. Only with the outcome FAILS.
     */
    message: string | null;

    /**
     * What the tool does with a call: `ANSWERS` gives the response, `FAILS` says that
     * it failed, with `message`, `NO_ANSWER` says nothing until its time is up, and
     * `NOT_CONNECTED` cannot be reached.
     */
    outcome: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

    /**
     * Answers for the fixture's 1st, 2nd, ... call within one simulation, in order.
     * Null when `response` answers every call.
     */
    responses: Array<unknown> | null;

    toolName: string;

    /**
     * ISO 8601.
     */
    updatedAt: string;

    /**
     * The exact JSON the tool returns during Roark test calls: on every call, or after
     * `responses` is used up.
     */
    response?: unknown;
  }
}

export interface SimulationToolFixtureUpdateResponse {
  /**
   * A deterministic tool response for Roark test calls: where the scenario-aware
   * model makes mocked tools plausible, a fixture makes one exact, so a simulation
   * can force the branch under test. Never applies to real callers.
   */
  data: SimulationToolFixtureUpdateResponse.Data;
}

export namespace SimulationToolFixtureUpdateResponse {
  /**
   * A deterministic tool response for Roark test calls: where the scenario-aware
   * model makes mocked tools plausible, a fixture makes one exact, so a simulation
   * can force the branch under test. Never applies to real callers.
   */
  export interface Data {
    id: string;

    /**
     * The agent whose device brings the tool. Null when it is not for one agent. A
     * fixture with no variant, flow or agent is the tool's own, and answers in every
     * test.
     */
    agentId: string | null;

    /**
     * Argument values a tool call must carry, by argument name (a dotted path such as
     * `address.postcode` reaches into nested objects). Values compare as text,
     * ignoring case and spacing, so `4417` matches `"4417"`. Extra arguments never
     * matter. Empty matches any call. At most 20 arguments and 1 KB as JSON.
     */
    argumentMatch: { [key: string]: string | number | boolean | null };

    /**
     * ISO 8601.
     */
    createdAt: string;

    /**
     * The flow this fixture is for, in every variant of it. Null when it is not for
     * one flow.
     */
    customerFlowId: string | null;

    /**
     * The flow variant this fixture is pinned to. Null when it is not for one variant.
     */
    customerFlowVariantId: string | null;

    /**
     * Why this fixture exists.
     */
    description: string | null;

    enabled: boolean;

    /**
     * Why the tool failed, as the agent is told. Only with the outcome FAILS.
     */
    message: string | null;

    /**
     * What the tool does with a call: `ANSWERS` gives the response, `FAILS` says that
     * it failed, with `message`, `NO_ANSWER` says nothing until its time is up, and
     * `NOT_CONNECTED` cannot be reached.
     */
    outcome: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

    /**
     * Answers for the fixture's 1st, 2nd, ... call within one simulation, in order.
     * Null when `response` answers every call.
     */
    responses: Array<unknown> | null;

    toolName: string;

    /**
     * ISO 8601.
     */
    updatedAt: string;

    /**
     * The exact JSON the tool returns during Roark test calls: on every call, or after
     * `responses` is used up.
     */
    response?: unknown;
  }
}

export interface SimulationToolFixtureListResponse {
  data: Array<SimulationToolFixtureListResponse.Data>;
}

export namespace SimulationToolFixtureListResponse {
  /**
   * A deterministic tool response for Roark test calls: where the scenario-aware
   * model makes mocked tools plausible, a fixture makes one exact, so a simulation
   * can force the branch under test. Never applies to real callers.
   */
  export interface Data {
    id: string;

    /**
     * The agent whose device brings the tool. Null when it is not for one agent. A
     * fixture with no variant, flow or agent is the tool's own, and answers in every
     * test.
     */
    agentId: string | null;

    /**
     * Argument values a tool call must carry, by argument name (a dotted path such as
     * `address.postcode` reaches into nested objects). Values compare as text,
     * ignoring case and spacing, so `4417` matches `"4417"`. Extra arguments never
     * matter. Empty matches any call. At most 20 arguments and 1 KB as JSON.
     */
    argumentMatch: { [key: string]: string | number | boolean | null };

    /**
     * ISO 8601.
     */
    createdAt: string;

    /**
     * The flow this fixture is for, in every variant of it. Null when it is not for
     * one flow.
     */
    customerFlowId: string | null;

    /**
     * The flow variant this fixture is pinned to. Null when it is not for one variant.
     */
    customerFlowVariantId: string | null;

    /**
     * Why this fixture exists.
     */
    description: string | null;

    enabled: boolean;

    /**
     * Why the tool failed, as the agent is told. Only with the outcome FAILS.
     */
    message: string | null;

    /**
     * What the tool does with a call: `ANSWERS` gives the response, `FAILS` says that
     * it failed, with `message`, `NO_ANSWER` says nothing until its time is up, and
     * `NOT_CONNECTED` cannot be reached.
     */
    outcome: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

    /**
     * Answers for the fixture's 1st, 2nd, ... call within one simulation, in order.
     * Null when `response` answers every call.
     */
    responses: Array<unknown> | null;

    toolName: string;

    /**
     * ISO 8601.
     */
    updatedAt: string;

    /**
     * The exact JSON the tool returns during Roark test calls: on every call, or after
     * `responses` is used up.
     */
    response?: unknown;
  }
}

export interface SimulationToolFixtureDeleteResponse {
  data: SimulationToolFixtureDeleteResponse.Data;
}

export namespace SimulationToolFixtureDeleteResponse {
  export interface Data {
    deleted: boolean;
  }
}

export interface SimulationToolFixtureCreateParams {
  /**
   * The tool this fixture answers for.
   */
  toolName: string;

  /**
   * Answer for a tool the device of this agent brings (see
   * `/v1/agent/{agentId}/device-tool-list`). `toolName` is the name the device
   * sends.
   */
  agentId?: string;

  /**
   * Answer only calls carrying these argument values. Part of the fixture identity:
   * one tool can have a fixture per match, and the one naming the most arguments
   * wins. Omit to answer any call.
   */
  argumentMatch?: { [key: string]: string | number | boolean | null };

  /**
   * Answer in every variant of one flow. An agent hosted on Roark never really calls
   * a tool the flow has an answer for, whatever the tool does in other tests.
   */
  customerFlowId?: string;

  /**
   * Pin the fixture to one flow variant (scenario). Set at most one of
   * `customerFlowVariantId`, `customerFlowId` and `agentId`; with none of them it
   * answers in every test. The narrower one is tried first: variant, flow, agent,
   * then the tool itself.
   */
  customerFlowVariantId?: string;

  /**
   * Why this fixture exists.
   */
  description?: string;

  /**
   * Defaults to true.
   */
  enabled?: boolean;

  /**
   * Why the tool failed, as the agent is told. Only with the outcome FAILS.
   */
  message?: string;

  /**
   * Defaults to ANSWERS.
   */
  outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

  /**
   * The exact JSON to return: on every call, or after `responses` is used up.
   * Defaults to the last of `responses`. One of the two is required, unless
   * `outcome` is something other than ANSWERS: then neither is allowed.
   */
  response?: unknown;

  /**
   * Answers for the fixture's 1st, 2nd, ... call within one simulation, in order, to
   * test a retry or a changed state (no slot, then a slot). Calls answered this way
   * are never treated as retries.
   */
  responses?: Array<unknown>;
}

export interface SimulationToolFixtureUpdateParams {
  description?: string | null;

  enabled?: boolean;

  /**
   * Why the tool failed, as the agent is told. Only with the outcome FAILS.
   */
  message?: string | null;

  /**
   * Anything other than ANSWERS removes the response and the answers in order. Going
   * back to ANSWERS needs a `response` or `responses`.
   */
  outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

  response?: unknown;

  /**
   * Answers in order; null removes them so `response` answers every call.
   */
  responses?: Array<unknown> | null;
}

export interface SimulationToolFixtureListParams {
  /**
   * Only fixtures for this tool.
   */
  toolName?: string;
}

export declare namespace SimulationToolFixture {
  export {
    type SimulationToolFixtureCreateResponse as SimulationToolFixtureCreateResponse,
    type SimulationToolFixtureUpdateResponse as SimulationToolFixtureUpdateResponse,
    type SimulationToolFixtureListResponse as SimulationToolFixtureListResponse,
    type SimulationToolFixtureDeleteResponse as SimulationToolFixtureDeleteResponse,
    type SimulationToolFixtureCreateParams as SimulationToolFixtureCreateParams,
    type SimulationToolFixtureUpdateParams as SimulationToolFixtureUpdateParams,
    type SimulationToolFixtureListParams as SimulationToolFixtureListParams,
  };
}
