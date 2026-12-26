// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Agent extends APIResource {
  /**
   * Creates a new agent for the authenticated project. Roark sets up its tests only
   * when `setUpTests` is true, in the background and with no calls to it: follow it
   * with `GET /v1/simulation/generations/resources?agentIds={agentId}`.
   *
   * @example
   * ```ts
   * const agent = await client.agent.create({ name: 'x' });
   * ```
   */
  create(body: AgentCreateParams, options?: RequestOptions): APIPromise<AgentCreateResponse> {
    return this._client.post('/v1/agent', { body, ...options });
  }

  /**
   * Updates an existing agent by its ID. Fields left out keep their values,
   * `autoimprove` included.
   *
   * @example
   * ```ts
   * const agent = await client.agent.update('agentId');
   * ```
   */
  update(
    agentID: string,
    body: AgentUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentUpdateResponse> {
    return this._client.put(path`/v1/agent/${agentID}`, { body, ...options });
  }

  /**
   * Returns a paginated list of agents for the authenticated project.
   *
   * @example
   * ```ts
   * const agents = await client.agent.list();
   * ```
   */
  list(
    query: AgentListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentListResponse> {
    return this._client.get('/v1/agent', { query, ...options });
  }

  /**
   * Creates a new Roark-hosted agent from a one-line job description. Roark authors
   * the system prompt and hosts the config, so the agent is live and self-improvable
   * from creation. Its tests are then set up in the background unless
   * `skipTestSetup` is true: follow it with
   * `GET /v1/simulation/generations/resources?agentIds={agentId}`. The setup places
   * no calls to the agent; to explore it with calls, request a resource generation
   * with explore enabled.
   *
   * @example
   * ```ts
   * const response = await client.agent.build({
   *   jobDescription: 'x',
   *   name: 'x',
   * });
   * ```
   */
  build(body: AgentBuildParams, options?: RequestOptions): APIPromise<AgentBuildResponse> {
    return this._client.post('/v1/agent/build', { body, ...options });
  }

  /**
   * Returns a specific agent by its ID.
   *
   * @example
   * ```ts
   * const response = await client.agent.getByID('agentId');
   * ```
   */
  getByID(agentID: string, options?: RequestOptions): APIPromise<AgentGetByIDResponse> {
    return this._client.get(path`/v1/agent/${agentID}`, options);
  }
}

export interface AgentCreateResponse {
  data: AgentCreateResponse.Data;
}

export namespace AgentCreateResponse {
  export interface Data {
    /**
     * Unique identifier of the agent
     */
    id: string;

    /**
     * What Roarky may change on the agent, and how far it takes a fix by itself.
     */
    autoimprove: Data.Autoimprove;

    /**
     * What the agent handles. Null until it has been said.
     */
    capabilities: Array<
      | 'APPOINTMENT_BOOKING'
      | 'FAQ'
      | 'IDENTITY_VERIFICATION'
      | 'ACCOUNT_MANAGEMENT'
      | 'BILLING_AND_PAYMENTS'
      | 'ORDER_MANAGEMENT'
      | 'TROUBLESHOOTING'
      | 'CALL_ROUTING'
      | 'LEAD_QUALIFICATION'
      | 'COLLECTIONS'
      | 'OUTBOUND_CALLING'
    > | null;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Custom identifier for the agent
     */
    customId: string | null;

    /**
     * Description of the agent
     */
    description: string | null;

    /**
     * The industry the agent serves
     */
    industry:
      | 'HEALTHCARE'
      | 'FINANCIAL_SERVICES'
      | 'INSURANCE'
      | 'DEBT_COLLECTION'
      | 'RETAIL'
      | 'TRAVEL_AND_HOSPITALITY'
      | 'TELECOMMUNICATIONS'
      | 'TECHNOLOGY'
      | 'PUBLIC_SECTOR'
      | 'UTILITIES'
      | 'LOGISTICS'
      | 'AUTOMOTIVE'
      | 'HOME_SERVICES'
      | 'RESTAURANTS'
      | 'EDUCATION'
      | 'RECRUITING_AND_STAFFING'
      | 'OTHER'
      | null;

    /**
     * The industry in the customer's own words, when none of the listed ones fits
     * (industry OTHER)
     */
    industryDescription: string | null;

    /**
     * Name of the agent
     */
    name: string;

    /**
     * The agent's Autoimprove suite: the run plan holding the test of each approved
     * fix, at most 10 cases. Roark keeps it, so updating or deleting it returns 409
     * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
     * `planId`, or copy it into a plan you can change. Null until a fix on the agent
     * is approved.
     */
    savedTestsPlanId: string | null;

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    /**
     * The business's website, which simulation setup reads
     */
    websiteUrl: string | null;
  }

  export namespace Data {
    /**
     * What Roarky may change on the agent, and how far it takes a fix by itself.
     */
    export interface Autoimprove {
      /**
       * What Roarky does by itself when it finds a serious issue with the agent.
       * FIX_AND_GO_LIVE: Roarky starts fixes on serious issues by itself and puts a
       * small prompt change live, tested first unless autopilotGoLive says otherwise;
       * PREPARE: Roarky starts, writes and tests fixes by itself, and each waits for
       * someone to apply it; OFF: no fix starts by itself, and starting one yourself
       * still works. Only small prompt changes to an agent built on Roark, and not
       * managed in config, ever go live by themselves. Read: what applies to the agent,
       * its own setting or else its project's default.
       */
      autopilot: 'FIX_AND_GO_LIVE' | 'PREPARE' | 'OFF';

      /**
       * How a fix that Roarky starts by itself on the agent goes live, while autopilot
       * is FIX_AND_GO_LIVE. TEST_THEN_DEPLOY: the fix is tested, and goes live by itself
       * when it passes; DEPLOY_THEN_TEST: the fix goes live as soon as it is written and
       * is tested on the live agent, and Roarky rolls it back if the test fails;
       * DEPLOY_SKIP_TESTS: the fix goes live as soon as it is written, with no test of
       * its own and no test conversations used. It covers small prompt changes; any
       * other fix is tested and waits for someone to apply it. With any other autopilot
       * the choice is kept and changes nothing. `goLive` is the same choice for the
       * fixes a person starts. Null while nobody has chosen: the fix is tested first, as
       * with TEST_THEN_DEPLOY.
       */
      autopilotGoLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * How a fix that a person starts on the agent goes live. TEST_THEN_DEPLOY: the fix
       * is tested, and goes live by itself when it passes; DEPLOY_THEN_TEST: the fix
       * goes live as soon as it is written and is tested on the live agent, and Roarky
       * rolls it back if the test fails; DEPLOY_SKIP_TESTS: the fix goes live as soon as
       * it is written, with no test of its own and no test conversations used. It covers
       * small prompt changes to an agent built on Roark and not managed in config; any
       * other fix waits for someone to apply it. A fix started with an API key always
       * waits. Null while nobody has chosen: the fix waits for someone to apply it.
       */
      goLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * The parts of the agent that only you change. Roarky leaves them alone when it
       * improves the agent by itself, and still changes them when a person asks it to.
       * Every other part Roarky may change. PROMPT: the instructions the agent and its
       * sub-agents follow; CALL_SETTINGS: how a conversation starts and ends: the first
       * message, end phrases and timeouts; TRANSCRIBER: the transcriber that hears the
       * caller, with its key terms; LLM_MODEL: the language model, with its temperature
       * and token limit; VOICE: the voice the agent speaks in, with its speed and
       * stability; LANGUAGE: the language the agent listens and speaks in; TURN_TAKING:
       * when the agent replies and whether callers can interrupt; SUB_AGENTS: the
       * sub-agents the agent hands a conversation to, and when; TOOLS: the tools the
       * agent can use during a conversation; OTHER: any other setting of an agent Roark
       * connects to. Read: the agent's own setting, else the project's default. Empty
       * when Roarky may change everything, the default.
       */
      locked: Array<
        | 'PROMPT'
        | 'CALL_SETTINGS'
        | 'TRANSCRIBER'
        | 'LLM_MODEL'
        | 'VOICE'
        | 'LANGUAGE'
        | 'TURN_TAKING'
        | 'SUB_AGENTS'
        | 'TOOLS'
        | 'OTHER'
      >;
    }
  }
}

export interface AgentUpdateResponse {
  data: AgentUpdateResponse.Data;
}

export namespace AgentUpdateResponse {
  export interface Data {
    /**
     * Unique identifier of the agent
     */
    id: string;

    /**
     * What Roarky may change on the agent, and how far it takes a fix by itself.
     */
    autoimprove: Data.Autoimprove;

    /**
     * What the agent handles. Null until it has been said.
     */
    capabilities: Array<
      | 'APPOINTMENT_BOOKING'
      | 'FAQ'
      | 'IDENTITY_VERIFICATION'
      | 'ACCOUNT_MANAGEMENT'
      | 'BILLING_AND_PAYMENTS'
      | 'ORDER_MANAGEMENT'
      | 'TROUBLESHOOTING'
      | 'CALL_ROUTING'
      | 'LEAD_QUALIFICATION'
      | 'COLLECTIONS'
      | 'OUTBOUND_CALLING'
    > | null;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Custom identifier for the agent
     */
    customId: string | null;

    /**
     * Description of the agent
     */
    description: string | null;

    /**
     * The industry the agent serves
     */
    industry:
      | 'HEALTHCARE'
      | 'FINANCIAL_SERVICES'
      | 'INSURANCE'
      | 'DEBT_COLLECTION'
      | 'RETAIL'
      | 'TRAVEL_AND_HOSPITALITY'
      | 'TELECOMMUNICATIONS'
      | 'TECHNOLOGY'
      | 'PUBLIC_SECTOR'
      | 'UTILITIES'
      | 'LOGISTICS'
      | 'AUTOMOTIVE'
      | 'HOME_SERVICES'
      | 'RESTAURANTS'
      | 'EDUCATION'
      | 'RECRUITING_AND_STAFFING'
      | 'OTHER'
      | null;

    /**
     * The industry in the customer's own words, when none of the listed ones fits
     * (industry OTHER)
     */
    industryDescription: string | null;

    /**
     * Name of the agent
     */
    name: string;

    /**
     * The agent's Autoimprove suite: the run plan holding the test of each approved
     * fix, at most 10 cases. Roark keeps it, so updating or deleting it returns 409
     * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
     * `planId`, or copy it into a plan you can change. Null until a fix on the agent
     * is approved.
     */
    savedTestsPlanId: string | null;

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    /**
     * The business's website, which simulation setup reads
     */
    websiteUrl: string | null;
  }

  export namespace Data {
    /**
     * What Roarky may change on the agent, and how far it takes a fix by itself.
     */
    export interface Autoimprove {
      /**
       * What Roarky does by itself when it finds a serious issue with the agent.
       * FIX_AND_GO_LIVE: Roarky starts fixes on serious issues by itself and puts a
       * small prompt change live, tested first unless autopilotGoLive says otherwise;
       * PREPARE: Roarky starts, writes and tests fixes by itself, and each waits for
       * someone to apply it; OFF: no fix starts by itself, and starting one yourself
       * still works. Only small prompt changes to an agent built on Roark, and not
       * managed in config, ever go live by themselves. Read: what applies to the agent,
       * its own setting or else its project's default.
       */
      autopilot: 'FIX_AND_GO_LIVE' | 'PREPARE' | 'OFF';

      /**
       * How a fix that Roarky starts by itself on the agent goes live, while autopilot
       * is FIX_AND_GO_LIVE. TEST_THEN_DEPLOY: the fix is tested, and goes live by itself
       * when it passes; DEPLOY_THEN_TEST: the fix goes live as soon as it is written and
       * is tested on the live agent, and Roarky rolls it back if the test fails;
       * DEPLOY_SKIP_TESTS: the fix goes live as soon as it is written, with no test of
       * its own and no test conversations used. It covers small prompt changes; any
       * other fix is tested and waits for someone to apply it. With any other autopilot
       * the choice is kept and changes nothing. `goLive` is the same choice for the
       * fixes a person starts. Null while nobody has chosen: the fix is tested first, as
       * with TEST_THEN_DEPLOY.
       */
      autopilotGoLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * How a fix that a person starts on the agent goes live. TEST_THEN_DEPLOY: the fix
       * is tested, and goes live by itself when it passes; DEPLOY_THEN_TEST: the fix
       * goes live as soon as it is written and is tested on the live agent, and Roarky
       * rolls it back if the test fails; DEPLOY_SKIP_TESTS: the fix goes live as soon as
       * it is written, with no test of its own and no test conversations used. It covers
       * small prompt changes to an agent built on Roark and not managed in config; any
       * other fix waits for someone to apply it. A fix started with an API key always
       * waits. Null while nobody has chosen: the fix waits for someone to apply it.
       */
      goLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * The parts of the agent that only you change. Roarky leaves them alone when it
       * improves the agent by itself, and still changes them when a person asks it to.
       * Every other part Roarky may change. PROMPT: the instructions the agent and its
       * sub-agents follow; CALL_SETTINGS: how a conversation starts and ends: the first
       * message, end phrases and timeouts; TRANSCRIBER: the transcriber that hears the
       * caller, with its key terms; LLM_MODEL: the language model, with its temperature
       * and token limit; VOICE: the voice the agent speaks in, with its speed and
       * stability; LANGUAGE: the language the agent listens and speaks in; TURN_TAKING:
       * when the agent replies and whether callers can interrupt; SUB_AGENTS: the
       * sub-agents the agent hands a conversation to, and when; TOOLS: the tools the
       * agent can use during a conversation; OTHER: any other setting of an agent Roark
       * connects to. Read: the agent's own setting, else the project's default. Empty
       * when Roarky may change everything, the default.
       */
      locked: Array<
        | 'PROMPT'
        | 'CALL_SETTINGS'
        | 'TRANSCRIBER'
        | 'LLM_MODEL'
        | 'VOICE'
        | 'LANGUAGE'
        | 'TURN_TAKING'
        | 'SUB_AGENTS'
        | 'TOOLS'
        | 'OTHER'
      >;
    }
  }
}

export interface AgentListResponse {
  data: Array<AgentListResponse.Data>;

  pagination: AgentListResponse.Pagination;
}

export namespace AgentListResponse {
  export interface Data {
    /**
     * Unique identifier of the agent
     */
    id: string;

    /**
     * What Roarky may change on the agent, and how far it takes a fix by itself.
     */
    autoimprove: Data.Autoimprove;

    /**
     * What the agent handles. Null until it has been said.
     */
    capabilities: Array<
      | 'APPOINTMENT_BOOKING'
      | 'FAQ'
      | 'IDENTITY_VERIFICATION'
      | 'ACCOUNT_MANAGEMENT'
      | 'BILLING_AND_PAYMENTS'
      | 'ORDER_MANAGEMENT'
      | 'TROUBLESHOOTING'
      | 'CALL_ROUTING'
      | 'LEAD_QUALIFICATION'
      | 'COLLECTIONS'
      | 'OUTBOUND_CALLING'
    > | null;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Custom identifier for the agent
     */
    customId: string | null;

    /**
     * Description of the agent
     */
    description: string | null;

    /**
     * The industry the agent serves
     */
    industry:
      | 'HEALTHCARE'
      | 'FINANCIAL_SERVICES'
      | 'INSURANCE'
      | 'DEBT_COLLECTION'
      | 'RETAIL'
      | 'TRAVEL_AND_HOSPITALITY'
      | 'TELECOMMUNICATIONS'
      | 'TECHNOLOGY'
      | 'PUBLIC_SECTOR'
      | 'UTILITIES'
      | 'LOGISTICS'
      | 'AUTOMOTIVE'
      | 'HOME_SERVICES'
      | 'RESTAURANTS'
      | 'EDUCATION'
      | 'RECRUITING_AND_STAFFING'
      | 'OTHER'
      | null;

    /**
     * The industry in the customer's own words, when none of the listed ones fits
     * (industry OTHER)
     */
    industryDescription: string | null;

    /**
     * Name of the agent
     */
    name: string;

    /**
     * The agent's Autoimprove suite: the run plan holding the test of each approved
     * fix, at most 10 cases. Roark keeps it, so updating or deleting it returns 409
     * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
     * `planId`, or copy it into a plan you can change. Null until a fix on the agent
     * is approved.
     */
    savedTestsPlanId: string | null;

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    /**
     * The business's website, which simulation setup reads
     */
    websiteUrl: string | null;
  }

  export namespace Data {
    /**
     * What Roarky may change on the agent, and how far it takes a fix by itself.
     */
    export interface Autoimprove {
      /**
       * What Roarky does by itself when it finds a serious issue with the agent.
       * FIX_AND_GO_LIVE: Roarky starts fixes on serious issues by itself and puts a
       * small prompt change live, tested first unless autopilotGoLive says otherwise;
       * PREPARE: Roarky starts, writes and tests fixes by itself, and each waits for
       * someone to apply it; OFF: no fix starts by itself, and starting one yourself
       * still works. Only small prompt changes to an agent built on Roark, and not
       * managed in config, ever go live by themselves. Read: what applies to the agent,
       * its own setting or else its project's default.
       */
      autopilot: 'FIX_AND_GO_LIVE' | 'PREPARE' | 'OFF';

      /**
       * How a fix that Roarky starts by itself on the agent goes live, while autopilot
       * is FIX_AND_GO_LIVE. TEST_THEN_DEPLOY: the fix is tested, and goes live by itself
       * when it passes; DEPLOY_THEN_TEST: the fix goes live as soon as it is written and
       * is tested on the live agent, and Roarky rolls it back if the test fails;
       * DEPLOY_SKIP_TESTS: the fix goes live as soon as it is written, with no test of
       * its own and no test conversations used. It covers small prompt changes; any
       * other fix is tested and waits for someone to apply it. With any other autopilot
       * the choice is kept and changes nothing. `goLive` is the same choice for the
       * fixes a person starts. Null while nobody has chosen: the fix is tested first, as
       * with TEST_THEN_DEPLOY.
       */
      autopilotGoLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * How a fix that a person starts on the agent goes live. TEST_THEN_DEPLOY: the fix
       * is tested, and goes live by itself when it passes; DEPLOY_THEN_TEST: the fix
       * goes live as soon as it is written and is tested on the live agent, and Roarky
       * rolls it back if the test fails; DEPLOY_SKIP_TESTS: the fix goes live as soon as
       * it is written, with no test of its own and no test conversations used. It covers
       * small prompt changes to an agent built on Roark and not managed in config; any
       * other fix waits for someone to apply it. A fix started with an API key always
       * waits. Null while nobody has chosen: the fix waits for someone to apply it.
       */
      goLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * The parts of the agent that only you change. Roarky leaves them alone when it
       * improves the agent by itself, and still changes them when a person asks it to.
       * Every other part Roarky may change. PROMPT: the instructions the agent and its
       * sub-agents follow; CALL_SETTINGS: how a conversation starts and ends: the first
       * message, end phrases and timeouts; TRANSCRIBER: the transcriber that hears the
       * caller, with its key terms; LLM_MODEL: the language model, with its temperature
       * and token limit; VOICE: the voice the agent speaks in, with its speed and
       * stability; LANGUAGE: the language the agent listens and speaks in; TURN_TAKING:
       * when the agent replies and whether callers can interrupt; SUB_AGENTS: the
       * sub-agents the agent hands a conversation to, and when; TOOLS: the tools the
       * agent can use during a conversation; OTHER: any other setting of an agent Roark
       * connects to. Read: the agent's own setting, else the project's default. Empty
       * when Roarky may change everything, the default.
       */
      locked: Array<
        | 'PROMPT'
        | 'CALL_SETTINGS'
        | 'TRANSCRIBER'
        | 'LLM_MODEL'
        | 'VOICE'
        | 'LANGUAGE'
        | 'TURN_TAKING'
        | 'SUB_AGENTS'
        | 'TOOLS'
        | 'OTHER'
      >;
    }
  }

  export interface Pagination {
    /**
     * Whether there are more items to fetch
     */
    hasMore: boolean;

    /**
     * Cursor for the next page of items
     */
    nextCursor: string | null;

    /**
     * Total number of items
     */
    total: number;
  }
}

export interface AgentBuildResponse {
  data: AgentBuildResponse.Data;
}

export namespace AgentBuildResponse {
  export interface Data {
    /**
     * Unique identifier of the agent
     */
    id: string;

    /**
     * What Roarky may change on the agent, and how far it takes a fix by itself.
     */
    autoimprove: Data.Autoimprove;

    /**
     * What the agent handles. Null until it has been said.
     */
    capabilities: Array<
      | 'APPOINTMENT_BOOKING'
      | 'FAQ'
      | 'IDENTITY_VERIFICATION'
      | 'ACCOUNT_MANAGEMENT'
      | 'BILLING_AND_PAYMENTS'
      | 'ORDER_MANAGEMENT'
      | 'TROUBLESHOOTING'
      | 'CALL_ROUTING'
      | 'LEAD_QUALIFICATION'
      | 'COLLECTIONS'
      | 'OUTBOUND_CALLING'
    > | null;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Custom identifier for the agent
     */
    customId: string | null;

    /**
     * Description of the agent
     */
    description: string | null;

    /**
     * The industry the agent serves
     */
    industry:
      | 'HEALTHCARE'
      | 'FINANCIAL_SERVICES'
      | 'INSURANCE'
      | 'DEBT_COLLECTION'
      | 'RETAIL'
      | 'TRAVEL_AND_HOSPITALITY'
      | 'TELECOMMUNICATIONS'
      | 'TECHNOLOGY'
      | 'PUBLIC_SECTOR'
      | 'UTILITIES'
      | 'LOGISTICS'
      | 'AUTOMOTIVE'
      | 'HOME_SERVICES'
      | 'RESTAURANTS'
      | 'EDUCATION'
      | 'RECRUITING_AND_STAFFING'
      | 'OTHER'
      | null;

    /**
     * The industry in the customer's own words, when none of the listed ones fits
     * (industry OTHER)
     */
    industryDescription: string | null;

    /**
     * Name of the agent
     */
    name: string;

    /**
     * The agent's Autoimprove suite: the run plan holding the test of each approved
     * fix, at most 10 cases. Roark keeps it, so updating or deleting it returns 409
     * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
     * `planId`, or copy it into a plan you can change. Null until a fix on the agent
     * is approved.
     */
    savedTestsPlanId: string | null;

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    /**
     * The business's website, which simulation setup reads
     */
    websiteUrl: string | null;
  }

  export namespace Data {
    /**
     * What Roarky may change on the agent, and how far it takes a fix by itself.
     */
    export interface Autoimprove {
      /**
       * What Roarky does by itself when it finds a serious issue with the agent.
       * FIX_AND_GO_LIVE: Roarky starts fixes on serious issues by itself and puts a
       * small prompt change live, tested first unless autopilotGoLive says otherwise;
       * PREPARE: Roarky starts, writes and tests fixes by itself, and each waits for
       * someone to apply it; OFF: no fix starts by itself, and starting one yourself
       * still works. Only small prompt changes to an agent built on Roark, and not
       * managed in config, ever go live by themselves. Read: what applies to the agent,
       * its own setting or else its project's default.
       */
      autopilot: 'FIX_AND_GO_LIVE' | 'PREPARE' | 'OFF';

      /**
       * How a fix that Roarky starts by itself on the agent goes live, while autopilot
       * is FIX_AND_GO_LIVE. TEST_THEN_DEPLOY: the fix is tested, and goes live by itself
       * when it passes; DEPLOY_THEN_TEST: the fix goes live as soon as it is written and
       * is tested on the live agent, and Roarky rolls it back if the test fails;
       * DEPLOY_SKIP_TESTS: the fix goes live as soon as it is written, with no test of
       * its own and no test conversations used. It covers small prompt changes; any
       * other fix is tested and waits for someone to apply it. With any other autopilot
       * the choice is kept and changes nothing. `goLive` is the same choice for the
       * fixes a person starts. Null while nobody has chosen: the fix is tested first, as
       * with TEST_THEN_DEPLOY.
       */
      autopilotGoLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * How a fix that a person starts on the agent goes live. TEST_THEN_DEPLOY: the fix
       * is tested, and goes live by itself when it passes; DEPLOY_THEN_TEST: the fix
       * goes live as soon as it is written and is tested on the live agent, and Roarky
       * rolls it back if the test fails; DEPLOY_SKIP_TESTS: the fix goes live as soon as
       * it is written, with no test of its own and no test conversations used. It covers
       * small prompt changes to an agent built on Roark and not managed in config; any
       * other fix waits for someone to apply it. A fix started with an API key always
       * waits. Null while nobody has chosen: the fix waits for someone to apply it.
       */
      goLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * The parts of the agent that only you change. Roarky leaves them alone when it
       * improves the agent by itself, and still changes them when a person asks it to.
       * Every other part Roarky may change. PROMPT: the instructions the agent and its
       * sub-agents follow; CALL_SETTINGS: how a conversation starts and ends: the first
       * message, end phrases and timeouts; TRANSCRIBER: the transcriber that hears the
       * caller, with its key terms; LLM_MODEL: the language model, with its temperature
       * and token limit; VOICE: the voice the agent speaks in, with its speed and
       * stability; LANGUAGE: the language the agent listens and speaks in; TURN_TAKING:
       * when the agent replies and whether callers can interrupt; SUB_AGENTS: the
       * sub-agents the agent hands a conversation to, and when; TOOLS: the tools the
       * agent can use during a conversation; OTHER: any other setting of an agent Roark
       * connects to. Read: the agent's own setting, else the project's default. Empty
       * when Roarky may change everything, the default.
       */
      locked: Array<
        | 'PROMPT'
        | 'CALL_SETTINGS'
        | 'TRANSCRIBER'
        | 'LLM_MODEL'
        | 'VOICE'
        | 'LANGUAGE'
        | 'TURN_TAKING'
        | 'SUB_AGENTS'
        | 'TOOLS'
        | 'OTHER'
      >;
    }
  }
}

export interface AgentGetByIDResponse {
  data: AgentGetByIDResponse.Data;
}

export namespace AgentGetByIDResponse {
  export interface Data {
    /**
     * Unique identifier of the agent
     */
    id: string;

    /**
     * What Roarky may change on the agent, and how far it takes a fix by itself.
     */
    autoimprove: Data.Autoimprove;

    /**
     * What the agent handles. Null until it has been said.
     */
    capabilities: Array<
      | 'APPOINTMENT_BOOKING'
      | 'FAQ'
      | 'IDENTITY_VERIFICATION'
      | 'ACCOUNT_MANAGEMENT'
      | 'BILLING_AND_PAYMENTS'
      | 'ORDER_MANAGEMENT'
      | 'TROUBLESHOOTING'
      | 'CALL_ROUTING'
      | 'LEAD_QUALIFICATION'
      | 'COLLECTIONS'
      | 'OUTBOUND_CALLING'
    > | null;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Custom identifier for the agent
     */
    customId: string | null;

    /**
     * Description of the agent
     */
    description: string | null;

    /**
     * The industry the agent serves
     */
    industry:
      | 'HEALTHCARE'
      | 'FINANCIAL_SERVICES'
      | 'INSURANCE'
      | 'DEBT_COLLECTION'
      | 'RETAIL'
      | 'TRAVEL_AND_HOSPITALITY'
      | 'TELECOMMUNICATIONS'
      | 'TECHNOLOGY'
      | 'PUBLIC_SECTOR'
      | 'UTILITIES'
      | 'LOGISTICS'
      | 'AUTOMOTIVE'
      | 'HOME_SERVICES'
      | 'RESTAURANTS'
      | 'EDUCATION'
      | 'RECRUITING_AND_STAFFING'
      | 'OTHER'
      | null;

    /**
     * The industry in the customer's own words, when none of the listed ones fits
     * (industry OTHER)
     */
    industryDescription: string | null;

    /**
     * Name of the agent
     */
    name: string;

    /**
     * The agent's Autoimprove suite: the run plan holding the test of each approved
     * fix, at most 10 cases. Roark keeps it, so updating or deleting it returns 409
     * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
     * `planId`, or copy it into a plan you can change. Null until a fix on the agent
     * is approved.
     */
    savedTestsPlanId: string | null;

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    /**
     * The business's website, which simulation setup reads
     */
    websiteUrl: string | null;
  }

  export namespace Data {
    /**
     * What Roarky may change on the agent, and how far it takes a fix by itself.
     */
    export interface Autoimprove {
      /**
       * What Roarky does by itself when it finds a serious issue with the agent.
       * FIX_AND_GO_LIVE: Roarky starts fixes on serious issues by itself and puts a
       * small prompt change live, tested first unless autopilotGoLive says otherwise;
       * PREPARE: Roarky starts, writes and tests fixes by itself, and each waits for
       * someone to apply it; OFF: no fix starts by itself, and starting one yourself
       * still works. Only small prompt changes to an agent built on Roark, and not
       * managed in config, ever go live by themselves. Read: what applies to the agent,
       * its own setting or else its project's default.
       */
      autopilot: 'FIX_AND_GO_LIVE' | 'PREPARE' | 'OFF';

      /**
       * How a fix that Roarky starts by itself on the agent goes live, while autopilot
       * is FIX_AND_GO_LIVE. TEST_THEN_DEPLOY: the fix is tested, and goes live by itself
       * when it passes; DEPLOY_THEN_TEST: the fix goes live as soon as it is written and
       * is tested on the live agent, and Roarky rolls it back if the test fails;
       * DEPLOY_SKIP_TESTS: the fix goes live as soon as it is written, with no test of
       * its own and no test conversations used. It covers small prompt changes; any
       * other fix is tested and waits for someone to apply it. With any other autopilot
       * the choice is kept and changes nothing. `goLive` is the same choice for the
       * fixes a person starts. Null while nobody has chosen: the fix is tested first, as
       * with TEST_THEN_DEPLOY.
       */
      autopilotGoLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * How a fix that a person starts on the agent goes live. TEST_THEN_DEPLOY: the fix
       * is tested, and goes live by itself when it passes; DEPLOY_THEN_TEST: the fix
       * goes live as soon as it is written and is tested on the live agent, and Roarky
       * rolls it back if the test fails; DEPLOY_SKIP_TESTS: the fix goes live as soon as
       * it is written, with no test of its own and no test conversations used. It covers
       * small prompt changes to an agent built on Roark and not managed in config; any
       * other fix waits for someone to apply it. A fix started with an API key always
       * waits. Null while nobody has chosen: the fix waits for someone to apply it.
       */
      goLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * The parts of the agent that only you change. Roarky leaves them alone when it
       * improves the agent by itself, and still changes them when a person asks it to.
       * Every other part Roarky may change. PROMPT: the instructions the agent and its
       * sub-agents follow; CALL_SETTINGS: how a conversation starts and ends: the first
       * message, end phrases and timeouts; TRANSCRIBER: the transcriber that hears the
       * caller, with its key terms; LLM_MODEL: the language model, with its temperature
       * and token limit; VOICE: the voice the agent speaks in, with its speed and
       * stability; LANGUAGE: the language the agent listens and speaks in; TURN_TAKING:
       * when the agent replies and whether callers can interrupt; SUB_AGENTS: the
       * sub-agents the agent hands a conversation to, and when; TOOLS: the tools the
       * agent can use during a conversation; OTHER: any other setting of an agent Roark
       * connects to. Read: the agent's own setting, else the project's default. Empty
       * when Roarky may change everything, the default.
       */
      locked: Array<
        | 'PROMPT'
        | 'CALL_SETTINGS'
        | 'TRANSCRIBER'
        | 'LLM_MODEL'
        | 'VOICE'
        | 'LANGUAGE'
        | 'TURN_TAKING'
        | 'SUB_AGENTS'
        | 'TOOLS'
        | 'OTHER'
      >;
    }
  }
}

export interface AgentCreateParams {
  /**
   * Name of the agent
   */
  name: string;

  /**
   * What the agent handles. Simulation setup tests each one.
   */
  capabilities?: Array<
    | 'APPOINTMENT_BOOKING'
    | 'FAQ'
    | 'IDENTITY_VERIFICATION'
    | 'ACCOUNT_MANAGEMENT'
    | 'BILLING_AND_PAYMENTS'
    | 'ORDER_MANAGEMENT'
    | 'TROUBLESHOOTING'
    | 'CALL_ROUTING'
    | 'LEAD_QUALIFICATION'
    | 'COLLECTIONS'
    | 'OUTBOUND_CALLING'
  > | null;

  /**
   * Custom identifier for the agent. Must be unique in the project.
   */
  customId?: string | null;

  /**
   * Description of the agent
   */
  description?: string | null;

  /**
   * The phone number or connection Roark calls to test the agent
   */
  endpoint?: AgentCreateParams.Endpoint | null;

  /**
   * The industry the agent serves.
   */
  industry?:
    | 'HEALTHCARE'
    | 'FINANCIAL_SERVICES'
    | 'INSURANCE'
    | 'DEBT_COLLECTION'
    | 'RETAIL'
    | 'TRAVEL_AND_HOSPITALITY'
    | 'TELECOMMUNICATIONS'
    | 'TECHNOLOGY'
    | 'PUBLIC_SECTOR'
    | 'UTILITIES'
    | 'LOGISTICS'
    | 'AUTOMOTIVE'
    | 'HOME_SERVICES'
    | 'RESTAURANTS'
    | 'EDUCATION'
    | 'RECRUITING_AND_STAFFING'
    | 'OTHER'
    | null;

  /**
   * The industry in your own words, when none of the listed ones fits. Use it with
   * industry OTHER.
   */
  industryDescription?: string | null;

  /**
   * The agent's system prompt.
   */
  prompt?: string | null;

  /**
   * Set up the agent's tests once it is created. Off by default. Roark reads the
   * agent's prompt, description and website and writes flows, checks and a run plan,
   * usually within a few minutes. It places no calls to the agent, so nothing is
   * billed per minute. To have Roark call the agent to explore it afterwards,
   * request a resource generation (POST /v1/simulation/generations/resources) with
   * explore enabled. Setup needs the 'simulation:create' and 'metric:create'
   * permissions and is left out for keys without them.
   */
  setUpTests?: boolean;

  /**
   * The business's website. Simulation setup reads it.
   */
  websiteUrl?: string | null;
}

export namespace AgentCreateParams {
  /**
   * The phone number or connection Roark calls to test the agent
   */
  export interface Endpoint {
    /**
     * Call direction: INCOMING, OUTGOING, or INCOMING_AND_OUTGOING
     */
    direction: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

    /**
     * Environment name (default: production)
     */
    environment?: string;

    /**
     * ID of the HTTP request definition for outbound dialing (required when
     * outboundDialType is HTTP_REQUEST)
     */
    outboundDialHttpRequestDefinitionId?: string | null;

    /**
     * Outbound dial type: NONE or HTTP_REQUEST (default: NONE)
     */
    outboundDialType?: 'NONE' | 'HTTP_REQUEST';

    /**
     * Phone number in E.164 format (e.g., +12345678900). Optional when direction is
     * OUTGOING, for an agent that calls from numbers you do not know up front.
     */
    value?: string | null;
  }
}

export interface AgentUpdateParams {
  /**
   * What Roarky may change on the agent, and how far it takes a fix by itself. A
   * field left out stays as it is.
   */
  autoimprove?: AgentUpdateParams.Autoimprove;

  /**
   * What the agent handles. Simulation setup tests each one.
   */
  capabilities?: Array<
    | 'APPOINTMENT_BOOKING'
    | 'FAQ'
    | 'IDENTITY_VERIFICATION'
    | 'ACCOUNT_MANAGEMENT'
    | 'BILLING_AND_PAYMENTS'
    | 'ORDER_MANAGEMENT'
    | 'TROUBLESHOOTING'
    | 'CALL_ROUTING'
    | 'LEAD_QUALIFICATION'
    | 'COLLECTIONS'
    | 'OUTBOUND_CALLING'
  > | null;

  /**
   * Description of the agent
   */
  description?: string | null;

  /**
   * The industry the agent serves.
   */
  industry?:
    | 'HEALTHCARE'
    | 'FINANCIAL_SERVICES'
    | 'INSURANCE'
    | 'DEBT_COLLECTION'
    | 'RETAIL'
    | 'TRAVEL_AND_HOSPITALITY'
    | 'TELECOMMUNICATIONS'
    | 'TECHNOLOGY'
    | 'PUBLIC_SECTOR'
    | 'UTILITIES'
    | 'LOGISTICS'
    | 'AUTOMOTIVE'
    | 'HOME_SERVICES'
    | 'RESTAURANTS'
    | 'EDUCATION'
    | 'RECRUITING_AND_STAFFING'
    | 'OTHER'
    | null;

  /**
   * The industry in your own words, when none of the listed ones fits. Use it with
   * industry OTHER.
   */
  industryDescription?: string | null;

  /**
   * Name of the agent
   */
  name?: string;

  /**
   * The business's website. Simulation setup reads it.
   */
  websiteUrl?: string | null;
}

export namespace AgentUpdateParams {
  /**
   * What Roarky may change on the agent, and how far it takes a fix by itself. A
   * field left out stays as it is.
   */
  export interface Autoimprove {
    /**
     * What Roarky does by itself when it finds a serious issue with the agent.
     * FIX_AND_GO_LIVE: Roarky starts fixes on serious issues by itself and puts a
     * small prompt change live, tested first unless autopilotGoLive says otherwise;
     * PREPARE: Roarky starts, writes and tests fixes by itself, and each waits for
     * someone to apply it; OFF: no fix starts by itself, and starting one yourself
     * still works. Only small prompt changes to an agent built on Roark, and not
     * managed in config, ever go live by themselves. Null goes back to the project's
     * default. FIX_AND_GO_LIVE is refused with 400 `autopilot_not_offered` on an agent
     * whose fixes always wait for someone to apply them.
     */
    autopilot?: 'FIX_AND_GO_LIVE' | 'PREPARE' | 'OFF' | null;

    /**
     * How a fix that Roarky starts by itself on the agent goes live, while autopilot
     * is FIX_AND_GO_LIVE. TEST_THEN_DEPLOY: the fix is tested, and goes live by itself
     * when it passes; DEPLOY_THEN_TEST: the fix goes live as soon as it is written and
     * is tested on the live agent, and Roarky rolls it back if the test fails;
     * DEPLOY_SKIP_TESTS: the fix goes live as soon as it is written, with no test of
     * its own and no test conversations used. It covers small prompt changes; any
     * other fix is tested and waits for someone to apply it. With any other autopilot
     * the choice is kept and changes nothing. `goLive` is the same choice for the
     * fixes a person starts. Null goes back to testing first. Any choice is refused
     * with 400 `autopilot_not_offered` on an agent whose fixes always wait for someone
     * to apply them.
     */
    autopilotGoLive?: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

    /**
     * How a fix that a person starts on the agent goes live. TEST_THEN_DEPLOY: the fix
     * is tested, and goes live by itself when it passes; DEPLOY_THEN_TEST: the fix
     * goes live as soon as it is written and is tested on the live agent, and Roarky
     * rolls it back if the test fails; DEPLOY_SKIP_TESTS: the fix goes live as soon as
     * it is written, with no test of its own and no test conversations used. It covers
     * small prompt changes to an agent built on Roark and not managed in config; any
     * other fix waits for someone to apply it. A fix started with an API key always
     * waits. Null goes back to waiting for someone to apply it. Any choice is refused
     * with 400 `autopilot_not_offered` on an agent whose fixes always wait for someone
     * to apply them.
     */
    goLive?: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

    /**
     * The parts of the agent that only you change. Roarky leaves them alone when it
     * improves the agent by itself, and still changes them when a person asks it to.
     * Every other part Roarky may change. PROMPT: the instructions the agent and its
     * sub-agents follow; CALL_SETTINGS: how a conversation starts and ends: the first
     * message, end phrases and timeouts; TRANSCRIBER: the transcriber that hears the
     * caller, with its key terms; LLM_MODEL: the language model, with its temperature
     * and token limit; VOICE: the voice the agent speaks in, with its speed and
     * stability; LANGUAGE: the language the agent listens and speaks in; TURN_TAKING:
     * when the agent replies and whether callers can interrupt; SUB_AGENTS: the
     * sub-agents the agent hands a conversation to, and when; TOOLS: the tools the
     * agent can use during a conversation; OTHER: any other setting of an agent Roark
     * connects to. Replaces the agent's list: send every part you keep, and [] to let
     * Roarky change everything.
     */
    locked?: Array<
      | 'PROMPT'
      | 'CALL_SETTINGS'
      | 'TRANSCRIBER'
      | 'LLM_MODEL'
      | 'VOICE'
      | 'LANGUAGE'
      | 'TURN_TAKING'
      | 'SUB_AGENTS'
      | 'TOOLS'
      | 'OTHER'
    >;
  }
}

export interface AgentListParams {
  after?: string;

  limit?: number;

  searchText?: string;
}

export interface AgentBuildParams {
  /**
   * One-line description of what the agent should do. Roark authors the system
   * prompt from this.
   */
  jobDescription: string;

  /**
   * Name of the agent
   */
  name: string;

  /**
   * What the agent handles. Recorded on the agent, so its simulation setup tests
   * each.
   */
  capabilities?: Array<
    | 'APPOINTMENT_BOOKING'
    | 'FAQ'
    | 'IDENTITY_VERIFICATION'
    | 'ACCOUNT_MANAGEMENT'
    | 'BILLING_AND_PAYMENTS'
    | 'ORDER_MANAGEMENT'
    | 'TROUBLESHOOTING'
    | 'CALL_ROUTING'
    | 'LEAD_QUALIFICATION'
    | 'COLLECTIONS'
    | 'OUTBOUND_CALLING'
  > | null;

  /**
   * The industry the agent serves. Recorded on the agent, so its simulation setup
   * starts from that industry. It also picks the models recommended for whichever of
   * `stt`, `llm` and `tts` you leave out.
   */
  industry?:
    | 'HEALTHCARE'
    | 'FINANCIAL_SERVICES'
    | 'INSURANCE'
    | 'DEBT_COLLECTION'
    | 'RETAIL'
    | 'TRAVEL_AND_HOSPITALITY'
    | 'TELECOMMUNICATIONS'
    | 'TECHNOLOGY'
    | 'PUBLIC_SECTOR'
    | 'UTILITIES'
    | 'LOGISTICS'
    | 'AUTOMOTIVE'
    | 'HOME_SERVICES'
    | 'RESTAURANTS'
    | 'EDUCATION'
    | 'RECRUITING_AND_STAFFING'
    | 'OTHER'
    | null;

  /**
   * The industry in your own words, when none of the listed ones fits. Use it with
   * industry OTHER.
   */
  industryDescription?: string | null;

  /**
   * Optional text model the hosted agent thinks with. The one recommended for the
   * agent's industry when omitted
   */
  llm?: AgentBuildParams.Llm | null;

  /**
   * Leave the agent without generated tests. By default Roark sets them up once the
   * agent is live. Roark reads the agent's prompt, description and website and
   * writes flows, checks and a run plan, usually within a few minutes. It places no
   * calls to the agent, so nothing is billed per minute. To have Roark call the
   * agent to explore it afterwards, request a resource generation (POST
   * /v1/simulation/generations/resources) with explore enabled. Setup needs the
   * 'simulation:create' and 'metric:create' permissions and is left out for keys
   * without them. Set it to true when you build agents in bulk.
   */
  skipTestSetup?: boolean;

  /**
   * Optional transcriber the hosted agent hears with. The one recommended for the
   * agent's industry when omitted
   */
  stt?: AgentBuildParams.Stt | null;

  /**
   * Build from a template. HOME_ASSISTANT: a voice assistant for a device at home,
   * such as a Raspberry Pi with a wake word. The agent runs a fixed starter prompt
   * with no opening line, in industry OTHER, with the device tools get_time and
   * get_weather as its own tools. It replaces `industry` and `industryDescription`,
   * and its prompt is not written from `jobDescription` or `websiteUrl`.
   */
  template?: 'HOME_ASSISTANT' | null;

  /**
   * Optional provider voice the hosted agent speaks with. When omitted along with
   * `voice`, a voice on the model recommended for the agent's industry
   */
  tts?: AgentBuildParams.Tts | null;

  /**
   * Optional display name of the agent's voice. The authored prompt matches its
   * delivery to it.
   */
  voice?: string | null;

  /**
   * The business's website. The agent's prompt is written from the facts it states.
   */
  websiteUrl?: string | null;
}

export namespace AgentBuildParams {
  /**
   * Optional text model the hosted agent thinks with. The one recommended for the
   * agent's industry when omitted
   */
  export interface Llm {
    /**
     * The provider's model id, for example gpt-4.1
     */
    model: string;

    /**
     * Text model provider, for example OPENAI
     */
    provider:
      | 'OPENAI'
      | 'AZURE'
      | 'ANTHROPIC'
      | 'GOOGLE'
      | 'XAI'
      | 'ULTRAVOX'
      | 'AWS'
      | 'ELEVENLABS'
      | 'GROQ'
      | 'META'
      | 'RIME'
      | 'PHONIC'
      | 'SMALLEST';
  }

  /**
   * Optional transcriber the hosted agent hears with. The one recommended for the
   * agent's industry when omitted
   */
  export interface Stt {
    /**
     * The provider's model id, for example nova-3
     */
    model: string;

    /**
     * Speech-to-text provider, for example DEEPGRAM
     */
    provider:
      | 'DEEPGRAM'
      | 'OPENAI_WHISPER'
      | 'SPEECHMATICS'
      | 'ASSEMBLYAI'
      | 'ELEVENLABS'
      | 'SONIOX'
      | 'SMALLEST'
      | 'AIRCAPS';
  }

  /**
   * Optional provider voice the hosted agent speaks with. When omitted along with
   * `voice`, a voice on the model recommended for the agent's industry
   */
  export interface Tts {
    /**
     * Text-to-speech provider, for example ELEVENLABS
     */
    provider:
      | 'CARTESIA'
      | 'ELEVENLABS'
      | 'OPENAI'
      | 'RIME'
      | 'ASSEMBLYAI'
      | 'DEEPGRAM'
      | 'FISH_AUDIO'
      | 'SMALLEST';

    /**
     * The provider's id for the voice
     */
    voiceId: string;

    /**
     * The provider's voice model, for example eleven_flash_v2_5. When omitted, the one
     * recommended for the agent's industry if it is this provider's, otherwise the
     * provider's current one
     */
    model?: string | null;
  }
}

export declare namespace Agent {
  export {
    type AgentCreateResponse as AgentCreateResponse,
    type AgentUpdateResponse as AgentUpdateResponse,
    type AgentListResponse as AgentListResponse,
    type AgentBuildResponse as AgentBuildResponse,
    type AgentGetByIDResponse as AgentGetByIDResponse,
    type AgentCreateParams as AgentCreateParams,
    type AgentUpdateParams as AgentUpdateParams,
    type AgentListParams as AgentListParams,
    type AgentBuildParams as AgentBuildParams,
  };
}
