// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class AgentDraft extends APIResource {
  /**
   * Opens the agent's one shared draft, a copy of the live version or of an older
   * published version. Fails with 409 when a draft is already open. An agent managed
   * by config as code is refused with 409 (`agent_config_managed`): change it in
   * your config and apply.
   *
   * @example
   * ```ts
   * const agentDraft = await client.agentDraft.create(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  create(
    agentID: string,
    body: AgentDraftCreateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentDraftCreateResponse> {
    return this._client.post(path`/v1/agent/${agentID}/draft`, { body, ...options });
  }

  /**
   * Changes settings on the draft. Omitted settings stay as they are. Pass the
   * revision you read as expectedRevision to fail with 409 if anyone edited the
   * draft since, instead of applying on top of their edit. An agent managed by
   * config as code is refused with 409 (`agent_config_managed`): change it in your
   * config and apply.
   *
   * @example
   * ```ts
   * const agentDraft = await client.agentDraft.update(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   { settings: {} },
   * );
   * ```
   */
  update(
    agentID: string,
    body: AgentDraftUpdateParams,
    options?: RequestOptions,
  ): APIPromise<AgentDraftUpdateResponse> {
    return this._client.put(path`/v1/agent/${agentID}/draft`, { body, ...options });
  }

  /**
   * Throws the open draft away and returns it. The live version is unchanged. Works
   * on an agent managed by config as code too.
   *
   * @example
   * ```ts
   * const agentDraft = await client.agentDraft.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  delete(agentID: string, options?: RequestOptions): APIPromise<AgentDraftDeleteResponse> {
    return this._client.delete(path`/v1/agent/${agentID}/draft`, options);
  }

  /**
   * The agent's open draft, with the issues that would stop it from being published.
   *
   * @example
   * ```ts
   * const agentDraft = await client.agentDraft.get(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  get(agentID: string, options?: RequestOptions): APIPromise<AgentDraftGetResponse> {
    return this._client.get(path`/v1/agent/${agentID}/draft`, options);
  }

  /**
   * Makes the draft the live version, numbered v1, v2, ... Fails with 409 if the
   * draft was edited after expectedRevision, if another version went live and both
   * changed the same setting (`agent_draft_base_changed`: over the API, discard the
   * draft and send its settings again with `PUT /v1/agent/{agentId}` and
   * `saveAsDraft: true`), or if it changes nothing; with 400 and the issues if the
   * version cannot run. On an agent managed by config as code, only a draft that a
   * config apply saved and nobody edited since can be published. Any other is
   * refused with 409 (`agent_config_managed`). When that draft needs review, bring
   * it up to date in the Roark app or change the config and apply.
   *
   * @example
   * ```ts
   * const response = await client.agentDraft.publish(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   { expectedRevision: 1 },
   * );
   * ```
   */
  publish(
    agentID: string,
    body: AgentDraftPublishParams,
    options?: RequestOptions,
  ): APIPromise<AgentDraftPublishResponse> {
    return this._client.post(path`/v1/agent/${agentID}/draft/publish`, { body, ...options });
  }
}

export interface AgentDraftCreateResponse {
  /**
   * One version of a Roark-hosted agent's configuration. Null settings use the
   * runtime default.
   */
  data: AgentDraftCreateResponse.Data;
}

export namespace AgentDraftCreateResponse {
  /**
   * One version of a Roark-hosted agent's configuration. Null settings use the
   * runtime default.
   */
  export interface Data {
    id: string;

    agentId: string;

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

    /**
     * The published version a draft started from.
     */
    baseVersionId: string | null;

    callMaxDurationSeconds: number | null;

    callSilenceTimeoutSeconds: number | null;

    chatInactivityTimeoutSeconds: number | null;

    chatMaxDurationSeconds: number | null;

    /**
     * ISO 8601.
     */
    createdAt: string;

    createdById: string | null;

