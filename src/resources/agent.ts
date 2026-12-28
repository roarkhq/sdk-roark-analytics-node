// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Agent extends APIResource {
  /**
   * Creates a new agent for the authenticated project. With `provider: roark`, Roark
   * runs the agent: send its `prompt`, a `template`, or a `jobDescription` for Roark
   * to write a prompt from, and its first version is live when the request returns.
   * It takes voice and chat, or voice alone when it cannot chat, unless `modalities`
   * says otherwise. Nobody can reach it until you give it a phone number or start a
   * conversation with it. Left out, you run the agent and Roark tests and monitors
   * it. Roark sets up its tests only when `setUpTests` is true, in the background
   * and with no calls to it: `setup.tests` in the response says which generation to
   * follow. Send an `Idempotency-Key` header, so a retry gets the agent the first
   * request created.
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
   * Soft-deletes an agent by its ID. The agent is hidden from all reads and stops
   * being attributed to new calls, but its record and history are retained. Fails
   * with 409 if the agent is still used by saved simulation run plans; the error
   * names each one with its id. Remove the agent from those plans or delete them
   * first (GET /v1/simulation/plan?agentId=... lists them). Runs started without
   * `saveAsPlan` never block deletion. Note: if the agent syncs from a provider
   * integration, also exclude it in the integration settings (or delete the
   * integration) so its calls stop reaching Roark.
   *
   * @example
   * ```ts
   * const agent = await client.agent.delete('agentId');
   * ```
   */
  delete(agentID: string, options?: RequestOptions): APIPromise<AgentDeleteResponse> {
    return this._client.delete(path`/v1/agent/${agentID}`, options);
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

  /**
   * Returns the models, transcribers and voices an agent Roark runs can use in this
   * project: what you can send as `llm`, `stt` and `tts` when you create an agent
   * with `provider: roark`.
   *
   * @example
   * ```ts
   * const response = await client.agent.listOptions();
   * ```
   */
  listOptions(options?: RequestOptions): APIPromise<AgentListOptionsResponse> {
    return this._client.get('/v1/agent/options', options);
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
     * Whether the agent has edits that are not published yet. Always false for an
     * agent Roark does not host.
     */
    hasDraft: boolean;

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
     * The version the agent runs. Null for an agent Roark does not host.
     */
    liveVersion: Data.LiveVersion | null;

    /**
     * Whether the live version talks by voice, in chats, or both: `voice`, `chat`.
     * Null for an agent Roark does not host.
     */
    modalities: Array<'voice' | 'chat'> | null;

    /**
     * Name of the agent
     */
    name: string;

    /**
     * Who runs the agent: `roark` for one Roark hosts, the platform it was synced
     * from, or `custom` for one added by hand or through the API.
     */
    provider:
      | 'roark'
      | 'custom'
      | 'vapi'
      | 'retell'
      | 'elevenlabs'
      | 'livekit'
      | 'livekit-self-hosted'
      | 'bland'
      | 'kore'
      | 'google-ces'
      | 'pipecat-cloud'
      | 'pipecat-self-hosted';

    /**
     * The agent's Autoimprove suite: the run plan holding the test of each approved
     * fix, at most 10 cases. Roark keeps it, so updating or deleting it returns 409
     * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
     * `planId`, or copy it into a plan you can change. Null until a fix on the agent
     * is approved.
     */
    savedTestsPlanId: string | null;

    /**
     * What creating the agent started.
     */
    setup: Data.Setup;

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

    /**
     * The version the agent runs. Null for an agent Roark does not host.
     */
    export interface LiveVersion {
      /**
       * The version
       */
      id: string;

      /**
       * When it went live, in ISO 8601 format
       */
      publishedAt: string;

      /**
       * 1 for the first version published, then 2 and up
       */
      versionNumber: number;
    }

    /**
     * What creating the agent started.
     */
    export interface Setup {
      /**
       * The metric policy that `setUpMetrics` created. Null when it was not asked for,
       * when the project already had one, or when it could not be created.
       */
      metrics: Setup.Metrics | null;

      /**
       * The test setup that `setUpTests` started. Null when it was not asked for, or
       * could not be started: request one with
       * `POST /v1/simulation/generations/resources`.
       */
      tests: Setup.Tests | null;
    }

    export namespace Setup {
      /**
       * The metric policy that `setUpMetrics` created. Null when it was not asked for,
       * when the project already had one, or when it could not be created.
       */
      export interface Metrics {
        /**
         * The metric policy that runs the starter metrics on live calls. Change or delete
         * it like any other.
         */
        metricPolicyId: string;
      }

      /**
       * The test setup that `setUpTests` started. Null when it was not asked for, or
       * could not be started: request one with
       * `POST /v1/simulation/generations/resources`.
       */
      export interface Tests {
        /**
         * Follow it with `GET /v1/simulation/generations/resources/{generationId}`
         */
        generationId: string;

        /**
         * Where it stands
         */
        status: 'PENDING' | 'RUNNING' | 'NEEDS_INPUT' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
      }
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
     * Whether the agent has edits that are not published yet. Always false for an
     * agent Roark does not host.
     */
    hasDraft: boolean;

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
     * The version the agent runs. Null for an agent Roark does not host.
     */
    liveVersion: Data.LiveVersion | null;

    /**
     * Whether the live version talks by voice, in chats, or both: `voice`, `chat`.
     * Null for an agent Roark does not host.
     */
    modalities: Array<'voice' | 'chat'> | null;

    /**
     * Name of the agent
     */
    name: string;

    /**
     * Who runs the agent: `roark` for one Roark hosts, the platform it was synced
     * from, or `custom` for one added by hand or through the API.
     */
    provider:
      | 'roark'
      | 'custom'
      | 'vapi'
      | 'retell'
      | 'elevenlabs'
      | 'livekit'
      | 'livekit-self-hosted'
      | 'bland'
      | 'kore'
      | 'google-ces'
      | 'pipecat-cloud'
      | 'pipecat-self-hosted';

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

    /**
     * The version the agent runs. Null for an agent Roark does not host.
     */
    export interface LiveVersion {
      /**
       * The version
       */
      id: string;

      /**
       * When it went live, in ISO 8601 format
       */
      publishedAt: string;

      /**
       * 1 for the first version published, then 2 and up
       */
      versionNumber: number;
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
     * Whether the agent has edits that are not published yet. Always false for an
     * agent Roark does not host.
     */
    hasDraft: boolean;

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
     * The version the agent runs. Null for an agent Roark does not host.
     */
    liveVersion: Data.LiveVersion | null;

    /**
     * Whether the live version talks by voice, in chats, or both: `voice`, `chat`.
     * Null for an agent Roark does not host.
     */
    modalities: Array<'voice' | 'chat'> | null;

    /**
     * Name of the agent
     */
    name: string;

    /**
     * Who runs the agent: `roark` for one Roark hosts, the platform it was synced
     * from, or `custom` for one added by hand or through the API.
     */
    provider:
      | 'roark'
      | 'custom'
      | 'vapi'
      | 'retell'
      | 'elevenlabs'
      | 'livekit'
      | 'livekit-self-hosted'
      | 'bland'
      | 'kore'
      | 'google-ces'
      | 'pipecat-cloud'
      | 'pipecat-self-hosted';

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

    /**
     * The version the agent runs. Null for an agent Roark does not host.
     */
    export interface LiveVersion {
      /**
       * The version
       */
      id: string;

      /**
       * When it went live, in ISO 8601 format
       */
      publishedAt: string;

      /**
       * 1 for the first version published, then 2 and up
       */
      versionNumber: number;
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

export interface AgentDeleteResponse {
  data: AgentDeleteResponse.Data;
}

export namespace AgentDeleteResponse {
  export interface Data {
    /**
     * Unique identifier of the deleted agent
     */
    id: string;

    /**
     * Always true when the agent was successfully deleted
     */
    deleted: true;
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
     * Whether the agent has edits that are not published yet. Always false for an
     * agent Roark does not host.
     */
    hasDraft: boolean;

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
     * The version the agent runs. Null for an agent Roark does not host.
     */
    liveVersion: Data.LiveVersion | null;

    /**
     * Whether the live version talks by voice, in chats, or both: `voice`, `chat`.
     * Null for an agent Roark does not host.
     */
    modalities: Array<'voice' | 'chat'> | null;

    /**
     * Name of the agent
     */
    name: string;

    /**
     * Who runs the agent: `roark` for one Roark hosts, the platform it was synced
     * from, or `custom` for one added by hand or through the API.
     */
    provider:
      | 'roark'
      | 'custom'
      | 'vapi'
      | 'retell'
      | 'elevenlabs'
      | 'livekit'
      | 'livekit-self-hosted'
      | 'bland'
      | 'kore'
      | 'google-ces'
      | 'pipecat-cloud'
      | 'pipecat-self-hosted';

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

    /**
     * The version the agent runs. Null for an agent Roark does not host.
     */
    export interface LiveVersion {
      /**
       * The version
       */
      id: string;

      /**
       * When it went live, in ISO 8601 format
       */
      publishedAt: string;

      /**
       * 1 for the first version published, then 2 and up
       */
      versionNumber: number;
    }
  }
}

export interface AgentListOptionsResponse {
  /**
   * What an agent Roark runs can be made of in this project.
   */
  data: AgentListOptionsResponse.Data;
}

export namespace AgentListOptionsResponse {
  /**
   * What an agent Roark runs can be made of in this project.
   */
  export interface Data {
    /**
     * The models an agent can think with
     */
    llm: Array<Data.Llm>;

    /**
     * The transcribers an agent can hear with
     */
    stt: Array<Data.Stt>;

    /**
     * The voices an agent can speak with
     */
    tts: Array<Data.Tt>;
  }

  export namespace Data {
    export interface Llm {
      /**
       * Its name as people know it
       */
      label: string;

      models: Array<Llm.Model>;

      /**
       * Sent as `llm.provider`
       */
      provider: string;
    }

    export namespace Llm {
      export interface Model {
        /**
         * Sent as `llm.model`
         */
        id: string;

        /**
         * Runs between a transcriber and a voice, so it can be sent as `llm`
         */
        cascade: boolean;

        /**
         * Can run chats
         */
        chat: boolean;

        /**
         * Its name as people know it
         */
        label: string;

        /**
         * Hears and speaks by itself, so it can be a speech-to-speech model config in
         * `settings.subAgents`
         */
        realtime: boolean;

        /**
         * A speech-to-speech model's own voices. Empty for the others.
         */
        voices: Array<Model.Voice>;
      }

      export namespace Model {
        /**
         * A voice an agent can speak with.
         */
        export interface Voice {
          /**
           * The provider's id for the voice, sent as `tts.voiceId`
           */
          id: string;

          accent: string | null;

          age: 'child' | 'teen' | 'adult' | 'senior';

          description: string | null;

          gender: 'female' | 'male' | null;

          /**
           * Its name as people know it
           */
          label: string;

          /**
           * The languages it speaks, as ISO 639-1
           */
          languages: Array<string>;

          /**
           * A recording of the voice. Null when there is none.
           */
          previewUrl: string | null;
        }
      }
    }

    export interface Stt {
      /**
       * The id of the provider's current model
       */
      defaultModel: string;

      /**
       * Its name as people know it
       */
      label: string;

      models: Array<Stt.Model>;

      /**
       * Sent as `stt.provider`
       */
      provider: string;
    }

    export namespace Stt {
      export interface Model {
        /**
         * Sent as `stt.model`
         */
        id: string;

        /**
         * Its name as people know it
         */
        label: string;
      }
    }

    export interface Tt {
      /**
       * The id of the provider's current voice model
       */
      defaultModel: string;

      /**
       * The id of the voice to start with
       */
      defaultVoice: string;

      /**
       * Its name as people know it
       */
      label: string;

      models: Array<Tt.Model>;

      /**
       * Sent as `tts.provider`
       */
      provider: string;

      /**
       * Voices to choose from. Your own voices with the provider work too, by their id.
       */
      voices: Array<Tt.Voice>;
    }

    export namespace Tt {
      export interface Model {
        /**
         * Sent as `tts.model`
         */
        id: string;

        /**
         * Its name as people know it
         */
        label: string;

        /**
         * The speeds the model takes. Null when its speed cannot be changed.
         */
        speed: Model.Speed | null;
      }

      export namespace Model {
        /**
         * The speeds the model takes. Null when its speed cannot be changed.
         */
        export interface Speed {
          max: number;

          min: number;
        }
      }

      /**
       * A voice an agent can speak with.
       */
      export interface Voice {
        /**
         * The provider's id for the voice, sent as `tts.voiceId`
         */
        id: string;

        accent: string | null;

        age: 'child' | 'teen' | 'adult' | 'senior';

        description: string | null;

        gender: 'female' | 'male' | null;

        /**
         * Its name as people know it
         */
        label: string;

        /**
         * The languages it speaks, as ISO 639-1
         */
        languages: Array<string>;

        /**
         * A recording of the voice. Null when there is none.
         */
        previewUrl: string | null;
      }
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
   * With `provider: roark` only. The line the agent opens a conversation with.
   */
  greeting?: string | null;

  /**
   * The industry the agent serves. With `provider: roark` it also picks the models
   * recommended for whichever of `stt`, `llm` and `tts` you leave out.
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
   * With `provider: roark` only. What the agent should do, in plain sentences. When
   * you send no `prompt`, Roark writes the prompt and the greeting from it, which
   * can take up to a minute. It is also the agent's description unless you send one.
   */
  jobDescription?: string | null;

  /**
   * With `provider: roark` only. The ids of the project's knowledge bases the agent
   * answers from.
   */
  knowledgeBases?: Array<string> | null;

  /**
   * With `provider: roark` only. The language the agent speaks, as ISO 639-1, for
   * example en.
   */
  language?: string | null;

  /**
   * With `provider: roark` only. The text model the agent thinks with. The one
   * recommended for the agent's industry when omitted. `GET /v1/agent/options` lists
   * them.
   */
  llm?: AgentCreateParams.Llm | null;

  /**
   * With `provider: roark` only. Whether the agent talks by voice, in chats, or
   * both: `voice`, `chat`. Left out, both, or voice alone when its `llm` cannot run
   * a chat (chats run on OPENAI and ANTHROPIC models) or its `template` starts with
   * voice.
   */
  modalities?: Array<'voice' | 'chat' | 'call'> | null;

  /**
   * The agent's system prompt. With `provider: roark` it is the prompt the agent
   * runs, word for word without the blank space around it, at most 100,000
   * characters. Otherwise Roark keeps it for reference.
   */
  prompt?: string | null;

  /**
   * Who runs the agent. `roark`: Roark does, and its first version is live once it
   * is created. `custom`, or left out: you do, and Roark tests and monitors it. To
   * add agents from a voice platform you already use, connect that platform instead.
   */
  provider?: 'roark' | 'custom';

  /**
   * With `provider: roark` only. Turn on Roark's starter metrics for the agent's
   * live calls. Off by default, and billed for each call they run on. It creates a
   * metric policy you can change or delete, for this agent, or for every agent when
   * this is the project's first. A project gets one: when it already had it, nothing
   * is added. It needs the 'metric:create' permission and is refused with 403
   * without it.
   */
  setUpMetrics?: boolean;

  /**
   * Set up the agent's tests once it is created. Off by default. With
   * `provider: roark` the tests run by voice, so an agent that takes only chats is
   * refused with 400. Roark reads the agent's prompt, description and website and
   * writes flows, checks and a run plan, usually within a few minutes. It places no
   * calls to the agent, so nothing is billed per minute. To have Roark call the
   * agent to explore it afterwards, request a resource generation (POST
   * /v1/simulation/generations/resources) with explore enabled. It needs the
   * 'simulation:create' and 'metric:create' permissions. For a key without them, a
   * connected agent is created without its tests and `provider: roark` is refused
   * with 403.
   */
  setUpTests?: boolean;

  /**
   * With `provider: roark` only. Every other setting of the agent's first version,
   * such as sub-agents, handoffs, fallback models, turn taking and limits. A setting
   * sent both here and in its own field above is refused. When `subAgents` is sent
   * it must include `main`, and whatever `main` leaves empty comes from the fields
   * above.
   */
  settings?: AgentCreateParams.Settings | null;

  /**
   * With `provider: roark` only. The transcriber the agent hears with. The one
   * recommended for the agent's industry when omitted. `GET /v1/agent/options` lists
   * them.
   */
  stt?: AgentCreateParams.Stt | null;

  /**
   * With `provider: roark` only. Build from a template. HOME_ASSISTANT: a voice
   * assistant for a device at home, such as a Raspberry Pi with a wake word. The
   * agent runs a fixed starter prompt, or the `prompt` you send, with no opening
   * line unless you send a `greeting`. It gets industry OTHER and the device tools
   * get_time and get_weather as its own tools. It takes voice alone unless you send
   * `modalities`, because device tools do not run in chats. It replaces `industry`
   * and `industryDescription`, and its prompt is not written from `jobDescription`
   * or `websiteUrl`.
   */
  template?: 'HOME_ASSISTANT' | null;

  /**
   * With `provider: roark` only. The ids of the project's tools the agent can call.
   */
  tools?: Array<string> | null;

  /**
   * With `provider: roark` only. The voice the agent speaks with. When omitted along
   * with `voice`, a voice on the model recommended for the agent's industry.
   * `GET /v1/agent/options` lists the voices.
   */
  tts?: AgentCreateParams.Tts | null;

  /**
   * With `provider: roark` only. The display name of the voice. A prompt Roark
   * writes matches its delivery to it. Choose the voice itself with `tts`.
   */
  voice?: string | null;

  /**
   * The business's website. Simulation setup reads it, and so does Roark when it
   * writes the agent's prompt.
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

  /**
   * With `provider: roark` only. The text model the agent thinks with. The one
   * recommended for the agent's industry when omitted. `GET /v1/agent/options` lists
   * them.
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
   * With `provider: roark` only. Every other setting of the agent's first version,
   * such as sub-agents, handoffs, fallback models, turn taking and limits. A setting
   * sent both here and in its own field above is refused. When `subAgents` is sent
   * it must include `main`, and whatever `main` leaves empty comes from the fields
   * above.
   */
  export interface Settings {
    backgroundNoise?:
      | 'NONE'
      | 'AIRPORT'
      | 'CHILDREN_PLAYING'
      | 'CITY'
      | 'COFFEE_SHOP'
      | 'CONSTRUCTION'
      | 'CRYING_BABY'
      | 'DRIVING'
      | 'LIBRARY'
      | 'OFFICE'
      | 'THUNDERSTORM'
      | 'TRAIN'
      | null;

    backgroundNoiseUrl?: string | null;

    backgroundNoiseVolume?: number | null;

    callMaxDurationSeconds?: number | null;

    callSilenceTimeoutSeconds?: number | null;

    chatInactivityTimeoutSeconds?: number | null;

    chatMaxDurationSeconds?: number | null;

    deviceToolSource?: 'AGENT' | 'DEVICE' | null;

    endCallGoodbyeMessage?: string | null;

    endDetectionPhrases?: Array<string>;

    endDetectionReasons?: Array<string>;

    firstMessage?: string | null;

    firstMessageAudioUrl?: string | null;

    firstMessageMode?: 'SPEAK_TEXT' | 'PLAY_AUDIO' | 'WAIT_FOR_CALLER' | null;

    idleMaxCount?: number | null;

    idleMessages?: Array<string>;

    idleTimeoutSeconds?: number | null;

    interruptionMode?: 'ALLOW' | 'BLOCK' | null;

    /**
     * Replaces every knowledge base, at most 20.
     */
    knowledgeBases?: Array<Settings.KnowledgeBase>;

    language?: string | null;

    modalities?: Array<'voice' | 'chat' | 'call'>;

    subAgents?: Array<Settings.SubAgent>;

    vadMaxSilenceSecs?: number | null;

    vadStartSecs?: number | null;

    vadStopSecs?: number | null;
  }

  export namespace Settings {
    export interface KnowledgeBase {
      /**
       * A knowledge base of the project.
       */
      knowledgeBaseId: string;

      /**
       * Omit to follow the latest copy until the next publish. Send back the
       * pinnedContentHash you read to keep that copy.
       */
      pinnedContentHash?: string | null;
    }

    export interface SubAgent {
      handoffs: Array<SubAgent.Handoff>;

      isInitial: boolean;

      key: 'main' | string;

      modelConfigs: Array<SubAgent.UnionMember0 | SubAgent.UnionMember1>;

      name: string | null;

      systemPrompt: string | null;

      tools: Array<SubAgent.Tool>;
    }

    export namespace SubAgent {
      export interface Handoff {
        description: string;

        history: 'SHARED' | 'NONE';

        note: string | null;

        once: boolean;

        to: 'main' | string;
      }

      export interface UnionMember0 {
        llm: Array<UnionMember0.Llm>;

        stt: Array<UnionMember0.Stt>;

        tts: Array<UnionMember0.Tt>;

        type: 'CASCADE';
      }

      export namespace UnionMember0 {
        export interface Llm {
          model: string;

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

          maxTokens?: number | null;

          temperature?: number | null;
        }

        export interface Stt {
          model: string;

          provider:
            | 'DEEPGRAM'
            | 'OPENAI_WHISPER'
            | 'SPEECHMATICS'
            | 'ASSEMBLYAI'
            | 'ELEVENLABS'
            | 'SONIOX'
            | 'SMALLEST'
            | 'AIRCAPS';

          endpointingMs?: number | null;

          keyterms?: Array<string>;

          smartFormat?: boolean | null;

          turnDetection?: 'pipeline' | 'provider' | null;
        }

        export interface Tt {
          model: string;

          provider:
            | 'CARTESIA'
            | 'ELEVENLABS'
            | 'OPENAI'
            | 'RIME'
            | 'ASSEMBLYAI'
            | 'DEEPGRAM'
            | 'FISH_AUDIO'
            | 'SMALLEST';

          voiceId: string;

          similarityBoost?: number | null;

          speed?: number | null;

          stability?: number | null;
        }
      }

      export interface UnionMember1 {
        speechToSpeech: UnionMember1.SpeechToSpeech;

        type: 'SPEECH_TO_SPEECH';
      }

      export namespace UnionMember1 {
        export interface SpeechToSpeech {
          model: string;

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

          backendModel?: string | null;

          backendReasoningEffort?: 'low' | 'medium' | 'high' | null;

          maxOutputTokens?: number | null;

          temperature?: number | null;

          voice?: string | null;
        }
      }

      export interface Tool {
        pinnedVersion: number | null;

        toolDefinitionId: string;
      }
    }
  }

  /**
   * With `provider: roark` only. The transcriber the agent hears with. The one
   * recommended for the agent's industry when omitted. `GET /v1/agent/options` lists
   * them.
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
   * With `provider: roark` only. The voice the agent speaks with. When omitted along
   * with `voice`, a voice on the model recommended for the agent's industry.
   * `GET /v1/agent/options` lists the voices.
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

  provider?:
    | 'roark'
    | 'custom'
    | 'vapi'
    | 'retell'
    | 'elevenlabs'
    | 'livekit'
    | 'livekit-self-hosted'
    | 'bland'
    | 'kore'
    | 'google-ces'
    | 'pipecat-cloud'
    | 'pipecat-self-hosted';

  searchText?: string;
}

export declare namespace Agent {
  export {
    type AgentCreateResponse as AgentCreateResponse,
    type AgentUpdateResponse as AgentUpdateResponse,
    type AgentListResponse as AgentListResponse,
    type AgentDeleteResponse as AgentDeleteResponse,
    type AgentGetByIDResponse as AgentGetByIDResponse,
    type AgentListOptionsResponse as AgentListOptionsResponse,
    type AgentCreateParams as AgentCreateParams,
    type AgentUpdateParams as AgentUpdateParams,
    type AgentListParams as AgentListParams,
  };
}
