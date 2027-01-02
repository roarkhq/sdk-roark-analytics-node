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
   * Changes an agent in one call: its prompt, greeting, voice, model, transcriber,
   * language, turn taking, tools or knowledge base. Fields left out keep their
   * values, `autoimprove` included, and a value the agent already has changes
   * nothing, so a repeated request is safe. For an agent Roark runs, a change to its
   * prompt, models, tools or other settings goes live as a new version within
   * seconds, and conversations in progress finish on the version they started on.
   * Send `saveAsDraft: true` to save it on the agent's draft instead. An open draft
   * moves onto the new version with its own changes; when both changed the same
   * setting, the draft is kept as it was and `update.draft` names what to review,
   * which includes settings an earlier version changed. A person can bring that
   * draft up to date in the Roark app; over the API, discard it and send its
   * settings again with `saveAsDraft: true`. All of the request is saved or none of
   * it. A field this update does not know is refused with 400. `PUT` changes only
   * what is sent. An agent managed by config as code is refused with 409
   * (`agent_config_managed`): change it in your config and apply.
   *
   * @example
   * ```ts
   * const agent = await client.agent.update(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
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
   * const agent = await client.agent.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  delete(agentID: string, options?: RequestOptions): APIPromise<AgentDeleteResponse> {
    return this._client.delete(path`/v1/agent/${agentID}`, options);
  }

  /**
   * Returns a specific agent by its ID. For an agent Roark runs it includes the
   * settings of the live version, by the names an update takes: read it, change what
   * you want and send it back with `PUT /v1/agent/{agentId}`.
   *
   * @example
   * ```ts
   * const response = await client.agent.getByID(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  getByID(agentID: string, options?: RequestOptions): APIPromise<AgentGetByIDResponse> {
    return this._client.get(path`/v1/agent/${agentID}`, options);
  }

  /**
   * Returns the models, transcribers and voices an agent Roark runs can use in this
   * project: what you can send as `llm`, `stt` and `tts` when you create an agent
   * with `provider: roark`. Also returns what can isolate the voice of the caller,
   * with its delay, price and quality.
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
     * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
     * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
     * could not reach the agent for, judge at no extra cost or decide on with one call
     * is left out. Roark keeps it, so updating or deleting it returns 409
     * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
     * `planId`, or copy it into a plan you can change. Null until the test of a fix is
     * kept.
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

    /**
     * Where the config of an agent managed by config as code lives, as the CLI that
     * applied it said. Read only: the next apply sets it.
     */
    configSource?: Data.ConfigSource | null;

    /**
     * Where the agent's unpublished draft stands.
     */
    draft?: Data.Draft | null;

    /**
     * The line the agent opens a conversation with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it opens
     * another way (see `settings.firstMessageMode`).
     */
    greeting?: string | null;

    /**
     * The knowledge bases the agent answers from. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run.
     */
    knowledgeBases?: Array<Data.KnowledgeBase> | null;

    /**
     * The language the agent speaks, as ISO 639-1. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when none is set.
     */
    language?: string | null;

    /**
     * The text model the agent thinks with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    llm?: Data.Llm | null;

    /**
     * The prompt the agent runs. Returned when reading, creating or updating one
     * agent. Null for an agent Roark does not run.
     */
    prompt?: string | null;

    /**
     * Every setting of the version the agent runs.
     */
    settings?: Data.Settings | null;

    /**
     * The transcriber the agent hears with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    stt?: Data.Stt | null;

    /**
     * The project's tools the main agent can call. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run.
     */
    tools?: Array<Data.Tool> | null;

    /**
     * The voice the agent speaks with. Returned when reading, creating or updating one
     * agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    tts?: Data.Tts | null;

    /**
     * Who decides when the caller has finished: `roark`, by the vad settings and its
     * entry of `turnTaking`, else the model the agent runs on, by its entry of
     * `turnTaking`. Read-only. Null while the agent has no model or takes only chats.
     */
    turnTakingInUse?:
      | 'roark'
      | 'openaiLive'
      | 'openaiRealtime'
      | 'geminiLive'
      | 'grokVoice'
      | 'novaSonic'
      | 'ultravox'
      | 'elevenRealtime'
      | 'rimePrism'
      | 'phonic'
      | 'smallestHydra'
      | 'deepgramFlux'
      | 'speechmaticsAgent'
      | 'soniox'
      | 'smallestPulse'
      | 'aircaps'
      | null;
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
       * managed by config as code, ever go live by themselves. Read: what applies to the
       * agent, its own setting or else its project's default.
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
       * small prompt changes to an agent built on Roark and not managed by config as
       * code; any other fix waits for someone to apply it. A fix started with an API key
       * always waits. Null while nobody has chosen: the fix waits for someone to apply
       * it.
       */
      goLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * The parts of the agent that only you change. Roarky leaves them alone when it
       * improves the agent by itself, and still changes them when a person asks it to.
       * Every other part Roarky may change. PROMPT: the instructions the agent and its
       * sub-agents follow; CALL_SETTINGS: how a conversation starts and ends: the first
       * message, end phrases and timeouts, and what the agent says while a tool runs;
       * TRANSCRIBER: the transcriber that hears the caller, with its key terms;
       * LLM_MODEL: the language model, with its temperature and token limit; VOICE: the
       * voice the agent speaks in, with its speed and stability; LANGUAGE: the language
       * the agent listens and speaks in; TURN_TAKING: when the agent replies and whether
       * callers can interrupt; SUB_AGENTS: the sub-agents the agent hands a conversation
       * to, and when; TOOLS: the tools the agent can use during a conversation; OTHER:
       * any other setting of an agent Roark connects to. Read: the agent's own setting,
       * else the project's default. Empty when Roarky may change everything, the
       * default.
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

    /**
     * Where the config of an agent managed by config as code lives, as the CLI that
     * applied it said. Read only: the next apply sets it.
     */
    export interface ConfigSource {
      /**
       * When the config of the agent was last applied, in ISO 8601 format
       */
      appliedAt: string;

      branch: string | null;

      /**
       * The commit that was applied. Null when the files had changes that were not
       * committed
       */
      commitSha: string | null;

      /**
       * The config file of the agent, from the top of the repository
       */
      file: string | null;

      /**
       * Whether the CLI read this from a GitHub Actions run or from git in the folder
       */
      origin: 'GITHUB_ACTIONS' | 'GIT' | null;

      /**
       * Whether Roark opens a GitHub pull request with each new fix of the agent: ON, or
       * what stands in the way (NOT_OPEN, NO_SOURCE, NO_BRANCH, NOT_GITHUB,
       * CONFIG_FORMAT_NOT_SUPPORTED, NOT_CONNECTED, NO_ACCESS, SUSPENDED, ARCHIVED,
       * PUBLIC_REPOSITORY). NOT_OPEN: pull requests are not switched on for the
       * organization. NO_SOURCE and NO_BRANCH: no apply said where it ran.
       * PUBLIC_REPOSITORY: public, and not allowed for this repository. May get new
       * values. Null when the organization cannot connect GitHub.
       */
      pullRequests: string | null;

      /**
       * The repository the config was applied from. Null when no apply named it
       */
      repository: string | null;

      /**
       * The host of the repository. Null when no apply named it
       */
      repositoryHost: string | null;

      /**
       * The folder the paths in the config are read from, from the top of the
       * repository: the config folder, or for a TypeScript config the folder the apply
       * ran in. Empty when it is the top itself, and null when no apply named it
       */
      root: string | null;

      /**
       * When an apply last said where it ran, in ISO 8601 format. Earlier than
       * `appliedAt` when the later ones did not say
       */
      sourceAt: string | null;

      /**
       * The files its values are loaded from, by the field that loads each
       */
      valueFiles: { [key: string]: string };
    }

    /**
     * Where the agent's unpublished draft stands.
     */
    export interface Draft {
      /**
       * The published version the draft builds on.
       */
      baseVersionId: string | null;

      /**
       * Another version went live since, and the draft was not moved onto it because
       * both changed the same settings. It cannot be published until it is brought up to
       * date, which is done in the Roark app. Over the API, discard it with
       * `DELETE /v1/agent/{agentId}/draft` and send the settings you want to keep again
       * with `PUT /v1/agent/{agentId}` and `saveAsDraft: true`: the new draft starts
       * from the live version. On an agent managed by config as code, change them in
       * your config and apply instead.
       */
      behindLive: boolean;

      /**
       * The settings that the draft and the live version both changed, to different
       * values. The draft still holds its own. Empty unless `behindLive`.
       */
      needsReview: Array<string>;

      /**
       * Increases with every edit. Send it back as `expectedRevision` when you publish
       * the draft.
       */
      revision: number;
    }

    /**
     * A knowledge base the agent answers from.
     */
    export interface KnowledgeBase {
      /**
       * The size of the copy this version reads, in bytes. Null when there is no copy to
       * read yet.
       */
      byteSize: number | null;

      /**
       * Writing the search index of that copy failed. Saving or uploading the knowledge
       * base again retries it.
       */
      indexFailed: boolean;

      /**
       * Whether the copy this version reads can be searched yet. The agent searches
       * every knowledge base when it needs to, and a version publishes only once each
       * one can be searched.
       */
      indexed: boolean;

      /**
       * The knowledge base.
       */
      knowledgeBaseId: string;

      /**
       * The knowledge base was edited after this version was pinned to it. Publishing
       * again with pinnedContentHash omitted moves the agent to the newer copy.
       */
      newerCopyAvailable: boolean;

      /**
       * The copy of its content this version reads (its contentHash then). Null on a
       * draft that follows the latest copy; publishing pins it.
       */
      pinnedContentHash: string | null;
    }

    /**
     * The text model the agent thinks with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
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
     * Every setting of the version the agent runs.
     */
    export interface Settings {
      /**
       * A background preset.
       */
      backgroundNoise:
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

      /**
       * A custom background recording, instead of a preset.
       */
      backgroundNoiseUrl: string | null;

      /**
       * 0 to 1.
       */
      backgroundNoiseVolume: number | null;

      callMaxDurationSeconds: number | null;

      callSilenceTimeoutSeconds: number | null;

      chatInactivityTimeoutSeconds: number | null;

      chatMaxDurationSeconds: number | null;

      /**
       * Where a device conversation's device tools come from. `AGENT` (or null): the
       * agent's own. `DEVICE`: the device sends its own as `tools` when it starts or
       * connects the conversation, and they are used in place of the agent's.
       */
      deviceToolSource: 'AGENT' | 'DEVICE' | null;

      /**
       * The goodbye the agent says with endCallGoodbyeMode SPEAK_TEXT, and, with no mode
       * set, when it ends the call. In a chat it is the last message, unless
       * endCallGoodbyeMode is MODEL_DECIDES or SAY_NOTHING.
       */
      endCallGoodbyeMessage: string | null;

      /**
       * What the agent says as a call ends, both when it ends the call and when nobody
       * speaks, the same on phone, web and device calls. `MODEL_DECIDES`: a goodbye in
       * its own words. `SPEAK_TEXT`: `endCallGoodbyeMessage`, then required.
       * `SAY_NOTHING`: no goodbye; when the agent ends the call itself, some models can
       * still say a few words first. Null: `endCallGoodbyeMessage` is said only when the
       * agent ends the call, and every other goodbye is in its own words.
       */
      endCallGoodbyeMode: 'MODEL_DECIDES' | 'SPEAK_TEXT' | 'SAY_NOTHING' | null;

      /**
       * Phrases that end the call when the caller says them, matched anywhere in what
       * they say.
       */
      endDetectionPhrases: Array<string>;

      /**
       * When the agent may decide to end the call itself.
       */
      endDetectionReasons: Array<string>;

      /**
       * What the agent says first, with firstMessageMode SPEAK_TEXT.
       */
      firstMessage: string | null;

      /**
       * The audio a call opens with, with firstMessageMode PLAY_AUDIO.
       */
      firstMessageAudioUrl: string | null;

      firstMessageMode: 'SPEAK_TEXT' | 'PLAY_AUDIO' | 'WAIT_FOR_CALLER' | null;

      idleMaxCount: number | null;

      idleMessages: Array<string>;

      idleTimeoutSeconds: number | null;

      interruptionMode: 'ALLOW' | 'BLOCK' | null;

      /**
       * The knowledge bases the agent answers from, and the copy of each it reads.
       */
      knowledgeBases: Array<Settings.KnowledgeBase>;

      /**
       * ISO 639-1, e.g. en.
       */
      language: string | null;

      /**
       * Whether the agent talks by voice, in chats, or both: `voice`, `chat`. A new
       * agent takes both, or voice alone when its model cannot run a chat or its
       * template starts with voice.
       */
      modalities: Array<'voice' | 'chat'>;

      /**
       * The main agent (key `main`) first, then the sub-agents it can hand the call to.
       */
      subAgents: Array<Settings.SubAgent>;

      /**
       * Settings of whoever decides when the caller has finished, one entry per
       * detector. The entry of the one in use applies; the others are kept and used when
       * the agent switches to them. A setting left out is not sent, and the model's own
       * default applies. `roark.interruptMinSpeechSecs`: Roark's detector: Speech needed
       * to interrupt. How long the caller must talk over the agent. 0.2 to 3 seconds.
       * Left out, it is 0.2, or off when "Words needed to interrupt" is set.
       * `roark.interruptMinWords`: Roark's detector: Words needed to interrupt. How many
       * words the caller must say over the agent. 1 to 10 words. Left out, it is 1, or
       * off when "Speech needed to interrupt" is set. `roark.interruptPhrases`: Roark's
       * detector: Words that always interrupt. One of these stops the agent, however
       * short. Up to 100 phrases of 40 characters each. Left out, there are none.
       * `openaiLive.speechEagerness`: GPT Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `openaiRealtime.type`: GPT Realtime: How it decides. `pauses` is "By pauses",
       * `meaning` is "By meaning". Left out, it is "pauses". Settings of another way
       * than the one chosen are refused, so take them out when changing it.
       * `openaiRealtime.stopSecs`: GPT Realtime: Pause before replying. Only accepted
       * when `openaiRealtime.type` is "pauses" or left out. The quiet that must pass
       * before the agent may reply. 0.2 to 2 seconds. Left out, it is 0.5.
       * `openaiRealtime.speechLevel`: GPT Realtime: Sound level that counts as speech.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. From 0 to 1.
       * Raise it where there is background noise. 0 to 1. Left out, it is 0.5.
       * `openaiRealtime.preSpeechSecs`: GPT Realtime: Sound kept before speech starts.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. Keeps the
       * caller's first syllable from being clipped. 0 to 1 second. Left out, it is 0.3.
       * `openaiRealtime.speechEagerness`: GPT Realtime: Response timing. Only accepted
       * when `openaiRealtime.type` is "meaning". How soon the agent starts to reply when
       * the caller pauses. "high" is Quick: Replies sooner during a pause. Suits short
       * answers, such as yes or no. "medium" is Balanced: Replies when the caller sounds
       * done. "low" is Patient: Gives callers more time to finish, such as an order
       * number read in groups. Left out, it is "medium". `openaiRealtime.noiseFilter`:
       * GPT Realtime: Noise filter. Cleans the caller's audio before the model hears it.
       * Can leave out a caller who is more than about 1 meter from the microphone.
       * "none" is Off: The model hears the caller as they are. "near" is Close
       * microphone: Made by OpenAI for a headset, or a phone held to the ear. "far" is
       * Far microphone: Made by OpenAI for a laptop or a meeting room. Left out, it is
       * "none". `openaiRealtime.noiseFilterStrength`: GPT Realtime: Noise filter
       * strength. From 0 to 1. Higher takes out more noise. 0 to 1. Left out, it is 1.
       * `geminiLive.speechEagerness`: Gemini Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "low" is Patient: Gives callers
       * more time to finish, such as an order number read in groups. Left out, it is
       * "high". `geminiLive.stopSecs`: Gemini Live: Pause before replying. The quiet
       * that must pass before the agent may reply. 0.1 to 3 seconds. Left out, it is
       * 0.8. `geminiLive.speechPickup`: Gemini Live: Picking up speech. What counts as
       * the caller starting to speak. "easily" is Easily: Hears quiet speech, and more
       * background sound. "clear" is Clear speech only: Ignores more background sound,
       * and may miss quiet speech. Left out, it is "easily". `geminiLive.preSpeechSecs`:
       * Gemini Live: Sound kept before speech starts. Keeps the caller's first syllable
       * from being clipped. 0 to 1 second. Left out, it is the model's own default.
       * `novaSonic.speechEagerness`: Nova Sonic: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is the model's own
       * default. `ultravox.stopSecs`: Ultravox: Pause before replying. The quiet that
       * must pass before the agent may reply. 0.096 to 3.2 seconds. Left out, it is
       * 0.384. `ultravox.startSecs`: Ultravox: Speech to start a turn. How long someone
       * talks before it counts, so a cough or a noise does not. 0 to 0.96 seconds. Left
       * out, it is 0. `ultravox.interruptMinSpeechSecs`: Ultravox: Speech needed to
       * interrupt. How long the caller must talk over the agent. 0 to 1.92 seconds. Left
       * out, it is 0.09. `ultravox.speechLevel`: Ultravox: Sound level that counts as
       * speech. From 0 to 1. Raise it where there is background noise. 0.1 to 1. Left
       * out, it is 0.2. `rimePrism.speechEagerness`: Rime Prism: Response timing. How
       * soon the agent starts to reply when the caller pauses. "auto" is Auto: Balanced,
       * and waits longer with a caller who keeps going after a pause. "high" is Quick:
       * Replies sooner during a pause. Suits short answers, such as yes or no. "medium"
       * is Balanced: Replies when the caller sounds done. "low" is Patient: Gives
       * callers more time to finish, such as an order number read in groups. Left out,
       * it is "auto". `rimePrism.stopSecs`: Rime Prism: Pause before replying. The quiet
       * that must pass before the agent may reply. 0 to 5 seconds. Left out, it is the
       * model's own default. `rimePrism.maxSilenceSecs`: Rime Prism: Longest pause. How
       * long the agent waits when the caller sounds unfinished. 1 to 10 seconds. Left
       * out, it is 5. `rimePrism.interruptMinWords`: Rime Prism: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `rimePrism.interruptPhrases`: Rime Prism: Words that always
       * interrupt. One of these stops the agent, however short. Up to 100 phrases of 40
       * characters each. Left out, there are none. `rimePrism.neverInterruptPhrases`:
       * Rime Prism: Words that never interrupt. The agent talks through these. Up to 100
       * phrases of 40 characters each. Left out, there are none.
       * `rimePrism.replyOpener`: Rime Prism: After an interruption. How the reply opens
       * once the caller has stopped the agent. "none" is Straight away: Goes straight to
       * the reply. "auto" is A short word: Opens with a word such as "Okay" or "Hmm".
       * Left out, it is "none". `phonic.speechEagerness`: Phonic: Response timing. How
       * soon the agent starts to reply when the caller pauses. "high" is Quick: Replies
       * sooner during a pause. Suits short answers, such as yes or no. "medium" is
       * Balanced: Replies when the caller sounds done. "relaxed" is Relaxed: Waits a
       * little longer than Balanced. "measured" is Measured: Waits longer than Relaxed,
       * and less than Patient. "low" is Patient: Gives callers more time to finish, such
       * as an order number read in groups. "lowest" is Very patient: Waits the longest.
       * Left out, it is "medium". `phonic.interruptMinWords`: Phonic: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `deepgramFlux.endCertainty`: Flux: Certainty before replying.
       * How sure the model must be that the caller has finished. Higher waits longer.
       * 0.5 to 0.95. Left out, it is 0.7. `deepgramFlux.maxSilenceSecs`: Flux: Longest
       * pause. How long the agent waits when the caller sounds unfinished. 0.5 to 10
       * seconds. Left out, it is 5. `speechmaticsAgent.stopSecs`: Linden 1: Pause before
       * replying. The quiet that must pass before the agent may reply. 0.2 to 3 seconds.
       * Left out, it is 0.2. `soniox.endReadiness`: Soniox v6: Readiness to end a turn.
       * Above 0 replies sooner. Below 0 waits longer for callers who pause. -1 to 1.
       * Left out, it is 0. `soniox.maxSilenceSecs`: Soniox v6: Longest pause. How long
       * the agent waits when the caller sounds unfinished. 0.5 to 3 seconds. Left out,
       * it is 2. `soniox.endSooner`: Soniox v6: End the turn sooner. Saves time on the
       * last words, so more of them may be misheard. It works against a readiness
       * below 0. "none" is No: Takes the usual time over the last words. "little" is A
       * little: Replies a little sooner. A few more words may be misheard. "more" is
       * More: Replies sooner. More words may be misheard. "most" is Most: Replies as
       * soon as it can. The most words may be misheard. Left out, it is "none".
       * `aircaps.speechEagerness`: AirCaps Live-1: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `aircaps.endCertainty`: AirCaps Live-1: Certainty before replying. How sure the
       * model must be that the caller has finished. Higher waits longer. 0.2 to 0.9.
       * Left out, it is the model's own default. `aircaps.stopSecs`: AirCaps Live-1:
       * Pause before replying. The quiet that must pass before the agent may reply. 0 to
       * 1 second. Left out, it is the model's own default. `aircaps.maxSilenceSecs`:
       * AirCaps Live-1: Longest pause. How long the agent waits when the caller sounds
       * unfinished. 0.5 to 5 seconds. Left out, it is 2.56. `aircaps.speechLevel`:
       * AirCaps Live-1: Sound level that counts as speech. From 0 to 1. Raise it where
       * there is background noise. 0.3 to 0.9. Left out, it is the model's own default.
       * Null sets nothing.
       */
      turnTaking: Settings.TurnTaking | null;

      /**
       * The longest silence the agent waits through when the caller sounds unfinished,
       * never shorter than vadStopSecs. Null uses vadStopSecs when that is set, else the
       * default.
       */
      vadMaxSilenceSecs: number | null;

      /**
       * Seconds of speech before it counts as the caller talking. Null uses the default.
       */
      vadStartSecs: number | null;

      /**
       * Seconds of silence before the agent checks whether the caller has finished. Null
       * uses the default.
       */
      vadStopSecs: number | null;

      /**
       * Reduces background voices and noise on calls. `ON` adds a short delay to each
       * answer (0.08 s with `NEARFIELD`). Someone who speaks while the caller is silent
       * may still be heard. Null: Roark's default, `OFF` today. Refused on a model that
       * isolates the voice itself (Ultravox) and beside a model's own noise filter
       * (`turnTaking.openaiRealtime.noiseFilter`).
       */
      voiceIsolationMode: 'OFF' | 'ON' | null;

      /**
       * What isolates the voice, used while `voiceIsolationMode` is `ON`. Null: nobody
       * chose, so Roark does, today `NEARFIELD`. `GET /v1/agent/options` lists them. The
       * call says which one ran.
       */
      voiceIsolationProvider: 'NEARFIELD' | null;

      /**
       * How many seconds a tool runs before whileToolRunsMessage is said, 1 to 30.
       */
      whileToolRunsAfterSeconds: number | null;

      /**
       * The line the agent says with whileToolRunsMode SPEAK_TEXT. A tool with a line of
       * its own says that instead.
       */
      whileToolRunsMessage: string | null;

      /**
       * What the agent says on a call while a tool runs. `MODEL_DECIDES`: whatever its
       * model says by itself. `SAY_NOTHING`: the model is kept quiet; some models can
       * still say a few words of their own. `SPEAK_TEXT`: `whileToolRunsMessage` once a
       * tool has run for `whileToolRunsAfterSeconds`, both then required. A choice the
       * model of the agent does not have is refused. Null: the same as `MODEL_DECIDES`.
       */
      whileToolRunsMode: 'MODEL_DECIDES' | 'SAY_NOTHING' | 'SPEAK_TEXT' | null;
    }

    export namespace Settings {
      export interface KnowledgeBase {
        knowledgeBaseId: string;

        pinnedContentHash: string | null;
      }

      /**
       * A speaker in the conversation. A sub-agent without model configs runs on the
       * main agent's.
       */
      export interface SubAgent {
        handoffs: Array<SubAgent.Handoff>;

        /**
         * The call opens as this sub-agent instead of the main agent.
         */
        isInitial: boolean;

        /**
         * `main` for the main agent; otherwise letters, digits, `_` or `-`.
         */
        key: string;

        /**
         * Up to three, in the order a call tries them. Empty on a sub-agent: it runs on
         * the main agent's. The main agent needs one.
         */
        modelConfigs: Array<SubAgent.AgentCascadeModelConfig | SubAgent.AgentSpeechToSpeechModelConfig>;

        /**
         * How the agent refers to this speaker.
         */
        name: string | null;

        /**
         * The speaker's prompt. Actions go in it as tokens: `#{press_keys:1w2#}` presses
         * keys on the keypad (`w` waits), `#{caller_keys:1}` is the caller pressing keys,
         * `#{end_call}` ends the call, `#{tool:<toolDefinitionId>}` calls a bound tool,
         * and `@{agent:<key>}` hands off to a sub-agent.
         */
        systemPrompt: string | null;

        /**
         * The custom, calendar and MCP tools the speaker can call. Built-in tools are not
         * bound here: write a `#{press_keys:...}` action in the prompt for the keypad, set
         * `endDetectionReasons` to end calls, and use `handoffs` to hand off. A bound
         * dtmf, end_call or handoff tool is refused.
         */
        tools: Array<SubAgent.Tool>;
      }

      export namespace SubAgent {
        export interface Handoff {
          /**
           * When to hand off, in the words the model is given.
           */
          description: string;

          /**
           * SHARED: the new speaker hears the conversation so far. NONE: it starts fresh.
           */
          history: 'SHARED' | 'NONE';

          /**
           * Added to the new speaker's prompt at the handoff, such as a warm-transfer brief.
           */
          note: string | null;

          /**
           * At most once per call.
           */
          once: boolean;

          /**
           * The key of the sub-agent that takes over; `main` for the main agent.
           */
          to: string;
        }

        /**
         * A transcriber, a text model and a voice. A component that fails during a call
         * moves to its next entry; the others stay.
         */
        export interface AgentCascadeModelConfig {
          /**
           * One to three text models, in the order a call tries them.
           */
          llm: Array<AgentCascadeModelConfig.Llm>;

          /**
           * One to three transcribers, in the order a call tries them.
           */
          stt: Array<AgentCascadeModelConfig.Stt>;

          /**
           * One to three voices, in the order a call tries them.
           */
          tts: Array<AgentCascadeModelConfig.Tt>;

          type: 'CASCADE';
        }

        export namespace AgentCascadeModelConfig {
          /**
           * A text model. Null settings use the default.
           */
          export interface Llm {
            maxTokens: number | null;

            /**
             * Any text model id the provider accepts.
             */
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

            /**
             * Between 0 and 2; many models take at most 1, and some take none.
             */
            temperature: number | null;
          }

          /**
           * A transcriber. Null settings use the default.
           */
          export interface Stt {
            /**
             * How long the transcriber waits before it ends a turn.
             */
            endpointingMs: number | null;

            /**
             * Words and phrases the transcriber should listen for.
             */
            keyterms: Array<string>;

            /**
             * Any transcriber model id the provider accepts.
             */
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

            smartFormat: boolean | null;

            /**
             * Who decides when the caller has finished: `pipeline` for Roark, `provider` for a
             * transcriber that can. Null uses the default of the model. Changing `stt` to
             * another model puts it back to null.
             */
            turnDetection: 'pipeline' | 'provider' | null;
          }

          /**
           * A voice. Null settings use the default.
           */
          export interface Tt {
            /**
             * Any voice model id the provider accepts.
             */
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

            /**
             * 0 to 1, ElevenLabs.
             */
            similarityBoost: number | null;

            /**
             * 0.5 to 2.
             */
            speed: number | null;

            /**
             * 0 to 1, ElevenLabs.
             */
            stability: number | null;

            /**
             * Any voice id the provider accepts, including your own voices.
             */
            voiceId: string;
          }
        }

        /**
         * One model that hears the caller and speaks with its own voice.
         */
        export interface AgentSpeechToSpeechModelConfig {
          /**
           * A model that hears the caller and speaks with its own voice. Null settings use
           * the default.
           */
          speechToSpeech: AgentSpeechToSpeechModelConfig.SpeechToSpeech;

          type: 'SPEECH_TO_SPEECH';
        }

        export namespace AgentSpeechToSpeechModelConfig {
          /**
           * A model that hears the caller and speaks with its own voice. Null settings use
           * the default.
           */
          export interface SpeechToSpeech {
            /**
             * OpenAI Live models only: the text model they delegate to.
             */
            backendModel: string | null;

            /**
             * OpenAI Live models only: how hard that text model reasons.
             */
            backendReasoningEffort: 'low' | 'medium' | 'high' | null;

            maxOutputTokens: number | null;

            /**
             * Any speech-to-speech model id the provider accepts.
             */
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

            /**
             * Between 0 and 2; many models take at most 1, and some take none.
             */
            temperature: number | null;

            /**
             * The model's own voice.
             */
            voice: string | null;
          }
        }

        export interface Tool {
          /**
           * The tool version the agent runs; null runs the tool's latest declared version.
           */
          pinnedVersion: number | null;

          toolDefinitionId: string;
        }
      }

      /**
       * Settings of whoever decides when the caller has finished, one entry per
       * detector. The entry of the one in use applies; the others are kept and used when
       * the agent switches to them. A setting left out is not sent, and the model's own
       * default applies. `roark.interruptMinSpeechSecs`: Roark's detector: Speech needed
       * to interrupt. How long the caller must talk over the agent. 0.2 to 3 seconds.
       * Left out, it is 0.2, or off when "Words needed to interrupt" is set.
       * `roark.interruptMinWords`: Roark's detector: Words needed to interrupt. How many
       * words the caller must say over the agent. 1 to 10 words. Left out, it is 1, or
       * off when "Speech needed to interrupt" is set. `roark.interruptPhrases`: Roark's
       * detector: Words that always interrupt. One of these stops the agent, however
       * short. Up to 100 phrases of 40 characters each. Left out, there are none.
       * `openaiLive.speechEagerness`: GPT Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `openaiRealtime.type`: GPT Realtime: How it decides. `pauses` is "By pauses",
       * `meaning` is "By meaning". Left out, it is "pauses". Settings of another way
       * than the one chosen are refused, so take them out when changing it.
       * `openaiRealtime.stopSecs`: GPT Realtime: Pause before replying. Only accepted
       * when `openaiRealtime.type` is "pauses" or left out. The quiet that must pass
       * before the agent may reply. 0.2 to 2 seconds. Left out, it is 0.5.
       * `openaiRealtime.speechLevel`: GPT Realtime: Sound level that counts as speech.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. From 0 to 1.
       * Raise it where there is background noise. 0 to 1. Left out, it is 0.5.
       * `openaiRealtime.preSpeechSecs`: GPT Realtime: Sound kept before speech starts.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. Keeps the
       * caller's first syllable from being clipped. 0 to 1 second. Left out, it is 0.3.
       * `openaiRealtime.speechEagerness`: GPT Realtime: Response timing. Only accepted
       * when `openaiRealtime.type` is "meaning". How soon the agent starts to reply when
       * the caller pauses. "high" is Quick: Replies sooner during a pause. Suits short
       * answers, such as yes or no. "medium" is Balanced: Replies when the caller sounds
       * done. "low" is Patient: Gives callers more time to finish, such as an order
       * number read in groups. Left out, it is "medium". `openaiRealtime.noiseFilter`:
       * GPT Realtime: Noise filter. Cleans the caller's audio before the model hears it.
       * Can leave out a caller who is more than about 1 meter from the microphone.
       * "none" is Off: The model hears the caller as they are. "near" is Close
       * microphone: Made by OpenAI for a headset, or a phone held to the ear. "far" is
       * Far microphone: Made by OpenAI for a laptop or a meeting room. Left out, it is
       * "none". `openaiRealtime.noiseFilterStrength`: GPT Realtime: Noise filter
       * strength. From 0 to 1. Higher takes out more noise. 0 to 1. Left out, it is 1.
       * `geminiLive.speechEagerness`: Gemini Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "low" is Patient: Gives callers
       * more time to finish, such as an order number read in groups. Left out, it is
       * "high". `geminiLive.stopSecs`: Gemini Live: Pause before replying. The quiet
       * that must pass before the agent may reply. 0.1 to 3 seconds. Left out, it is
       * 0.8. `geminiLive.speechPickup`: Gemini Live: Picking up speech. What counts as
       * the caller starting to speak. "easily" is Easily: Hears quiet speech, and more
       * background sound. "clear" is Clear speech only: Ignores more background sound,
       * and may miss quiet speech. Left out, it is "easily". `geminiLive.preSpeechSecs`:
       * Gemini Live: Sound kept before speech starts. Keeps the caller's first syllable
       * from being clipped. 0 to 1 second. Left out, it is the model's own default.
       * `novaSonic.speechEagerness`: Nova Sonic: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is the model's own
       * default. `ultravox.stopSecs`: Ultravox: Pause before replying. The quiet that
       * must pass before the agent may reply. 0.096 to 3.2 seconds. Left out, it is
       * 0.384. `ultravox.startSecs`: Ultravox: Speech to start a turn. How long someone
       * talks before it counts, so a cough or a noise does not. 0 to 0.96 seconds. Left
       * out, it is 0. `ultravox.interruptMinSpeechSecs`: Ultravox: Speech needed to
       * interrupt. How long the caller must talk over the agent. 0 to 1.92 seconds. Left
       * out, it is 0.09. `ultravox.speechLevel`: Ultravox: Sound level that counts as
       * speech. From 0 to 1. Raise it where there is background noise. 0.1 to 1. Left
       * out, it is 0.2. `rimePrism.speechEagerness`: Rime Prism: Response timing. How
       * soon the agent starts to reply when the caller pauses. "auto" is Auto: Balanced,
       * and waits longer with a caller who keeps going after a pause. "high" is Quick:
       * Replies sooner during a pause. Suits short answers, such as yes or no. "medium"
       * is Balanced: Replies when the caller sounds done. "low" is Patient: Gives
       * callers more time to finish, such as an order number read in groups. Left out,
       * it is "auto". `rimePrism.stopSecs`: Rime Prism: Pause before replying. The quiet
       * that must pass before the agent may reply. 0 to 5 seconds. Left out, it is the
       * model's own default. `rimePrism.maxSilenceSecs`: Rime Prism: Longest pause. How
       * long the agent waits when the caller sounds unfinished. 1 to 10 seconds. Left
       * out, it is 5. `rimePrism.interruptMinWords`: Rime Prism: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `rimePrism.interruptPhrases`: Rime Prism: Words that always
       * interrupt. One of these stops the agent, however short. Up to 100 phrases of 40
       * characters each. Left out, there are none. `rimePrism.neverInterruptPhrases`:
       * Rime Prism: Words that never interrupt. The agent talks through these. Up to 100
       * phrases of 40 characters each. Left out, there are none.
       * `rimePrism.replyOpener`: Rime Prism: After an interruption. How the reply opens
       * once the caller has stopped the agent. "none" is Straight away: Goes straight to
       * the reply. "auto" is A short word: Opens with a word such as "Okay" or "Hmm".
       * Left out, it is "none". `phonic.speechEagerness`: Phonic: Response timing. How
       * soon the agent starts to reply when the caller pauses. "high" is Quick: Replies
       * sooner during a pause. Suits short answers, such as yes or no. "medium" is
       * Balanced: Replies when the caller sounds done. "relaxed" is Relaxed: Waits a
       * little longer than Balanced. "measured" is Measured: Waits longer than Relaxed,
       * and less than Patient. "low" is Patient: Gives callers more time to finish, such
       * as an order number read in groups. "lowest" is Very patient: Waits the longest.
       * Left out, it is "medium". `phonic.interruptMinWords`: Phonic: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `deepgramFlux.endCertainty`: Flux: Certainty before replying.
       * How sure the model must be that the caller has finished. Higher waits longer.
       * 0.5 to 0.95. Left out, it is 0.7. `deepgramFlux.maxSilenceSecs`: Flux: Longest
       * pause. How long the agent waits when the caller sounds unfinished. 0.5 to 10
       * seconds. Left out, it is 5. `speechmaticsAgent.stopSecs`: Linden 1: Pause before
       * replying. The quiet that must pass before the agent may reply. 0.2 to 3 seconds.
       * Left out, it is 0.2. `soniox.endReadiness`: Soniox v6: Readiness to end a turn.
       * Above 0 replies sooner. Below 0 waits longer for callers who pause. -1 to 1.
       * Left out, it is 0. `soniox.maxSilenceSecs`: Soniox v6: Longest pause. How long
       * the agent waits when the caller sounds unfinished. 0.5 to 3 seconds. Left out,
       * it is 2. `soniox.endSooner`: Soniox v6: End the turn sooner. Saves time on the
       * last words, so more of them may be misheard. It works against a readiness
       * below 0. "none" is No: Takes the usual time over the last words. "little" is A
       * little: Replies a little sooner. A few more words may be misheard. "more" is
       * More: Replies sooner. More words may be misheard. "most" is Most: Replies as
       * soon as it can. The most words may be misheard. Left out, it is "none".
       * `aircaps.speechEagerness`: AirCaps Live-1: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `aircaps.endCertainty`: AirCaps Live-1: Certainty before replying. How sure the
       * model must be that the caller has finished. Higher waits longer. 0.2 to 0.9.
       * Left out, it is the model's own default. `aircaps.stopSecs`: AirCaps Live-1:
       * Pause before replying. The quiet that must pass before the agent may reply. 0 to
       * 1 second. Left out, it is the model's own default. `aircaps.maxSilenceSecs`:
       * AirCaps Live-1: Longest pause. How long the agent waits when the caller sounds
       * unfinished. 0.5 to 5 seconds. Left out, it is 2.56. `aircaps.speechLevel`:
       * AirCaps Live-1: Sound level that counts as speech. From 0 to 1. Raise it where
       * there is background noise. 0.3 to 0.9. Left out, it is the model's own default.
       * Null sets nothing.
       */
      export interface TurnTaking {
        aircaps?: TurnTaking.Aircaps;

        deepgramFlux?: TurnTaking.DeepgramFlux;

        elevenRealtime?: TurnTaking.ElevenRealtime;

        geminiLive?: TurnTaking.GeminiLive;

        grokVoice?: TurnTaking.GrokVoice;

        novaSonic?: TurnTaking.NovaSonic;

        openaiLive?: TurnTaking.OpenaiLive;

        openaiRealtime?: TurnTaking.UnionMember0 | TurnTaking.UnionMember1;

        phonic?: TurnTaking.Phonic;

        rimePrism?: TurnTaking.RimePrism;

        roark?: TurnTaking.Roark;

        smallestHydra?: TurnTaking.SmallestHydra;

        smallestPulse?: { [key: string]: unknown };

        soniox?: TurnTaking.Soniox;

        speechmaticsAgent?: TurnTaking.SpeechmaticsAgent;

        ultravox?: TurnTaking.Ultravox;
      }

      export namespace TurnTaking {
        export interface Aircaps {
          endCertainty?: number;

          maxSilenceSecs?: number;

          speechEagerness?: 'high' | 'medium' | 'low';

          speechLevel?: number;

          stopSecs?: number;
        }

        export interface DeepgramFlux {
          endCertainty?: number;

          maxSilenceSecs?: number;
        }

        export interface ElevenRealtime {
          detector?: 'roark' | 'model';
        }

        export interface GeminiLive {
          detector?: 'roark' | 'model';

          preSpeechSecs?: number;

          speechEagerness?: 'high' | 'low';

          speechPickup?: 'easily' | 'clear';

          stopSecs?: number;
        }

        export interface GrokVoice {
          detector?: 'roark' | 'model';
        }

        export interface NovaSonic {
          detector?: 'roark' | 'model';

          speechEagerness?: 'high' | 'medium' | 'low';
        }

        export interface OpenaiLive {
          detector?: 'roark' | 'model';

          speechEagerness?: 'high' | 'medium' | 'low';
        }

        export interface UnionMember0 {
          detector?: 'roark' | 'model';

          noiseFilter?: 'none' | 'near' | 'far';

          noiseFilterStrength?: number;

          preSpeechSecs?: number;

          speechLevel?: number;

          stopSecs?: number;

          type?: 'pauses';
        }

        export interface UnionMember1 {
          type: 'meaning';

          detector?: 'roark' | 'model';

          noiseFilter?: 'none' | 'near' | 'far';

          noiseFilterStrength?: number;

          speechEagerness?: 'high' | 'medium' | 'low';
        }

        export interface Phonic {
          detector?: 'roark' | 'model';

          interruptMinWords?: number;

          speechEagerness?: 'high' | 'medium' | 'relaxed' | 'measured' | 'low' | 'lowest';
        }

        export interface RimePrism {
          detector?: 'roark' | 'model';

          interruptMinWords?: number;

          interruptPhrases?: Array<string>;

          maxSilenceSecs?: number;

          neverInterruptPhrases?: Array<string>;

          replyOpener?: 'none' | 'auto';

          speechEagerness?: 'auto' | 'high' | 'medium' | 'low';

          stopSecs?: number;
        }

        export interface Roark {
          interruptMinSpeechSecs?: number;

          interruptMinWords?: number;

          interruptPhrases?: Array<string>;
        }

        export interface SmallestHydra {
          detector?: 'roark' | 'model';
        }

        export interface Soniox {
          endReadiness?: number;

          endSooner?: 'none' | 'little' | 'more' | 'most';

          maxSilenceSecs?: number;
        }

        export interface SpeechmaticsAgent {
          stopSecs?: number;
        }

        export interface Ultravox {
          detector?: 'roark' | 'model';

          interruptMinSpeechSecs?: number;

          speechLevel?: number;

          startSecs?: number;

          stopSecs?: number;
        }
      }
    }

    /**
     * The transcriber the agent hears with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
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

    export interface Tool {
      /**
       * The tool version the agent runs; null runs the tool's latest declared version.
       */
      pinnedVersion: number | null;

      toolDefinitionId: string;
    }

    /**
     * The voice the agent speaks with. Returned when reading, creating or updating one
     * agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    export interface Tts {
      model: string;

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
     * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
     * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
     * could not reach the agent for, judge at no extra cost or decide on with one call
     * is left out. Roark keeps it, so updating or deleting it returns 409
     * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
     * `planId`, or copy it into a plan you can change. Null until the test of a fix is
     * kept.
     */
    savedTestsPlanId: string | null;

    /**
     * What the update did.
     */
    update: Data.Update;

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    /**
     * The business's website, which simulation setup reads
     */
    websiteUrl: string | null;

    /**
     * Where the config of an agent managed by config as code lives, as the CLI that
     * applied it said. Read only: the next apply sets it.
     */
    configSource?: Data.ConfigSource | null;

    /**
     * Where the agent's unpublished draft stands.
     */
    draft?: Data.Draft | null;

    /**
     * The line the agent opens a conversation with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it opens
     * another way (see `settings.firstMessageMode`).
     */
    greeting?: string | null;

    /**
     * The knowledge bases the agent answers from. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run.
     */
    knowledgeBases?: Array<Data.KnowledgeBase> | null;

    /**
     * The language the agent speaks, as ISO 639-1. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when none is set.
     */
    language?: string | null;

    /**
     * The text model the agent thinks with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    llm?: Data.Llm | null;

    /**
     * The prompt the agent runs. Returned when reading, creating or updating one
     * agent. Null for an agent Roark does not run.
     */
    prompt?: string | null;

    /**
     * Every setting of the version the agent runs.
     */
    settings?: Data.Settings | null;

    /**
     * The transcriber the agent hears with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    stt?: Data.Stt | null;

    /**
     * The project's tools the main agent can call. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run.
     */
    tools?: Array<Data.Tool> | null;

    /**
     * The voice the agent speaks with. Returned when reading, creating or updating one
     * agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    tts?: Data.Tts | null;

    /**
     * Who decides when the caller has finished: `roark`, by the vad settings and its
     * entry of `turnTaking`, else the model the agent runs on, by its entry of
     * `turnTaking`. Read-only. Null while the agent has no model or takes only chats.
     */
    turnTakingInUse?:
      | 'roark'
      | 'openaiLive'
      | 'openaiRealtime'
      | 'geminiLive'
      | 'grokVoice'
      | 'novaSonic'
      | 'ultravox'
      | 'elevenRealtime'
      | 'rimePrism'
      | 'phonic'
      | 'smallestHydra'
      | 'deepgramFlux'
      | 'speechmaticsAgent'
      | 'soniox'
      | 'smallestPulse'
      | 'aircaps'
      | null;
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
       * managed by config as code, ever go live by themselves. Read: what applies to the
       * agent, its own setting or else its project's default.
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
       * small prompt changes to an agent built on Roark and not managed by config as
       * code; any other fix waits for someone to apply it. A fix started with an API key
       * always waits. Null while nobody has chosen: the fix waits for someone to apply
       * it.
       */
      goLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * The parts of the agent that only you change. Roarky leaves them alone when it
       * improves the agent by itself, and still changes them when a person asks it to.
       * Every other part Roarky may change. PROMPT: the instructions the agent and its
       * sub-agents follow; CALL_SETTINGS: how a conversation starts and ends: the first
       * message, end phrases and timeouts, and what the agent says while a tool runs;
       * TRANSCRIBER: the transcriber that hears the caller, with its key terms;
       * LLM_MODEL: the language model, with its temperature and token limit; VOICE: the
       * voice the agent speaks in, with its speed and stability; LANGUAGE: the language
       * the agent listens and speaks in; TURN_TAKING: when the agent replies and whether
       * callers can interrupt; SUB_AGENTS: the sub-agents the agent hands a conversation
       * to, and when; TOOLS: the tools the agent can use during a conversation; OTHER:
       * any other setting of an agent Roark connects to. Read: the agent's own setting,
       * else the project's default. Empty when Roarky may change everything, the
       * default.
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
     * What the update did.
     */
    export interface Update {
      /**
       * The name of everything that changed. A setting without a field of its own is
       * `settings.<name>`, and a sub-agent is `settings.subAgents.<key>`.
       */
      changed: Array<string>;

      /**
       * What happened to the agent's draft. Null when it has none, or it was not
       * involved.
       */
      draft: Update.Draft | null;

      /**
       * What changing the model did to the other settings. Null when no model changed.
       */
      modelSwitch: Update.ModelSwitch | null;

      /**
       * PUBLISHED: a new version is live. SAVED_AS_DRAFT: the settings are on the draft
       * and nothing went live. UPDATED: only fields without versions changed, such as
       * the name. UNCHANGED: the agent already had every value sent.
       */
      outcome: 'PUBLISHED' | 'SAVED_AS_DRAFT' | 'UPDATED' | 'UNCHANGED';
    }

    export namespace Update {
      /**
       * What happened to the agent's draft. Null when it has none, or it was not
       * involved.
       */
      export interface Draft {
        /**
         * Only with `saveAsDraft`: the settings you sent with the value that is already
         * live, where the draft holds another. The draft kept its own. To change it, edit
         * the draft.
         */
        kept: Array<string>;

        /**
         * SAVED: this update is on it. CARRIED_FORWARD: it now builds on the new version
         * and keeps its own changes. NEEDS_REVIEW: the draft and the live version hold
         * different changes to the settings in `review`, so it was left as it was and is
         * behind the live version. UNCHANGED: nothing was saved on it, because it kept its
         * own value of everything in `kept`.
         */
        outcome: 'SAVED' | 'CARRIED_FORWARD' | 'NEEDS_REVIEW' | 'UNCHANGED';

        /**
         * The settings that the draft and the live version both changed, to different
         * values: the same list as `draft.needsReview`. It covers every version that went
         * live since the draft was started, so when the draft was already behind it can
         * name a setting this update did not send.
         */
        review: Array<string>;
      }

      /**
       * What changing the model did to the other settings. Null when no model changed.
       */
      export interface ModelSwitch {
        /**
         * The new model, or all of them, joined with " + "
         */
        model: string;

        settings: Array<ModelSwitch.Setting>;
      }

      export namespace ModelSwitch {
        export interface Setting {
          /**
           * The value in use now. Null when there is none.
           */
          after: string | null;

          /**
           * The value before. Null when there was none.
           */
          before: string | null;

          /**
           * STAYS: works the same. CHANGES: the new model has the setting, and runs with
           * something else, see `after`. NOT_ON: the new model does not have the setting.
           */
          group: 'STAYS' | 'CHANGES' | 'NOT_ON';

          /**
           * What to send to keep the setting. Empty when there is nothing to send.
           */
          keep: Array<Setting.Keep>;

          /**
           * The new model this is about. Null when it is about none.
           */
          model: string | null;

          /**
           * KEPT: the same value. MOVED_TO_LIMIT: the nearest value the new model takes.
           * DONE_BY_OTHER: done another way now, see `after`. APPLIES_AGAIN: a value saved
           * earlier is in use again. NOT_USED: saved, with no effect. DROPPED: removed.
           */
          outcome: 'KEPT' | 'MOVED_TO_LIMIT' | 'DONE_BY_OTHER' | 'APPLIES_AGAIN' | 'NOT_USED' | 'DROPPED';

          /**
           * The value saved for the new model before, when this one replaced it.
           */
          replaces: string | null;

          /**
           * The name of the setting
           */
          setting: string;
        }

        export namespace Setting {
          export interface Keep {
            /**
             * Where it goes in an update
             */
            path: string;

            /**
             * Null when the new model has a scale of its own: choose the value.
             */
            value: string | number | boolean | Array<string> | null;
          }
        }
      }
    }

    /**
     * Where the config of an agent managed by config as code lives, as the CLI that
     * applied it said. Read only: the next apply sets it.
     */
    export interface ConfigSource {
      /**
       * When the config of the agent was last applied, in ISO 8601 format
       */
      appliedAt: string;

      branch: string | null;

      /**
       * The commit that was applied. Null when the files had changes that were not
       * committed
       */
      commitSha: string | null;

      /**
       * The config file of the agent, from the top of the repository
       */
      file: string | null;

      /**
       * Whether the CLI read this from a GitHub Actions run or from git in the folder
       */
      origin: 'GITHUB_ACTIONS' | 'GIT' | null;

      /**
       * Whether Roark opens a GitHub pull request with each new fix of the agent: ON, or
       * what stands in the way (NOT_OPEN, NO_SOURCE, NO_BRANCH, NOT_GITHUB,
       * CONFIG_FORMAT_NOT_SUPPORTED, NOT_CONNECTED, NO_ACCESS, SUSPENDED, ARCHIVED,
       * PUBLIC_REPOSITORY). NOT_OPEN: pull requests are not switched on for the
       * organization. NO_SOURCE and NO_BRANCH: no apply said where it ran.
       * PUBLIC_REPOSITORY: public, and not allowed for this repository. May get new
       * values. Null when the organization cannot connect GitHub.
       */
      pullRequests: string | null;

      /**
       * The repository the config was applied from. Null when no apply named it
       */
      repository: string | null;

      /**
       * The host of the repository. Null when no apply named it
       */
      repositoryHost: string | null;

      /**
       * The folder the paths in the config are read from, from the top of the
       * repository: the config folder, or for a TypeScript config the folder the apply
       * ran in. Empty when it is the top itself, and null when no apply named it
       */
      root: string | null;

      /**
       * When an apply last said where it ran, in ISO 8601 format. Earlier than
       * `appliedAt` when the later ones did not say
       */
      sourceAt: string | null;

      /**
       * The files its values are loaded from, by the field that loads each
       */
      valueFiles: { [key: string]: string };
    }

    /**
     * Where the agent's unpublished draft stands.
     */
    export interface Draft {
      /**
       * The published version the draft builds on.
       */
      baseVersionId: string | null;

      /**
       * Another version went live since, and the draft was not moved onto it because
       * both changed the same settings. It cannot be published until it is brought up to
       * date, which is done in the Roark app. Over the API, discard it with
       * `DELETE /v1/agent/{agentId}/draft` and send the settings you want to keep again
       * with `PUT /v1/agent/{agentId}` and `saveAsDraft: true`: the new draft starts
       * from the live version. On an agent managed by config as code, change them in
       * your config and apply instead.
       */
      behindLive: boolean;

      /**
       * The settings that the draft and the live version both changed, to different
       * values. The draft still holds its own. Empty unless `behindLive`.
       */
      needsReview: Array<string>;

      /**
       * Increases with every edit. Send it back as `expectedRevision` when you publish
       * the draft.
       */
      revision: number;
    }

    /**
     * A knowledge base the agent answers from.
     */
    export interface KnowledgeBase {
      /**
       * The size of the copy this version reads, in bytes. Null when there is no copy to
       * read yet.
       */
      byteSize: number | null;

      /**
       * Writing the search index of that copy failed. Saving or uploading the knowledge
       * base again retries it.
       */
      indexFailed: boolean;

      /**
       * Whether the copy this version reads can be searched yet. The agent searches
       * every knowledge base when it needs to, and a version publishes only once each
       * one can be searched.
       */
      indexed: boolean;

      /**
       * The knowledge base.
       */
      knowledgeBaseId: string;

      /**
       * The knowledge base was edited after this version was pinned to it. Publishing
       * again with pinnedContentHash omitted moves the agent to the newer copy.
       */
      newerCopyAvailable: boolean;

      /**
       * The copy of its content this version reads (its contentHash then). Null on a
       * draft that follows the latest copy; publishing pins it.
       */
      pinnedContentHash: string | null;
    }

    /**
     * The text model the agent thinks with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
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
     * Every setting of the version the agent runs.
     */
    export interface Settings {
      /**
       * A background preset.
       */
      backgroundNoise:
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

      /**
       * A custom background recording, instead of a preset.
       */
      backgroundNoiseUrl: string | null;

      /**
       * 0 to 1.
       */
      backgroundNoiseVolume: number | null;

      callMaxDurationSeconds: number | null;

      callSilenceTimeoutSeconds: number | null;

      chatInactivityTimeoutSeconds: number | null;

      chatMaxDurationSeconds: number | null;

      /**
       * Where a device conversation's device tools come from. `AGENT` (or null): the
       * agent's own. `DEVICE`: the device sends its own as `tools` when it starts or
       * connects the conversation, and they are used in place of the agent's.
       */
      deviceToolSource: 'AGENT' | 'DEVICE' | null;

      /**
       * The goodbye the agent says with endCallGoodbyeMode SPEAK_TEXT, and, with no mode
       * set, when it ends the call. In a chat it is the last message, unless
       * endCallGoodbyeMode is MODEL_DECIDES or SAY_NOTHING.
       */
      endCallGoodbyeMessage: string | null;

      /**
       * What the agent says as a call ends, both when it ends the call and when nobody
       * speaks, the same on phone, web and device calls. `MODEL_DECIDES`: a goodbye in
       * its own words. `SPEAK_TEXT`: `endCallGoodbyeMessage`, then required.
       * `SAY_NOTHING`: no goodbye; when the agent ends the call itself, some models can
       * still say a few words first. Null: `endCallGoodbyeMessage` is said only when the
       * agent ends the call, and every other goodbye is in its own words.
       */
      endCallGoodbyeMode: 'MODEL_DECIDES' | 'SPEAK_TEXT' | 'SAY_NOTHING' | null;

      /**
       * Phrases that end the call when the caller says them, matched anywhere in what
       * they say.
       */
      endDetectionPhrases: Array<string>;

      /**
       * When the agent may decide to end the call itself.
       */
      endDetectionReasons: Array<string>;

      /**
       * What the agent says first, with firstMessageMode SPEAK_TEXT.
       */
      firstMessage: string | null;

      /**
       * The audio a call opens with, with firstMessageMode PLAY_AUDIO.
       */
      firstMessageAudioUrl: string | null;

      firstMessageMode: 'SPEAK_TEXT' | 'PLAY_AUDIO' | 'WAIT_FOR_CALLER' | null;

      idleMaxCount: number | null;

      idleMessages: Array<string>;

      idleTimeoutSeconds: number | null;

      interruptionMode: 'ALLOW' | 'BLOCK' | null;

      /**
       * The knowledge bases the agent answers from, and the copy of each it reads.
       */
      knowledgeBases: Array<Settings.KnowledgeBase>;

      /**
       * ISO 639-1, e.g. en.
       */
      language: string | null;

      /**
       * Whether the agent talks by voice, in chats, or both: `voice`, `chat`. A new
       * agent takes both, or voice alone when its model cannot run a chat or its
       * template starts with voice.
       */
      modalities: Array<'voice' | 'chat'>;

      /**
       * The main agent (key `main`) first, then the sub-agents it can hand the call to.
       */
      subAgents: Array<Settings.SubAgent>;

      /**
       * Settings of whoever decides when the caller has finished, one entry per
       * detector. The entry of the one in use applies; the others are kept and used when
       * the agent switches to them. A setting left out is not sent, and the model's own
       * default applies. `roark.interruptMinSpeechSecs`: Roark's detector: Speech needed
       * to interrupt. How long the caller must talk over the agent. 0.2 to 3 seconds.
       * Left out, it is 0.2, or off when "Words needed to interrupt" is set.
       * `roark.interruptMinWords`: Roark's detector: Words needed to interrupt. How many
       * words the caller must say over the agent. 1 to 10 words. Left out, it is 1, or
       * off when "Speech needed to interrupt" is set. `roark.interruptPhrases`: Roark's
       * detector: Words that always interrupt. One of these stops the agent, however
       * short. Up to 100 phrases of 40 characters each. Left out, there are none.
       * `openaiLive.speechEagerness`: GPT Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `openaiRealtime.type`: GPT Realtime: How it decides. `pauses` is "By pauses",
       * `meaning` is "By meaning". Left out, it is "pauses". Settings of another way
       * than the one chosen are refused, so take them out when changing it.
       * `openaiRealtime.stopSecs`: GPT Realtime: Pause before replying. Only accepted
       * when `openaiRealtime.type` is "pauses" or left out. The quiet that must pass
       * before the agent may reply. 0.2 to 2 seconds. Left out, it is 0.5.
       * `openaiRealtime.speechLevel`: GPT Realtime: Sound level that counts as speech.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. From 0 to 1.
       * Raise it where there is background noise. 0 to 1. Left out, it is 0.5.
       * `openaiRealtime.preSpeechSecs`: GPT Realtime: Sound kept before speech starts.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. Keeps the
       * caller's first syllable from being clipped. 0 to 1 second. Left out, it is 0.3.
       * `openaiRealtime.speechEagerness`: GPT Realtime: Response timing. Only accepted
       * when `openaiRealtime.type` is "meaning". How soon the agent starts to reply when
       * the caller pauses. "high" is Quick: Replies sooner during a pause. Suits short
       * answers, such as yes or no. "medium" is Balanced: Replies when the caller sounds
       * done. "low" is Patient: Gives callers more time to finish, such as an order
       * number read in groups. Left out, it is "medium". `openaiRealtime.noiseFilter`:
       * GPT Realtime: Noise filter. Cleans the caller's audio before the model hears it.
       * Can leave out a caller who is more than about 1 meter from the microphone.
       * "none" is Off: The model hears the caller as they are. "near" is Close
       * microphone: Made by OpenAI for a headset, or a phone held to the ear. "far" is
       * Far microphone: Made by OpenAI for a laptop or a meeting room. Left out, it is
       * "none". `openaiRealtime.noiseFilterStrength`: GPT Realtime: Noise filter
       * strength. From 0 to 1. Higher takes out more noise. 0 to 1. Left out, it is 1.
       * `geminiLive.speechEagerness`: Gemini Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "low" is Patient: Gives callers
       * more time to finish, such as an order number read in groups. Left out, it is
       * "high". `geminiLive.stopSecs`: Gemini Live: Pause before replying. The quiet
       * that must pass before the agent may reply. 0.1 to 3 seconds. Left out, it is
       * 0.8. `geminiLive.speechPickup`: Gemini Live: Picking up speech. What counts as
       * the caller starting to speak. "easily" is Easily: Hears quiet speech, and more
       * background sound. "clear" is Clear speech only: Ignores more background sound,
       * and may miss quiet speech. Left out, it is "easily". `geminiLive.preSpeechSecs`:
       * Gemini Live: Sound kept before speech starts. Keeps the caller's first syllable
       * from being clipped. 0 to 1 second. Left out, it is the model's own default.
       * `novaSonic.speechEagerness`: Nova Sonic: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is the model's own
       * default. `ultravox.stopSecs`: Ultravox: Pause before replying. The quiet that
       * must pass before the agent may reply. 0.096 to 3.2 seconds. Left out, it is
       * 0.384. `ultravox.startSecs`: Ultravox: Speech to start a turn. How long someone
       * talks before it counts, so a cough or a noise does not. 0 to 0.96 seconds. Left
       * out, it is 0. `ultravox.interruptMinSpeechSecs`: Ultravox: Speech needed to
       * interrupt. How long the caller must talk over the agent. 0 to 1.92 seconds. Left
       * out, it is 0.09. `ultravox.speechLevel`: Ultravox: Sound level that counts as
       * speech. From 0 to 1. Raise it where there is background noise. 0.1 to 1. Left
       * out, it is 0.2. `rimePrism.speechEagerness`: Rime Prism: Response timing. How
       * soon the agent starts to reply when the caller pauses. "auto" is Auto: Balanced,
       * and waits longer with a caller who keeps going after a pause. "high" is Quick:
       * Replies sooner during a pause. Suits short answers, such as yes or no. "medium"
       * is Balanced: Replies when the caller sounds done. "low" is Patient: Gives
       * callers more time to finish, such as an order number read in groups. Left out,
       * it is "auto". `rimePrism.stopSecs`: Rime Prism: Pause before replying. The quiet
       * that must pass before the agent may reply. 0 to 5 seconds. Left out, it is the
       * model's own default. `rimePrism.maxSilenceSecs`: Rime Prism: Longest pause. How
       * long the agent waits when the caller sounds unfinished. 1 to 10 seconds. Left
       * out, it is 5. `rimePrism.interruptMinWords`: Rime Prism: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `rimePrism.interruptPhrases`: Rime Prism: Words that always
       * interrupt. One of these stops the agent, however short. Up to 100 phrases of 40
       * characters each. Left out, there are none. `rimePrism.neverInterruptPhrases`:
       * Rime Prism: Words that never interrupt. The agent talks through these. Up to 100
       * phrases of 40 characters each. Left out, there are none.
       * `rimePrism.replyOpener`: Rime Prism: After an interruption. How the reply opens
       * once the caller has stopped the agent. "none" is Straight away: Goes straight to
       * the reply. "auto" is A short word: Opens with a word such as "Okay" or "Hmm".
       * Left out, it is "none". `phonic.speechEagerness`: Phonic: Response timing. How
       * soon the agent starts to reply when the caller pauses. "high" is Quick: Replies
       * sooner during a pause. Suits short answers, such as yes or no. "medium" is
       * Balanced: Replies when the caller sounds done. "relaxed" is Relaxed: Waits a
       * little longer than Balanced. "measured" is Measured: Waits longer than Relaxed,
       * and less than Patient. "low" is Patient: Gives callers more time to finish, such
       * as an order number read in groups. "lowest" is Very patient: Waits the longest.
       * Left out, it is "medium". `phonic.interruptMinWords`: Phonic: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `deepgramFlux.endCertainty`: Flux: Certainty before replying.
       * How sure the model must be that the caller has finished. Higher waits longer.
       * 0.5 to 0.95. Left out, it is 0.7. `deepgramFlux.maxSilenceSecs`: Flux: Longest
       * pause. How long the agent waits when the caller sounds unfinished. 0.5 to 10
       * seconds. Left out, it is 5. `speechmaticsAgent.stopSecs`: Linden 1: Pause before
       * replying. The quiet that must pass before the agent may reply. 0.2 to 3 seconds.
       * Left out, it is 0.2. `soniox.endReadiness`: Soniox v6: Readiness to end a turn.
       * Above 0 replies sooner. Below 0 waits longer for callers who pause. -1 to 1.
       * Left out, it is 0. `soniox.maxSilenceSecs`: Soniox v6: Longest pause. How long
       * the agent waits when the caller sounds unfinished. 0.5 to 3 seconds. Left out,
       * it is 2. `soniox.endSooner`: Soniox v6: End the turn sooner. Saves time on the
       * last words, so more of them may be misheard. It works against a readiness
       * below 0. "none" is No: Takes the usual time over the last words. "little" is A
       * little: Replies a little sooner. A few more words may be misheard. "more" is
       * More: Replies sooner. More words may be misheard. "most" is Most: Replies as
       * soon as it can. The most words may be misheard. Left out, it is "none".
       * `aircaps.speechEagerness`: AirCaps Live-1: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `aircaps.endCertainty`: AirCaps Live-1: Certainty before replying. How sure the
       * model must be that the caller has finished. Higher waits longer. 0.2 to 0.9.
       * Left out, it is the model's own default. `aircaps.stopSecs`: AirCaps Live-1:
       * Pause before replying. The quiet that must pass before the agent may reply. 0 to
       * 1 second. Left out, it is the model's own default. `aircaps.maxSilenceSecs`:
       * AirCaps Live-1: Longest pause. How long the agent waits when the caller sounds
       * unfinished. 0.5 to 5 seconds. Left out, it is 2.56. `aircaps.speechLevel`:
       * AirCaps Live-1: Sound level that counts as speech. From 0 to 1. Raise it where
       * there is background noise. 0.3 to 0.9. Left out, it is the model's own default.
       * Null sets nothing.
       */
      turnTaking: Settings.TurnTaking | null;

      /**
       * The longest silence the agent waits through when the caller sounds unfinished,
       * never shorter than vadStopSecs. Null uses vadStopSecs when that is set, else the
       * default.
       */
      vadMaxSilenceSecs: number | null;

      /**
       * Seconds of speech before it counts as the caller talking. Null uses the default.
       */
      vadStartSecs: number | null;

      /**
       * Seconds of silence before the agent checks whether the caller has finished. Null
       * uses the default.
       */
      vadStopSecs: number | null;

      /**
       * Reduces background voices and noise on calls. `ON` adds a short delay to each
       * answer (0.08 s with `NEARFIELD`). Someone who speaks while the caller is silent
       * may still be heard. Null: Roark's default, `OFF` today. Refused on a model that
       * isolates the voice itself (Ultravox) and beside a model's own noise filter
       * (`turnTaking.openaiRealtime.noiseFilter`).
       */
      voiceIsolationMode: 'OFF' | 'ON' | null;

      /**
       * What isolates the voice, used while `voiceIsolationMode` is `ON`. Null: nobody
       * chose, so Roark does, today `NEARFIELD`. `GET /v1/agent/options` lists them. The
       * call says which one ran.
       */
      voiceIsolationProvider: 'NEARFIELD' | null;

      /**
       * How many seconds a tool runs before whileToolRunsMessage is said, 1 to 30.
       */
      whileToolRunsAfterSeconds: number | null;

      /**
       * The line the agent says with whileToolRunsMode SPEAK_TEXT. A tool with a line of
       * its own says that instead.
       */
      whileToolRunsMessage: string | null;

      /**
       * What the agent says on a call while a tool runs. `MODEL_DECIDES`: whatever its
       * model says by itself. `SAY_NOTHING`: the model is kept quiet; some models can
       * still say a few words of their own. `SPEAK_TEXT`: `whileToolRunsMessage` once a
       * tool has run for `whileToolRunsAfterSeconds`, both then required. A choice the
       * model of the agent does not have is refused. Null: the same as `MODEL_DECIDES`.
       */
      whileToolRunsMode: 'MODEL_DECIDES' | 'SAY_NOTHING' | 'SPEAK_TEXT' | null;
    }

    export namespace Settings {
      export interface KnowledgeBase {
        knowledgeBaseId: string;

        pinnedContentHash: string | null;
      }

      /**
       * A speaker in the conversation. A sub-agent without model configs runs on the
       * main agent's.
       */
      export interface SubAgent {
        handoffs: Array<SubAgent.Handoff>;

        /**
         * The call opens as this sub-agent instead of the main agent.
         */
        isInitial: boolean;

        /**
         * `main` for the main agent; otherwise letters, digits, `_` or `-`.
         */
        key: string;

        /**
         * Up to three, in the order a call tries them. Empty on a sub-agent: it runs on
         * the main agent's. The main agent needs one.
         */
        modelConfigs: Array<SubAgent.AgentCascadeModelConfig | SubAgent.AgentSpeechToSpeechModelConfig>;

        /**
         * How the agent refers to this speaker.
         */
        name: string | null;

        /**
         * The speaker's prompt. Actions go in it as tokens: `#{press_keys:1w2#}` presses
         * keys on the keypad (`w` waits), `#{caller_keys:1}` is the caller pressing keys,
         * `#{end_call}` ends the call, `#{tool:<toolDefinitionId>}` calls a bound tool,
         * and `@{agent:<key>}` hands off to a sub-agent.
         */
        systemPrompt: string | null;

        /**
         * The custom, calendar and MCP tools the speaker can call. Built-in tools are not
         * bound here: write a `#{press_keys:...}` action in the prompt for the keypad, set
         * `endDetectionReasons` to end calls, and use `handoffs` to hand off. A bound
         * dtmf, end_call or handoff tool is refused.
         */
        tools: Array<SubAgent.Tool>;
      }

      export namespace SubAgent {
        export interface Handoff {
          /**
           * When to hand off, in the words the model is given.
           */
          description: string;

          /**
           * SHARED: the new speaker hears the conversation so far. NONE: it starts fresh.
           */
          history: 'SHARED' | 'NONE';

          /**
           * Added to the new speaker's prompt at the handoff, such as a warm-transfer brief.
           */
          note: string | null;

          /**
           * At most once per call.
           */
          once: boolean;

          /**
           * The key of the sub-agent that takes over; `main` for the main agent.
           */
          to: string;
        }

        /**
         * A transcriber, a text model and a voice. A component that fails during a call
         * moves to its next entry; the others stay.
         */
        export interface AgentCascadeModelConfig {
          /**
           * One to three text models, in the order a call tries them.
           */
          llm: Array<AgentCascadeModelConfig.Llm>;

          /**
           * One to three transcribers, in the order a call tries them.
           */
          stt: Array<AgentCascadeModelConfig.Stt>;

          /**
           * One to three voices, in the order a call tries them.
           */
          tts: Array<AgentCascadeModelConfig.Tt>;

          type: 'CASCADE';
        }

        export namespace AgentCascadeModelConfig {
          /**
           * A text model. Null settings use the default.
           */
          export interface Llm {
            maxTokens: number | null;

            /**
             * Any text model id the provider accepts.
             */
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

            /**
             * Between 0 and 2; many models take at most 1, and some take none.
             */
            temperature: number | null;
          }

          /**
           * A transcriber. Null settings use the default.
           */
          export interface Stt {
            /**
             * How long the transcriber waits before it ends a turn.
             */
            endpointingMs: number | null;

            /**
             * Words and phrases the transcriber should listen for.
             */
            keyterms: Array<string>;

            /**
             * Any transcriber model id the provider accepts.
             */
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

            smartFormat: boolean | null;

            /**
             * Who decides when the caller has finished: `pipeline` for Roark, `provider` for a
             * transcriber that can. Null uses the default of the model. Changing `stt` to
             * another model puts it back to null.
             */
            turnDetection: 'pipeline' | 'provider' | null;
          }

          /**
           * A voice. Null settings use the default.
           */
          export interface Tt {
            /**
             * Any voice model id the provider accepts.
             */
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

            /**
             * 0 to 1, ElevenLabs.
             */
            similarityBoost: number | null;

            /**
             * 0.5 to 2.
             */
            speed: number | null;

            /**
             * 0 to 1, ElevenLabs.
             */
            stability: number | null;

            /**
             * Any voice id the provider accepts, including your own voices.
             */
            voiceId: string;
          }
        }

        /**
         * One model that hears the caller and speaks with its own voice.
         */
        export interface AgentSpeechToSpeechModelConfig {
          /**
           * A model that hears the caller and speaks with its own voice. Null settings use
           * the default.
           */
          speechToSpeech: AgentSpeechToSpeechModelConfig.SpeechToSpeech;

          type: 'SPEECH_TO_SPEECH';
        }

        export namespace AgentSpeechToSpeechModelConfig {
          /**
           * A model that hears the caller and speaks with its own voice. Null settings use
           * the default.
           */
          export interface SpeechToSpeech {
            /**
             * OpenAI Live models only: the text model they delegate to.
             */
            backendModel: string | null;

            /**
             * OpenAI Live models only: how hard that text model reasons.
             */
            backendReasoningEffort: 'low' | 'medium' | 'high' | null;

            maxOutputTokens: number | null;

            /**
             * Any speech-to-speech model id the provider accepts.
             */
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

            /**
             * Between 0 and 2; many models take at most 1, and some take none.
             */
            temperature: number | null;

            /**
             * The model's own voice.
             */
            voice: string | null;
          }
        }

        export interface Tool {
          /**
           * The tool version the agent runs; null runs the tool's latest declared version.
           */
          pinnedVersion: number | null;

          toolDefinitionId: string;
        }
      }

      /**
       * Settings of whoever decides when the caller has finished, one entry per
       * detector. The entry of the one in use applies; the others are kept and used when
       * the agent switches to them. A setting left out is not sent, and the model's own
       * default applies. `roark.interruptMinSpeechSecs`: Roark's detector: Speech needed
       * to interrupt. How long the caller must talk over the agent. 0.2 to 3 seconds.
       * Left out, it is 0.2, or off when "Words needed to interrupt" is set.
       * `roark.interruptMinWords`: Roark's detector: Words needed to interrupt. How many
       * words the caller must say over the agent. 1 to 10 words. Left out, it is 1, or
       * off when "Speech needed to interrupt" is set. `roark.interruptPhrases`: Roark's
       * detector: Words that always interrupt. One of these stops the agent, however
       * short. Up to 100 phrases of 40 characters each. Left out, there are none.
       * `openaiLive.speechEagerness`: GPT Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `openaiRealtime.type`: GPT Realtime: How it decides. `pauses` is "By pauses",
       * `meaning` is "By meaning". Left out, it is "pauses". Settings of another way
       * than the one chosen are refused, so take them out when changing it.
       * `openaiRealtime.stopSecs`: GPT Realtime: Pause before replying. Only accepted
       * when `openaiRealtime.type` is "pauses" or left out. The quiet that must pass
       * before the agent may reply. 0.2 to 2 seconds. Left out, it is 0.5.
       * `openaiRealtime.speechLevel`: GPT Realtime: Sound level that counts as speech.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. From 0 to 1.
       * Raise it where there is background noise. 0 to 1. Left out, it is 0.5.
       * `openaiRealtime.preSpeechSecs`: GPT Realtime: Sound kept before speech starts.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. Keeps the
       * caller's first syllable from being clipped. 0 to 1 second. Left out, it is 0.3.
       * `openaiRealtime.speechEagerness`: GPT Realtime: Response timing. Only accepted
       * when `openaiRealtime.type` is "meaning". How soon the agent starts to reply when
       * the caller pauses. "high" is Quick: Replies sooner during a pause. Suits short
       * answers, such as yes or no. "medium" is Balanced: Replies when the caller sounds
       * done. "low" is Patient: Gives callers more time to finish, such as an order
       * number read in groups. Left out, it is "medium". `openaiRealtime.noiseFilter`:
       * GPT Realtime: Noise filter. Cleans the caller's audio before the model hears it.
       * Can leave out a caller who is more than about 1 meter from the microphone.
       * "none" is Off: The model hears the caller as they are. "near" is Close
       * microphone: Made by OpenAI for a headset, or a phone held to the ear. "far" is
       * Far microphone: Made by OpenAI for a laptop or a meeting room. Left out, it is
       * "none". `openaiRealtime.noiseFilterStrength`: GPT Realtime: Noise filter
       * strength. From 0 to 1. Higher takes out more noise. 0 to 1. Left out, it is 1.
       * `geminiLive.speechEagerness`: Gemini Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "low" is Patient: Gives callers
       * more time to finish, such as an order number read in groups. Left out, it is
       * "high". `geminiLive.stopSecs`: Gemini Live: Pause before replying. The quiet
       * that must pass before the agent may reply. 0.1 to 3 seconds. Left out, it is
       * 0.8. `geminiLive.speechPickup`: Gemini Live: Picking up speech. What counts as
       * the caller starting to speak. "easily" is Easily: Hears quiet speech, and more
       * background sound. "clear" is Clear speech only: Ignores more background sound,
       * and may miss quiet speech. Left out, it is "easily". `geminiLive.preSpeechSecs`:
       * Gemini Live: Sound kept before speech starts. Keeps the caller's first syllable
       * from being clipped. 0 to 1 second. Left out, it is the model's own default.
       * `novaSonic.speechEagerness`: Nova Sonic: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is the model's own
       * default. `ultravox.stopSecs`: Ultravox: Pause before replying. The quiet that
       * must pass before the agent may reply. 0.096 to 3.2 seconds. Left out, it is
       * 0.384. `ultravox.startSecs`: Ultravox: Speech to start a turn. How long someone
       * talks before it counts, so a cough or a noise does not. 0 to 0.96 seconds. Left
       * out, it is 0. `ultravox.interruptMinSpeechSecs`: Ultravox: Speech needed to
       * interrupt. How long the caller must talk over the agent. 0 to 1.92 seconds. Left
       * out, it is 0.09. `ultravox.speechLevel`: Ultravox: Sound level that counts as
       * speech. From 0 to 1. Raise it where there is background noise. 0.1 to 1. Left
       * out, it is 0.2. `rimePrism.speechEagerness`: Rime Prism: Response timing. How
       * soon the agent starts to reply when the caller pauses. "auto" is Auto: Balanced,
       * and waits longer with a caller who keeps going after a pause. "high" is Quick:
       * Replies sooner during a pause. Suits short answers, such as yes or no. "medium"
       * is Balanced: Replies when the caller sounds done. "low" is Patient: Gives
       * callers more time to finish, such as an order number read in groups. Left out,
       * it is "auto". `rimePrism.stopSecs`: Rime Prism: Pause before replying. The quiet
       * that must pass before the agent may reply. 0 to 5 seconds. Left out, it is the
       * model's own default. `rimePrism.maxSilenceSecs`: Rime Prism: Longest pause. How
       * long the agent waits when the caller sounds unfinished. 1 to 10 seconds. Left
       * out, it is 5. `rimePrism.interruptMinWords`: Rime Prism: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `rimePrism.interruptPhrases`: Rime Prism: Words that always
       * interrupt. One of these stops the agent, however short. Up to 100 phrases of 40
       * characters each. Left out, there are none. `rimePrism.neverInterruptPhrases`:
       * Rime Prism: Words that never interrupt. The agent talks through these. Up to 100
       * phrases of 40 characters each. Left out, there are none.
       * `rimePrism.replyOpener`: Rime Prism: After an interruption. How the reply opens
       * once the caller has stopped the agent. "none" is Straight away: Goes straight to
       * the reply. "auto" is A short word: Opens with a word such as "Okay" or "Hmm".
       * Left out, it is "none". `phonic.speechEagerness`: Phonic: Response timing. How
       * soon the agent starts to reply when the caller pauses. "high" is Quick: Replies
       * sooner during a pause. Suits short answers, such as yes or no. "medium" is
       * Balanced: Replies when the caller sounds done. "relaxed" is Relaxed: Waits a
       * little longer than Balanced. "measured" is Measured: Waits longer than Relaxed,
       * and less than Patient. "low" is Patient: Gives callers more time to finish, such
       * as an order number read in groups. "lowest" is Very patient: Waits the longest.
       * Left out, it is "medium". `phonic.interruptMinWords`: Phonic: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `deepgramFlux.endCertainty`: Flux: Certainty before replying.
       * How sure the model must be that the caller has finished. Higher waits longer.
       * 0.5 to 0.95. Left out, it is 0.7. `deepgramFlux.maxSilenceSecs`: Flux: Longest
       * pause. How long the agent waits when the caller sounds unfinished. 0.5 to 10
       * seconds. Left out, it is 5. `speechmaticsAgent.stopSecs`: Linden 1: Pause before
       * replying. The quiet that must pass before the agent may reply. 0.2 to 3 seconds.
       * Left out, it is 0.2. `soniox.endReadiness`: Soniox v6: Readiness to end a turn.
       * Above 0 replies sooner. Below 0 waits longer for callers who pause. -1 to 1.
       * Left out, it is 0. `soniox.maxSilenceSecs`: Soniox v6: Longest pause. How long
       * the agent waits when the caller sounds unfinished. 0.5 to 3 seconds. Left out,
       * it is 2. `soniox.endSooner`: Soniox v6: End the turn sooner. Saves time on the
       * last words, so more of them may be misheard. It works against a readiness
       * below 0. "none" is No: Takes the usual time over the last words. "little" is A
       * little: Replies a little sooner. A few more words may be misheard. "more" is
       * More: Replies sooner. More words may be misheard. "most" is Most: Replies as
       * soon as it can. The most words may be misheard. Left out, it is "none".
       * `aircaps.speechEagerness`: AirCaps Live-1: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `aircaps.endCertainty`: AirCaps Live-1: Certainty before replying. How sure the
       * model must be that the caller has finished. Higher waits longer. 0.2 to 0.9.
       * Left out, it is the model's own default. `aircaps.stopSecs`: AirCaps Live-1:
       * Pause before replying. The quiet that must pass before the agent may reply. 0 to
       * 1 second. Left out, it is the model's own default. `aircaps.maxSilenceSecs`:
       * AirCaps Live-1: Longest pause. How long the agent waits when the caller sounds
       * unfinished. 0.5 to 5 seconds. Left out, it is 2.56. `aircaps.speechLevel`:
       * AirCaps Live-1: Sound level that counts as speech. From 0 to 1. Raise it where
       * there is background noise. 0.3 to 0.9. Left out, it is the model's own default.
       * Null sets nothing.
       */
      export interface TurnTaking {
        aircaps?: TurnTaking.Aircaps;

        deepgramFlux?: TurnTaking.DeepgramFlux;

        elevenRealtime?: TurnTaking.ElevenRealtime;

        geminiLive?: TurnTaking.GeminiLive;

        grokVoice?: TurnTaking.GrokVoice;

        novaSonic?: TurnTaking.NovaSonic;

        openaiLive?: TurnTaking.OpenaiLive;

        openaiRealtime?: TurnTaking.UnionMember0 | TurnTaking.UnionMember1;

        phonic?: TurnTaking.Phonic;

        rimePrism?: TurnTaking.RimePrism;

        roark?: TurnTaking.Roark;

        smallestHydra?: TurnTaking.SmallestHydra;

        smallestPulse?: { [key: string]: unknown };

        soniox?: TurnTaking.Soniox;

        speechmaticsAgent?: TurnTaking.SpeechmaticsAgent;

        ultravox?: TurnTaking.Ultravox;
      }

      export namespace TurnTaking {
        export interface Aircaps {
          endCertainty?: number;

          maxSilenceSecs?: number;

          speechEagerness?: 'high' | 'medium' | 'low';

          speechLevel?: number;

          stopSecs?: number;
        }

        export interface DeepgramFlux {
          endCertainty?: number;

          maxSilenceSecs?: number;
        }

        export interface ElevenRealtime {
          detector?: 'roark' | 'model';
        }

        export interface GeminiLive {
          detector?: 'roark' | 'model';

          preSpeechSecs?: number;

          speechEagerness?: 'high' | 'low';

          speechPickup?: 'easily' | 'clear';

          stopSecs?: number;
        }

        export interface GrokVoice {
          detector?: 'roark' | 'model';
        }

        export interface NovaSonic {
          detector?: 'roark' | 'model';

          speechEagerness?: 'high' | 'medium' | 'low';
        }

        export interface OpenaiLive {
          detector?: 'roark' | 'model';

          speechEagerness?: 'high' | 'medium' | 'low';
        }

        export interface UnionMember0 {
          detector?: 'roark' | 'model';

          noiseFilter?: 'none' | 'near' | 'far';

          noiseFilterStrength?: number;

          preSpeechSecs?: number;

          speechLevel?: number;

          stopSecs?: number;

          type?: 'pauses';
        }

        export interface UnionMember1 {
          type: 'meaning';

          detector?: 'roark' | 'model';

          noiseFilter?: 'none' | 'near' | 'far';

          noiseFilterStrength?: number;

          speechEagerness?: 'high' | 'medium' | 'low';
        }

        export interface Phonic {
          detector?: 'roark' | 'model';

          interruptMinWords?: number;

          speechEagerness?: 'high' | 'medium' | 'relaxed' | 'measured' | 'low' | 'lowest';
        }

        export interface RimePrism {
          detector?: 'roark' | 'model';

          interruptMinWords?: number;

          interruptPhrases?: Array<string>;

          maxSilenceSecs?: number;

          neverInterruptPhrases?: Array<string>;

          replyOpener?: 'none' | 'auto';

          speechEagerness?: 'auto' | 'high' | 'medium' | 'low';

          stopSecs?: number;
        }

        export interface Roark {
          interruptMinSpeechSecs?: number;

          interruptMinWords?: number;

          interruptPhrases?: Array<string>;
        }

        export interface SmallestHydra {
          detector?: 'roark' | 'model';
        }

        export interface Soniox {
          endReadiness?: number;

          endSooner?: 'none' | 'little' | 'more' | 'most';

          maxSilenceSecs?: number;
        }

        export interface SpeechmaticsAgent {
          stopSecs?: number;
        }

        export interface Ultravox {
          detector?: 'roark' | 'model';

          interruptMinSpeechSecs?: number;

          speechLevel?: number;

          startSecs?: number;

          stopSecs?: number;
        }
      }
    }

    /**
     * The transcriber the agent hears with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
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

    export interface Tool {
      /**
       * The tool version the agent runs; null runs the tool's latest declared version.
       */
      pinnedVersion: number | null;

      toolDefinitionId: string;
    }

    /**
     * The voice the agent speaks with. Returned when reading, creating or updating one
     * agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    export interface Tts {
      model: string;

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
     * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
     * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
     * could not reach the agent for, judge at no extra cost or decide on with one call
     * is left out. Roark keeps it, so updating or deleting it returns 409
     * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
     * `planId`, or copy it into a plan you can change. Null until the test of a fix is
     * kept.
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

    /**
     * Where the config of an agent managed by config as code lives, as the CLI that
     * applied it said. Read only: the next apply sets it.
     */
    configSource?: Data.ConfigSource | null;

    /**
     * Where the agent's unpublished draft stands.
     */
    draft?: Data.Draft | null;

    /**
     * The line the agent opens a conversation with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it opens
     * another way (see `settings.firstMessageMode`).
     */
    greeting?: string | null;

    /**
     * The knowledge bases the agent answers from. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run.
     */
    knowledgeBases?: Array<Data.KnowledgeBase> | null;

    /**
     * The language the agent speaks, as ISO 639-1. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when none is set.
     */
    language?: string | null;

    /**
     * The text model the agent thinks with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    llm?: Data.Llm | null;

    /**
     * The prompt the agent runs. Returned when reading, creating or updating one
     * agent. Null for an agent Roark does not run.
     */
    prompt?: string | null;

    /**
     * Every setting of the version the agent runs.
     */
    settings?: Data.Settings | null;

    /**
     * The transcriber the agent hears with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    stt?: Data.Stt | null;

    /**
     * The project's tools the main agent can call. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run.
     */
    tools?: Array<Data.Tool> | null;

    /**
     * The voice the agent speaks with. Returned when reading, creating or updating one
     * agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    tts?: Data.Tts | null;

    /**
     * Who decides when the caller has finished: `roark`, by the vad settings and its
     * entry of `turnTaking`, else the model the agent runs on, by its entry of
     * `turnTaking`. Read-only. Null while the agent has no model or takes only chats.
     */
    turnTakingInUse?:
      | 'roark'
      | 'openaiLive'
      | 'openaiRealtime'
      | 'geminiLive'
      | 'grokVoice'
      | 'novaSonic'
      | 'ultravox'
      | 'elevenRealtime'
      | 'rimePrism'
      | 'phonic'
      | 'smallestHydra'
      | 'deepgramFlux'
      | 'speechmaticsAgent'
      | 'soniox'
      | 'smallestPulse'
      | 'aircaps'
      | null;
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
       * managed by config as code, ever go live by themselves. Read: what applies to the
       * agent, its own setting or else its project's default.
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
       * small prompt changes to an agent built on Roark and not managed by config as
       * code; any other fix waits for someone to apply it. A fix started with an API key
       * always waits. Null while nobody has chosen: the fix waits for someone to apply
       * it.
       */
      goLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * The parts of the agent that only you change. Roarky leaves them alone when it
       * improves the agent by itself, and still changes them when a person asks it to.
       * Every other part Roarky may change. PROMPT: the instructions the agent and its
       * sub-agents follow; CALL_SETTINGS: how a conversation starts and ends: the first
       * message, end phrases and timeouts, and what the agent says while a tool runs;
       * TRANSCRIBER: the transcriber that hears the caller, with its key terms;
       * LLM_MODEL: the language model, with its temperature and token limit; VOICE: the
       * voice the agent speaks in, with its speed and stability; LANGUAGE: the language
       * the agent listens and speaks in; TURN_TAKING: when the agent replies and whether
       * callers can interrupt; SUB_AGENTS: the sub-agents the agent hands a conversation
       * to, and when; TOOLS: the tools the agent can use during a conversation; OTHER:
       * any other setting of an agent Roark connects to. Read: the agent's own setting,
       * else the project's default. Empty when Roarky may change everything, the
       * default.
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
     * Where the config of an agent managed by config as code lives, as the CLI that
     * applied it said. Read only: the next apply sets it.
     */
    export interface ConfigSource {
      /**
       * When the config of the agent was last applied, in ISO 8601 format
       */
      appliedAt: string;

      branch: string | null;

      /**
       * The commit that was applied. Null when the files had changes that were not
       * committed
       */
      commitSha: string | null;

      /**
       * The config file of the agent, from the top of the repository
       */
      file: string | null;

      /**
       * Whether the CLI read this from a GitHub Actions run or from git in the folder
       */
      origin: 'GITHUB_ACTIONS' | 'GIT' | null;

      /**
       * Whether Roark opens a GitHub pull request with each new fix of the agent: ON, or
       * what stands in the way (NOT_OPEN, NO_SOURCE, NO_BRANCH, NOT_GITHUB,
       * CONFIG_FORMAT_NOT_SUPPORTED, NOT_CONNECTED, NO_ACCESS, SUSPENDED, ARCHIVED,
       * PUBLIC_REPOSITORY). NOT_OPEN: pull requests are not switched on for the
       * organization. NO_SOURCE and NO_BRANCH: no apply said where it ran.
       * PUBLIC_REPOSITORY: public, and not allowed for this repository. May get new
       * values. Null when the organization cannot connect GitHub.
       */
      pullRequests: string | null;

      /**
       * The repository the config was applied from. Null when no apply named it
       */
      repository: string | null;

      /**
       * The host of the repository. Null when no apply named it
       */
      repositoryHost: string | null;

      /**
       * The folder the paths in the config are read from, from the top of the
       * repository: the config folder, or for a TypeScript config the folder the apply
       * ran in. Empty when it is the top itself, and null when no apply named it
       */
      root: string | null;

      /**
       * When an apply last said where it ran, in ISO 8601 format. Earlier than
       * `appliedAt` when the later ones did not say
       */
      sourceAt: string | null;

      /**
       * The files its values are loaded from, by the field that loads each
       */
      valueFiles: { [key: string]: string };
    }

    /**
     * Where the agent's unpublished draft stands.
     */
    export interface Draft {
      /**
       * The published version the draft builds on.
       */
      baseVersionId: string | null;

      /**
       * Another version went live since, and the draft was not moved onto it because
       * both changed the same settings. It cannot be published until it is brought up to
       * date, which is done in the Roark app. Over the API, discard it with
       * `DELETE /v1/agent/{agentId}/draft` and send the settings you want to keep again
       * with `PUT /v1/agent/{agentId}` and `saveAsDraft: true`: the new draft starts
       * from the live version. On an agent managed by config as code, change them in
       * your config and apply instead.
       */
      behindLive: boolean;

      /**
       * The settings that the draft and the live version both changed, to different
       * values. The draft still holds its own. Empty unless `behindLive`.
       */
      needsReview: Array<string>;

      /**
       * Increases with every edit. Send it back as `expectedRevision` when you publish
       * the draft.
       */
      revision: number;
    }

    /**
     * A knowledge base the agent answers from.
     */
    export interface KnowledgeBase {
      /**
       * The size of the copy this version reads, in bytes. Null when there is no copy to
       * read yet.
       */
      byteSize: number | null;

      /**
       * Writing the search index of that copy failed. Saving or uploading the knowledge
       * base again retries it.
       */
      indexFailed: boolean;

      /**
       * Whether the copy this version reads can be searched yet. The agent searches
       * every knowledge base when it needs to, and a version publishes only once each
       * one can be searched.
       */
      indexed: boolean;

      /**
       * The knowledge base.
       */
      knowledgeBaseId: string;

      /**
       * The knowledge base was edited after this version was pinned to it. Publishing
       * again with pinnedContentHash omitted moves the agent to the newer copy.
       */
      newerCopyAvailable: boolean;

      /**
       * The copy of its content this version reads (its contentHash then). Null on a
       * draft that follows the latest copy; publishing pins it.
       */
      pinnedContentHash: string | null;
    }

    /**
     * The text model the agent thinks with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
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
     * Every setting of the version the agent runs.
     */
    export interface Settings {
      /**
       * A background preset.
       */
      backgroundNoise:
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

      /**
       * A custom background recording, instead of a preset.
       */
      backgroundNoiseUrl: string | null;

      /**
       * 0 to 1.
       */
      backgroundNoiseVolume: number | null;

      callMaxDurationSeconds: number | null;

      callSilenceTimeoutSeconds: number | null;

      chatInactivityTimeoutSeconds: number | null;

      chatMaxDurationSeconds: number | null;

      /**
       * Where a device conversation's device tools come from. `AGENT` (or null): the
       * agent's own. `DEVICE`: the device sends its own as `tools` when it starts or
       * connects the conversation, and they are used in place of the agent's.
       */
      deviceToolSource: 'AGENT' | 'DEVICE' | null;

      /**
       * The goodbye the agent says with endCallGoodbyeMode SPEAK_TEXT, and, with no mode
       * set, when it ends the call. In a chat it is the last message, unless
       * endCallGoodbyeMode is MODEL_DECIDES or SAY_NOTHING.
       */
      endCallGoodbyeMessage: string | null;

      /**
       * What the agent says as a call ends, both when it ends the call and when nobody
       * speaks, the same on phone, web and device calls. `MODEL_DECIDES`: a goodbye in
       * its own words. `SPEAK_TEXT`: `endCallGoodbyeMessage`, then required.
       * `SAY_NOTHING`: no goodbye; when the agent ends the call itself, some models can
       * still say a few words first. Null: `endCallGoodbyeMessage` is said only when the
       * agent ends the call, and every other goodbye is in its own words.
       */
      endCallGoodbyeMode: 'MODEL_DECIDES' | 'SPEAK_TEXT' | 'SAY_NOTHING' | null;

      /**
       * Phrases that end the call when the caller says them, matched anywhere in what
       * they say.
       */
      endDetectionPhrases: Array<string>;

      /**
       * When the agent may decide to end the call itself.
       */
      endDetectionReasons: Array<string>;

      /**
       * What the agent says first, with firstMessageMode SPEAK_TEXT.
       */
      firstMessage: string | null;

      /**
       * The audio a call opens with, with firstMessageMode PLAY_AUDIO.
       */
      firstMessageAudioUrl: string | null;

      firstMessageMode: 'SPEAK_TEXT' | 'PLAY_AUDIO' | 'WAIT_FOR_CALLER' | null;

      idleMaxCount: number | null;

      idleMessages: Array<string>;

      idleTimeoutSeconds: number | null;

      interruptionMode: 'ALLOW' | 'BLOCK' | null;

      /**
       * The knowledge bases the agent answers from, and the copy of each it reads.
       */
      knowledgeBases: Array<Settings.KnowledgeBase>;

      /**
       * ISO 639-1, e.g. en.
       */
      language: string | null;

      /**
       * Whether the agent talks by voice, in chats, or both: `voice`, `chat`. A new
       * agent takes both, or voice alone when its model cannot run a chat or its
       * template starts with voice.
       */
      modalities: Array<'voice' | 'chat'>;

      /**
       * The main agent (key `main`) first, then the sub-agents it can hand the call to.
       */
      subAgents: Array<Settings.SubAgent>;

      /**
       * Settings of whoever decides when the caller has finished, one entry per
       * detector. The entry of the one in use applies; the others are kept and used when
       * the agent switches to them. A setting left out is not sent, and the model's own
       * default applies. `roark.interruptMinSpeechSecs`: Roark's detector: Speech needed
       * to interrupt. How long the caller must talk over the agent. 0.2 to 3 seconds.
       * Left out, it is 0.2, or off when "Words needed to interrupt" is set.
       * `roark.interruptMinWords`: Roark's detector: Words needed to interrupt. How many
       * words the caller must say over the agent. 1 to 10 words. Left out, it is 1, or
       * off when "Speech needed to interrupt" is set. `roark.interruptPhrases`: Roark's
       * detector: Words that always interrupt. One of these stops the agent, however
       * short. Up to 100 phrases of 40 characters each. Left out, there are none.
       * `openaiLive.speechEagerness`: GPT Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `openaiRealtime.type`: GPT Realtime: How it decides. `pauses` is "By pauses",
       * `meaning` is "By meaning". Left out, it is "pauses". Settings of another way
       * than the one chosen are refused, so take them out when changing it.
       * `openaiRealtime.stopSecs`: GPT Realtime: Pause before replying. Only accepted
       * when `openaiRealtime.type` is "pauses" or left out. The quiet that must pass
       * before the agent may reply. 0.2 to 2 seconds. Left out, it is 0.5.
       * `openaiRealtime.speechLevel`: GPT Realtime: Sound level that counts as speech.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. From 0 to 1.
       * Raise it where there is background noise. 0 to 1. Left out, it is 0.5.
       * `openaiRealtime.preSpeechSecs`: GPT Realtime: Sound kept before speech starts.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. Keeps the
       * caller's first syllable from being clipped. 0 to 1 second. Left out, it is 0.3.
       * `openaiRealtime.speechEagerness`: GPT Realtime: Response timing. Only accepted
       * when `openaiRealtime.type` is "meaning". How soon the agent starts to reply when
       * the caller pauses. "high" is Quick: Replies sooner during a pause. Suits short
       * answers, such as yes or no. "medium" is Balanced: Replies when the caller sounds
       * done. "low" is Patient: Gives callers more time to finish, such as an order
       * number read in groups. Left out, it is "medium". `openaiRealtime.noiseFilter`:
       * GPT Realtime: Noise filter. Cleans the caller's audio before the model hears it.
       * Can leave out a caller who is more than about 1 meter from the microphone.
       * "none" is Off: The model hears the caller as they are. "near" is Close
       * microphone: Made by OpenAI for a headset, or a phone held to the ear. "far" is
       * Far microphone: Made by OpenAI for a laptop or a meeting room. Left out, it is
       * "none". `openaiRealtime.noiseFilterStrength`: GPT Realtime: Noise filter
       * strength. From 0 to 1. Higher takes out more noise. 0 to 1. Left out, it is 1.
       * `geminiLive.speechEagerness`: Gemini Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "low" is Patient: Gives callers
       * more time to finish, such as an order number read in groups. Left out, it is
       * "high". `geminiLive.stopSecs`: Gemini Live: Pause before replying. The quiet
       * that must pass before the agent may reply. 0.1 to 3 seconds. Left out, it is
       * 0.8. `geminiLive.speechPickup`: Gemini Live: Picking up speech. What counts as
       * the caller starting to speak. "easily" is Easily: Hears quiet speech, and more
       * background sound. "clear" is Clear speech only: Ignores more background sound,
       * and may miss quiet speech. Left out, it is "easily". `geminiLive.preSpeechSecs`:
       * Gemini Live: Sound kept before speech starts. Keeps the caller's first syllable
       * from being clipped. 0 to 1 second. Left out, it is the model's own default.
       * `novaSonic.speechEagerness`: Nova Sonic: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is the model's own
       * default. `ultravox.stopSecs`: Ultravox: Pause before replying. The quiet that
       * must pass before the agent may reply. 0.096 to 3.2 seconds. Left out, it is
       * 0.384. `ultravox.startSecs`: Ultravox: Speech to start a turn. How long someone
       * talks before it counts, so a cough or a noise does not. 0 to 0.96 seconds. Left
       * out, it is 0. `ultravox.interruptMinSpeechSecs`: Ultravox: Speech needed to
       * interrupt. How long the caller must talk over the agent. 0 to 1.92 seconds. Left
       * out, it is 0.09. `ultravox.speechLevel`: Ultravox: Sound level that counts as
       * speech. From 0 to 1. Raise it where there is background noise. 0.1 to 1. Left
       * out, it is 0.2. `rimePrism.speechEagerness`: Rime Prism: Response timing. How
       * soon the agent starts to reply when the caller pauses. "auto" is Auto: Balanced,
       * and waits longer with a caller who keeps going after a pause. "high" is Quick:
       * Replies sooner during a pause. Suits short answers, such as yes or no. "medium"
       * is Balanced: Replies when the caller sounds done. "low" is Patient: Gives
       * callers more time to finish, such as an order number read in groups. Left out,
       * it is "auto". `rimePrism.stopSecs`: Rime Prism: Pause before replying. The quiet
       * that must pass before the agent may reply. 0 to 5 seconds. Left out, it is the
       * model's own default. `rimePrism.maxSilenceSecs`: Rime Prism: Longest pause. How
       * long the agent waits when the caller sounds unfinished. 1 to 10 seconds. Left
       * out, it is 5. `rimePrism.interruptMinWords`: Rime Prism: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `rimePrism.interruptPhrases`: Rime Prism: Words that always
       * interrupt. One of these stops the agent, however short. Up to 100 phrases of 40
       * characters each. Left out, there are none. `rimePrism.neverInterruptPhrases`:
       * Rime Prism: Words that never interrupt. The agent talks through these. Up to 100
       * phrases of 40 characters each. Left out, there are none.
       * `rimePrism.replyOpener`: Rime Prism: After an interruption. How the reply opens
       * once the caller has stopped the agent. "none" is Straight away: Goes straight to
       * the reply. "auto" is A short word: Opens with a word such as "Okay" or "Hmm".
       * Left out, it is "none". `phonic.speechEagerness`: Phonic: Response timing. How
       * soon the agent starts to reply when the caller pauses. "high" is Quick: Replies
       * sooner during a pause. Suits short answers, such as yes or no. "medium" is
       * Balanced: Replies when the caller sounds done. "relaxed" is Relaxed: Waits a
       * little longer than Balanced. "measured" is Measured: Waits longer than Relaxed,
       * and less than Patient. "low" is Patient: Gives callers more time to finish, such
       * as an order number read in groups. "lowest" is Very patient: Waits the longest.
       * Left out, it is "medium". `phonic.interruptMinWords`: Phonic: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `deepgramFlux.endCertainty`: Flux: Certainty before replying.
       * How sure the model must be that the caller has finished. Higher waits longer.
       * 0.5 to 0.95. Left out, it is 0.7. `deepgramFlux.maxSilenceSecs`: Flux: Longest
       * pause. How long the agent waits when the caller sounds unfinished. 0.5 to 10
       * seconds. Left out, it is 5. `speechmaticsAgent.stopSecs`: Linden 1: Pause before
       * replying. The quiet that must pass before the agent may reply. 0.2 to 3 seconds.
       * Left out, it is 0.2. `soniox.endReadiness`: Soniox v6: Readiness to end a turn.
       * Above 0 replies sooner. Below 0 waits longer for callers who pause. -1 to 1.
       * Left out, it is 0. `soniox.maxSilenceSecs`: Soniox v6: Longest pause. How long
       * the agent waits when the caller sounds unfinished. 0.5 to 3 seconds. Left out,
       * it is 2. `soniox.endSooner`: Soniox v6: End the turn sooner. Saves time on the
       * last words, so more of them may be misheard. It works against a readiness
       * below 0. "none" is No: Takes the usual time over the last words. "little" is A
       * little: Replies a little sooner. A few more words may be misheard. "more" is
       * More: Replies sooner. More words may be misheard. "most" is Most: Replies as
       * soon as it can. The most words may be misheard. Left out, it is "none".
       * `aircaps.speechEagerness`: AirCaps Live-1: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `aircaps.endCertainty`: AirCaps Live-1: Certainty before replying. How sure the
       * model must be that the caller has finished. Higher waits longer. 0.2 to 0.9.
       * Left out, it is the model's own default. `aircaps.stopSecs`: AirCaps Live-1:
       * Pause before replying. The quiet that must pass before the agent may reply. 0 to
       * 1 second. Left out, it is the model's own default. `aircaps.maxSilenceSecs`:
       * AirCaps Live-1: Longest pause. How long the agent waits when the caller sounds
       * unfinished. 0.5 to 5 seconds. Left out, it is 2.56. `aircaps.speechLevel`:
       * AirCaps Live-1: Sound level that counts as speech. From 0 to 1. Raise it where
       * there is background noise. 0.3 to 0.9. Left out, it is the model's own default.
       * Null sets nothing.
       */
      turnTaking: Settings.TurnTaking | null;

      /**
       * The longest silence the agent waits through when the caller sounds unfinished,
       * never shorter than vadStopSecs. Null uses vadStopSecs when that is set, else the
       * default.
       */
      vadMaxSilenceSecs: number | null;

      /**
       * Seconds of speech before it counts as the caller talking. Null uses the default.
       */
      vadStartSecs: number | null;

      /**
       * Seconds of silence before the agent checks whether the caller has finished. Null
       * uses the default.
       */
      vadStopSecs: number | null;

      /**
       * Reduces background voices and noise on calls. `ON` adds a short delay to each
       * answer (0.08 s with `NEARFIELD`). Someone who speaks while the caller is silent
       * may still be heard. Null: Roark's default, `OFF` today. Refused on a model that
       * isolates the voice itself (Ultravox) and beside a model's own noise filter
       * (`turnTaking.openaiRealtime.noiseFilter`).
       */
      voiceIsolationMode: 'OFF' | 'ON' | null;

      /**
       * What isolates the voice, used while `voiceIsolationMode` is `ON`. Null: nobody
       * chose, so Roark does, today `NEARFIELD`. `GET /v1/agent/options` lists them. The
       * call says which one ran.
       */
      voiceIsolationProvider: 'NEARFIELD' | null;

      /**
       * How many seconds a tool runs before whileToolRunsMessage is said, 1 to 30.
       */
      whileToolRunsAfterSeconds: number | null;

      /**
       * The line the agent says with whileToolRunsMode SPEAK_TEXT. A tool with a line of
       * its own says that instead.
       */
      whileToolRunsMessage: string | null;

      /**
       * What the agent says on a call while a tool runs. `MODEL_DECIDES`: whatever its
       * model says by itself. `SAY_NOTHING`: the model is kept quiet; some models can
       * still say a few words of their own. `SPEAK_TEXT`: `whileToolRunsMessage` once a
       * tool has run for `whileToolRunsAfterSeconds`, both then required. A choice the
       * model of the agent does not have is refused. Null: the same as `MODEL_DECIDES`.
       */
      whileToolRunsMode: 'MODEL_DECIDES' | 'SAY_NOTHING' | 'SPEAK_TEXT' | null;
    }

    export namespace Settings {
      export interface KnowledgeBase {
        knowledgeBaseId: string;

        pinnedContentHash: string | null;
      }

      /**
       * A speaker in the conversation. A sub-agent without model configs runs on the
       * main agent's.
       */
      export interface SubAgent {
        handoffs: Array<SubAgent.Handoff>;

        /**
         * The call opens as this sub-agent instead of the main agent.
         */
        isInitial: boolean;

        /**
         * `main` for the main agent; otherwise letters, digits, `_` or `-`.
         */
        key: string;

        /**
         * Up to three, in the order a call tries them. Empty on a sub-agent: it runs on
         * the main agent's. The main agent needs one.
         */
        modelConfigs: Array<SubAgent.AgentCascadeModelConfig | SubAgent.AgentSpeechToSpeechModelConfig>;

        /**
         * How the agent refers to this speaker.
         */
        name: string | null;

        /**
         * The speaker's prompt. Actions go in it as tokens: `#{press_keys:1w2#}` presses
         * keys on the keypad (`w` waits), `#{caller_keys:1}` is the caller pressing keys,
         * `#{end_call}` ends the call, `#{tool:<toolDefinitionId>}` calls a bound tool,
         * and `@{agent:<key>}` hands off to a sub-agent.
         */
        systemPrompt: string | null;

        /**
         * The custom, calendar and MCP tools the speaker can call. Built-in tools are not
         * bound here: write a `#{press_keys:...}` action in the prompt for the keypad, set
         * `endDetectionReasons` to end calls, and use `handoffs` to hand off. A bound
         * dtmf, end_call or handoff tool is refused.
         */
        tools: Array<SubAgent.Tool>;
      }

      export namespace SubAgent {
        export interface Handoff {
          /**
           * When to hand off, in the words the model is given.
           */
          description: string;

          /**
           * SHARED: the new speaker hears the conversation so far. NONE: it starts fresh.
           */
          history: 'SHARED' | 'NONE';

          /**
           * Added to the new speaker's prompt at the handoff, such as a warm-transfer brief.
           */
          note: string | null;

          /**
           * At most once per call.
           */
          once: boolean;

          /**
           * The key of the sub-agent that takes over; `main` for the main agent.
           */
          to: string;
        }

        /**
         * A transcriber, a text model and a voice. A component that fails during a call
         * moves to its next entry; the others stay.
         */
        export interface AgentCascadeModelConfig {
          /**
           * One to three text models, in the order a call tries them.
           */
          llm: Array<AgentCascadeModelConfig.Llm>;

          /**
           * One to three transcribers, in the order a call tries them.
           */
          stt: Array<AgentCascadeModelConfig.Stt>;

          /**
           * One to three voices, in the order a call tries them.
           */
          tts: Array<AgentCascadeModelConfig.Tt>;

          type: 'CASCADE';
        }

        export namespace AgentCascadeModelConfig {
          /**
           * A text model. Null settings use the default.
           */
          export interface Llm {
            maxTokens: number | null;

            /**
             * Any text model id the provider accepts.
             */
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

            /**
             * Between 0 and 2; many models take at most 1, and some take none.
             */
            temperature: number | null;
          }

          /**
           * A transcriber. Null settings use the default.
           */
          export interface Stt {
            /**
             * How long the transcriber waits before it ends a turn.
             */
            endpointingMs: number | null;

            /**
             * Words and phrases the transcriber should listen for.
             */
            keyterms: Array<string>;

            /**
             * Any transcriber model id the provider accepts.
             */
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

            smartFormat: boolean | null;

            /**
             * Who decides when the caller has finished: `pipeline` for Roark, `provider` for a
             * transcriber that can. Null uses the default of the model. Changing `stt` to
             * another model puts it back to null.
             */
            turnDetection: 'pipeline' | 'provider' | null;
          }

          /**
           * A voice. Null settings use the default.
           */
          export interface Tt {
            /**
             * Any voice model id the provider accepts.
             */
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

            /**
             * 0 to 1, ElevenLabs.
             */
            similarityBoost: number | null;

            /**
             * 0.5 to 2.
             */
            speed: number | null;

            /**
             * 0 to 1, ElevenLabs.
             */
            stability: number | null;

            /**
             * Any voice id the provider accepts, including your own voices.
             */
            voiceId: string;
          }
        }

        /**
         * One model that hears the caller and speaks with its own voice.
         */
        export interface AgentSpeechToSpeechModelConfig {
          /**
           * A model that hears the caller and speaks with its own voice. Null settings use
           * the default.
           */
          speechToSpeech: AgentSpeechToSpeechModelConfig.SpeechToSpeech;

          type: 'SPEECH_TO_SPEECH';
        }

        export namespace AgentSpeechToSpeechModelConfig {
          /**
           * A model that hears the caller and speaks with its own voice. Null settings use
           * the default.
           */
          export interface SpeechToSpeech {
            /**
             * OpenAI Live models only: the text model they delegate to.
             */
            backendModel: string | null;

            /**
             * OpenAI Live models only: how hard that text model reasons.
             */
            backendReasoningEffort: 'low' | 'medium' | 'high' | null;

            maxOutputTokens: number | null;

            /**
             * Any speech-to-speech model id the provider accepts.
             */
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

            /**
             * Between 0 and 2; many models take at most 1, and some take none.
             */
            temperature: number | null;

            /**
             * The model's own voice.
             */
            voice: string | null;
          }
        }

        export interface Tool {
          /**
           * The tool version the agent runs; null runs the tool's latest declared version.
           */
          pinnedVersion: number | null;

          toolDefinitionId: string;
        }
      }

      /**
       * Settings of whoever decides when the caller has finished, one entry per
       * detector. The entry of the one in use applies; the others are kept and used when
       * the agent switches to them. A setting left out is not sent, and the model's own
       * default applies. `roark.interruptMinSpeechSecs`: Roark's detector: Speech needed
       * to interrupt. How long the caller must talk over the agent. 0.2 to 3 seconds.
       * Left out, it is 0.2, or off when "Words needed to interrupt" is set.
       * `roark.interruptMinWords`: Roark's detector: Words needed to interrupt. How many
       * words the caller must say over the agent. 1 to 10 words. Left out, it is 1, or
       * off when "Speech needed to interrupt" is set. `roark.interruptPhrases`: Roark's
       * detector: Words that always interrupt. One of these stops the agent, however
       * short. Up to 100 phrases of 40 characters each. Left out, there are none.
       * `openaiLive.speechEagerness`: GPT Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `openaiRealtime.type`: GPT Realtime: How it decides. `pauses` is "By pauses",
       * `meaning` is "By meaning". Left out, it is "pauses". Settings of another way
       * than the one chosen are refused, so take them out when changing it.
       * `openaiRealtime.stopSecs`: GPT Realtime: Pause before replying. Only accepted
       * when `openaiRealtime.type` is "pauses" or left out. The quiet that must pass
       * before the agent may reply. 0.2 to 2 seconds. Left out, it is 0.5.
       * `openaiRealtime.speechLevel`: GPT Realtime: Sound level that counts as speech.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. From 0 to 1.
       * Raise it where there is background noise. 0 to 1. Left out, it is 0.5.
       * `openaiRealtime.preSpeechSecs`: GPT Realtime: Sound kept before speech starts.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. Keeps the
       * caller's first syllable from being clipped. 0 to 1 second. Left out, it is 0.3.
       * `openaiRealtime.speechEagerness`: GPT Realtime: Response timing. Only accepted
       * when `openaiRealtime.type` is "meaning". How soon the agent starts to reply when
       * the caller pauses. "high" is Quick: Replies sooner during a pause. Suits short
       * answers, such as yes or no. "medium" is Balanced: Replies when the caller sounds
       * done. "low" is Patient: Gives callers more time to finish, such as an order
       * number read in groups. Left out, it is "medium". `openaiRealtime.noiseFilter`:
       * GPT Realtime: Noise filter. Cleans the caller's audio before the model hears it.
       * Can leave out a caller who is more than about 1 meter from the microphone.
       * "none" is Off: The model hears the caller as they are. "near" is Close
       * microphone: Made by OpenAI for a headset, or a phone held to the ear. "far" is
       * Far microphone: Made by OpenAI for a laptop or a meeting room. Left out, it is
       * "none". `openaiRealtime.noiseFilterStrength`: GPT Realtime: Noise filter
       * strength. From 0 to 1. Higher takes out more noise. 0 to 1. Left out, it is 1.
       * `geminiLive.speechEagerness`: Gemini Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "low" is Patient: Gives callers
       * more time to finish, such as an order number read in groups. Left out, it is
       * "high". `geminiLive.stopSecs`: Gemini Live: Pause before replying. The quiet
       * that must pass before the agent may reply. 0.1 to 3 seconds. Left out, it is
       * 0.8. `geminiLive.speechPickup`: Gemini Live: Picking up speech. What counts as
       * the caller starting to speak. "easily" is Easily: Hears quiet speech, and more
       * background sound. "clear" is Clear speech only: Ignores more background sound,
       * and may miss quiet speech. Left out, it is "easily". `geminiLive.preSpeechSecs`:
       * Gemini Live: Sound kept before speech starts. Keeps the caller's first syllable
       * from being clipped. 0 to 1 second. Left out, it is the model's own default.
       * `novaSonic.speechEagerness`: Nova Sonic: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is the model's own
       * default. `ultravox.stopSecs`: Ultravox: Pause before replying. The quiet that
       * must pass before the agent may reply. 0.096 to 3.2 seconds. Left out, it is
       * 0.384. `ultravox.startSecs`: Ultravox: Speech to start a turn. How long someone
       * talks before it counts, so a cough or a noise does not. 0 to 0.96 seconds. Left
       * out, it is 0. `ultravox.interruptMinSpeechSecs`: Ultravox: Speech needed to
       * interrupt. How long the caller must talk over the agent. 0 to 1.92 seconds. Left
       * out, it is 0.09. `ultravox.speechLevel`: Ultravox: Sound level that counts as
       * speech. From 0 to 1. Raise it where there is background noise. 0.1 to 1. Left
       * out, it is 0.2. `rimePrism.speechEagerness`: Rime Prism: Response timing. How
       * soon the agent starts to reply when the caller pauses. "auto" is Auto: Balanced,
       * and waits longer with a caller who keeps going after a pause. "high" is Quick:
       * Replies sooner during a pause. Suits short answers, such as yes or no. "medium"
       * is Balanced: Replies when the caller sounds done. "low" is Patient: Gives
       * callers more time to finish, such as an order number read in groups. Left out,
       * it is "auto". `rimePrism.stopSecs`: Rime Prism: Pause before replying. The quiet
       * that must pass before the agent may reply. 0 to 5 seconds. Left out, it is the
       * model's own default. `rimePrism.maxSilenceSecs`: Rime Prism: Longest pause. How
       * long the agent waits when the caller sounds unfinished. 1 to 10 seconds. Left
       * out, it is 5. `rimePrism.interruptMinWords`: Rime Prism: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `rimePrism.interruptPhrases`: Rime Prism: Words that always
       * interrupt. One of these stops the agent, however short. Up to 100 phrases of 40
       * characters each. Left out, there are none. `rimePrism.neverInterruptPhrases`:
       * Rime Prism: Words that never interrupt. The agent talks through these. Up to 100
       * phrases of 40 characters each. Left out, there are none.
       * `rimePrism.replyOpener`: Rime Prism: After an interruption. How the reply opens
       * once the caller has stopped the agent. "none" is Straight away: Goes straight to
       * the reply. "auto" is A short word: Opens with a word such as "Okay" or "Hmm".
       * Left out, it is "none". `phonic.speechEagerness`: Phonic: Response timing. How
       * soon the agent starts to reply when the caller pauses. "high" is Quick: Replies
       * sooner during a pause. Suits short answers, such as yes or no. "medium" is
       * Balanced: Replies when the caller sounds done. "relaxed" is Relaxed: Waits a
       * little longer than Balanced. "measured" is Measured: Waits longer than Relaxed,
       * and less than Patient. "low" is Patient: Gives callers more time to finish, such
       * as an order number read in groups. "lowest" is Very patient: Waits the longest.
       * Left out, it is "medium". `phonic.interruptMinWords`: Phonic: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `deepgramFlux.endCertainty`: Flux: Certainty before replying.
       * How sure the model must be that the caller has finished. Higher waits longer.
       * 0.5 to 0.95. Left out, it is 0.7. `deepgramFlux.maxSilenceSecs`: Flux: Longest
       * pause. How long the agent waits when the caller sounds unfinished. 0.5 to 10
       * seconds. Left out, it is 5. `speechmaticsAgent.stopSecs`: Linden 1: Pause before
       * replying. The quiet that must pass before the agent may reply. 0.2 to 3 seconds.
       * Left out, it is 0.2. `soniox.endReadiness`: Soniox v6: Readiness to end a turn.
       * Above 0 replies sooner. Below 0 waits longer for callers who pause. -1 to 1.
       * Left out, it is 0. `soniox.maxSilenceSecs`: Soniox v6: Longest pause. How long
       * the agent waits when the caller sounds unfinished. 0.5 to 3 seconds. Left out,
       * it is 2. `soniox.endSooner`: Soniox v6: End the turn sooner. Saves time on the
       * last words, so more of them may be misheard. It works against a readiness
       * below 0. "none" is No: Takes the usual time over the last words. "little" is A
       * little: Replies a little sooner. A few more words may be misheard. "more" is
       * More: Replies sooner. More words may be misheard. "most" is Most: Replies as
       * soon as it can. The most words may be misheard. Left out, it is "none".
       * `aircaps.speechEagerness`: AirCaps Live-1: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `aircaps.endCertainty`: AirCaps Live-1: Certainty before replying. How sure the
       * model must be that the caller has finished. Higher waits longer. 0.2 to 0.9.
       * Left out, it is the model's own default. `aircaps.stopSecs`: AirCaps Live-1:
       * Pause before replying. The quiet that must pass before the agent may reply. 0 to
       * 1 second. Left out, it is the model's own default. `aircaps.maxSilenceSecs`:
       * AirCaps Live-1: Longest pause. How long the agent waits when the caller sounds
       * unfinished. 0.5 to 5 seconds. Left out, it is 2.56. `aircaps.speechLevel`:
       * AirCaps Live-1: Sound level that counts as speech. From 0 to 1. Raise it where
       * there is background noise. 0.3 to 0.9. Left out, it is the model's own default.
       * Null sets nothing.
       */
      export interface TurnTaking {
        aircaps?: TurnTaking.Aircaps;

        deepgramFlux?: TurnTaking.DeepgramFlux;

        elevenRealtime?: TurnTaking.ElevenRealtime;

        geminiLive?: TurnTaking.GeminiLive;

        grokVoice?: TurnTaking.GrokVoice;

        novaSonic?: TurnTaking.NovaSonic;

        openaiLive?: TurnTaking.OpenaiLive;

        openaiRealtime?: TurnTaking.UnionMember0 | TurnTaking.UnionMember1;

        phonic?: TurnTaking.Phonic;

        rimePrism?: TurnTaking.RimePrism;

        roark?: TurnTaking.Roark;

        smallestHydra?: TurnTaking.SmallestHydra;

        smallestPulse?: { [key: string]: unknown };

        soniox?: TurnTaking.Soniox;

        speechmaticsAgent?: TurnTaking.SpeechmaticsAgent;

        ultravox?: TurnTaking.Ultravox;
      }

      export namespace TurnTaking {
        export interface Aircaps {
          endCertainty?: number;

          maxSilenceSecs?: number;

          speechEagerness?: 'high' | 'medium' | 'low';

          speechLevel?: number;

          stopSecs?: number;
        }

        export interface DeepgramFlux {
          endCertainty?: number;

          maxSilenceSecs?: number;
        }

        export interface ElevenRealtime {
          detector?: 'roark' | 'model';
        }

        export interface GeminiLive {
          detector?: 'roark' | 'model';

          preSpeechSecs?: number;

          speechEagerness?: 'high' | 'low';

          speechPickup?: 'easily' | 'clear';

          stopSecs?: number;
        }

        export interface GrokVoice {
          detector?: 'roark' | 'model';
        }

        export interface NovaSonic {
          detector?: 'roark' | 'model';

          speechEagerness?: 'high' | 'medium' | 'low';
        }

        export interface OpenaiLive {
          detector?: 'roark' | 'model';

          speechEagerness?: 'high' | 'medium' | 'low';
        }

        export interface UnionMember0 {
          detector?: 'roark' | 'model';

          noiseFilter?: 'none' | 'near' | 'far';

          noiseFilterStrength?: number;

          preSpeechSecs?: number;

          speechLevel?: number;

          stopSecs?: number;

          type?: 'pauses';
        }

        export interface UnionMember1 {
          type: 'meaning';

          detector?: 'roark' | 'model';

          noiseFilter?: 'none' | 'near' | 'far';

          noiseFilterStrength?: number;

          speechEagerness?: 'high' | 'medium' | 'low';
        }

        export interface Phonic {
          detector?: 'roark' | 'model';

          interruptMinWords?: number;

          speechEagerness?: 'high' | 'medium' | 'relaxed' | 'measured' | 'low' | 'lowest';
        }

        export interface RimePrism {
          detector?: 'roark' | 'model';

          interruptMinWords?: number;

          interruptPhrases?: Array<string>;

          maxSilenceSecs?: number;

          neverInterruptPhrases?: Array<string>;

          replyOpener?: 'none' | 'auto';

          speechEagerness?: 'auto' | 'high' | 'medium' | 'low';

          stopSecs?: number;
        }

        export interface Roark {
          interruptMinSpeechSecs?: number;

          interruptMinWords?: number;

          interruptPhrases?: Array<string>;
        }

        export interface SmallestHydra {
          detector?: 'roark' | 'model';
        }

        export interface Soniox {
          endReadiness?: number;

          endSooner?: 'none' | 'little' | 'more' | 'most';

          maxSilenceSecs?: number;
        }

        export interface SpeechmaticsAgent {
          stopSecs?: number;
        }

        export interface Ultravox {
          detector?: 'roark' | 'model';

          interruptMinSpeechSecs?: number;

          speechLevel?: number;

          startSecs?: number;

          stopSecs?: number;
        }
      }
    }

    /**
     * The transcriber the agent hears with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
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

    export interface Tool {
      /**
       * The tool version the agent runs; null runs the tool's latest declared version.
       */
      pinnedVersion: number | null;

      toolDefinitionId: string;
    }

    /**
     * The voice the agent speaks with. Returned when reading, creating or updating one
     * agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    export interface Tts {
      model: string;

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
     * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
     * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
     * could not reach the agent for, judge at no extra cost or decide on with one call
     * is left out. Roark keeps it, so updating or deleting it returns 409
     * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
     * `planId`, or copy it into a plan you can change. Null until the test of a fix is
     * kept.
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

    /**
     * Where the config of an agent managed by config as code lives, as the CLI that
     * applied it said. Read only: the next apply sets it.
     */
    configSource?: Data.ConfigSource | null;

    /**
     * Where the agent's unpublished draft stands.
     */
    draft?: Data.Draft | null;

    /**
     * The line the agent opens a conversation with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it opens
     * another way (see `settings.firstMessageMode`).
     */
    greeting?: string | null;

    /**
     * The knowledge bases the agent answers from. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run.
     */
    knowledgeBases?: Array<Data.KnowledgeBase> | null;

    /**
     * The language the agent speaks, as ISO 639-1. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when none is set.
     */
    language?: string | null;

    /**
     * The text model the agent thinks with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    llm?: Data.Llm | null;

    /**
     * The prompt the agent runs. Returned when reading, creating or updating one
     * agent. Null for an agent Roark does not run.
     */
    prompt?: string | null;

    /**
     * Every setting of the version the agent runs.
     */
    settings?: Data.Settings | null;

    /**
     * The transcriber the agent hears with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    stt?: Data.Stt | null;

    /**
     * The project's tools the main agent can call. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run.
     */
    tools?: Array<Data.Tool> | null;

    /**
     * The voice the agent speaks with. Returned when reading, creating or updating one
     * agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    tts?: Data.Tts | null;

    /**
     * Who decides when the caller has finished: `roark`, by the vad settings and its
     * entry of `turnTaking`, else the model the agent runs on, by its entry of
     * `turnTaking`. Read-only. Null while the agent has no model or takes only chats.
     */
    turnTakingInUse?:
      | 'roark'
      | 'openaiLive'
      | 'openaiRealtime'
      | 'geminiLive'
      | 'grokVoice'
      | 'novaSonic'
      | 'ultravox'
      | 'elevenRealtime'
      | 'rimePrism'
      | 'phonic'
      | 'smallestHydra'
      | 'deepgramFlux'
      | 'speechmaticsAgent'
      | 'soniox'
      | 'smallestPulse'
      | 'aircaps'
      | null;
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
       * managed by config as code, ever go live by themselves. Read: what applies to the
       * agent, its own setting or else its project's default.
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
       * small prompt changes to an agent built on Roark and not managed by config as
       * code; any other fix waits for someone to apply it. A fix started with an API key
       * always waits. Null while nobody has chosen: the fix waits for someone to apply
       * it.
       */
      goLive: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

      /**
       * The parts of the agent that only you change. Roarky leaves them alone when it
       * improves the agent by itself, and still changes them when a person asks it to.
       * Every other part Roarky may change. PROMPT: the instructions the agent and its
       * sub-agents follow; CALL_SETTINGS: how a conversation starts and ends: the first
       * message, end phrases and timeouts, and what the agent says while a tool runs;
       * TRANSCRIBER: the transcriber that hears the caller, with its key terms;
       * LLM_MODEL: the language model, with its temperature and token limit; VOICE: the
       * voice the agent speaks in, with its speed and stability; LANGUAGE: the language
       * the agent listens and speaks in; TURN_TAKING: when the agent replies and whether
       * callers can interrupt; SUB_AGENTS: the sub-agents the agent hands a conversation
       * to, and when; TOOLS: the tools the agent can use during a conversation; OTHER:
       * any other setting of an agent Roark connects to. Read: the agent's own setting,
       * else the project's default. Empty when Roarky may change everything, the
       * default.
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
     * Where the config of an agent managed by config as code lives, as the CLI that
     * applied it said. Read only: the next apply sets it.
     */
    export interface ConfigSource {
      /**
       * When the config of the agent was last applied, in ISO 8601 format
       */
      appliedAt: string;

      branch: string | null;

      /**
       * The commit that was applied. Null when the files had changes that were not
       * committed
       */
      commitSha: string | null;

      /**
       * The config file of the agent, from the top of the repository
       */
      file: string | null;

      /**
       * Whether the CLI read this from a GitHub Actions run or from git in the folder
       */
      origin: 'GITHUB_ACTIONS' | 'GIT' | null;

      /**
       * Whether Roark opens a GitHub pull request with each new fix of the agent: ON, or
       * what stands in the way (NOT_OPEN, NO_SOURCE, NO_BRANCH, NOT_GITHUB,
       * CONFIG_FORMAT_NOT_SUPPORTED, NOT_CONNECTED, NO_ACCESS, SUSPENDED, ARCHIVED,
       * PUBLIC_REPOSITORY). NOT_OPEN: pull requests are not switched on for the
       * organization. NO_SOURCE and NO_BRANCH: no apply said where it ran.
       * PUBLIC_REPOSITORY: public, and not allowed for this repository. May get new
       * values. Null when the organization cannot connect GitHub.
       */
      pullRequests: string | null;

      /**
       * The repository the config was applied from. Null when no apply named it
       */
      repository: string | null;

      /**
       * The host of the repository. Null when no apply named it
       */
      repositoryHost: string | null;

      /**
       * The folder the paths in the config are read from, from the top of the
       * repository: the config folder, or for a TypeScript config the folder the apply
       * ran in. Empty when it is the top itself, and null when no apply named it
       */
      root: string | null;

      /**
       * When an apply last said where it ran, in ISO 8601 format. Earlier than
       * `appliedAt` when the later ones did not say
       */
      sourceAt: string | null;

      /**
       * The files its values are loaded from, by the field that loads each
       */
      valueFiles: { [key: string]: string };
    }

    /**
     * Where the agent's unpublished draft stands.
     */
    export interface Draft {
      /**
       * The published version the draft builds on.
       */
      baseVersionId: string | null;

      /**
       * Another version went live since, and the draft was not moved onto it because
       * both changed the same settings. It cannot be published until it is brought up to
       * date, which is done in the Roark app. Over the API, discard it with
       * `DELETE /v1/agent/{agentId}/draft` and send the settings you want to keep again
       * with `PUT /v1/agent/{agentId}` and `saveAsDraft: true`: the new draft starts
       * from the live version. On an agent managed by config as code, change them in
       * your config and apply instead.
       */
      behindLive: boolean;

      /**
       * The settings that the draft and the live version both changed, to different
       * values. The draft still holds its own. Empty unless `behindLive`.
       */
      needsReview: Array<string>;

      /**
       * Increases with every edit. Send it back as `expectedRevision` when you publish
       * the draft.
       */
      revision: number;
    }

    /**
     * A knowledge base the agent answers from.
     */
    export interface KnowledgeBase {
      /**
       * The size of the copy this version reads, in bytes. Null when there is no copy to
       * read yet.
       */
      byteSize: number | null;

      /**
       * Writing the search index of that copy failed. Saving or uploading the knowledge
       * base again retries it.
       */
      indexFailed: boolean;

      /**
       * Whether the copy this version reads can be searched yet. The agent searches
       * every knowledge base when it needs to, and a version publishes only once each
       * one can be searched.
       */
      indexed: boolean;

      /**
       * The knowledge base.
       */
      knowledgeBaseId: string;

      /**
       * The knowledge base was edited after this version was pinned to it. Publishing
       * again with pinnedContentHash omitted moves the agent to the newer copy.
       */
      newerCopyAvailable: boolean;

      /**
       * The copy of its content this version reads (its contentHash then). Null on a
       * draft that follows the latest copy; publishing pins it.
       */
      pinnedContentHash: string | null;
    }

    /**
     * The text model the agent thinks with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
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
     * Every setting of the version the agent runs.
     */
    export interface Settings {
      /**
       * A background preset.
       */
      backgroundNoise:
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

      /**
       * A custom background recording, instead of a preset.
       */
      backgroundNoiseUrl: string | null;

      /**
       * 0 to 1.
       */
      backgroundNoiseVolume: number | null;

      callMaxDurationSeconds: number | null;

      callSilenceTimeoutSeconds: number | null;

      chatInactivityTimeoutSeconds: number | null;

      chatMaxDurationSeconds: number | null;

      /**
       * Where a device conversation's device tools come from. `AGENT` (or null): the
       * agent's own. `DEVICE`: the device sends its own as `tools` when it starts or
       * connects the conversation, and they are used in place of the agent's.
       */
      deviceToolSource: 'AGENT' | 'DEVICE' | null;

      /**
       * The goodbye the agent says with endCallGoodbyeMode SPEAK_TEXT, and, with no mode
       * set, when it ends the call. In a chat it is the last message, unless
       * endCallGoodbyeMode is MODEL_DECIDES or SAY_NOTHING.
       */
      endCallGoodbyeMessage: string | null;

      /**
       * What the agent says as a call ends, both when it ends the call and when nobody
       * speaks, the same on phone, web and device calls. `MODEL_DECIDES`: a goodbye in
       * its own words. `SPEAK_TEXT`: `endCallGoodbyeMessage`, then required.
       * `SAY_NOTHING`: no goodbye; when the agent ends the call itself, some models can
       * still say a few words first. Null: `endCallGoodbyeMessage` is said only when the
       * agent ends the call, and every other goodbye is in its own words.
       */
      endCallGoodbyeMode: 'MODEL_DECIDES' | 'SPEAK_TEXT' | 'SAY_NOTHING' | null;

      /**
       * Phrases that end the call when the caller says them, matched anywhere in what
       * they say.
       */
      endDetectionPhrases: Array<string>;

      /**
       * When the agent may decide to end the call itself.
       */
      endDetectionReasons: Array<string>;

      /**
       * What the agent says first, with firstMessageMode SPEAK_TEXT.
       */
      firstMessage: string | null;

      /**
       * The audio a call opens with, with firstMessageMode PLAY_AUDIO.
       */
      firstMessageAudioUrl: string | null;

      firstMessageMode: 'SPEAK_TEXT' | 'PLAY_AUDIO' | 'WAIT_FOR_CALLER' | null;

      idleMaxCount: number | null;

      idleMessages: Array<string>;

      idleTimeoutSeconds: number | null;

      interruptionMode: 'ALLOW' | 'BLOCK' | null;

      /**
       * The knowledge bases the agent answers from, and the copy of each it reads.
       */
      knowledgeBases: Array<Settings.KnowledgeBase>;

      /**
       * ISO 639-1, e.g. en.
       */
      language: string | null;

      /**
       * Whether the agent talks by voice, in chats, or both: `voice`, `chat`. A new
       * agent takes both, or voice alone when its model cannot run a chat or its
       * template starts with voice.
       */
      modalities: Array<'voice' | 'chat'>;

      /**
       * The main agent (key `main`) first, then the sub-agents it can hand the call to.
       */
      subAgents: Array<Settings.SubAgent>;

      /**
       * Settings of whoever decides when the caller has finished, one entry per
       * detector. The entry of the one in use applies; the others are kept and used when
       * the agent switches to them. A setting left out is not sent, and the model's own
       * default applies. `roark.interruptMinSpeechSecs`: Roark's detector: Speech needed
       * to interrupt. How long the caller must talk over the agent. 0.2 to 3 seconds.
       * Left out, it is 0.2, or off when "Words needed to interrupt" is set.
       * `roark.interruptMinWords`: Roark's detector: Words needed to interrupt. How many
       * words the caller must say over the agent. 1 to 10 words. Left out, it is 1, or
       * off when "Speech needed to interrupt" is set. `roark.interruptPhrases`: Roark's
       * detector: Words that always interrupt. One of these stops the agent, however
       * short. Up to 100 phrases of 40 characters each. Left out, there are none.
       * `openaiLive.speechEagerness`: GPT Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `openaiRealtime.type`: GPT Realtime: How it decides. `pauses` is "By pauses",
       * `meaning` is "By meaning". Left out, it is "pauses". Settings of another way
       * than the one chosen are refused, so take them out when changing it.
       * `openaiRealtime.stopSecs`: GPT Realtime: Pause before replying. Only accepted
       * when `openaiRealtime.type` is "pauses" or left out. The quiet that must pass
       * before the agent may reply. 0.2 to 2 seconds. Left out, it is 0.5.
       * `openaiRealtime.speechLevel`: GPT Realtime: Sound level that counts as speech.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. From 0 to 1.
       * Raise it where there is background noise. 0 to 1. Left out, it is 0.5.
       * `openaiRealtime.preSpeechSecs`: GPT Realtime: Sound kept before speech starts.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. Keeps the
       * caller's first syllable from being clipped. 0 to 1 second. Left out, it is 0.3.
       * `openaiRealtime.speechEagerness`: GPT Realtime: Response timing. Only accepted
       * when `openaiRealtime.type` is "meaning". How soon the agent starts to reply when
       * the caller pauses. "high" is Quick: Replies sooner during a pause. Suits short
       * answers, such as yes or no. "medium" is Balanced: Replies when the caller sounds
       * done. "low" is Patient: Gives callers more time to finish, such as an order
       * number read in groups. Left out, it is "medium". `openaiRealtime.noiseFilter`:
       * GPT Realtime: Noise filter. Cleans the caller's audio before the model hears it.
       * Can leave out a caller who is more than about 1 meter from the microphone.
       * "none" is Off: The model hears the caller as they are. "near" is Close
       * microphone: Made by OpenAI for a headset, or a phone held to the ear. "far" is
       * Far microphone: Made by OpenAI for a laptop or a meeting room. Left out, it is
       * "none". `openaiRealtime.noiseFilterStrength`: GPT Realtime: Noise filter
       * strength. From 0 to 1. Higher takes out more noise. 0 to 1. Left out, it is 1.
       * `geminiLive.speechEagerness`: Gemini Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "low" is Patient: Gives callers
       * more time to finish, such as an order number read in groups. Left out, it is
       * "high". `geminiLive.stopSecs`: Gemini Live: Pause before replying. The quiet
       * that must pass before the agent may reply. 0.1 to 3 seconds. Left out, it is
       * 0.8. `geminiLive.speechPickup`: Gemini Live: Picking up speech. What counts as
       * the caller starting to speak. "easily" is Easily: Hears quiet speech, and more
       * background sound. "clear" is Clear speech only: Ignores more background sound,
       * and may miss quiet speech. Left out, it is "easily". `geminiLive.preSpeechSecs`:
       * Gemini Live: Sound kept before speech starts. Keeps the caller's first syllable
       * from being clipped. 0 to 1 second. Left out, it is the model's own default.
       * `novaSonic.speechEagerness`: Nova Sonic: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is the model's own
       * default. `ultravox.stopSecs`: Ultravox: Pause before replying. The quiet that
       * must pass before the agent may reply. 0.096 to 3.2 seconds. Left out, it is
       * 0.384. `ultravox.startSecs`: Ultravox: Speech to start a turn. How long someone
       * talks before it counts, so a cough or a noise does not. 0 to 0.96 seconds. Left
       * out, it is 0. `ultravox.interruptMinSpeechSecs`: Ultravox: Speech needed to
       * interrupt. How long the caller must talk over the agent. 0 to 1.92 seconds. Left
       * out, it is 0.09. `ultravox.speechLevel`: Ultravox: Sound level that counts as
       * speech. From 0 to 1. Raise it where there is background noise. 0.1 to 1. Left
       * out, it is 0.2. `rimePrism.speechEagerness`: Rime Prism: Response timing. How
       * soon the agent starts to reply when the caller pauses. "auto" is Auto: Balanced,
       * and waits longer with a caller who keeps going after a pause. "high" is Quick:
       * Replies sooner during a pause. Suits short answers, such as yes or no. "medium"
       * is Balanced: Replies when the caller sounds done. "low" is Patient: Gives
       * callers more time to finish, such as an order number read in groups. Left out,
       * it is "auto". `rimePrism.stopSecs`: Rime Prism: Pause before replying. The quiet
       * that must pass before the agent may reply. 0 to 5 seconds. Left out, it is the
       * model's own default. `rimePrism.maxSilenceSecs`: Rime Prism: Longest pause. How
       * long the agent waits when the caller sounds unfinished. 1 to 10 seconds. Left
       * out, it is 5. `rimePrism.interruptMinWords`: Rime Prism: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `rimePrism.interruptPhrases`: Rime Prism: Words that always
       * interrupt. One of these stops the agent, however short. Up to 100 phrases of 40
       * characters each. Left out, there are none. `rimePrism.neverInterruptPhrases`:
       * Rime Prism: Words that never interrupt. The agent talks through these. Up to 100
       * phrases of 40 characters each. Left out, there are none.
       * `rimePrism.replyOpener`: Rime Prism: After an interruption. How the reply opens
       * once the caller has stopped the agent. "none" is Straight away: Goes straight to
       * the reply. "auto" is A short word: Opens with a word such as "Okay" or "Hmm".
       * Left out, it is "none". `phonic.speechEagerness`: Phonic: Response timing. How
       * soon the agent starts to reply when the caller pauses. "high" is Quick: Replies
       * sooner during a pause. Suits short answers, such as yes or no. "medium" is
       * Balanced: Replies when the caller sounds done. "relaxed" is Relaxed: Waits a
       * little longer than Balanced. "measured" is Measured: Waits longer than Relaxed,
       * and less than Patient. "low" is Patient: Gives callers more time to finish, such
       * as an order number read in groups. "lowest" is Very patient: Waits the longest.
       * Left out, it is "medium". `phonic.interruptMinWords`: Phonic: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `deepgramFlux.endCertainty`: Flux: Certainty before replying.
       * How sure the model must be that the caller has finished. Higher waits longer.
       * 0.5 to 0.95. Left out, it is 0.7. `deepgramFlux.maxSilenceSecs`: Flux: Longest
       * pause. How long the agent waits when the caller sounds unfinished. 0.5 to 10
       * seconds. Left out, it is 5. `speechmaticsAgent.stopSecs`: Linden 1: Pause before
       * replying. The quiet that must pass before the agent may reply. 0.2 to 3 seconds.
       * Left out, it is 0.2. `soniox.endReadiness`: Soniox v6: Readiness to end a turn.
       * Above 0 replies sooner. Below 0 waits longer for callers who pause. -1 to 1.
       * Left out, it is 0. `soniox.maxSilenceSecs`: Soniox v6: Longest pause. How long
       * the agent waits when the caller sounds unfinished. 0.5 to 3 seconds. Left out,
       * it is 2. `soniox.endSooner`: Soniox v6: End the turn sooner. Saves time on the
       * last words, so more of them may be misheard. It works against a readiness
       * below 0. "none" is No: Takes the usual time over the last words. "little" is A
       * little: Replies a little sooner. A few more words may be misheard. "more" is
       * More: Replies sooner. More words may be misheard. "most" is Most: Replies as
       * soon as it can. The most words may be misheard. Left out, it is "none".
       * `aircaps.speechEagerness`: AirCaps Live-1: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `aircaps.endCertainty`: AirCaps Live-1: Certainty before replying. How sure the
       * model must be that the caller has finished. Higher waits longer. 0.2 to 0.9.
       * Left out, it is the model's own default. `aircaps.stopSecs`: AirCaps Live-1:
       * Pause before replying. The quiet that must pass before the agent may reply. 0 to
       * 1 second. Left out, it is the model's own default. `aircaps.maxSilenceSecs`:
       * AirCaps Live-1: Longest pause. How long the agent waits when the caller sounds
       * unfinished. 0.5 to 5 seconds. Left out, it is 2.56. `aircaps.speechLevel`:
       * AirCaps Live-1: Sound level that counts as speech. From 0 to 1. Raise it where
       * there is background noise. 0.3 to 0.9. Left out, it is the model's own default.
       * Null sets nothing.
       */
      turnTaking: Settings.TurnTaking | null;

      /**
       * The longest silence the agent waits through when the caller sounds unfinished,
       * never shorter than vadStopSecs. Null uses vadStopSecs when that is set, else the
       * default.
       */
      vadMaxSilenceSecs: number | null;

      /**
       * Seconds of speech before it counts as the caller talking. Null uses the default.
       */
      vadStartSecs: number | null;

      /**
       * Seconds of silence before the agent checks whether the caller has finished. Null
       * uses the default.
       */
      vadStopSecs: number | null;

      /**
       * Reduces background voices and noise on calls. `ON` adds a short delay to each
       * answer (0.08 s with `NEARFIELD`). Someone who speaks while the caller is silent
       * may still be heard. Null: Roark's default, `OFF` today. Refused on a model that
       * isolates the voice itself (Ultravox) and beside a model's own noise filter
       * (`turnTaking.openaiRealtime.noiseFilter`).
       */
      voiceIsolationMode: 'OFF' | 'ON' | null;

      /**
       * What isolates the voice, used while `voiceIsolationMode` is `ON`. Null: nobody
       * chose, so Roark does, today `NEARFIELD`. `GET /v1/agent/options` lists them. The
       * call says which one ran.
       */
      voiceIsolationProvider: 'NEARFIELD' | null;

      /**
       * How many seconds a tool runs before whileToolRunsMessage is said, 1 to 30.
       */
      whileToolRunsAfterSeconds: number | null;

      /**
       * The line the agent says with whileToolRunsMode SPEAK_TEXT. A tool with a line of
       * its own says that instead.
       */
      whileToolRunsMessage: string | null;

      /**
       * What the agent says on a call while a tool runs. `MODEL_DECIDES`: whatever its
       * model says by itself. `SAY_NOTHING`: the model is kept quiet; some models can
       * still say a few words of their own. `SPEAK_TEXT`: `whileToolRunsMessage` once a
       * tool has run for `whileToolRunsAfterSeconds`, both then required. A choice the
       * model of the agent does not have is refused. Null: the same as `MODEL_DECIDES`.
       */
      whileToolRunsMode: 'MODEL_DECIDES' | 'SAY_NOTHING' | 'SPEAK_TEXT' | null;
    }

    export namespace Settings {
      export interface KnowledgeBase {
        knowledgeBaseId: string;

        pinnedContentHash: string | null;
      }

      /**
       * A speaker in the conversation. A sub-agent without model configs runs on the
       * main agent's.
       */
      export interface SubAgent {
        handoffs: Array<SubAgent.Handoff>;

        /**
         * The call opens as this sub-agent instead of the main agent.
         */
        isInitial: boolean;

        /**
         * `main` for the main agent; otherwise letters, digits, `_` or `-`.
         */
        key: string;

        /**
         * Up to three, in the order a call tries them. Empty on a sub-agent: it runs on
         * the main agent's. The main agent needs one.
         */
        modelConfigs: Array<SubAgent.AgentCascadeModelConfig | SubAgent.AgentSpeechToSpeechModelConfig>;

        /**
         * How the agent refers to this speaker.
         */
        name: string | null;

        /**
         * The speaker's prompt. Actions go in it as tokens: `#{press_keys:1w2#}` presses
         * keys on the keypad (`w` waits), `#{caller_keys:1}` is the caller pressing keys,
         * `#{end_call}` ends the call, `#{tool:<toolDefinitionId>}` calls a bound tool,
         * and `@{agent:<key>}` hands off to a sub-agent.
         */
        systemPrompt: string | null;

        /**
         * The custom, calendar and MCP tools the speaker can call. Built-in tools are not
         * bound here: write a `#{press_keys:...}` action in the prompt for the keypad, set
         * `endDetectionReasons` to end calls, and use `handoffs` to hand off. A bound
         * dtmf, end_call or handoff tool is refused.
         */
        tools: Array<SubAgent.Tool>;
      }

      export namespace SubAgent {
        export interface Handoff {
          /**
           * When to hand off, in the words the model is given.
           */
          description: string;

          /**
           * SHARED: the new speaker hears the conversation so far. NONE: it starts fresh.
           */
          history: 'SHARED' | 'NONE';

          /**
           * Added to the new speaker's prompt at the handoff, such as a warm-transfer brief.
           */
          note: string | null;

          /**
           * At most once per call.
           */
          once: boolean;

          /**
           * The key of the sub-agent that takes over; `main` for the main agent.
           */
          to: string;
        }

        /**
         * A transcriber, a text model and a voice. A component that fails during a call
         * moves to its next entry; the others stay.
         */
        export interface AgentCascadeModelConfig {
          /**
           * One to three text models, in the order a call tries them.
           */
          llm: Array<AgentCascadeModelConfig.Llm>;

          /**
           * One to three transcribers, in the order a call tries them.
           */
          stt: Array<AgentCascadeModelConfig.Stt>;

          /**
           * One to three voices, in the order a call tries them.
           */
          tts: Array<AgentCascadeModelConfig.Tt>;

          type: 'CASCADE';
        }

        export namespace AgentCascadeModelConfig {
          /**
           * A text model. Null settings use the default.
           */
          export interface Llm {
            maxTokens: number | null;

            /**
             * Any text model id the provider accepts.
             */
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

            /**
             * Between 0 and 2; many models take at most 1, and some take none.
             */
            temperature: number | null;
          }

          /**
           * A transcriber. Null settings use the default.
           */
          export interface Stt {
            /**
             * How long the transcriber waits before it ends a turn.
             */
            endpointingMs: number | null;

            /**
             * Words and phrases the transcriber should listen for.
             */
            keyterms: Array<string>;

            /**
             * Any transcriber model id the provider accepts.
             */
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

            smartFormat: boolean | null;

            /**
             * Who decides when the caller has finished: `pipeline` for Roark, `provider` for a
             * transcriber that can. Null uses the default of the model. Changing `stt` to
             * another model puts it back to null.
             */
            turnDetection: 'pipeline' | 'provider' | null;
          }

          /**
           * A voice. Null settings use the default.
           */
          export interface Tt {
            /**
             * Any voice model id the provider accepts.
             */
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

            /**
             * 0 to 1, ElevenLabs.
             */
            similarityBoost: number | null;

            /**
             * 0.5 to 2.
             */
            speed: number | null;

            /**
             * 0 to 1, ElevenLabs.
             */
            stability: number | null;

            /**
             * Any voice id the provider accepts, including your own voices.
             */
            voiceId: string;
          }
        }

        /**
         * One model that hears the caller and speaks with its own voice.
         */
        export interface AgentSpeechToSpeechModelConfig {
          /**
           * A model that hears the caller and speaks with its own voice. Null settings use
           * the default.
           */
          speechToSpeech: AgentSpeechToSpeechModelConfig.SpeechToSpeech;

          type: 'SPEECH_TO_SPEECH';
        }

        export namespace AgentSpeechToSpeechModelConfig {
          /**
           * A model that hears the caller and speaks with its own voice. Null settings use
           * the default.
           */
          export interface SpeechToSpeech {
            /**
             * OpenAI Live models only: the text model they delegate to.
             */
            backendModel: string | null;

            /**
             * OpenAI Live models only: how hard that text model reasons.
             */
            backendReasoningEffort: 'low' | 'medium' | 'high' | null;

            maxOutputTokens: number | null;

            /**
             * Any speech-to-speech model id the provider accepts.
             */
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

            /**
             * Between 0 and 2; many models take at most 1, and some take none.
             */
            temperature: number | null;

            /**
             * The model's own voice.
             */
            voice: string | null;
          }
        }

        export interface Tool {
          /**
           * The tool version the agent runs; null runs the tool's latest declared version.
           */
          pinnedVersion: number | null;

          toolDefinitionId: string;
        }
      }

      /**
       * Settings of whoever decides when the caller has finished, one entry per
       * detector. The entry of the one in use applies; the others are kept and used when
       * the agent switches to them. A setting left out is not sent, and the model's own
       * default applies. `roark.interruptMinSpeechSecs`: Roark's detector: Speech needed
       * to interrupt. How long the caller must talk over the agent. 0.2 to 3 seconds.
       * Left out, it is 0.2, or off when "Words needed to interrupt" is set.
       * `roark.interruptMinWords`: Roark's detector: Words needed to interrupt. How many
       * words the caller must say over the agent. 1 to 10 words. Left out, it is 1, or
       * off when "Speech needed to interrupt" is set. `roark.interruptPhrases`: Roark's
       * detector: Words that always interrupt. One of these stops the agent, however
       * short. Up to 100 phrases of 40 characters each. Left out, there are none.
       * `openaiLive.speechEagerness`: GPT Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `openaiRealtime.type`: GPT Realtime: How it decides. `pauses` is "By pauses",
       * `meaning` is "By meaning". Left out, it is "pauses". Settings of another way
       * than the one chosen are refused, so take them out when changing it.
       * `openaiRealtime.stopSecs`: GPT Realtime: Pause before replying. Only accepted
       * when `openaiRealtime.type` is "pauses" or left out. The quiet that must pass
       * before the agent may reply. 0.2 to 2 seconds. Left out, it is 0.5.
       * `openaiRealtime.speechLevel`: GPT Realtime: Sound level that counts as speech.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. From 0 to 1.
       * Raise it where there is background noise. 0 to 1. Left out, it is 0.5.
       * `openaiRealtime.preSpeechSecs`: GPT Realtime: Sound kept before speech starts.
       * Only accepted when `openaiRealtime.type` is "pauses" or left out. Keeps the
       * caller's first syllable from being clipped. 0 to 1 second. Left out, it is 0.3.
       * `openaiRealtime.speechEagerness`: GPT Realtime: Response timing. Only accepted
       * when `openaiRealtime.type` is "meaning". How soon the agent starts to reply when
       * the caller pauses. "high" is Quick: Replies sooner during a pause. Suits short
       * answers, such as yes or no. "medium" is Balanced: Replies when the caller sounds
       * done. "low" is Patient: Gives callers more time to finish, such as an order
       * number read in groups. Left out, it is "medium". `openaiRealtime.noiseFilter`:
       * GPT Realtime: Noise filter. Cleans the caller's audio before the model hears it.
       * Can leave out a caller who is more than about 1 meter from the microphone.
       * "none" is Off: The model hears the caller as they are. "near" is Close
       * microphone: Made by OpenAI for a headset, or a phone held to the ear. "far" is
       * Far microphone: Made by OpenAI for a laptop or a meeting room. Left out, it is
       * "none". `openaiRealtime.noiseFilterStrength`: GPT Realtime: Noise filter
       * strength. From 0 to 1. Higher takes out more noise. 0 to 1. Left out, it is 1.
       * `geminiLive.speechEagerness`: Gemini Live: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "low" is Patient: Gives callers
       * more time to finish, such as an order number read in groups. Left out, it is
       * "high". `geminiLive.stopSecs`: Gemini Live: Pause before replying. The quiet
       * that must pass before the agent may reply. 0.1 to 3 seconds. Left out, it is
       * 0.8. `geminiLive.speechPickup`: Gemini Live: Picking up speech. What counts as
       * the caller starting to speak. "easily" is Easily: Hears quiet speech, and more
       * background sound. "clear" is Clear speech only: Ignores more background sound,
       * and may miss quiet speech. Left out, it is "easily". `geminiLive.preSpeechSecs`:
       * Gemini Live: Sound kept before speech starts. Keeps the caller's first syllable
       * from being clipped. 0 to 1 second. Left out, it is the model's own default.
       * `novaSonic.speechEagerness`: Nova Sonic: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is the model's own
       * default. `ultravox.stopSecs`: Ultravox: Pause before replying. The quiet that
       * must pass before the agent may reply. 0.096 to 3.2 seconds. Left out, it is
       * 0.384. `ultravox.startSecs`: Ultravox: Speech to start a turn. How long someone
       * talks before it counts, so a cough or a noise does not. 0 to 0.96 seconds. Left
       * out, it is 0. `ultravox.interruptMinSpeechSecs`: Ultravox: Speech needed to
       * interrupt. How long the caller must talk over the agent. 0 to 1.92 seconds. Left
       * out, it is 0.09. `ultravox.speechLevel`: Ultravox: Sound level that counts as
       * speech. From 0 to 1. Raise it where there is background noise. 0.1 to 1. Left
       * out, it is 0.2. `rimePrism.speechEagerness`: Rime Prism: Response timing. How
       * soon the agent starts to reply when the caller pauses. "auto" is Auto: Balanced,
       * and waits longer with a caller who keeps going after a pause. "high" is Quick:
       * Replies sooner during a pause. Suits short answers, such as yes or no. "medium"
       * is Balanced: Replies when the caller sounds done. "low" is Patient: Gives
       * callers more time to finish, such as an order number read in groups. Left out,
       * it is "auto". `rimePrism.stopSecs`: Rime Prism: Pause before replying. The quiet
       * that must pass before the agent may reply. 0 to 5 seconds. Left out, it is the
       * model's own default. `rimePrism.maxSilenceSecs`: Rime Prism: Longest pause. How
       * long the agent waits when the caller sounds unfinished. 1 to 10 seconds. Left
       * out, it is 5. `rimePrism.interruptMinWords`: Rime Prism: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `rimePrism.interruptPhrases`: Rime Prism: Words that always
       * interrupt. One of these stops the agent, however short. Up to 100 phrases of 40
       * characters each. Left out, there are none. `rimePrism.neverInterruptPhrases`:
       * Rime Prism: Words that never interrupt. The agent talks through these. Up to 100
       * phrases of 40 characters each. Left out, there are none.
       * `rimePrism.replyOpener`: Rime Prism: After an interruption. How the reply opens
       * once the caller has stopped the agent. "none" is Straight away: Goes straight to
       * the reply. "auto" is A short word: Opens with a word such as "Okay" or "Hmm".
       * Left out, it is "none". `phonic.speechEagerness`: Phonic: Response timing. How
       * soon the agent starts to reply when the caller pauses. "high" is Quick: Replies
       * sooner during a pause. Suits short answers, such as yes or no. "medium" is
       * Balanced: Replies when the caller sounds done. "relaxed" is Relaxed: Waits a
       * little longer than Balanced. "measured" is Measured: Waits longer than Relaxed,
       * and less than Patient. "low" is Patient: Gives callers more time to finish, such
       * as an order number read in groups. "lowest" is Very patient: Waits the longest.
       * Left out, it is "medium". `phonic.interruptMinWords`: Phonic: Words needed to
       * interrupt. How many words the caller must say over the agent. 1 to 10 words.
       * Left out, it is 1. `deepgramFlux.endCertainty`: Flux: Certainty before replying.
       * How sure the model must be that the caller has finished. Higher waits longer.
       * 0.5 to 0.95. Left out, it is 0.7. `deepgramFlux.maxSilenceSecs`: Flux: Longest
       * pause. How long the agent waits when the caller sounds unfinished. 0.5 to 10
       * seconds. Left out, it is 5. `speechmaticsAgent.stopSecs`: Linden 1: Pause before
       * replying. The quiet that must pass before the agent may reply. 0.2 to 3 seconds.
       * Left out, it is 0.2. `soniox.endReadiness`: Soniox v6: Readiness to end a turn.
       * Above 0 replies sooner. Below 0 waits longer for callers who pause. -1 to 1.
       * Left out, it is 0. `soniox.maxSilenceSecs`: Soniox v6: Longest pause. How long
       * the agent waits when the caller sounds unfinished. 0.5 to 3 seconds. Left out,
       * it is 2. `soniox.endSooner`: Soniox v6: End the turn sooner. Saves time on the
       * last words, so more of them may be misheard. It works against a readiness
       * below 0. "none" is No: Takes the usual time over the last words. "little" is A
       * little: Replies a little sooner. A few more words may be misheard. "more" is
       * More: Replies sooner. More words may be misheard. "most" is Most: Replies as
       * soon as it can. The most words may be misheard. Left out, it is "none".
       * `aircaps.speechEagerness`: AirCaps Live-1: Response timing. How soon the agent
       * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
       * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
       * when the caller sounds done. "low" is Patient: Gives callers more time to
       * finish, such as an order number read in groups. Left out, it is "medium".
       * `aircaps.endCertainty`: AirCaps Live-1: Certainty before replying. How sure the
       * model must be that the caller has finished. Higher waits longer. 0.2 to 0.9.
       * Left out, it is the model's own default. `aircaps.stopSecs`: AirCaps Live-1:
       * Pause before replying. The quiet that must pass before the agent may reply. 0 to
       * 1 second. Left out, it is the model's own default. `aircaps.maxSilenceSecs`:
       * AirCaps Live-1: Longest pause. How long the agent waits when the caller sounds
       * unfinished. 0.5 to 5 seconds. Left out, it is 2.56. `aircaps.speechLevel`:
       * AirCaps Live-1: Sound level that counts as speech. From 0 to 1. Raise it where
       * there is background noise. 0.3 to 0.9. Left out, it is the model's own default.
       * Null sets nothing.
       */
      export interface TurnTaking {
        aircaps?: TurnTaking.Aircaps;

        deepgramFlux?: TurnTaking.DeepgramFlux;

        elevenRealtime?: TurnTaking.ElevenRealtime;

        geminiLive?: TurnTaking.GeminiLive;

        grokVoice?: TurnTaking.GrokVoice;

        novaSonic?: TurnTaking.NovaSonic;

        openaiLive?: TurnTaking.OpenaiLive;

        openaiRealtime?: TurnTaking.UnionMember0 | TurnTaking.UnionMember1;

        phonic?: TurnTaking.Phonic;

        rimePrism?: TurnTaking.RimePrism;

        roark?: TurnTaking.Roark;

        smallestHydra?: TurnTaking.SmallestHydra;

        smallestPulse?: { [key: string]: unknown };

        soniox?: TurnTaking.Soniox;

        speechmaticsAgent?: TurnTaking.SpeechmaticsAgent;

        ultravox?: TurnTaking.Ultravox;
      }

      export namespace TurnTaking {
        export interface Aircaps {
          endCertainty?: number;

          maxSilenceSecs?: number;

          speechEagerness?: 'high' | 'medium' | 'low';

          speechLevel?: number;

          stopSecs?: number;
        }

        export interface DeepgramFlux {
          endCertainty?: number;

          maxSilenceSecs?: number;
        }

        export interface ElevenRealtime {
          detector?: 'roark' | 'model';
        }

        export interface GeminiLive {
          detector?: 'roark' | 'model';

          preSpeechSecs?: number;

          speechEagerness?: 'high' | 'low';

          speechPickup?: 'easily' | 'clear';

          stopSecs?: number;
        }

        export interface GrokVoice {
          detector?: 'roark' | 'model';
        }

        export interface NovaSonic {
          detector?: 'roark' | 'model';

          speechEagerness?: 'high' | 'medium' | 'low';
        }

        export interface OpenaiLive {
          detector?: 'roark' | 'model';

          speechEagerness?: 'high' | 'medium' | 'low';
        }

        export interface UnionMember0 {
          detector?: 'roark' | 'model';

          noiseFilter?: 'none' | 'near' | 'far';

          noiseFilterStrength?: number;

          preSpeechSecs?: number;

          speechLevel?: number;

          stopSecs?: number;

          type?: 'pauses';
        }

        export interface UnionMember1 {
          type: 'meaning';

          detector?: 'roark' | 'model';

          noiseFilter?: 'none' | 'near' | 'far';

          noiseFilterStrength?: number;

          speechEagerness?: 'high' | 'medium' | 'low';
        }

        export interface Phonic {
          detector?: 'roark' | 'model';

          interruptMinWords?: number;

          speechEagerness?: 'high' | 'medium' | 'relaxed' | 'measured' | 'low' | 'lowest';
        }

        export interface RimePrism {
          detector?: 'roark' | 'model';

          interruptMinWords?: number;

          interruptPhrases?: Array<string>;

          maxSilenceSecs?: number;

          neverInterruptPhrases?: Array<string>;

          replyOpener?: 'none' | 'auto';

          speechEagerness?: 'auto' | 'high' | 'medium' | 'low';

          stopSecs?: number;
        }

        export interface Roark {
          interruptMinSpeechSecs?: number;

          interruptMinWords?: number;

          interruptPhrases?: Array<string>;
        }

        export interface SmallestHydra {
          detector?: 'roark' | 'model';
        }

        export interface Soniox {
          endReadiness?: number;

          endSooner?: 'none' | 'little' | 'more' | 'most';

          maxSilenceSecs?: number;
        }

        export interface SpeechmaticsAgent {
          stopSecs?: number;
        }

        export interface Ultravox {
          detector?: 'roark' | 'model';

          interruptMinSpeechSecs?: number;

          speechLevel?: number;

          startSecs?: number;

          stopSecs?: number;
        }
      }
    }

    /**
     * The transcriber the agent hears with. Returned when reading, creating or
     * updating one agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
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

    export interface Tool {
      /**
       * The tool version the agent runs; null runs the tool's latest declared version.
       */
      pinnedVersion: number | null;

      toolDefinitionId: string;
    }

    /**
     * The voice the agent speaks with. Returned when reading, creating or updating one
     * agent. Null for an agent Roark does not run, or when it runs on a
     * speech-to-speech model.
     */
    export interface Tts {
      model: string;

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

    /**
     * What can isolate the caller's voice while `settings.voiceIsolationMode` is `ON`
     */
    voiceIsolation: Data.VoiceIsolation;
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

    /**
     * What can isolate the caller's voice while `settings.voiceIsolationMode` is `ON`
     */
    export interface VoiceIsolation {
      providers: Array<VoiceIsolation.Provider>;
    }

    export namespace VoiceIsolation {
      export interface Provider {
        /**
         * How much later each answer comes, in milliseconds
         */
        addedDelayMs: number;

        /**
         * What it does
         */
        description: string;

        /**
         * Its name as people know it
         */
        label: string;

        /**
         * Who it can leave out, in one short sentence
         */
        limitation: string;

        /**
         * What a minute of a call costs on top, in millionths of a dollar. 0 is no extra
         * charge.
         */
        pricePerMinuteUsdMicros: number;

        /**
         * Sent as `settings.voiceIsolationProvider`
         */
        provider: string;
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
   * calls to the agent, so no call minutes are charged. Writing the tests uses a
   * small amount of credit. To have Roark call the agent to explore it afterwards,
   * request a resource generation (POST /v1/simulation/generations/resources) with
   * explore enabled. It needs the 'simulation:create' and 'metric:create'
   * permissions. For a key without them, a connected agent is created without its
   * tests and `provider: roark` is refused with 403.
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

    endCallGoodbyeMode?: 'MODEL_DECIDES' | 'SPEAK_TEXT' | 'SAY_NOTHING' | null;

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

    /**
     * Settings of whoever decides when the caller has finished, one entry per
     * detector. The entry of the one in use applies; the others are kept and used when
     * the agent switches to them. A setting left out is not sent, and the model's own
     * default applies. `roark.interruptMinSpeechSecs`: Roark's detector: Speech needed
     * to interrupt. How long the caller must talk over the agent. 0.2 to 3 seconds.
     * Left out, it is 0.2, or off when "Words needed to interrupt" is set.
     * `roark.interruptMinWords`: Roark's detector: Words needed to interrupt. How many
     * words the caller must say over the agent. 1 to 10 words. Left out, it is 1, or
     * off when "Speech needed to interrupt" is set. `roark.interruptPhrases`: Roark's
     * detector: Words that always interrupt. One of these stops the agent, however
     * short. Up to 100 phrases of 40 characters each. Left out, there are none.
     * `openaiLive.speechEagerness`: GPT Live: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
     * when the caller sounds done. "low" is Patient: Gives callers more time to
     * finish, such as an order number read in groups. Left out, it is "medium".
     * `openaiRealtime.type`: GPT Realtime: How it decides. `pauses` is "By pauses",
     * `meaning` is "By meaning". Left out, it is "pauses". Settings of another way
     * than the one chosen are refused, so take them out when changing it.
     * `openaiRealtime.stopSecs`: GPT Realtime: Pause before replying. Only accepted
     * when `openaiRealtime.type` is "pauses" or left out. The quiet that must pass
     * before the agent may reply. 0.2 to 2 seconds. Left out, it is 0.5.
     * `openaiRealtime.speechLevel`: GPT Realtime: Sound level that counts as speech.
     * Only accepted when `openaiRealtime.type` is "pauses" or left out. From 0 to 1.
     * Raise it where there is background noise. 0 to 1. Left out, it is 0.5.
     * `openaiRealtime.preSpeechSecs`: GPT Realtime: Sound kept before speech starts.
     * Only accepted when `openaiRealtime.type` is "pauses" or left out. Keeps the
     * caller's first syllable from being clipped. 0 to 1 second. Left out, it is 0.3.
     * `openaiRealtime.speechEagerness`: GPT Realtime: Response timing. Only accepted
     * when `openaiRealtime.type` is "meaning". How soon the agent starts to reply when
     * the caller pauses. "high" is Quick: Replies sooner during a pause. Suits short
     * answers, such as yes or no. "medium" is Balanced: Replies when the caller sounds
     * done. "low" is Patient: Gives callers more time to finish, such as an order
     * number read in groups. Left out, it is "medium". `openaiRealtime.noiseFilter`:
     * GPT Realtime: Noise filter. Cleans the caller's audio before the model hears it.
     * Can leave out a caller who is more than about 1 meter from the microphone.
     * "none" is Off: The model hears the caller as they are. "near" is Close
     * microphone: Made by OpenAI for a headset, or a phone held to the ear. "far" is
     * Far microphone: Made by OpenAI for a laptop or a meeting room. Left out, it is
     * "none". `openaiRealtime.noiseFilterStrength`: GPT Realtime: Noise filter
     * strength. From 0 to 1. Higher takes out more noise. 0 to 1. Left out, it is 1.
     * `geminiLive.speechEagerness`: Gemini Live: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "low" is Patient: Gives callers
     * more time to finish, such as an order number read in groups. Left out, it is
     * "high". `geminiLive.stopSecs`: Gemini Live: Pause before replying. The quiet
     * that must pass before the agent may reply. 0.1 to 3 seconds. Left out, it is
     * 0.8. `geminiLive.speechPickup`: Gemini Live: Picking up speech. What counts as
     * the caller starting to speak. "easily" is Easily: Hears quiet speech, and more
     * background sound. "clear" is Clear speech only: Ignores more background sound,
     * and may miss quiet speech. Left out, it is "easily". `geminiLive.preSpeechSecs`:
     * Gemini Live: Sound kept before speech starts. Keeps the caller's first syllable
     * from being clipped. 0 to 1 second. Left out, it is the model's own default.
     * `novaSonic.speechEagerness`: Nova Sonic: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
     * when the caller sounds done. "low" is Patient: Gives callers more time to
     * finish, such as an order number read in groups. Left out, it is the model's own
     * default. `ultravox.stopSecs`: Ultravox: Pause before replying. The quiet that
     * must pass before the agent may reply. 0.096 to 3.2 seconds. Left out, it is
     * 0.384. `ultravox.startSecs`: Ultravox: Speech to start a turn. How long someone
     * talks before it counts, so a cough or a noise does not. 0 to 0.96 seconds. Left
     * out, it is 0. `ultravox.interruptMinSpeechSecs`: Ultravox: Speech needed to
     * interrupt. How long the caller must talk over the agent. 0 to 1.92 seconds. Left
     * out, it is 0.09. `ultravox.speechLevel`: Ultravox: Sound level that counts as
     * speech. From 0 to 1. Raise it where there is background noise. 0.1 to 1. Left
     * out, it is 0.2. `rimePrism.speechEagerness`: Rime Prism: Response timing. How
     * soon the agent starts to reply when the caller pauses. "auto" is Auto: Balanced,
     * and waits longer with a caller who keeps going after a pause. "high" is Quick:
     * Replies sooner during a pause. Suits short answers, such as yes or no. "medium"
     * is Balanced: Replies when the caller sounds done. "low" is Patient: Gives
     * callers more time to finish, such as an order number read in groups. Left out,
     * it is "auto". `rimePrism.stopSecs`: Rime Prism: Pause before replying. The quiet
     * that must pass before the agent may reply. 0 to 5 seconds. Left out, it is the
     * model's own default. `rimePrism.maxSilenceSecs`: Rime Prism: Longest pause. How
     * long the agent waits when the caller sounds unfinished. 1 to 10 seconds. Left
     * out, it is 5. `rimePrism.interruptMinWords`: Rime Prism: Words needed to
     * interrupt. How many words the caller must say over the agent. 1 to 10 words.
     * Left out, it is 1. `rimePrism.interruptPhrases`: Rime Prism: Words that always
     * interrupt. One of these stops the agent, however short. Up to 100 phrases of 40
     * characters each. Left out, there are none. `rimePrism.neverInterruptPhrases`:
     * Rime Prism: Words that never interrupt. The agent talks through these. Up to 100
     * phrases of 40 characters each. Left out, there are none.
     * `rimePrism.replyOpener`: Rime Prism: After an interruption. How the reply opens
     * once the caller has stopped the agent. "none" is Straight away: Goes straight to
     * the reply. "auto" is A short word: Opens with a word such as "Okay" or "Hmm".
     * Left out, it is "none". `phonic.speechEagerness`: Phonic: Response timing. How
     * soon the agent starts to reply when the caller pauses. "high" is Quick: Replies
     * sooner during a pause. Suits short answers, such as yes or no. "medium" is
     * Balanced: Replies when the caller sounds done. "relaxed" is Relaxed: Waits a
     * little longer than Balanced. "measured" is Measured: Waits longer than Relaxed,
     * and less than Patient. "low" is Patient: Gives callers more time to finish, such
     * as an order number read in groups. "lowest" is Very patient: Waits the longest.
     * Left out, it is "medium". `phonic.interruptMinWords`: Phonic: Words needed to
     * interrupt. How many words the caller must say over the agent. 1 to 10 words.
     * Left out, it is 1. `deepgramFlux.endCertainty`: Flux: Certainty before replying.
     * How sure the model must be that the caller has finished. Higher waits longer.
     * 0.5 to 0.95. Left out, it is 0.7. `deepgramFlux.maxSilenceSecs`: Flux: Longest
     * pause. How long the agent waits when the caller sounds unfinished. 0.5 to 10
     * seconds. Left out, it is 5. `speechmaticsAgent.stopSecs`: Linden 1: Pause before
     * replying. The quiet that must pass before the agent may reply. 0.2 to 3 seconds.
     * Left out, it is 0.2. `soniox.endReadiness`: Soniox v6: Readiness to end a turn.
     * Above 0 replies sooner. Below 0 waits longer for callers who pause. -1 to 1.
     * Left out, it is 0. `soniox.maxSilenceSecs`: Soniox v6: Longest pause. How long
     * the agent waits when the caller sounds unfinished. 0.5 to 3 seconds. Left out,
     * it is 2. `soniox.endSooner`: Soniox v6: End the turn sooner. Saves time on the
     * last words, so more of them may be misheard. It works against a readiness
     * below 0. "none" is No: Takes the usual time over the last words. "little" is A
     * little: Replies a little sooner. A few more words may be misheard. "more" is
     * More: Replies sooner. More words may be misheard. "most" is Most: Replies as
     * soon as it can. The most words may be misheard. Left out, it is "none".
     * `aircaps.speechEagerness`: AirCaps Live-1: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
     * when the caller sounds done. "low" is Patient: Gives callers more time to
     * finish, such as an order number read in groups. Left out, it is "medium".
     * `aircaps.endCertainty`: AirCaps Live-1: Certainty before replying. How sure the
     * model must be that the caller has finished. Higher waits longer. 0.2 to 0.9.
     * Left out, it is the model's own default. `aircaps.stopSecs`: AirCaps Live-1:
     * Pause before replying. The quiet that must pass before the agent may reply. 0 to
     * 1 second. Left out, it is the model's own default. `aircaps.maxSilenceSecs`:
     * AirCaps Live-1: Longest pause. How long the agent waits when the caller sounds
     * unfinished. 0.5 to 5 seconds. Left out, it is 2.56. `aircaps.speechLevel`:
     * AirCaps Live-1: Sound level that counts as speech. From 0 to 1. Raise it where
     * there is background noise. 0.3 to 0.9. Left out, it is the model's own default.
     * Replaces every entry; null clears them all.
     */
    turnTaking?: Settings.TurnTaking | null;

    vadMaxSilenceSecs?: number | null;

    vadStartSecs?: number | null;

    vadStopSecs?: number | null;

    voiceIsolationMode?: 'OFF' | 'ON' | null;

    voiceIsolationProvider?: 'NEARFIELD' | null;

    whileToolRunsAfterSeconds?: number | null;

    whileToolRunsMessage?: string | null;

    whileToolRunsMode?: 'MODEL_DECIDES' | 'SAY_NOTHING' | 'SPEAK_TEXT' | null;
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

    /**
     * Settings of whoever decides when the caller has finished, one entry per
     * detector. The entry of the one in use applies; the others are kept and used when
     * the agent switches to them. A setting left out is not sent, and the model's own
     * default applies. `roark.interruptMinSpeechSecs`: Roark's detector: Speech needed
     * to interrupt. How long the caller must talk over the agent. 0.2 to 3 seconds.
     * Left out, it is 0.2, or off when "Words needed to interrupt" is set.
     * `roark.interruptMinWords`: Roark's detector: Words needed to interrupt. How many
     * words the caller must say over the agent. 1 to 10 words. Left out, it is 1, or
     * off when "Speech needed to interrupt" is set. `roark.interruptPhrases`: Roark's
     * detector: Words that always interrupt. One of these stops the agent, however
     * short. Up to 100 phrases of 40 characters each. Left out, there are none.
     * `openaiLive.speechEagerness`: GPT Live: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
     * when the caller sounds done. "low" is Patient: Gives callers more time to
     * finish, such as an order number read in groups. Left out, it is "medium".
     * `openaiRealtime.type`: GPT Realtime: How it decides. `pauses` is "By pauses",
     * `meaning` is "By meaning". Left out, it is "pauses". Settings of another way
     * than the one chosen are refused, so take them out when changing it.
     * `openaiRealtime.stopSecs`: GPT Realtime: Pause before replying. Only accepted
     * when `openaiRealtime.type` is "pauses" or left out. The quiet that must pass
     * before the agent may reply. 0.2 to 2 seconds. Left out, it is 0.5.
     * `openaiRealtime.speechLevel`: GPT Realtime: Sound level that counts as speech.
     * Only accepted when `openaiRealtime.type` is "pauses" or left out. From 0 to 1.
     * Raise it where there is background noise. 0 to 1. Left out, it is 0.5.
     * `openaiRealtime.preSpeechSecs`: GPT Realtime: Sound kept before speech starts.
     * Only accepted when `openaiRealtime.type` is "pauses" or left out. Keeps the
     * caller's first syllable from being clipped. 0 to 1 second. Left out, it is 0.3.
     * `openaiRealtime.speechEagerness`: GPT Realtime: Response timing. Only accepted
     * when `openaiRealtime.type` is "meaning". How soon the agent starts to reply when
     * the caller pauses. "high" is Quick: Replies sooner during a pause. Suits short
     * answers, such as yes or no. "medium" is Balanced: Replies when the caller sounds
     * done. "low" is Patient: Gives callers more time to finish, such as an order
     * number read in groups. Left out, it is "medium". `openaiRealtime.noiseFilter`:
     * GPT Realtime: Noise filter. Cleans the caller's audio before the model hears it.
     * Can leave out a caller who is more than about 1 meter from the microphone.
     * "none" is Off: The model hears the caller as they are. "near" is Close
     * microphone: Made by OpenAI for a headset, or a phone held to the ear. "far" is
     * Far microphone: Made by OpenAI for a laptop or a meeting room. Left out, it is
     * "none". `openaiRealtime.noiseFilterStrength`: GPT Realtime: Noise filter
     * strength. From 0 to 1. Higher takes out more noise. 0 to 1. Left out, it is 1.
     * `geminiLive.speechEagerness`: Gemini Live: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "low" is Patient: Gives callers
     * more time to finish, such as an order number read in groups. Left out, it is
     * "high". `geminiLive.stopSecs`: Gemini Live: Pause before replying. The quiet
     * that must pass before the agent may reply. 0.1 to 3 seconds. Left out, it is
     * 0.8. `geminiLive.speechPickup`: Gemini Live: Picking up speech. What counts as
     * the caller starting to speak. "easily" is Easily: Hears quiet speech, and more
     * background sound. "clear" is Clear speech only: Ignores more background sound,
     * and may miss quiet speech. Left out, it is "easily". `geminiLive.preSpeechSecs`:
     * Gemini Live: Sound kept before speech starts. Keeps the caller's first syllable
     * from being clipped. 0 to 1 second. Left out, it is the model's own default.
     * `novaSonic.speechEagerness`: Nova Sonic: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
     * when the caller sounds done. "low" is Patient: Gives callers more time to
     * finish, such as an order number read in groups. Left out, it is the model's own
     * default. `ultravox.stopSecs`: Ultravox: Pause before replying. The quiet that
     * must pass before the agent may reply. 0.096 to 3.2 seconds. Left out, it is
     * 0.384. `ultravox.startSecs`: Ultravox: Speech to start a turn. How long someone
     * talks before it counts, so a cough or a noise does not. 0 to 0.96 seconds. Left
     * out, it is 0. `ultravox.interruptMinSpeechSecs`: Ultravox: Speech needed to
     * interrupt. How long the caller must talk over the agent. 0 to 1.92 seconds. Left
     * out, it is 0.09. `ultravox.speechLevel`: Ultravox: Sound level that counts as
     * speech. From 0 to 1. Raise it where there is background noise. 0.1 to 1. Left
     * out, it is 0.2. `rimePrism.speechEagerness`: Rime Prism: Response timing. How
     * soon the agent starts to reply when the caller pauses. "auto" is Auto: Balanced,
     * and waits longer with a caller who keeps going after a pause. "high" is Quick:
     * Replies sooner during a pause. Suits short answers, such as yes or no. "medium"
     * is Balanced: Replies when the caller sounds done. "low" is Patient: Gives
     * callers more time to finish, such as an order number read in groups. Left out,
     * it is "auto". `rimePrism.stopSecs`: Rime Prism: Pause before replying. The quiet
     * that must pass before the agent may reply. 0 to 5 seconds. Left out, it is the
     * model's own default. `rimePrism.maxSilenceSecs`: Rime Prism: Longest pause. How
     * long the agent waits when the caller sounds unfinished. 1 to 10 seconds. Left
     * out, it is 5. `rimePrism.interruptMinWords`: Rime Prism: Words needed to
     * interrupt. How many words the caller must say over the agent. 1 to 10 words.
     * Left out, it is 1. `rimePrism.interruptPhrases`: Rime Prism: Words that always
     * interrupt. One of these stops the agent, however short. Up to 100 phrases of 40
     * characters each. Left out, there are none. `rimePrism.neverInterruptPhrases`:
     * Rime Prism: Words that never interrupt. The agent talks through these. Up to 100
     * phrases of 40 characters each. Left out, there are none.
     * `rimePrism.replyOpener`: Rime Prism: After an interruption. How the reply opens
     * once the caller has stopped the agent. "none" is Straight away: Goes straight to
     * the reply. "auto" is A short word: Opens with a word such as "Okay" or "Hmm".
     * Left out, it is "none". `phonic.speechEagerness`: Phonic: Response timing. How
     * soon the agent starts to reply when the caller pauses. "high" is Quick: Replies
     * sooner during a pause. Suits short answers, such as yes or no. "medium" is
     * Balanced: Replies when the caller sounds done. "relaxed" is Relaxed: Waits a
     * little longer than Balanced. "measured" is Measured: Waits longer than Relaxed,
     * and less than Patient. "low" is Patient: Gives callers more time to finish, such
     * as an order number read in groups. "lowest" is Very patient: Waits the longest.
     * Left out, it is "medium". `phonic.interruptMinWords`: Phonic: Words needed to
     * interrupt. How many words the caller must say over the agent. 1 to 10 words.
     * Left out, it is 1. `deepgramFlux.endCertainty`: Flux: Certainty before replying.
     * How sure the model must be that the caller has finished. Higher waits longer.
     * 0.5 to 0.95. Left out, it is 0.7. `deepgramFlux.maxSilenceSecs`: Flux: Longest
     * pause. How long the agent waits when the caller sounds unfinished. 0.5 to 10
     * seconds. Left out, it is 5. `speechmaticsAgent.stopSecs`: Linden 1: Pause before
     * replying. The quiet that must pass before the agent may reply. 0.2 to 3 seconds.
     * Left out, it is 0.2. `soniox.endReadiness`: Soniox v6: Readiness to end a turn.
     * Above 0 replies sooner. Below 0 waits longer for callers who pause. -1 to 1.
     * Left out, it is 0. `soniox.maxSilenceSecs`: Soniox v6: Longest pause. How long
     * the agent waits when the caller sounds unfinished. 0.5 to 3 seconds. Left out,
     * it is 2. `soniox.endSooner`: Soniox v6: End the turn sooner. Saves time on the
     * last words, so more of them may be misheard. It works against a readiness
     * below 0. "none" is No: Takes the usual time over the last words. "little" is A
     * little: Replies a little sooner. A few more words may be misheard. "more" is
     * More: Replies sooner. More words may be misheard. "most" is Most: Replies as
     * soon as it can. The most words may be misheard. Left out, it is "none".
     * `aircaps.speechEagerness`: AirCaps Live-1: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
     * when the caller sounds done. "low" is Patient: Gives callers more time to
     * finish, such as an order number read in groups. Left out, it is "medium".
     * `aircaps.endCertainty`: AirCaps Live-1: Certainty before replying. How sure the
     * model must be that the caller has finished. Higher waits longer. 0.2 to 0.9.
     * Left out, it is the model's own default. `aircaps.stopSecs`: AirCaps Live-1:
     * Pause before replying. The quiet that must pass before the agent may reply. 0 to
     * 1 second. Left out, it is the model's own default. `aircaps.maxSilenceSecs`:
     * AirCaps Live-1: Longest pause. How long the agent waits when the caller sounds
     * unfinished. 0.5 to 5 seconds. Left out, it is 2.56. `aircaps.speechLevel`:
     * AirCaps Live-1: Sound level that counts as speech. From 0 to 1. Raise it where
     * there is background noise. 0.3 to 0.9. Left out, it is the model's own default.
     * Replaces every entry; null clears them all.
     */
    export interface TurnTaking {
      aircaps?: TurnTaking.Aircaps;

      deepgramFlux?: TurnTaking.DeepgramFlux;

      elevenRealtime?: TurnTaking.ElevenRealtime;

      geminiLive?: TurnTaking.GeminiLive;

      grokVoice?: TurnTaking.GrokVoice;

      novaSonic?: TurnTaking.NovaSonic;

      openaiLive?: TurnTaking.OpenaiLive;

      openaiRealtime?: TurnTaking.UnionMember0 | TurnTaking.UnionMember1;

      phonic?: TurnTaking.Phonic;

      rimePrism?: TurnTaking.RimePrism;

      roark?: TurnTaking.Roark;

      smallestHydra?: TurnTaking.SmallestHydra;

      smallestPulse?: { [key: string]: unknown };

      soniox?: TurnTaking.Soniox;

      speechmaticsAgent?: TurnTaking.SpeechmaticsAgent;

      ultravox?: TurnTaking.Ultravox;
    }

    export namespace TurnTaking {
      export interface Aircaps {
        endCertainty?: number;

        maxSilenceSecs?: number;

        speechEagerness?: 'high' | 'medium' | 'low';

        speechLevel?: number;

        stopSecs?: number;
      }

      export interface DeepgramFlux {
        endCertainty?: number;

        maxSilenceSecs?: number;
      }

      export interface ElevenRealtime {
        detector?: 'roark' | 'model';
      }

      export interface GeminiLive {
        detector?: 'roark' | 'model';

        preSpeechSecs?: number;

        speechEagerness?: 'high' | 'low';

        speechPickup?: 'easily' | 'clear';

        stopSecs?: number;
      }

      export interface GrokVoice {
        detector?: 'roark' | 'model';
      }

      export interface NovaSonic {
        detector?: 'roark' | 'model';

        speechEagerness?: 'high' | 'medium' | 'low';
      }

      export interface OpenaiLive {
        detector?: 'roark' | 'model';

        speechEagerness?: 'high' | 'medium' | 'low';
      }

      export interface UnionMember0 {
        detector?: 'roark' | 'model';

        noiseFilter?: 'none' | 'near' | 'far';

        noiseFilterStrength?: number;

        preSpeechSecs?: number;

        speechLevel?: number;

        stopSecs?: number;

        type?: 'pauses';
      }

      export interface UnionMember1 {
        type: 'meaning';

        detector?: 'roark' | 'model';

        noiseFilter?: 'none' | 'near' | 'far';

        noiseFilterStrength?: number;

        speechEagerness?: 'high' | 'medium' | 'low';
      }

      export interface Phonic {
        detector?: 'roark' | 'model';

        interruptMinWords?: number;

        speechEagerness?: 'high' | 'medium' | 'relaxed' | 'measured' | 'low' | 'lowest';
      }

      export interface RimePrism {
        detector?: 'roark' | 'model';

        interruptMinWords?: number;

        interruptPhrases?: Array<string>;

        maxSilenceSecs?: number;

        neverInterruptPhrases?: Array<string>;

        replyOpener?: 'none' | 'auto';

        speechEagerness?: 'auto' | 'high' | 'medium' | 'low';

        stopSecs?: number;
      }

      export interface Roark {
        interruptMinSpeechSecs?: number;

        interruptMinWords?: number;

        interruptPhrases?: Array<string>;
      }

      export interface SmallestHydra {
        detector?: 'roark' | 'model';
      }

      export interface Soniox {
        endReadiness?: number;

        endSooner?: 'none' | 'little' | 'more' | 'most';

        maxSilenceSecs?: number;
      }

      export interface SpeechmaticsAgent {
        stopSecs?: number;
      }

      export interface Ultravox {
        detector?: 'roark' | 'model';

        interruptMinSpeechSecs?: number;

        speechLevel?: number;

        startSecs?: number;

        stopSecs?: number;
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
   * For an agent Roark runs only. Knowledge bases to give the agent, keeping the
   * ones it has. Not together with `knowledgeBases`. An id alone keeps the version
   * the agent already has of it, and starts a new one on the latest.
   */
  addKnowledgeBases?: Array<string | AgentUpdateParams.AgentKnowledgeBasePin>;

  /**
   * For an agent Roark runs only. Tools to give the main agent, keeping the ones it
   * has. Not together with `tools`. An id alone keeps the version the agent already
   * has of it, and starts a new one on the latest.
   */
  addTools?: Array<string | AgentUpdateParams.AgentToolPin>;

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
   * Custom identifier for the agent. Must be unique in the project. Null clears it.
   */
  customId?: string | null;

  /**
   * Description of the agent
   */
  description?: string | null;

  /**
   * For an agent Roark runs only. The `liveVersion.id` you read. When sent, a change
   * to the settings is refused with 409 `agent_live_version_changed` if another
   * version went live since. A request that changes no setting is not refused.
   */
  expectedLiveVersionId?: string | null;

  /**
   * For an agent Roark runs only. The line the agent opens a conversation with. Null
   * leaves the opening to the default.
   */
  greeting?: string | null;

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
   * For an agent Roark runs only. The knowledge bases the agent answers from.
   * Replaces the list: send [] to remove them all. An id alone keeps the version the
   * agent already has of it, and starts a new one on the latest. Null is taken only
   * where it is what you read.
   */
  knowledgeBases?: Array<string | AgentUpdateParams.AgentKnowledgeBasePin> | null;

  /**
   * For an agent Roark runs only. The language the agent speaks, as ISO 639-1, for
   * example en. Null uses the default.
   */
  language?: string | null;

  /**
   * For an agent Roark runs only. The text model the main agent thinks with, and the
   * one chats run on. Another model keeps the tuning it supports: see
   * `update.modelSwitch`. Null is taken only where it is what you read.
   */
  llm?: AgentUpdateParams.Llm | null;

  /**
   * For an agent Roark runs only. Whether the agent talks by voice, in chats, or
   * both: `voice`, `chat`. Null is taken only where it is what you read.
   */
  modalities?: Array<'voice' | 'chat' | 'call'> | null;

  /**
   * Name of the agent
   */
  name?: string;

  /**
   * The agent's system prompt. For an agent Roark runs it is the main agent's, at
   * most 100,000 characters. Otherwise Roark keeps it for reference. Null is taken
   * only where it is what you read.
   */
  prompt?: string | null;

  /**
   * Who runs the agent. It cannot be changed: leave it out, or send it back as you
   * read it.
   */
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

  /**
   * For an agent Roark runs only. The ids of knowledge bases to take from the agent.
   * One it does not have is ignored. Not together with `knowledgeBases`.
   */
  removeKnowledgeBases?: Array<string>;

  /**
   * For an agent Roark runs only. The ids of tools to take from the main agent. One
   * it does not have is ignored. Not together with `tools`.
   */
  removeTools?: Array<string>;

  /**
   * For an agent Roark runs only. Save the settings on the agent's draft instead of
   * making them live. The name, the description and the other fields that have no
   * versions are saved at once either way. A value the live version already has is
   * not a change, so a draft that holds another one keeps it and `update.draft.kept`
   * names it. Off by default.
   */
  saveAsDraft?: boolean | null;

  /**
   * For an agent Roark runs only. Any other setting, such as sub-agents, fallback
   * models, turn taking and limits. Each one you send is replaced and the others
   * stay; null uses the default. `subAgents` replaces every speaker, so send all of
   * them, `main` included. A setting with a field of its own above can be sent in
   * either place; two different changes to it are refused.
   */
  settings?: AgentUpdateParams.Settings | null;

  /**
   * For an agent Roark runs only. The transcriber the main agent hears with. Another
   * model keeps the tuning it supports: see `update.modelSwitch`. Null is taken only
   * where it is what you read.
   */
  stt?: AgentUpdateParams.Stt | null;

  /**
   * For an agent Roark runs only. What changed, kept on the new version.
   */
  summary?: string | null;

  /**
   * For an agent Roark runs only. The project's tools the main agent can call.
   * Replaces the list: send [] to remove them all. An id alone keeps the version the
   * agent already has of it, and starts a new one on the latest. Null is taken only
   * where it is what you read.
   */
  tools?: Array<string | AgentUpdateParams.AgentToolPin> | null;

  /**
   * For an agent Roark runs only. The voice the main agent speaks with. Another
   * model keeps the tuning it supports: see `update.modelSwitch`. Null is taken only
   * where it is what you read.
   */
  tts?: AgentUpdateParams.Tts | null;

  /**
   * The business's website. Simulation setup reads it.
   */
  websiteUrl?: string | null;
}

export namespace AgentUpdateParams {
  /**
   * A knowledge base, held at one copy of its content.
   */
  export interface AgentKnowledgeBasePin {
    /**
     * The knowledge base's id.
     */
    knowledgeBaseId: string;

    /**
     * The copy of its content the agent reads. Null or left out moves it to the
     * newest.
     */
    pinnedContentHash?: string | null;
  }

  /**
   * A tool, held at one of its versions.
   */
  export interface AgentToolPin {
    /**
     * The tool's id.
     */
    toolDefinitionId: string;

    /**
     * The version of the tool the agent runs. Null or left out moves it to the latest.
     */
    pinnedVersion?: number | null;
  }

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
     * managed by config as code, ever go live by themselves. Null goes back to the
     * project's default. FIX_AND_GO_LIVE is refused with 400 `autopilot_not_offered`
     * on an agent whose fixes always wait for someone to apply them.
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
     * small prompt changes to an agent built on Roark and not managed by config as
     * code; any other fix waits for someone to apply it. A fix started with an API key
     * always waits. Null goes back to waiting for someone to apply it. Any choice is
     * refused with 400 `autopilot_not_offered` on an agent whose fixes always wait for
     * someone to apply them.
     */
    goLive?: 'TEST_THEN_DEPLOY' | 'DEPLOY_THEN_TEST' | 'DEPLOY_SKIP_TESTS' | null;

    /**
     * The parts of the agent that only you change. Roarky leaves them alone when it
     * improves the agent by itself, and still changes them when a person asks it to.
     * Every other part Roarky may change. PROMPT: the instructions the agent and its
     * sub-agents follow; CALL_SETTINGS: how a conversation starts and ends: the first
     * message, end phrases and timeouts, and what the agent says while a tool runs;
     * TRANSCRIBER: the transcriber that hears the caller, with its key terms;
     * LLM_MODEL: the language model, with its temperature and token limit; VOICE: the
     * voice the agent speaks in, with its speed and stability; LANGUAGE: the language
     * the agent listens and speaks in; TURN_TAKING: when the agent replies and whether
     * callers can interrupt; SUB_AGENTS: the sub-agents the agent hands a conversation
     * to, and when; TOOLS: the tools the agent can use during a conversation; OTHER:
     * any other setting of an agent Roark connects to. Replaces the agent's list: send
     * every part you keep, and [] to let Roarky change everything.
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

  /**
   * For an agent Roark runs only. The text model the main agent thinks with, and the
   * one chats run on. Another model keeps the tuning it supports: see
   * `update.modelSwitch`. Null is taken only where it is what you read.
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
   * For an agent Roark runs only. Any other setting, such as sub-agents, fallback
   * models, turn taking and limits. Each one you send is replaced and the others
   * stay; null uses the default. `subAgents` replaces every speaker, so send all of
   * them, `main` included. A setting with a field of its own above can be sent in
   * either place; two different changes to it are refused.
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

    endCallGoodbyeMode?: 'MODEL_DECIDES' | 'SPEAK_TEXT' | 'SAY_NOTHING' | null;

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

    /**
     * Settings of whoever decides when the caller has finished, one entry per
     * detector. The entry of the one in use applies; the others are kept and used when
     * the agent switches to them. A setting left out is not sent, and the model's own
     * default applies. `roark.interruptMinSpeechSecs`: Roark's detector: Speech needed
     * to interrupt. How long the caller must talk over the agent. 0.2 to 3 seconds.
     * Left out, it is 0.2, or off when "Words needed to interrupt" is set.
     * `roark.interruptMinWords`: Roark's detector: Words needed to interrupt. How many
     * words the caller must say over the agent. 1 to 10 words. Left out, it is 1, or
     * off when "Speech needed to interrupt" is set. `roark.interruptPhrases`: Roark's
     * detector: Words that always interrupt. One of these stops the agent, however
     * short. Up to 100 phrases of 40 characters each. Left out, there are none.
     * `openaiLive.speechEagerness`: GPT Live: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
     * when the caller sounds done. "low" is Patient: Gives callers more time to
     * finish, such as an order number read in groups. Left out, it is "medium".
     * `openaiRealtime.type`: GPT Realtime: How it decides. `pauses` is "By pauses",
     * `meaning` is "By meaning". Left out, it is "pauses". Settings of another way
     * than the one chosen are refused, so take them out when changing it.
     * `openaiRealtime.stopSecs`: GPT Realtime: Pause before replying. Only accepted
     * when `openaiRealtime.type` is "pauses" or left out. The quiet that must pass
     * before the agent may reply. 0.2 to 2 seconds. Left out, it is 0.5.
     * `openaiRealtime.speechLevel`: GPT Realtime: Sound level that counts as speech.
     * Only accepted when `openaiRealtime.type` is "pauses" or left out. From 0 to 1.
     * Raise it where there is background noise. 0 to 1. Left out, it is 0.5.
     * `openaiRealtime.preSpeechSecs`: GPT Realtime: Sound kept before speech starts.
     * Only accepted when `openaiRealtime.type` is "pauses" or left out. Keeps the
     * caller's first syllable from being clipped. 0 to 1 second. Left out, it is 0.3.
     * `openaiRealtime.speechEagerness`: GPT Realtime: Response timing. Only accepted
     * when `openaiRealtime.type` is "meaning". How soon the agent starts to reply when
     * the caller pauses. "high" is Quick: Replies sooner during a pause. Suits short
     * answers, such as yes or no. "medium" is Balanced: Replies when the caller sounds
     * done. "low" is Patient: Gives callers more time to finish, such as an order
     * number read in groups. Left out, it is "medium". `openaiRealtime.noiseFilter`:
     * GPT Realtime: Noise filter. Cleans the caller's audio before the model hears it.
     * Can leave out a caller who is more than about 1 meter from the microphone.
     * "none" is Off: The model hears the caller as they are. "near" is Close
     * microphone: Made by OpenAI for a headset, or a phone held to the ear. "far" is
     * Far microphone: Made by OpenAI for a laptop or a meeting room. Left out, it is
     * "none". `openaiRealtime.noiseFilterStrength`: GPT Realtime: Noise filter
     * strength. From 0 to 1. Higher takes out more noise. 0 to 1. Left out, it is 1.
     * `geminiLive.speechEagerness`: Gemini Live: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "low" is Patient: Gives callers
     * more time to finish, such as an order number read in groups. Left out, it is
     * "high". `geminiLive.stopSecs`: Gemini Live: Pause before replying. The quiet
     * that must pass before the agent may reply. 0.1 to 3 seconds. Left out, it is
     * 0.8. `geminiLive.speechPickup`: Gemini Live: Picking up speech. What counts as
     * the caller starting to speak. "easily" is Easily: Hears quiet speech, and more
     * background sound. "clear" is Clear speech only: Ignores more background sound,
     * and may miss quiet speech. Left out, it is "easily". `geminiLive.preSpeechSecs`:
     * Gemini Live: Sound kept before speech starts. Keeps the caller's first syllable
     * from being clipped. 0 to 1 second. Left out, it is the model's own default.
     * `novaSonic.speechEagerness`: Nova Sonic: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
     * when the caller sounds done. "low" is Patient: Gives callers more time to
     * finish, such as an order number read in groups. Left out, it is the model's own
     * default. `ultravox.stopSecs`: Ultravox: Pause before replying. The quiet that
     * must pass before the agent may reply. 0.096 to 3.2 seconds. Left out, it is
     * 0.384. `ultravox.startSecs`: Ultravox: Speech to start a turn. How long someone
     * talks before it counts, so a cough or a noise does not. 0 to 0.96 seconds. Left
     * out, it is 0. `ultravox.interruptMinSpeechSecs`: Ultravox: Speech needed to
     * interrupt. How long the caller must talk over the agent. 0 to 1.92 seconds. Left
     * out, it is 0.09. `ultravox.speechLevel`: Ultravox: Sound level that counts as
     * speech. From 0 to 1. Raise it where there is background noise. 0.1 to 1. Left
     * out, it is 0.2. `rimePrism.speechEagerness`: Rime Prism: Response timing. How
     * soon the agent starts to reply when the caller pauses. "auto" is Auto: Balanced,
     * and waits longer with a caller who keeps going after a pause. "high" is Quick:
     * Replies sooner during a pause. Suits short answers, such as yes or no. "medium"
     * is Balanced: Replies when the caller sounds done. "low" is Patient: Gives
     * callers more time to finish, such as an order number read in groups. Left out,
     * it is "auto". `rimePrism.stopSecs`: Rime Prism: Pause before replying. The quiet
     * that must pass before the agent may reply. 0 to 5 seconds. Left out, it is the
     * model's own default. `rimePrism.maxSilenceSecs`: Rime Prism: Longest pause. How
     * long the agent waits when the caller sounds unfinished. 1 to 10 seconds. Left
     * out, it is 5. `rimePrism.interruptMinWords`: Rime Prism: Words needed to
     * interrupt. How many words the caller must say over the agent. 1 to 10 words.
     * Left out, it is 1. `rimePrism.interruptPhrases`: Rime Prism: Words that always
     * interrupt. One of these stops the agent, however short. Up to 100 phrases of 40
     * characters each. Left out, there are none. `rimePrism.neverInterruptPhrases`:
     * Rime Prism: Words that never interrupt. The agent talks through these. Up to 100
     * phrases of 40 characters each. Left out, there are none.
     * `rimePrism.replyOpener`: Rime Prism: After an interruption. How the reply opens
     * once the caller has stopped the agent. "none" is Straight away: Goes straight to
     * the reply. "auto" is A short word: Opens with a word such as "Okay" or "Hmm".
     * Left out, it is "none". `phonic.speechEagerness`: Phonic: Response timing. How
     * soon the agent starts to reply when the caller pauses. "high" is Quick: Replies
     * sooner during a pause. Suits short answers, such as yes or no. "medium" is
     * Balanced: Replies when the caller sounds done. "relaxed" is Relaxed: Waits a
     * little longer than Balanced. "measured" is Measured: Waits longer than Relaxed,
     * and less than Patient. "low" is Patient: Gives callers more time to finish, such
     * as an order number read in groups. "lowest" is Very patient: Waits the longest.
     * Left out, it is "medium". `phonic.interruptMinWords`: Phonic: Words needed to
     * interrupt. How many words the caller must say over the agent. 1 to 10 words.
     * Left out, it is 1. `deepgramFlux.endCertainty`: Flux: Certainty before replying.
     * How sure the model must be that the caller has finished. Higher waits longer.
     * 0.5 to 0.95. Left out, it is 0.7. `deepgramFlux.maxSilenceSecs`: Flux: Longest
     * pause. How long the agent waits when the caller sounds unfinished. 0.5 to 10
     * seconds. Left out, it is 5. `speechmaticsAgent.stopSecs`: Linden 1: Pause before
     * replying. The quiet that must pass before the agent may reply. 0.2 to 3 seconds.
     * Left out, it is 0.2. `soniox.endReadiness`: Soniox v6: Readiness to end a turn.
     * Above 0 replies sooner. Below 0 waits longer for callers who pause. -1 to 1.
     * Left out, it is 0. `soniox.maxSilenceSecs`: Soniox v6: Longest pause. How long
     * the agent waits when the caller sounds unfinished. 0.5 to 3 seconds. Left out,
     * it is 2. `soniox.endSooner`: Soniox v6: End the turn sooner. Saves time on the
     * last words, so more of them may be misheard. It works against a readiness
     * below 0. "none" is No: Takes the usual time over the last words. "little" is A
     * little: Replies a little sooner. A few more words may be misheard. "more" is
     * More: Replies sooner. More words may be misheard. "most" is Most: Replies as
     * soon as it can. The most words may be misheard. Left out, it is "none".
     * `aircaps.speechEagerness`: AirCaps Live-1: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
     * when the caller sounds done. "low" is Patient: Gives callers more time to
     * finish, such as an order number read in groups. Left out, it is "medium".
     * `aircaps.endCertainty`: AirCaps Live-1: Certainty before replying. How sure the
     * model must be that the caller has finished. Higher waits longer. 0.2 to 0.9.
     * Left out, it is the model's own default. `aircaps.stopSecs`: AirCaps Live-1:
     * Pause before replying. The quiet that must pass before the agent may reply. 0 to
     * 1 second. Left out, it is the model's own default. `aircaps.maxSilenceSecs`:
     * AirCaps Live-1: Longest pause. How long the agent waits when the caller sounds
     * unfinished. 0.5 to 5 seconds. Left out, it is 2.56. `aircaps.speechLevel`:
     * AirCaps Live-1: Sound level that counts as speech. From 0 to 1. Raise it where
     * there is background noise. 0.3 to 0.9. Left out, it is the model's own default.
     * Replaces every entry; null clears them all.
     */
    turnTaking?: Settings.TurnTaking | null;

    vadMaxSilenceSecs?: number | null;

    vadStartSecs?: number | null;

    vadStopSecs?: number | null;

    voiceIsolationMode?: 'OFF' | 'ON' | null;

    voiceIsolationProvider?: 'NEARFIELD' | null;

    whileToolRunsAfterSeconds?: number | null;

    whileToolRunsMessage?: string | null;

    whileToolRunsMode?: 'MODEL_DECIDES' | 'SAY_NOTHING' | 'SPEAK_TEXT' | null;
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

    /**
     * Settings of whoever decides when the caller has finished, one entry per
     * detector. The entry of the one in use applies; the others are kept and used when
     * the agent switches to them. A setting left out is not sent, and the model's own
     * default applies. `roark.interruptMinSpeechSecs`: Roark's detector: Speech needed
     * to interrupt. How long the caller must talk over the agent. 0.2 to 3 seconds.
     * Left out, it is 0.2, or off when "Words needed to interrupt" is set.
     * `roark.interruptMinWords`: Roark's detector: Words needed to interrupt. How many
     * words the caller must say over the agent. 1 to 10 words. Left out, it is 1, or
     * off when "Speech needed to interrupt" is set. `roark.interruptPhrases`: Roark's
     * detector: Words that always interrupt. One of these stops the agent, however
     * short. Up to 100 phrases of 40 characters each. Left out, there are none.
     * `openaiLive.speechEagerness`: GPT Live: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
     * when the caller sounds done. "low" is Patient: Gives callers more time to
     * finish, such as an order number read in groups. Left out, it is "medium".
     * `openaiRealtime.type`: GPT Realtime: How it decides. `pauses` is "By pauses",
     * `meaning` is "By meaning". Left out, it is "pauses". Settings of another way
     * than the one chosen are refused, so take them out when changing it.
     * `openaiRealtime.stopSecs`: GPT Realtime: Pause before replying. Only accepted
     * when `openaiRealtime.type` is "pauses" or left out. The quiet that must pass
     * before the agent may reply. 0.2 to 2 seconds. Left out, it is 0.5.
     * `openaiRealtime.speechLevel`: GPT Realtime: Sound level that counts as speech.
     * Only accepted when `openaiRealtime.type` is "pauses" or left out. From 0 to 1.
     * Raise it where there is background noise. 0 to 1. Left out, it is 0.5.
     * `openaiRealtime.preSpeechSecs`: GPT Realtime: Sound kept before speech starts.
     * Only accepted when `openaiRealtime.type` is "pauses" or left out. Keeps the
     * caller's first syllable from being clipped. 0 to 1 second. Left out, it is 0.3.
     * `openaiRealtime.speechEagerness`: GPT Realtime: Response timing. Only accepted
     * when `openaiRealtime.type` is "meaning". How soon the agent starts to reply when
     * the caller pauses. "high" is Quick: Replies sooner during a pause. Suits short
     * answers, such as yes or no. "medium" is Balanced: Replies when the caller sounds
     * done. "low" is Patient: Gives callers more time to finish, such as an order
     * number read in groups. Left out, it is "medium". `openaiRealtime.noiseFilter`:
     * GPT Realtime: Noise filter. Cleans the caller's audio before the model hears it.
     * Can leave out a caller who is more than about 1 meter from the microphone.
     * "none" is Off: The model hears the caller as they are. "near" is Close
     * microphone: Made by OpenAI for a headset, or a phone held to the ear. "far" is
     * Far microphone: Made by OpenAI for a laptop or a meeting room. Left out, it is
     * "none". `openaiRealtime.noiseFilterStrength`: GPT Realtime: Noise filter
     * strength. From 0 to 1. Higher takes out more noise. 0 to 1. Left out, it is 1.
     * `geminiLive.speechEagerness`: Gemini Live: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "low" is Patient: Gives callers
     * more time to finish, such as an order number read in groups. Left out, it is
     * "high". `geminiLive.stopSecs`: Gemini Live: Pause before replying. The quiet
     * that must pass before the agent may reply. 0.1 to 3 seconds. Left out, it is
     * 0.8. `geminiLive.speechPickup`: Gemini Live: Picking up speech. What counts as
     * the caller starting to speak. "easily" is Easily: Hears quiet speech, and more
     * background sound. "clear" is Clear speech only: Ignores more background sound,
     * and may miss quiet speech. Left out, it is "easily". `geminiLive.preSpeechSecs`:
     * Gemini Live: Sound kept before speech starts. Keeps the caller's first syllable
     * from being clipped. 0 to 1 second. Left out, it is the model's own default.
     * `novaSonic.speechEagerness`: Nova Sonic: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
     * when the caller sounds done. "low" is Patient: Gives callers more time to
     * finish, such as an order number read in groups. Left out, it is the model's own
     * default. `ultravox.stopSecs`: Ultravox: Pause before replying. The quiet that
     * must pass before the agent may reply. 0.096 to 3.2 seconds. Left out, it is
     * 0.384. `ultravox.startSecs`: Ultravox: Speech to start a turn. How long someone
     * talks before it counts, so a cough or a noise does not. 0 to 0.96 seconds. Left
     * out, it is 0. `ultravox.interruptMinSpeechSecs`: Ultravox: Speech needed to
     * interrupt. How long the caller must talk over the agent. 0 to 1.92 seconds. Left
     * out, it is 0.09. `ultravox.speechLevel`: Ultravox: Sound level that counts as
     * speech. From 0 to 1. Raise it where there is background noise. 0.1 to 1. Left
     * out, it is 0.2. `rimePrism.speechEagerness`: Rime Prism: Response timing. How
     * soon the agent starts to reply when the caller pauses. "auto" is Auto: Balanced,
     * and waits longer with a caller who keeps going after a pause. "high" is Quick:
     * Replies sooner during a pause. Suits short answers, such as yes or no. "medium"
     * is Balanced: Replies when the caller sounds done. "low" is Patient: Gives
     * callers more time to finish, such as an order number read in groups. Left out,
     * it is "auto". `rimePrism.stopSecs`: Rime Prism: Pause before replying. The quiet
     * that must pass before the agent may reply. 0 to 5 seconds. Left out, it is the
     * model's own default. `rimePrism.maxSilenceSecs`: Rime Prism: Longest pause. How
     * long the agent waits when the caller sounds unfinished. 1 to 10 seconds. Left
     * out, it is 5. `rimePrism.interruptMinWords`: Rime Prism: Words needed to
     * interrupt. How many words the caller must say over the agent. 1 to 10 words.
     * Left out, it is 1. `rimePrism.interruptPhrases`: Rime Prism: Words that always
     * interrupt. One of these stops the agent, however short. Up to 100 phrases of 40
     * characters each. Left out, there are none. `rimePrism.neverInterruptPhrases`:
     * Rime Prism: Words that never interrupt. The agent talks through these. Up to 100
     * phrases of 40 characters each. Left out, there are none.
     * `rimePrism.replyOpener`: Rime Prism: After an interruption. How the reply opens
     * once the caller has stopped the agent. "none" is Straight away: Goes straight to
     * the reply. "auto" is A short word: Opens with a word such as "Okay" or "Hmm".
     * Left out, it is "none". `phonic.speechEagerness`: Phonic: Response timing. How
     * soon the agent starts to reply when the caller pauses. "high" is Quick: Replies
     * sooner during a pause. Suits short answers, such as yes or no. "medium" is
     * Balanced: Replies when the caller sounds done. "relaxed" is Relaxed: Waits a
     * little longer than Balanced. "measured" is Measured: Waits longer than Relaxed,
     * and less than Patient. "low" is Patient: Gives callers more time to finish, such
     * as an order number read in groups. "lowest" is Very patient: Waits the longest.
     * Left out, it is "medium". `phonic.interruptMinWords`: Phonic: Words needed to
     * interrupt. How many words the caller must say over the agent. 1 to 10 words.
     * Left out, it is 1. `deepgramFlux.endCertainty`: Flux: Certainty before replying.
     * How sure the model must be that the caller has finished. Higher waits longer.
     * 0.5 to 0.95. Left out, it is 0.7. `deepgramFlux.maxSilenceSecs`: Flux: Longest
     * pause. How long the agent waits when the caller sounds unfinished. 0.5 to 10
     * seconds. Left out, it is 5. `speechmaticsAgent.stopSecs`: Linden 1: Pause before
     * replying. The quiet that must pass before the agent may reply. 0.2 to 3 seconds.
     * Left out, it is 0.2. `soniox.endReadiness`: Soniox v6: Readiness to end a turn.
     * Above 0 replies sooner. Below 0 waits longer for callers who pause. -1 to 1.
     * Left out, it is 0. `soniox.maxSilenceSecs`: Soniox v6: Longest pause. How long
     * the agent waits when the caller sounds unfinished. 0.5 to 3 seconds. Left out,
     * it is 2. `soniox.endSooner`: Soniox v6: End the turn sooner. Saves time on the
     * last words, so more of them may be misheard. It works against a readiness
     * below 0. "none" is No: Takes the usual time over the last words. "little" is A
     * little: Replies a little sooner. A few more words may be misheard. "more" is
     * More: Replies sooner. More words may be misheard. "most" is Most: Replies as
     * soon as it can. The most words may be misheard. Left out, it is "none".
     * `aircaps.speechEagerness`: AirCaps Live-1: Response timing. How soon the agent
     * starts to reply when the caller pauses. "high" is Quick: Replies sooner during a
     * pause. Suits short answers, such as yes or no. "medium" is Balanced: Replies
     * when the caller sounds done. "low" is Patient: Gives callers more time to
     * finish, such as an order number read in groups. Left out, it is "medium".
     * `aircaps.endCertainty`: AirCaps Live-1: Certainty before replying. How sure the
     * model must be that the caller has finished. Higher waits longer. 0.2 to 0.9.
     * Left out, it is the model's own default. `aircaps.stopSecs`: AirCaps Live-1:
     * Pause before replying. The quiet that must pass before the agent may reply. 0 to
     * 1 second. Left out, it is the model's own default. `aircaps.maxSilenceSecs`:
     * AirCaps Live-1: Longest pause. How long the agent waits when the caller sounds
     * unfinished. 0.5 to 5 seconds. Left out, it is 2.56. `aircaps.speechLevel`:
     * AirCaps Live-1: Sound level that counts as speech. From 0 to 1. Raise it where
     * there is background noise. 0.3 to 0.9. Left out, it is the model's own default.
     * Replaces every entry; null clears them all.
     */
    export interface TurnTaking {
      aircaps?: TurnTaking.Aircaps;

      deepgramFlux?: TurnTaking.DeepgramFlux;

      elevenRealtime?: TurnTaking.ElevenRealtime;

      geminiLive?: TurnTaking.GeminiLive;

      grokVoice?: TurnTaking.GrokVoice;

      novaSonic?: TurnTaking.NovaSonic;

      openaiLive?: TurnTaking.OpenaiLive;

      openaiRealtime?: TurnTaking.UnionMember0 | TurnTaking.UnionMember1;

      phonic?: TurnTaking.Phonic;

      rimePrism?: TurnTaking.RimePrism;

      roark?: TurnTaking.Roark;

      smallestHydra?: TurnTaking.SmallestHydra;

      smallestPulse?: { [key: string]: unknown };

      soniox?: TurnTaking.Soniox;

      speechmaticsAgent?: TurnTaking.SpeechmaticsAgent;

      ultravox?: TurnTaking.Ultravox;
    }

    export namespace TurnTaking {
      export interface Aircaps {
        endCertainty?: number;

        maxSilenceSecs?: number;

        speechEagerness?: 'high' | 'medium' | 'low';

        speechLevel?: number;

        stopSecs?: number;
      }

      export interface DeepgramFlux {
        endCertainty?: number;

        maxSilenceSecs?: number;
      }

      export interface ElevenRealtime {
        detector?: 'roark' | 'model';
      }

      export interface GeminiLive {
        detector?: 'roark' | 'model';

        preSpeechSecs?: number;

        speechEagerness?: 'high' | 'low';

        speechPickup?: 'easily' | 'clear';

        stopSecs?: number;
      }

      export interface GrokVoice {
        detector?: 'roark' | 'model';
      }

      export interface NovaSonic {
        detector?: 'roark' | 'model';

        speechEagerness?: 'high' | 'medium' | 'low';
      }

      export interface OpenaiLive {
        detector?: 'roark' | 'model';

        speechEagerness?: 'high' | 'medium' | 'low';
      }

      export interface UnionMember0 {
        detector?: 'roark' | 'model';

        noiseFilter?: 'none' | 'near' | 'far';

        noiseFilterStrength?: number;

        preSpeechSecs?: number;

        speechLevel?: number;

        stopSecs?: number;

        type?: 'pauses';
      }

      export interface UnionMember1 {
        type: 'meaning';

        detector?: 'roark' | 'model';

        noiseFilter?: 'none' | 'near' | 'far';

        noiseFilterStrength?: number;

        speechEagerness?: 'high' | 'medium' | 'low';
      }

      export interface Phonic {
        detector?: 'roark' | 'model';

        interruptMinWords?: number;

        speechEagerness?: 'high' | 'medium' | 'relaxed' | 'measured' | 'low' | 'lowest';
      }

      export interface RimePrism {
        detector?: 'roark' | 'model';

        interruptMinWords?: number;

        interruptPhrases?: Array<string>;

        maxSilenceSecs?: number;

        neverInterruptPhrases?: Array<string>;

        replyOpener?: 'none' | 'auto';

        speechEagerness?: 'auto' | 'high' | 'medium' | 'low';

        stopSecs?: number;
      }

      export interface Roark {
        interruptMinSpeechSecs?: number;

        interruptMinWords?: number;

        interruptPhrases?: Array<string>;
      }

      export interface SmallestHydra {
        detector?: 'roark' | 'model';
      }

      export interface Soniox {
        endReadiness?: number;

        endSooner?: 'none' | 'little' | 'more' | 'most';

        maxSilenceSecs?: number;
      }

      export interface SpeechmaticsAgent {
        stopSecs?: number;
      }

      export interface Ultravox {
        detector?: 'roark' | 'model';

        interruptMinSpeechSecs?: number;

        speechLevel?: number;

        startSecs?: number;

        stopSecs?: number;
      }
    }
  }

  /**
   * For an agent Roark runs only. The transcriber the main agent hears with. Another
   * model keeps the tuning it supports: see `update.modelSwitch`. Null is taken only
   * where it is what you read.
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
   * For an agent Roark runs only. The voice the main agent speaks with. Another
   * model keeps the tuning it supports: see `update.modelSwitch`. Null is taken only
   * where it is what you read.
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
     * The provider's voice model. Left out, the agent keeps the one it has, or takes
     * the current one of a new provider.
     */
    model?: string | null;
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