    createdByType: 'USER' | 'API' | 'CONFIG' | 'AUTOIMPROVE' | 'INTEGRATION' | 'SYSTEM';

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
     * The knowledge bases the agent answers from, in the order they were added.
     */
    knowledgeBases: Array<Data.KnowledgeBase>;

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
     * ISO 8601.
     */
    publishedAt: string | null;

    publishedById: string | null;

    publishedByType: 'USER' | 'API' | 'CONFIG' | 'AUTOIMPROVE' | 'INTEGRATION' | 'SYSTEM' | null;

    /**
     * Increases with every edit to a draft. Send it back as expectedRevision when you
     * publish.
     */
    revision: number;

    /**
     * Set when this version rolls the agent back to an older one.
     */
    rolledBackFromVersionId: string | null;

    /**
     * DRAFT while being edited, PUBLISHED once it has been live.
     */
    status: 'DRAFT' | 'PUBLISHED' | 'DISCARDED';

    /**
     * The main agent (key `main`) first, then the sub-agents it can hand the call to.
     */
    subAgents: Array<Data.SubAgent>;

    /**
     * What changed, written on publish.
     */
    summary: string | null;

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
    turnTaking: Data.TurnTaking | null;

    /**
     * Who decides when the caller has finished: `roark`, by the vad settings and its
     * entry of `turnTaking`, else the model the agent runs on, by its entry of
     * `turnTaking`. Read-only. Null while the agent has no model or takes only chats.
     */
    turnTakingInUse:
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

    /**
     * ISO 8601.
     */
    updatedAt: string;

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
     * v1, v2, ... assigned on publish; null on a draft.
     */
    versionNumber: number | null;

    /**
     * Whether the agent hears only the person nearest the microphone, the same on
     * phone, web and device calls. `ON`: most of the voices and noise behind the
     * caller are taken out before the agent hears them, and each answer comes a little
     * later (0.08 s with `NEARFIELD`). It does not help against a voice louder than
     * the caller's, nor before the caller's first words, and it can lose a second
     * person further from the phone or a caller who is far away from it. The recording
     * keeps the original sound. `OFF`: the agent hears the call as it is. Null:
     * Roark's default, `OFF` today. Refused on a model that isolates the voice itself
     * (Ultravox) and beside a model's own noise filter
     * (`turnTaking.openaiRealtime.noiseFilter`). Does nothing in a chat.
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

    /**
     * Why this version cannot run; empty when it can be published. Returned when
     * reading one version.
     */
    issues?: Array<Data.Issue>;
  }

  export namespace Data {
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
           * 0 to 2.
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
           * 0 to 2.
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

    /**
     * Something that stops a version from running.
     */
    export interface Issue {
      /**
       * The setting the issue is about.
       */
      field: string;

      message: string;
    }
  }
}

export interface AgentDraftUpdateResponse {
  /**
   * One version of a Roark-hosted agent's configuration. Null settings use the
   * runtime default.
   */
  data: AgentDraftUpdateResponse.Data;
}

export namespace AgentDraftUpdateResponse {
  /**
   * One version of a Roark-hosted agent's configuration. Null settings use the
   * runtime default.
   */
  export interface Data {
    id: string;

    agentId: string;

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

    /**
     * The published version a draft started from.
     */
    baseVersionId: string | null;

    callMaxDurationSeconds: number | null;

    callSilenceTimeoutSeconds: number | null;

    chatInactivityTimeoutSeconds: number | null;

    chatMaxDurationSeconds: number | null;

    /**
     * ISO 8601.
     */
    createdAt: string;

    createdById: string | null;

    createdByType: 'USER' | 'API' | 'CONFIG' | 'AUTOIMPROVE' | 'INTEGRATION' | 'SYSTEM';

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
     * The knowledge bases the agent answers from, in the order they were added.
     */
    knowledgeBases: Array<Data.KnowledgeBase>;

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
     * ISO 8601.
     */
    publishedAt: string | null;

    publishedById: string | null;

    publishedByType: 'USER' | 'API' | 'CONFIG' | 'AUTOIMPROVE' | 'INTEGRATION' | 'SYSTEM' | null;

    /**
     * Increases with every edit to a draft. Send it back as expectedRevision when you
     * publish.
     */
    revision: number;

    /**
     * Set when this version rolls the agent back to an older one.
     */
    rolledBackFromVersionId: string | null;

    /**
     * DRAFT while being edited, PUBLISHED once it has been live.
     */
    status: 'DRAFT' | 'PUBLISHED' | 'DISCARDED';

    /**
     * The main agent (key `main`) first, then the sub-agents it can hand the call to.
     */
    subAgents: Array<Data.SubAgent>;

    /**
     * What changed, written on publish.
     */
    summary: string | null;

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
    turnTaking: Data.TurnTaking | null;

    /**
     * Who decides when the caller has finished: `roark`, by the vad settings and its
     * entry of `turnTaking`, else the model the agent runs on, by its entry of
     * `turnTaking`. Read-only. Null while the agent has no model or takes only chats.
     */
    turnTakingInUse:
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

    /**
     * ISO 8601.
     */
    updatedAt: string;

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
     * v1, v2, ... assigned on publish; null on a draft.
     */
    versionNumber: number | null;

    /**
     * Whether the agent hears only the person nearest the microphone, the same on
     * phone, web and device calls. `ON`: most of the voices and noise behind the
     * caller are taken out before the agent hears them, and each answer comes a little
     * later (0.08 s with `NEARFIELD`). It does not help against a voice louder than
     * the caller's, nor before the caller's first words, and it can lose a second
     * person further from the phone or a caller who is far away from it. The recording
     * keeps the original sound. `OFF`: the agent hears the call as it is. Null:
     * Roark's default, `OFF` today. Refused on a model that isolates the voice itself
     * (Ultravox) and beside a model's own noise filter
     * (`turnTaking.openaiRealtime.noiseFilter`). Does nothing in a chat.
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

    /**
     * Why this version cannot run; empty when it can be published. Returned when
     * reading one version.
     */
    issues?: Array<Data.Issue>;
  }

  export namespace Data {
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
           * 0 to 2.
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
           * 0 to 2.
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

    /**
     * Something that stops a version from running.
     */
    export interface Issue {
      /**
       * The setting the issue is about.
       */
      field: string;

      message: string;
    }
  }
}

export interface AgentDraftDeleteResponse {
  /**
   * One version of a Roark-hosted agent's configuration. Null settings use the
   * runtime default.
   */
  data: AgentDraftDeleteResponse.Data;
}

export namespace AgentDraftDeleteResponse {
  /**
   * One version of a Roark-hosted agent's configuration. Null settings use the
   * runtime default.
   */
  export interface Data {
    id: string;

    agentId: string;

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

    /**
     * The published version a draft started from.
     */
    baseVersionId: string | null;

    callMaxDurationSeconds: number | null;

    callSilenceTimeoutSeconds: number | null;

    chatInactivityTimeoutSeconds: number | null;

    chatMaxDurationSeconds: number | null;

    /**
     * ISO 8601.
     */
    createdAt: string;

    createdById: string | null;

    createdByType: 'USER' | 'API' | 'CONFIG' | 'AUTOIMPROVE' | 'INTEGRATION' | 'SYSTEM';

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
     * The knowledge bases the agent answers from, in the order they were added.
     */
    knowledgeBases: Array<Data.KnowledgeBase>;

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
     * ISO 8601.
     */
    publishedAt: string | null;

    publishedById: string | null;

    publishedByType: 'USER' | 'API' | 'CONFIG' | 'AUTOIMPROVE' | 'INTEGRATION' | 'SYSTEM' | null;

    /**
     * Increases with every edit to a draft. Send it back as expectedRevision when you
     * publish.
     */
    revision: number;

    /**
     * Set when this version rolls the agent back to an older one.
     */
    rolledBackFromVersionId: string | null;

    /**
     * DRAFT while being edited, PUBLISHED once it has been live.
     */
    status: 'DRAFT' | 'PUBLISHED' | 'DISCARDED';

    /**
     * The main agent (key `main`) first, then the sub-agents it can hand the call to.
     */
    subAgents: Array<Data.SubAgent>;

    /**
     * What changed, written on publish.
     */
    summary: string | null;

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
    turnTaking: Data.TurnTaking | null;

    /**
     * Who decides when the caller has finished: `roark`, by the vad settings and its
     * entry of `turnTaking`, else the model the agent runs on, by its entry of
     * `turnTaking`. Read-only. Null while the agent has no model or takes only chats.
     */
    turnTakingInUse:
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

    /**
     * ISO 8601.
     */
    updatedAt: string;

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
     * v1, v2, ... assigned on publish; null on a draft.
     */
    versionNumber: number | null;

    /**
     * Whether the agent hears only the person nearest the microphone, the same on
     * phone, web and device calls. `ON`: most of the voices and noise behind the
     * caller are taken out before the agent hears them, and each answer comes a little
     * later (0.08 s with `NEARFIELD`). It does not help against a voice louder than
     * the caller's, nor before the caller's first words, and it can lose a second
     * person further from the phone or a caller who is far away from it. The recording
     * keeps the original sound. `OFF`: the agent hears the call as it is. Null:
     * Roark's default, `OFF` today. Refused on a model that isolates the voice itself
     * (Ultravox) and beside a model's own noise filter
     * (`turnTaking.openaiRealtime.noiseFilter`). Does nothing in a chat.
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

    /**
     * Why this version cannot run; empty when it can be published. Returned when
     * reading one version.
     */
    issues?: Array<Data.Issue>;
  }

  export namespace Data {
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
           * 0 to 2.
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
           * 0 to 2.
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

    /**
     * Something that stops a version from running.
     */
    export interface Issue {
      /**
       * The setting the issue is about.
       */
      field: string;

      message: string;
    }
  }
}

export interface AgentDraftGetResponse {
  /**
   * One version of a Roark-hosted agent's configuration. Null settings use the
   * runtime default.
   */
  data: AgentDraftGetResponse.Data;
}

export namespace AgentDraftGetResponse {
  /**
   * One version of a Roark-hosted agent's configuration. Null settings use the
   * runtime default.
   */
  export interface Data {
    id: string;

    agentId: string;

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

    /**
     * The published version a draft started from.
     */
    baseVersionId: string | null;

    callMaxDurationSeconds: number | null;

    callSilenceTimeoutSeconds: number | null;

    chatInactivityTimeoutSeconds: number | null;

    chatMaxDurationSeconds: number | null;

    /**
     * ISO 8601.
     */
    createdAt: string;

    createdById: string | null;

    createdByType: 'USER' | 'API' | 'CONFIG' | 'AUTOIMPROVE' | 'INTEGRATION' | 'SYSTEM';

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
     * The knowledge bases the agent answers from, in the order they were added.
     */
    knowledgeBases: Array<Data.KnowledgeBase>;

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
     * ISO 8601.
     */
    publishedAt: string | null;

    publishedById: string | null;

    publishedByType: 'USER' | 'API' | 'CONFIG' | 'AUTOIMPROVE' | 'INTEGRATION' | 'SYSTEM' | null;

    /**
     * Increases with every edit to a draft. Send it back as expectedRevision when you
     * publish.
     */
    revision: number;

    /**
     * Set when this version rolls the agent back to an older one.
     */
    rolledBackFromVersionId: string | null;

    /**
     * DRAFT while being edited, PUBLISHED once it has been live.
     */
    status: 'DRAFT' | 'PUBLISHED' | 'DISCARDED';

    /**
     * The main agent (key `main`) first, then the sub-agents it can hand the call to.
     */
    subAgents: Array<Data.SubAgent>;

    /**
     * What changed, written on publish.
     */
    summary: string | null;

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
    turnTaking: Data.TurnTaking | null;

    /**
     * Who decides when the caller has finished: `roark`, by the vad settings and its
     * entry of `turnTaking`, else the model the agent runs on, by its entry of
     * `turnTaking`. Read-only. Null while the agent has no model or takes only chats.
     */
    turnTakingInUse:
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

    /**
     * ISO 8601.
     */
    updatedAt: string;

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
     * v1, v2, ... assigned on publish; null on a draft.
     */
    versionNumber: number | null;

    /**
     * Whether the agent hears only the person nearest the microphone, the same on
     * phone, web and device calls. `ON`: most of the voices and noise behind the
     * caller are taken out before the agent hears them, and each answer comes a little
     * later (0.08 s with `NEARFIELD`). It does not help against a voice louder than
     * the caller's, nor before the caller's first words, and it can lose a second
     * person further from the phone or a caller who is far away from it. The recording
     * keeps the original sound. `OFF`: the agent hears the call as it is. Null:
     * Roark's default, `OFF` today. Refused on a model that isolates the voice itself
     * (Ultravox) and beside a model's own noise filter
     * (`turnTaking.openaiRealtime.noiseFilter`). Does nothing in a chat.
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

    /**
     * Why this version cannot run; empty when it can be published. Returned when
     * reading one version.
     */
    issues?: Array<Data.Issue>;
  }

  export namespace Data {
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
           * 0 to 2.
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
           * 0 to 2.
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

    /**
     * Something that stops a version from running.
     */
    export interface Issue {
      /**
       * The setting the issue is about.
       */
      field: string;

      message: string;
    }
  }
}

export interface AgentDraftPublishResponse {
  /**
   * One version of a Roark-hosted agent's configuration. Null settings use the
   * runtime default.
   */
  data: AgentDraftPublishResponse.Data;
}

export namespace AgentDraftPublishResponse {
  /**
   * One version of a Roark-hosted agent's configuration. Null settings use the
   * runtime default.
   */
  export interface Data {
    id: string;

    agentId: string;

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

    /**
     * The published version a draft started from.
     */
    baseVersionId: string | null;

    callMaxDurationSeconds: number | null;

    callSilenceTimeoutSeconds: number | null;

    chatInactivityTimeoutSeconds: number | null;

    chatMaxDurationSeconds: number | null;

    /**
     * ISO 8601.
     */
    createdAt: string;

    createdById: string | null;

    createdByType: 'USER' | 'API' | 'CONFIG' | 'AUTOIMPROVE' | 'INTEGRATION' | 'SYSTEM';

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
     * The knowledge bases the agent answers from, in the order they were added.
     */
    knowledgeBases: Array<Data.KnowledgeBase>;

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
     * ISO 8601.
     */
    publishedAt: string | null;

    publishedById: string | null;

    publishedByType: 'USER' | 'API' | 'CONFIG' | 'AUTOIMPROVE' | 'INTEGRATION' | 'SYSTEM' | null;

    /**
     * Increases with every edit to a draft. Send it back as expectedRevision when you
     * publish.
     */
    revision: number;

    /**
     * Set when this version rolls the agent back to an older one.
     */
    rolledBackFromVersionId: string | null;

    /**
     * DRAFT while being edited, PUBLISHED once it has been live.
     */
    status: 'DRAFT' | 'PUBLISHED' | 'DISCARDED';

    /**
     * The main agent (key `main`) first, then the sub-agents it can hand the call to.
     */
    subAgents: Array<Data.SubAgent>;

    /**
     * What changed, written on publish.
     */
    summary: string | null;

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
    turnTaking: Data.TurnTaking | null;

    /**
     * Who decides when the caller has finished: `roark`, by the vad settings and its
     * entry of `turnTaking`, else the model the agent runs on, by its entry of
     * `turnTaking`. Read-only. Null while the agent has no model or takes only chats.
     */
    turnTakingInUse:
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

    /**
     * ISO 8601.
     */
    updatedAt: string;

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
     * v1, v2, ... assigned on publish; null on a draft.
     */
    versionNumber: number | null;

    /**
     * Whether the agent hears only the person nearest the microphone, the same on
     * phone, web and device calls. `ON`: most of the voices and noise behind the
     * caller are taken out before the agent hears them, and each answer comes a little
     * later (0.08 s with `NEARFIELD`). It does not help against a voice louder than
     * the caller's, nor before the caller's first words, and it can lose a second
     * person further from the phone or a caller who is far away from it. The recording
     * keeps the original sound. `OFF`: the agent hears the call as it is. Null:
     * Roark's default, `OFF` today. Refused on a model that isolates the voice itself
     * (Ultravox) and beside a model's own noise filter
     * (`turnTaking.openaiRealtime.noiseFilter`). Does nothing in a chat.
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

    /**
     * Why this version cannot run; empty when it can be published. Returned when
     * reading one version.
     */
    issues?: Array<Data.Issue>;
  }

  export namespace Data {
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
           * 0 to 2.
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
           * 0 to 2.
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

    /**
     * Something that stops a version from running.
     */
    export interface Issue {
      /**
       * The setting the issue is about.
       */
      field: string;

      message: string;
    }
  }
}

export interface AgentDraftCreateParams {
  /**
   * Start from this published version instead of the live one.
   */
  fromVersionId?: string;
}

export interface AgentDraftUpdateParams {
  /**
   * The settings to change. Omitted settings stay as they are; null clears one to
   * the runtime default. subAgents replaces every speaker, model configs included,
   * and must include `main`; in a model config, omitted fields use the runtime
   * default. A speaker's actions go in its `systemPrompt` as tokens:
   * `#{press_keys:1w2#}` presses keys on the keypad (`w` waits), `#{caller_keys:1}`
   * is the caller pressing keys, `#{end_call}` ends the call,
   * `#{tool:<toolDefinitionId>}` calls a bound tool, and `@{agent:<key>}` hands off.
   * A speaker's `tools` are custom, calendar and MCP tools only: binding the
   * built-in dtmf, end_call or handoff tool stops the draft from publishing.
   */
  settings: AgentDraftUpdateParams.Settings;

  /**
   * The draft's revision when you read it. When sent, the edit is refused if the
   * draft changed since; when omitted, it applies on top of the latest edit.
   */
  expectedRevision?: number;
}

export namespace AgentDraftUpdateParams {
  /**
   * The settings to change. Omitted settings stay as they are; null clears one to
   * the runtime default. subAgents replaces every speaker, model configs included,
   * and must include `main`; in a model config, omitted fields use the runtime
   * default. A speaker's actions go in its `systemPrompt` as tokens:
   * `#{press_keys:1w2#}` presses keys on the keypad (`w` waits), `#{caller_keys:1}`
   * is the caller pressing keys, `#{end_call}` ends the call,
   * `#{tool:<toolDefinitionId>}` calls a bound tool, and `@{agent:<key>}` hands off.
   * A speaker's `tools` are custom, calendar and MCP tools only: binding the
   * built-in dtmf, end_call or handoff tool stops the draft from publishing.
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
}

export interface AgentDraftPublishParams {
  /**
   * The draft revision you reviewed.
   */
  expectedRevision: number;

  /**
   * What changed.
   */
  summary?: string;
}

export declare namespace AgentDraft {
  export {
    type AgentDraftCreateResponse as AgentDraftCreateResponse,
    type AgentDraftUpdateResponse as AgentDraftUpdateResponse,
    type AgentDraftDeleteResponse as AgentDraftDeleteResponse,
    type AgentDraftGetResponse as AgentDraftGetResponse,
    type AgentDraftPublishResponse as AgentDraftPublishResponse,
    type AgentDraftCreateParams as AgentDraftCreateParams,
    type AgentDraftUpdateParams as AgentDraftUpdateParams,
    type AgentDraftPublishParams as AgentDraftPublishParams,
  };
}
