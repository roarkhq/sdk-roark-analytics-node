// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as ConfigAPI from './config';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class Config extends APIResource {
  /**
   * Reconcile a config-as-code bundle. With a PROJECT API key, submit project-scoped
   * resources (agents, personas, flows, collectors, metrics, ...). With an
   * ORGANIZATION API key, submit `kind: project` resources, each optionally carrying
   * its members and its own nested `resources`. Submit the full desired set; managed
   * resources are updated, new ones created, and (unless prune is false) managed
   * resources absent from the bundle are deleted. Identity is by name.
   *
   * @example
   * ```ts
   * const response = await client.config.apply({
   *   resources: [{ kind: 'agent', name: 'x' }],
   * });
   * ```
   */
  apply(body: ConfigApplyParams, options?: RequestOptions): APIPromise<ConfigApplyResponse> {
    return this._client.post('/v1/config/apply', { body, ...options });
  }

  /**
   * Dry run for an apply: returns the projected changes (create / update / delete)
   * for the submitted bundle without writing anything. Works for both project and
   * organization keys.
   *
   * @example
   * ```ts
   * const response = await client.config.diff({
   *   resources: [{ kind: 'agent', name: 'x' }],
   * });
   * ```
   */
  diff(body: ConfigDiffParams, options?: RequestOptions): APIPromise<ConfigDiffResponse> {
    return this._client.post('/v1/config/diff', { body, ...options });
  }
}

export interface Bundle {
  resources: Array<
    | Bundle.AgentConfig
    | Bundle.HTTPRequestDefinitionConfig
    | Bundle.PersonaConfig
    | Bundle.ImprovFlowConfig
    | Bundle.ScriptedFlowConfig
    | Bundle.CollectorConfig
    | Bundle.MetricConfig
    | Bundle.APICheckMetricConfig
    | Bundle.ThresholdMetricConfig
    | Bundle.SimulationPlanConfig
    | Bundle.QaSimulationPlanConfig
    | Bundle.SimulationGroupConfig
    | Bundle.AlertConfig
    | Bundle.ToolConfig
    | Bundle.DashboardConfig
    | Bundle.LiveReportConfig
    | Bundle.PronunciationListConfig
    | Bundle.KnowledgeBaseConfig
    | Bundle.ProjectConfig
  >;

  prune?: boolean;

  saveAsDraft?: boolean;

  source?: Bundle.Source;
}

export namespace Bundle {
  export interface AgentConfig {
    kind: 'agent';

    name: string;

    autoimprove?: AgentConfig.Autoimprove;

    customId?: string | null;

    description?: string | null;

    /**
     * What the device the agent runs on brings to a call: its tools, and what it says
     * about where it is. Tests use it when the agent's `deviceToolSource` is `DEVICE`,
     * and always mock its tools.
     */
    deviceTools?: AgentConfig.DeviceTools | null;

    displayName?: string;

    endpoints?: Array<AgentConfig.Endpoint>;

    greeting?: string;

    jobDescription?: string;

    knowledgeBases?: Array<string>;

    language?: string;

    llm?: AgentConfig.Llm;

    modalities?: Array<'voice' | 'chat' | 'call'>;

    prompt?: string | null;

    provider?:
      | 'roark'
      | 'custom'
      | 'vapi'
      | 'retell'
      | 'elevenlabs'
      | 'livekit'
      | 'livekit-self-hosted'
      | 'leaping'
      | 'bland'
      | 'api'
      | 'kore'
      | 'google-ces'
      | 'pipecat-cloud'
      | 'pipecat-self-hosted';

    setUpMetrics?: boolean;

    setUpTests?: boolean;

    settings?: AgentConfig.Settings;

    stt?: AgentConfig.Stt;

    tools?: Array<string>;

    tts?: AgentConfig.Tts;

    voice?: string;
  }

  export namespace AgentConfig {
    export interface Autoimprove {
      autopilot?: 'PREPARE' | 'OFF';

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
     * What the device the agent runs on brings to a call: its tools, and what it says
     * about where it is. Tests use it when the agent's `deviceToolSource` is `DEVICE`,
     * and always mock its tools.
     */
    export interface DeviceTools {
      /**
       * The tools of the device, at most 64, and 64 KB as JSON without their answers.
       */
      tools: Array<DeviceTools.Tool>;

      /**
       * A name for the device, shown where a test used it.
       */
      name?: string;

      /**
       * What a device would tell the agent about where it is, at most 8192 bytes.
       */
      place?: string;

      /**
       * The IANA timezone of the place. The agent is told the current time there when a
       * test starts.
       */
      timezone?: string;
    }

    export namespace DeviceTools {
      /**
       * One tool the device brings, as the device sends it, and with `answers` what it
       * answers in tests. No test reaches a real device. Left out, `answers` stay as
       * they are.
       */
      export interface Tool {
        description: string;

        name: string;

        answers?: Array<Tool.Answer>;

        changesData?: boolean;

        parameters?: Tool.Parameters;

        timeoutMs?: number;
      }

      export namespace Tool {
        /**
         * One mock answer of a tool. `argumentMatch` lists the arguments it is for, by
         * name, and without it the answer is for every call. `outcome` is what the tool
         * does: `ANSWERS` (the default) gives `response`, `FAILS` says that it failed,
         * with `message`, `NO_ANSWER` says nothing until its time is up, and
         * `NOT_CONNECTED` cannot be reached. `responses` are given one after the other,
         * then `response`. `response` and `responses` go only with `ANSWERS`, and
         * `message` only with `FAILS`.
         */
        export interface Answer {
          argumentMatch?: { [key: string]: string | number | boolean | null };

          message?: string;

          outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

          response?: unknown;

          responses?: Array<unknown>;
        }

        export interface Parameters {
          type: 'object';

          $defs?: { [key: string]: { [key: string]: unknown } };

          definitions?: { [key: string]: { [key: string]: unknown } };

          properties?: { [key: string]: { [key: string]: unknown } };

          required?: Array<string>;
        }
      }
    }

    export interface Endpoint {
      direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

      environment?: string;

      outboundDialHttpRequestDefinition?: string;

      outboundDialType?: 'NONE' | 'HTTP_REQUEST';

      type?: 'PHONE' | 'WEBSOCKET';

      value?: string;
    }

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
    }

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

      knowledgeBases?: Array<string>;

      language?: string | null;

      modalities?: Array<'voice' | 'chat' | 'call'>;

      subAgents?: Array<Settings.SubAgent>;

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
      export interface SubAgent {
        key: string;

        handoffs?: Array<SubAgent.Handoff>;

        isInitial?: boolean;

        modelConfigs?: Array<SubAgent.UnionMember0 | SubAgent.UnionMember1>;

        name?: string | null;

        systemPrompt?: string | null;

        tools?: Array<string>;
      }

      export namespace SubAgent {
        export interface Handoff {
          description: string;

          to: string;

          history?: 'SHARED' | 'NONE';

          note?: string | null;

          once?: boolean;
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
      }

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
    }

    export interface Tts {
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

      model?: string;
    }
  }

  export interface HTTPRequestDefinitionConfig {
    kind: 'httpRequestDefinition';

    name: string;

    url: string;

    body?: string;

    description?: string | null;

    headers?: { [key: string]: string };

    maxAttempts?: number;

    method?: 'POST' | 'PUT' | 'PATCH' | 'GET';

    timeoutMs?: number;
  }

  export interface PersonaConfig {
    accent:
      | 'US'
      | 'US_X_SOUTH'
      | 'GB'
      | 'ES'
      | 'DE'
      | 'IN'
      | 'FR'
      | 'NL'
      | 'SA'
      | 'GR'
      | 'AU'
      | 'IT'
      | 'ID'
      | 'TH'
      | 'JP'
      | 'NZ'
      | 'PH'
      | 'SG'
      | 'MY'
      | 'HK'
      | 'TR'
      | 'PT'
      | 'IL'
      | 'VN';

    gender: 'MALE' | 'FEMALE';

    kind: 'persona';

    language:
      | 'EN'
      | 'ES'
      | 'DE'
      | 'HI'
      | 'FR'
      | 'NL'
      | 'AR'
      | 'EL'
      | 'IT'
      | 'ID'
      | 'TH'
      | 'JA'
      | 'TL'
      | 'MS'
      | 'ZH'
      | 'TR'
      | 'PT'
      | 'HE'
      | 'GU'
      | 'MR'
      | 'TA'
      | 'TE'
      | 'VI';

    name: string;

    age?: 'CHILD' | 'TEENAGER' | 'ADULT' | 'ELDERLY';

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
      | 'TRAIN';

    backstoryPrompt?: string | null;

    baseEmotion?:
      | 'NEUTRAL'
      | 'CHEERFUL'
      | 'CONFUSED'
      | 'FRUSTRATED'
      | 'SKEPTICAL'
      | 'RUSHED'
      | 'DISTRACTED'
      | 'ANGRY'
      | 'ANXIOUS'
      | 'SAD';

    confirmationStyle?: 'EXPLICIT' | 'VAGUE';

    description?: string | null;

    displayName?: string;

    hasDisfluencies?: boolean;

    idleMessageMaxSpokenCount?: number;

    idleMessageResetCountOnUserSpeechEnabled?: boolean;

    idleMessages?: Array<string> | null;

    idleTimeoutSeconds?: number;

    intentClarity?: 'CLEAR' | 'INDIRECT' | 'VAGUE';

    interruption?: 'OFF' | 'BACKCHANNEL' | 'OCCASIONAL' | 'HEAVY';

    memoryReliability?: 'HIGH' | 'LOW';

    properties?: { [key: string]: unknown };

    responseTiming?: 'RELAXED' | 'NORMAL' | 'QUICK' | 'BARGE_IN';

    secondaryLanguage?: 'EN';

    speechClarity?: 'CLEAR' | 'VAGUE' | 'RAMBLING';

    speechPace?: 'SUPER_SLOW' | 'SLOW' | 'NORMAL' | 'FAST' | 'SUPER_FAST';

    understoodLanguages?: Array<
      | 'EN'
      | 'ES'
      | 'DE'
      | 'HI'
      | 'FR'
      | 'NL'
      | 'AR'
      | 'EL'
      | 'IT'
      | 'ID'
      | 'TH'
      | 'JA'
      | 'TL'
      | 'MS'
      | 'ZH'
      | 'TR'
      | 'PT'
      | 'HE'
      | 'GU'
      | 'MR'
      | 'TA'
      | 'TE'
      | 'VI'
    >;
  }

  export interface ImprovFlowConfig {
    agents: Array<string>;

    happyPath: ImprovFlowConfig.HappyPath;

    kind: 'flow';

    name: string;

    type: 'improv';

    description?: string | null;

    edgeCases?: Array<ImprovFlowConfig.EdgeCase>;

    expectations?: Array<string>;

    folder?: string;

    mockAnswers?: Array<ImprovFlowConfig.MockAnswer>;

    title?: string;
  }

  export namespace ImprovFlowConfig {
    export interface HappyPath {
      environment: string;

      persona: string;

      expectations?: Array<string>;

      holdInstructions?: string;

      holdMaxSeconds?: number;

      holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER';

      openingLine?: string;

      prompt?: string;

      title?: string;
    }

    export interface EdgeCase {
      name: string;

      environment?: string;

      expectations?: Array<string>;

      holdInstructions?: string;

      holdMaxSeconds?: number;

      holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER';

      includeFlowExpectations?: boolean;

      mockAnswers?: Array<EdgeCase.MockAnswer>;

      openingLine?: string;

      persona?: string;

      prompt?: string;

      title?: string;
    }

    export namespace EdgeCase {
      /**
       * One mock answer of a tool in one flow or edge case, naming its `toolName`.
       * `argumentMatch` lists the arguments it is for, by name, and without it the
       * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
       * default) gives `response`, `FAILS` says that it failed, with `message`,
       * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
       * reached. `responses` are given one after the other, then `response`. `response`
       * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
       */
      export interface MockAnswer {
        toolName: string;

        argumentMatch?: { [key: string]: string | number | boolean | null };

        message?: string;

        outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

        response?: unknown;

        responses?: Array<unknown>;
      }
    }

    /**
     * One mock answer of a tool in one flow or edge case, naming its `toolName`.
     * `argumentMatch` lists the arguments it is for, by name, and without it the
     * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
     * default) gives `response`, `FAILS` says that it failed, with `message`,
     * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
     * reached. `responses` are given one after the other, then `response`. `response`
     * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
     */
    export interface MockAnswer {
      toolName: string;

      argumentMatch?: { [key: string]: string | number | boolean | null };

      message?: string;

      outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

      response?: unknown;

      responses?: Array<unknown>;
    }
  }

  export interface ScriptedFlowConfig {
    graph: Array<ConfigAPI.ConfigFlowStep>;

    kind: 'flow';

    name: string;

    type: 'scripted';

    adherence?: 'LOOSE' | 'STRICT';

    agents?: Array<string>;

    branchingMode?: 'DETERMINISTIC' | 'ADAPTIVE';

    description?: string | null;

    environment?: string;

    expectations?: Array<string>;

    folder?: string;

    mockAnswers?: Array<ScriptedFlowConfig.MockAnswer>;

    offScript?: ScriptedFlowConfig.OffScript;

    persona?: string;

    title?: string;
  }

  export namespace ScriptedFlowConfig {
    /**
     * One mock answer of a tool in one flow or edge case, naming its `toolName`.
     * `argumentMatch` lists the arguments it is for, by name, and without it the
     * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
     * default) gives `response`, `FAILS` says that it failed, with `message`,
     * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
     * reached. `responses` are given one after the other, then `response`. `response`
     * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
     */
    export interface MockAnswer {
      toolName: string;

      argumentMatch?: { [key: string]: string | number | boolean | null };

      message?: string;

      outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

      response?: unknown;

      responses?: Array<unknown>;
    }

    export interface OffScript {
      maxAttempts?: number;

      reaction?: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

      sayLine?: string;

      then?: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

      waitSeconds?: number;
    }
  }

  export interface CollectorConfig {
    kind: 'collector';

    metrics: Array<string | CollectorConfig.CollectorMetricConfig>;

    modality: 'voice' | 'chat' | 'call';

    name: string;

    displayName?: string;

    filters?: Array<CollectorConfig.Filter>;

    status?: 'ACTIVE' | 'INACTIVE';
  }

  export namespace CollectorConfig {
    export interface CollectorMetricConfig {
      metric: string;

      excludedPhrases?: Array<string>;

      pronunciation?: CollectorMetricConfig.Pronunciation;

      screeningBrief?: string;

      verifiedProperties?: Array<string>;

      voicemailScript?: string;
    }

    export namespace CollectorMetricConfig {
      export interface Pronunciation {
        list: string;

        strictness?: 'STRICT' | 'NORMAL' | 'LENIENT';
      }
    }

    export interface Filter {
      conditions: Array<Filter.UnionMember0 | Filter.UnionMember1>;
    }

    export namespace Filter {
      export interface UnionMember0 {
        key: string;

        type:
          | 'AGENT'
          | 'CALL_SOURCE'
          | 'CALL_PROPERTY'
          | 'INTEGRATION'
          | 'CALL_DIRECTION'
          | 'CALL_ENDED_STATUS';

        operator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'CONTAINS'
          | 'STARTS_WITH'
          | 'GREATER_THAN'
          | 'LESS_THAN'
          | 'GREATER_THAN_OR_EQUALS'
          | 'LESS_THAN_OR_EQUALS';

        value?: string;
      }

      export interface UnionMember1 {
        operator: 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS';

        type: 'CALL_DURATION';

        value: string;
      }
    }
  }

  export interface MetricConfig {
    kind: 'metric';

    name: string;

    prompt: string;

    type: 'BOOLEAN' | 'SCALE' | 'NUMERIC' | 'TEXT' | 'CLASSIFICATION';

    applicabilityCondition?: string;

    calculationType?: 'LLM_JUDGE';

    contexts?: Array<'CALL' | 'SEGMENT' | 'TURN'>;

    displayName?: string;

    falseLabel?: string;

    gradesShortCalls?: boolean;

    maxSelections?: number;

    options?: Array<MetricConfig.Option>;

    participantRole?: 'AGENT' | 'CUSTOMER';

    scaleLabels?: Array<MetricConfig.ScaleLabel>;

    scaleMax?: number;

    scaleMin?: number;

    scope?: 'GLOBAL' | 'PER_PARTICIPANT';

    trueLabel?: string;
  }

  export namespace MetricConfig {
    export interface Option {
      displayOrder: number;

      label: string;

      description?: string;
    }

    export interface ScaleLabel {
      displayOrder: number;

      label: string;

      rangeMax: number;

      rangeMin: number;

      colorHex?: string;

      description?: string;
    }
  }

  export interface APICheckMetricConfig {
    calculationType: 'HTTP_REQUEST';

    httpRequest: APICheckMetricConfig.HTTPRequest;

    kind: 'metric';

    name: string;

    displayName?: string;

    falseLabel?: string;

    gradesShortCalls?: boolean;

    trueLabel?: string;
  }

  export namespace APICheckMetricConfig {
    export interface HTTPRequest {
      url: string;

      body?: string;

      headers?: { [key: string]: string };

      maxAttempts?: number;

      method?: 'GET' | 'POST';

      timeoutMs?: number;
    }
  }

  export interface ThresholdMetricConfig {
    calculationType: 'THRESHOLD';

    kind: 'metric';

    name: string;

    operator:
      | 'GREATER_THAN'
      | 'GREATER_THAN_OR_EQUALS'
      | 'LESS_THAN'
      | 'LESS_THAN_OR_EQUALS'
      | 'EQUALS'
      | 'NOT_EQUALS';

    sourceMetric: string;

    value: string | number | boolean;

    aggregationMode?: 'EACH' | 'COUNT' | 'AVERAGE' | 'MIN' | 'MAX' | 'MEDIAN' | 'P95' | 'P99' | 'SUM';

    countThreshold?: number;

    falseLabel?: string;

    opensIssues?: boolean;

    sourceParticipantRole?: 'AGENT' | 'CUSTOMER';

    sourceVariant?: string;

    trueLabel?: string;
  }

  export interface SimulationPlanConfig {
    agentEndpoints: Array<SimulationPlanConfig.AgentEndpoint>;

    direction: 'INBOUND' | 'OUTBOUND';

    kind: 'simulationPlan';

    maxDurationSeconds: number;

    metrics: Array<string | SimulationPlanConfig.SimulationPlanMetricConfig>;

    name: string;

    callsPerSecond?: number | null;

    description?: string | null;

    endCallPhrases?: Array<string>;

    endCallReasons?: Array<string>;

    enrichWithLiveConversation?: boolean;

    executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

    flowSequences?: Array<SimulationPlanConfig.FlowSequence>;

    flows?: Array<SimulationPlanConfig.Flow>;

    includeAutomaticMetrics?: boolean;

    includeFlowMetrics?: boolean;

    iterations?: number;

    maxConcurrentJobs?: number;

    maxInvalidatedRetries?: number;

    maxNoResponseRetries?: number;

    noResponseRetryBackoffSeconds?: number;

    notify?: SimulationPlanConfig.Notify;

    rampUpSeconds?: number | null;

    schedule?:
      | SimulationPlanConfig.UnionMember0
      | SimulationPlanConfig.UnionMember1
      | SimulationPlanConfig.UnionMember2
      | SimulationPlanConfig.UnionMember3
      | SimulationPlanConfig.UnionMember4
      | SimulationPlanConfig.UnionMember5;

    silenceTimeoutSeconds?: number;

    template?: 'manual';
  }

  export namespace SimulationPlanConfig {
    export interface AgentEndpoint {
      agent: string;

      direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

      environment?: string;

      value?: string;
    }

    export interface SimulationPlanMetricConfig {
      metric: string;

      minPassRate?: number;

      pronunciation?: SimulationPlanMetricConfig.Pronunciation;
    }

    export namespace SimulationPlanMetricConfig {
      export interface Pronunciation {
        list: string;

        strictness?: 'STRICT' | 'NORMAL' | 'LENIENT';
      }
    }

    export interface FlowSequence {
      name: string;

      steps: Array<FlowSequence.Step>;

      customers?: Array<FlowSequence.Customer>;

      iterations?: number;

      onStepFailure?: 'stop' | 'continue';

      waitBetweenStepsSeconds?: number;
    }

    export namespace FlowSequence {
      export interface Step {
        edgeCase?: string;

        flow?: string;

        system?: string;

        variables?: { [key: string]: string };
      }

      export interface Customer {
        persona: string;

        label?: string;

        variables?: { [key: string]: string };
      }
    }

    export interface Flow {
      edgeCases?: Array<string>;

      environmentOverride?: string;

      flow?: string;

      happyPath?: boolean;

      personaOverride?: string;

      system?: string;
    }

    export interface Notify {
      email?: boolean | Array<string>;

      slack?: Array<Notify.Slack>;
    }

    export namespace Notify {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface UnionMember0 {
      type: 'hourly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      minute?: number;

      timezone?: string;
    }

    export interface UnionMember1 {
      everyMinutes: number;

      type: 'interval';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember2 {
      time: string;

      type: 'daily';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember3 {
      days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

      time: string;

      type: 'weekly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember4 {
      dayOfMonth: number;

      time: string;

      type: 'monthly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember5 {
      at: string;

      type: 'once';

      enabled?: boolean;

      timezone?: string;
    }
  }

  export interface QaSimulationPlanConfig {
    agentEndpoints: Array<QaSimulationPlanConfig.AgentEndpoint>;

    direction: 'INBOUND' | 'OUTBOUND';

    environment: string;

    kind: 'simulationPlan';

    maxDurationSeconds: number;

    name: string;

    persona: string;

    questions: Array<QaSimulationPlanConfig.Question>;

    template: 'question-answer-check';

    callsPerSecond?: number | null;

    description?: string | null;

    endCallPhrases?: Array<string>;

    endCallReasons?: Array<string>;

    enrichWithLiveConversation?: boolean;

    executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

    gradeWithKnowledgeBase?: boolean;

    includeAutomaticMetrics?: boolean;

    includeFlowMetrics?: boolean;

    iterations?: number;

    maxConcurrentJobs?: number;

    maxInvalidatedRetries?: number;

    maxNoResponseRetries?: number;

    metrics?: Array<string>;

    noResponseRetryBackoffSeconds?: number;

    notify?: QaSimulationPlanConfig.Notify;

    rampUpSeconds?: number | null;

    schedule?:
      | QaSimulationPlanConfig.UnionMember0
      | QaSimulationPlanConfig.UnionMember1
      | QaSimulationPlanConfig.UnionMember2
      | QaSimulationPlanConfig.UnionMember3
      | QaSimulationPlanConfig.UnionMember4
      | QaSimulationPlanConfig.UnionMember5;

    silenceTimeoutSeconds?: number;
  }

  export namespace QaSimulationPlanConfig {
    export interface AgentEndpoint {
      agent: string;

      direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

      environment?: string;

      value?: string;
    }

    export interface Question {
      ask: string;

      expect?: string;

      name?: string;
    }

    export interface Notify {
      email?: boolean | Array<string>;

      slack?: Array<Notify.Slack>;
    }

    export namespace Notify {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface UnionMember0 {
      type: 'hourly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      minute?: number;

      timezone?: string;
    }

    export interface UnionMember1 {
      everyMinutes: number;

      type: 'interval';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember2 {
      time: string;

      type: 'daily';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember3 {
      days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

      time: string;

      type: 'weekly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember4 {
      dayOfMonth: number;

      time: string;

      type: 'monthly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember5 {
      at: string;

      type: 'once';

      enabled?: boolean;

      timezone?: string;
    }
  }

  export interface SimulationGroupConfig {
    kind: 'simulationGroup';

    name: string;

    plans: Array<string>;

    description?: string | null;

    notify?: SimulationGroupConfig.Notify;

    schedule?:
      | SimulationGroupConfig.UnionMember0
      | SimulationGroupConfig.UnionMember1
      | SimulationGroupConfig.UnionMember2
      | SimulationGroupConfig.UnionMember3
      | SimulationGroupConfig.UnionMember4
      | SimulationGroupConfig.UnionMember5;
  }

  export namespace SimulationGroupConfig {
    export interface Notify {
      email?: boolean | Array<string>;

      slack?: Array<Notify.Slack>;
    }

    export namespace Notify {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface UnionMember0 {
      type: 'hourly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      minute?: number;

      timezone?: string;
    }

    export interface UnionMember1 {
      everyMinutes: number;

      type: 'interval';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember2 {
      time: string;

      type: 'daily';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember3 {
      days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

      time: string;

      type: 'weekly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember4 {
      dayOfMonth: number;

      time: string;

      type: 'monthly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember5 {
      at: string;

      type: 'once';

      enabled?: boolean;

      timezone?: string;
    }
  }

  export interface AlertConfig {
    kind: 'alert';

    name: string;

    trigger:
      | AlertConfig.AlertThresholdTrigger
      | AlertConfig.AlertEventTrigger
      | AlertConfig.AlertSimulationTrigger;

    actions?: AlertConfig.Actions;

    displayName?: string;

    enabled?: boolean;
  }

  export namespace AlertConfig {
    export interface AlertThresholdTrigger {
      metric: string;

      type: 'threshold';

      aggregation?: 'COUNT' | 'RATE_PER_MINUTE' | 'MEAN' | 'SUM';

      consecutiveOpen?: number;

      consecutiveResolve?: number;

      evaluation?: 'WINDOW' | 'EACH_CALL';

      filters?: Array<AlertThresholdTrigger.Filter>;

      grouping?: 'NONE' | 'BY_AGENT';

      metricVariant?: string;

      minSampleSize?: number;

      operator?: 'GT' | 'GTE' | 'LT' | 'LTE';

      resolveWhen?: 'CHECKS_PASS' | 'NO_FAILURES_FOR';

      scope?: 'ALL' | 'LIVE' | 'SIMULATED';

      thresholdValue?: number;

      windowMinutes?: number;
    }

    export namespace AlertThresholdTrigger {
      export interface Filter {
        conditions: Array<Filter.UnionMember0 | Filter.UnionMember1>;
      }

      export namespace Filter {
        export interface UnionMember0 {
          key: string;

          type:
            | 'AGENT'
            | 'CALL_SOURCE'
            | 'CALL_PROPERTY'
            | 'INTEGRATION'
            | 'CALL_DIRECTION'
            | 'CALL_ENDED_STATUS';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'GREATER_THAN'
            | 'LESS_THAN'
            | 'GREATER_THAN_OR_EQUALS'
            | 'LESS_THAN_OR_EQUALS';

          value?: string;
        }

        export interface UnionMember1 {
          operator: 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS';

          type: 'CALL_DURATION';

          value: string;
        }
      }
    }

    export interface AlertEventTrigger {
      events: Array<
        | 'CALL_ANALYSIS_COMPLETED'
        | 'CALL_ANALYSIS_FAILED'
        | 'CALL_ANALYSIS_CANCELLED'
        | 'SIMULATION_RUN_PLAN_JOB_STARTED'
        | 'SIMULATION_RUN_PLAN_JOB_COMPLETED'
        | 'SIMULATION_RUN_PLAN_JOB_FAILED'
        | 'SIMULATION_RUN_PLAN_JOB_CANCELLED'
        | 'SIMULATION_JOB_STARTED'
        | 'SIMULATION_JOB_COMPLETED'
        | 'SIMULATION_JOB_FAILED'
        | 'SIMULATION_JOB_CANCELLED'
        | 'METRIC_COLLECTION_JOB_COMPLETED'
        | 'METRIC_COLLECTION_JOB_FAILED'
        | 'CHAT_ANALYSIS_COMPLETED'
        | 'CHAT_ANALYSIS_FAILED'
        | 'ISSUE_OPENED'
        | 'ISSUE_RESOLVED'
        | 'SIMULATION_RESOURCE_GENERATION_COMPLETED'
        | 'SIMULATION_RESOURCE_GENERATION_FAILED'
      >;

      type: 'event';
    }

    export interface AlertSimulationTrigger {
      conditions: Array<'SUCCESS' | 'FAILURE' | 'THRESHOLD_FAILED'>;

      type: 'simulation';

      deliveryFormat?: 'MESSAGE' | 'PDF';

      plan?: string;
    }

    export interface Actions {
      slack?: Array<Actions.Slack>;

      webhooks?: Array<string>;
    }

    export namespace Actions {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }
  }

  export interface ToolConfig {
    kind: 'tool';

    name: string;

    agent?: string;

    changesData?: boolean;

    description?: string | null;

    expectedResult?: string | null;

    handler?:
      | ToolConfig.UnionMember0
      | ToolConfig.UnionMember1
      | ToolConfig.UnionMember2
      | ToolConfig.ToolDeviceHandler;

    /**
     * What the tool does in tests: `REAL` really calls it, `MOCK` never does and gives
     * its mock answers, or "Done." without one that fits. `null` takes the choice
     * back. A new tool that changes data starts as `MOCK` when this is left out.
     */
    inTests?: 'REAL' | 'MOCK' | null;

    invocationCriteria?: string | null;

    messages?: ToolConfig.Messages;

    mockAnswers?: Array<ToolConfig.MockAnswer>;

    parameters?: { [key: string]: 'string' | 'number' | 'boolean' };

    responseFields?: Array<string>;
  }

  export namespace ToolConfig {
    export interface UnionMember0 {
      type: 'http';

      url: string;

      body?: string;

      headers?: { [key: string]: string };

      method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

      timeoutMs?: number;
    }

    export interface UnionMember1 {
      appointmentTypes: Array<UnionMember1.AppointmentType>;

      calendarConnection: string;

      operation: 'CHECK_AVAILABILITY' | 'BOOK' | 'LOOKUP_BOOKING' | 'RESCHEDULE' | 'CANCEL' | 'LIST_BOOKINGS';

      type: 'calendar';

      simulate?: boolean | null;
    }

    export namespace UnionMember1 {
      export interface AppointmentType {
        name: string;

        calendarTarget?: string | null;

        durationMinutes?: number | null;

        eventTypeId?: number | null;

        eventTypeUri?: string | null;

        goHighLevelCalendar?: string | null;

        whenToUse?: string | null;
      }
    }

    export interface UnionMember2 {
      type: 'transfer';

      briefing?: UnionMember2.UnionMember0 | UnionMember2.UnionMember1;

      extension?: string;

      headers?: { [key: string]: string };

      lookup?: UnionMember2.Lookup;

      to?: string;
    }

    export namespace UnionMember2 {
      export interface UnionMember0 {
        text: string;

        type: 'text';
      }

      export interface UnionMember1 {
        type: 'summary';
      }

      export interface Lookup {
        url: string;

        body?: string;

        headers?: { [key: string]: string };

        method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

        timeoutMs?: number;
      }
    }

    export interface ToolDeviceHandler {
      type: 'device';

      timeoutMs?: number;
    }

    export interface Messages {
      before?: string;

      failure?: string;

      slow?: string;
    }

    /**
     * One mock answer of a tool. `argumentMatch` lists the arguments it is for, by
     * name, and without it the answer is for every call. `outcome` is what the tool
     * does: `ANSWERS` (the default) gives `response`, `FAILS` says that it failed,
     * with `message`, `NO_ANSWER` says nothing until its time is up, and
     * `NOT_CONNECTED` cannot be reached. `responses` are given one after the other,
     * then `response`. `response` and `responses` go only with `ANSWERS`, and
     * `message` only with `FAILS`.
     */
    export interface MockAnswer {
      argumentMatch?: { [key: string]: string | number | boolean | null };

      message?: string;

      outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

      response?: unknown;

      responses?: Array<unknown>;
    }
  }

  export interface DashboardConfig {
    kind: 'dashboard';

    name: string;

    description?: string;

    displayName?: string;

    filters?: Array<DashboardConfig.Filter>;

    isDefault?: boolean;

    timeRange?:
      | DashboardConfig.UnionMember0
      | DashboardConfig.UnionMember1
      | DashboardConfig.UnionMember2
      | DashboardConfig.UnionMember3;

    widgets?: Array<DashboardConfig.Widget>;
  }

  export namespace DashboardConfig {
    export interface Filter {
      type:
        | 'METRIC_PROPERTY'
        | 'CALL_PROPERTY'
        | 'AGENT_PROPERTY'
        | 'CALL_ID'
        | 'MODALITY'
        | 'DATASET'
        | 'METRIC_VALUE';

      operator?:
        | 'EQUALS'
        | 'NOT_EQUALS'
        | 'GREATER_THAN'
        | 'GREATER_THAN_OR_EQUAL_TO'
        | 'LESS_THAN'
        | 'LESS_THAN_OR_EQUAL_TO'
        | 'CONTAINS'
        | 'STARTS_WITH'
        | 'IS_SET'
        | 'IS_NOT_SET';

      property?: string;

      value?: string | number | boolean;
    }

    export interface UnionMember0 {
      type: 'LAST';

      unit: 'DAYS' | 'WEEKS' | 'MONTHS';

      value: number;
    }

    export interface UnionMember1 {
      period:
        | 'TODAY'
        | 'YESTERDAY'
        | 'THIS_WEEK'
        | 'LAST_WEEK'
        | 'THIS_MONTH'
        | 'LAST_MONTH'
        | 'THIS_YEAR'
        | 'LAST_YEAR';

      type: 'CALENDAR_ALIGNED';
    }

    export interface UnionMember2 {
      from: string;

      to: string;

      type: 'FIXED';
    }

    export interface UnionMember3 {
      from: string;

      type: 'SINCE';
    }

    export interface Widget {
      measures: Array<Widget.Measure>;

      name: string;

      comparisonGroups?: Array<Widget.ComparisonGroup>;

      comparisonMode?: 'NONE' | 'PREVIOUS_PERIOD';

      description?: string;

      display?: 'LINE' | 'NUMBER' | 'RADAR' | 'STACKED_BAR' | 'TABLE';

      filters?: Array<Widget.Filter>;

      interval?: 'HOUR' | 'DAY' | 'WEEK' | 'MONTH';

      size?: 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE';
    }

    export namespace Widget {
      export interface Measure {
        aggregation?: 'COUNT' | 'AVG' | 'MIN' | 'MAX' | 'SUM' | 'MEDIAN' | 'PERCENTILE' | 'PASS_RATE';

        breakdown?: Measure.Breakdown;

        color?:
          | 'GREEN'
          | 'RED'
          | 'ORANGE'
          | 'PURPLE'
          | 'GREY'
          | 'BLUE'
          | 'PEACH'
          | 'TEAL'
          | 'INDIGO'
          | 'AMBER'
          | 'ROSE'
          | 'CYAN';

        distinctBy?: 'NONE' | 'CALL';

        filters?: Array<Measure.Filter>;

        isBaseline?: boolean;

        metric?: string;

        nestedAggregation?: 'COUNT' | 'AVG' | 'MIN' | 'MAX' | 'SUM' | 'MEDIAN' | 'PERCENTILE' | 'PASS_RATE';

        nestedAggregationPercentile?: number;

        passOperator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO'
          | 'CONTAINS'
          | 'STARTS_WITH';

        passValue?: string | number | boolean;

        percentile?: number;

        type?: 'METRIC' | 'CONVERSATION' | 'UPTIME';
      }

      export namespace Measure {
        export interface Breakdown {
          type: 'METRIC_PROPERTY' | 'CALL_PROPERTY' | 'AGENT_PROPERTY' | 'DATASET';

          property?: string;
        }

        export interface Filter {
          type:
            | 'METRIC_PROPERTY'
            | 'CALL_PROPERTY'
            | 'AGENT_PROPERTY'
            | 'CALL_ID'
            | 'MODALITY'
            | 'DATASET'
            | 'METRIC_VALUE';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'GREATER_THAN'
            | 'GREATER_THAN_OR_EQUAL_TO'
            | 'LESS_THAN'
            | 'LESS_THAN_OR_EQUAL_TO'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'IS_SET'
            | 'IS_NOT_SET';

          property?: string;

          value?: string | number | boolean;
        }
      }

      export interface ComparisonGroup {
        filters: Array<ComparisonGroup.Filter>;

        name: string;

        color?:
          | 'GREEN'
          | 'RED'
          | 'ORANGE'
          | 'PURPLE'
          | 'GREY'
          | 'BLUE'
          | 'PEACH'
          | 'TEAL'
          | 'INDIGO'
          | 'AMBER'
          | 'ROSE'
          | 'CYAN';
      }

      export namespace ComparisonGroup {
        export interface Filter {
          type:
            | 'METRIC_PROPERTY'
            | 'CALL_PROPERTY'
            | 'AGENT_PROPERTY'
            | 'CALL_ID'
            | 'MODALITY'
            | 'DATASET'
            | 'METRIC_VALUE';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'GREATER_THAN'
            | 'GREATER_THAN_OR_EQUAL_TO'
            | 'LESS_THAN'
            | 'LESS_THAN_OR_EQUAL_TO'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'IS_SET'
            | 'IS_NOT_SET';

          property?: string;

          value?: string | number | boolean;
        }
      }

      export interface Filter {
        type:
          | 'METRIC_PROPERTY'
          | 'CALL_PROPERTY'
          | 'AGENT_PROPERTY'
          | 'CALL_ID'
          | 'MODALITY'
          | 'DATASET'
          | 'METRIC_VALUE';

        operator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO'
          | 'CONTAINS'
          | 'STARTS_WITH'
          | 'IS_SET'
          | 'IS_NOT_SET';

        property?: string;

        value?: string | number | boolean;
      }
    }
  }

  export interface LiveReportConfig {
    kind: 'liveReport';

    name: string;

    agent?: string;

    cadence?: 'DAILY' | 'WEEKLY' | 'MONTHLY';

    dashboard?: string;

    deliveryHour?: number;

    description?: string;

    displayName?: string;

    enabled?: boolean;

    filters?: Array<LiveReportConfig.Filter>;

    includeTranscriptExcerpts?: boolean;

    notify?: LiveReportConfig.Notify;

    targets?: Array<LiveReportConfig.Target>;

    timezone?: string;
  }

  export namespace LiveReportConfig {
    export interface Filter {
      type: 'CALL_PROPERTY' | 'MODALITY' | 'DATASET' | 'METRIC_VALUE';

      operator?:
        | 'EQUALS'
        | 'NOT_EQUALS'
        | 'GREATER_THAN'
        | 'GREATER_THAN_OR_EQUAL_TO'
        | 'LESS_THAN'
        | 'LESS_THAN_OR_EQUAL_TO'
        | 'CONTAINS'
        | 'STARTS_WITH'
        | 'IS_SET'
        | 'IS_NOT_SET';

      property?: string;

      value?: string | number | boolean;
    }

    export interface Notify {
      email?: boolean | Array<string>;

      slack?: Array<Notify.Slack>;
    }

    export namespace Notify {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface Target {
      metric: string;

      value: number;

      aggregation?: 'PASS_RATE' | 'AVG' | 'MEDIAN' | 'PERCENTILE' | 'MIN' | 'MAX';

      comparator?: 'AT_LEAST' | 'AT_MOST';

      label?: string;

      passOperator?:
        | 'EQUALS'
        | 'NOT_EQUALS'
        | 'GREATER_THAN'
        | 'GREATER_THAN_OR_EQUAL_TO'
        | 'LESS_THAN'
        | 'LESS_THAN_OR_EQUAL_TO';

      passValue?: string | number | boolean;

      percentile?: number;
    }
  }

  export interface PronunciationListConfig {
    kind: 'pronunciationList';

    language: string;

    name: string;

    description?: string;

    displayName?: string;

    entries?: Array<string | PronunciationListConfig.UnionMember1>;
  }

  export namespace PronunciationListConfig {
    export interface UnionMember1 {
      word: string;

      pronunciations?: Array<UnionMember1.Pronunciation>;
    }

    export namespace UnionMember1 {
      export interface Pronunciation {
        ipa: string;
      }
    }
  }

  export interface KnowledgeBaseConfig {
    kind: 'knowledgeBase';

    name: string;

    content?: string;

    description?: string;

    displayName?: string;

    url?: string;
  }

  export interface ProjectConfig {
    kind: 'project';

    name: string;

    category?:
      | 'HEALTHCARE'
      | 'FINANCIAL'
      | 'RETAIL'
      | 'HOSPITALITY'
      | 'AUTOMOTIVE'
      | 'GOVERNMENT'
      | 'EDUCATION'
      | 'REAL_ESTATE'
      | 'OTHER';

    dataStorageRegion?: 'US_EAST_1' | 'EU_WEST_1';

    description?: string;

    displayName?: string;

    issueSensitivity?: 'LOW' | 'NORMAL' | 'HIGH';

    members?: Array<ProjectConfig.Member>;

    resources?: Array<
      | ProjectConfig.AgentConfig
      | ProjectConfig.HTTPRequestDefinitionConfig
      | ProjectConfig.PersonaConfig
      | ProjectConfig.ImprovFlowConfig
      | ProjectConfig.ScriptedFlowConfig
      | ProjectConfig.CollectorConfig
      | ProjectConfig.MetricConfig
      | ProjectConfig.APICheckMetricConfig
      | ProjectConfig.ThresholdMetricConfig
      | ProjectConfig.SimulationPlanConfig
      | ProjectConfig.QaSimulationPlanConfig
      | ProjectConfig.SimulationGroupConfig
      | ProjectConfig.AlertConfig
      | ProjectConfig.ToolConfig
      | ProjectConfig.DashboardConfig
      | ProjectConfig.LiveReportConfig
      | ProjectConfig.PronunciationListConfig
      | ProjectConfig.KnowledgeBaseConfig
    >;
  }

  export namespace ProjectConfig {
    export interface Member {
      email: string;

      role: 'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER';
    }

    export interface AgentConfig {
      kind: 'agent';

      name: string;

      autoimprove?: AgentConfig.Autoimprove;

      customId?: string | null;

      description?: string | null;

      /**
       * What the device the agent runs on brings to a call: its tools, and what it says
       * about where it is. Tests use it when the agent's `deviceToolSource` is `DEVICE`,
       * and always mock its tools.
       */
      deviceTools?: AgentConfig.DeviceTools | null;

      displayName?: string;

      endpoints?: Array<AgentConfig.Endpoint>;

      greeting?: string;

      jobDescription?: string;

      knowledgeBases?: Array<string>;

      language?: string;

      llm?: AgentConfig.Llm;

      modalities?: Array<'voice' | 'chat' | 'call'>;

      prompt?: string | null;

      provider?:
        | 'roark'
        | 'custom'
        | 'vapi'
        | 'retell'
        | 'elevenlabs'
        | 'livekit'
        | 'livekit-self-hosted'
        | 'leaping'
        | 'bland'
        | 'api'
        | 'kore'
        | 'google-ces'
        | 'pipecat-cloud'
        | 'pipecat-self-hosted';

      setUpMetrics?: boolean;

      setUpTests?: boolean;

      settings?: AgentConfig.Settings;

      stt?: AgentConfig.Stt;

      tools?: Array<string>;

      tts?: AgentConfig.Tts;

      voice?: string;
    }

    export namespace AgentConfig {
      export interface Autoimprove {
        autopilot?: 'PREPARE' | 'OFF';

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
       * What the device the agent runs on brings to a call: its tools, and what it says
       * about where it is. Tests use it when the agent's `deviceToolSource` is `DEVICE`,
       * and always mock its tools.
       */
      export interface DeviceTools {
        /**
         * The tools of the device, at most 64, and 64 KB as JSON without their answers.
         */
        tools: Array<DeviceTools.Tool>;

        /**
         * A name for the device, shown where a test used it.
         */
        name?: string;

        /**
         * What a device would tell the agent about where it is, at most 8192 bytes.
         */
        place?: string;

        /**
         * The IANA timezone of the place. The agent is told the current time there when a
         * test starts.
         */
        timezone?: string;
      }

      export namespace DeviceTools {
        /**
         * One tool the device brings, as the device sends it, and with `answers` what it
         * answers in tests. No test reaches a real device. Left out, `answers` stay as
         * they are.
         */
        export interface Tool {
          description: string;

          name: string;

          answers?: Array<Tool.Answer>;

          changesData?: boolean;

          parameters?: Tool.Parameters;

          timeoutMs?: number;
        }

        export namespace Tool {
          /**
           * One mock answer of a tool. `argumentMatch` lists the arguments it is for, by
           * name, and without it the answer is for every call. `outcome` is what the tool
           * does: `ANSWERS` (the default) gives `response`, `FAILS` says that it failed,
           * with `message`, `NO_ANSWER` says nothing until its time is up, and
           * `NOT_CONNECTED` cannot be reached. `responses` are given one after the other,
           * then `response`. `response` and `responses` go only with `ANSWERS`, and
           * `message` only with `FAILS`.
           */
          export interface Answer {
            argumentMatch?: { [key: string]: string | number | boolean | null };

            message?: string;

            outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

            response?: unknown;

            responses?: Array<unknown>;
          }

          export interface Parameters {
            type: 'object';

            $defs?: { [key: string]: { [key: string]: unknown } };

            definitions?: { [key: string]: { [key: string]: unknown } };

            properties?: { [key: string]: { [key: string]: unknown } };

            required?: Array<string>;
          }
        }
      }

      export interface Endpoint {
        direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

        environment?: string;

        outboundDialHttpRequestDefinition?: string;

        outboundDialType?: 'NONE' | 'HTTP_REQUEST';

        type?: 'PHONE' | 'WEBSOCKET';

        value?: string;
      }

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
      }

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

        knowledgeBases?: Array<string>;

        language?: string | null;

        modalities?: Array<'voice' | 'chat' | 'call'>;

        subAgents?: Array<Settings.SubAgent>;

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
        export interface SubAgent {
          key: string;

          handoffs?: Array<SubAgent.Handoff>;

          isInitial?: boolean;

          modelConfigs?: Array<SubAgent.UnionMember0 | SubAgent.UnionMember1>;

          name?: string | null;

          systemPrompt?: string | null;

          tools?: Array<string>;
        }

        export namespace SubAgent {
          export interface Handoff {
            description: string;

            to: string;

            history?: 'SHARED' | 'NONE';

            note?: string | null;

            once?: boolean;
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
        }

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
      }

      export interface Tts {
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

        model?: string;
      }
    }

    export interface HTTPRequestDefinitionConfig {
      kind: 'httpRequestDefinition';

      name: string;

      url: string;

      body?: string;

      description?: string | null;

      headers?: { [key: string]: string };

      maxAttempts?: number;

      method?: 'POST' | 'PUT' | 'PATCH' | 'GET';

      timeoutMs?: number;
    }

    export interface PersonaConfig {
      accent:
        | 'US'
        | 'US_X_SOUTH'
        | 'GB'
        | 'ES'
        | 'DE'
        | 'IN'
        | 'FR'
        | 'NL'
        | 'SA'
        | 'GR'
        | 'AU'
        | 'IT'
        | 'ID'
        | 'TH'
        | 'JP'
        | 'NZ'
        | 'PH'
        | 'SG'
        | 'MY'
        | 'HK'
        | 'TR'
        | 'PT'
        | 'IL'
        | 'VN';

      gender: 'MALE' | 'FEMALE';

      kind: 'persona';

      language:
        | 'EN'
        | 'ES'
        | 'DE'
        | 'HI'
        | 'FR'
        | 'NL'
        | 'AR'
        | 'EL'
        | 'IT'
        | 'ID'
        | 'TH'
        | 'JA'
        | 'TL'
        | 'MS'
        | 'ZH'
        | 'TR'
        | 'PT'
        | 'HE'
        | 'GU'
        | 'MR'
        | 'TA'
        | 'TE'
        | 'VI';

      name: string;

      age?: 'CHILD' | 'TEENAGER' | 'ADULT' | 'ELDERLY';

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
        | 'TRAIN';

      backstoryPrompt?: string | null;

      baseEmotion?:
        | 'NEUTRAL'
        | 'CHEERFUL'
        | 'CONFUSED'
        | 'FRUSTRATED'
        | 'SKEPTICAL'
        | 'RUSHED'
        | 'DISTRACTED'
        | 'ANGRY'
        | 'ANXIOUS'
        | 'SAD';

      confirmationStyle?: 'EXPLICIT' | 'VAGUE';

      description?: string | null;

      displayName?: string;

      hasDisfluencies?: boolean;

      idleMessageMaxSpokenCount?: number;

      idleMessageResetCountOnUserSpeechEnabled?: boolean;

      idleMessages?: Array<string> | null;

      idleTimeoutSeconds?: number;

      intentClarity?: 'CLEAR' | 'INDIRECT' | 'VAGUE';

      interruption?: 'OFF' | 'BACKCHANNEL' | 'OCCASIONAL' | 'HEAVY';

      memoryReliability?: 'HIGH' | 'LOW';

      properties?: { [key: string]: unknown };

      responseTiming?: 'RELAXED' | 'NORMAL' | 'QUICK' | 'BARGE_IN';

      secondaryLanguage?: 'EN';

      speechClarity?: 'CLEAR' | 'VAGUE' | 'RAMBLING';

      speechPace?: 'SUPER_SLOW' | 'SLOW' | 'NORMAL' | 'FAST' | 'SUPER_FAST';

      understoodLanguages?: Array<
        | 'EN'
        | 'ES'
        | 'DE'
        | 'HI'
        | 'FR'
        | 'NL'
        | 'AR'
        | 'EL'
        | 'IT'
        | 'ID'
        | 'TH'
        | 'JA'
        | 'TL'
        | 'MS'
        | 'ZH'
        | 'TR'
        | 'PT'
        | 'HE'
        | 'GU'
        | 'MR'
        | 'TA'
        | 'TE'
        | 'VI'
      >;
    }

    export interface ImprovFlowConfig {
      agents: Array<string>;

      happyPath: ImprovFlowConfig.HappyPath;

      kind: 'flow';

      name: string;

      type: 'improv';

      description?: string | null;

      edgeCases?: Array<ImprovFlowConfig.EdgeCase>;

      expectations?: Array<string>;

      folder?: string;

      mockAnswers?: Array<ImprovFlowConfig.MockAnswer>;

      title?: string;
    }

    export namespace ImprovFlowConfig {
      export interface HappyPath {
        environment: string;

        persona: string;

        expectations?: Array<string>;

        holdInstructions?: string;

        holdMaxSeconds?: number;

        holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER';

        openingLine?: string;

        prompt?: string;

        title?: string;
      }

      export interface EdgeCase {
        name: string;

        environment?: string;

        expectations?: Array<string>;

        holdInstructions?: string;

        holdMaxSeconds?: number;

        holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER';

        includeFlowExpectations?: boolean;

        mockAnswers?: Array<EdgeCase.MockAnswer>;

        openingLine?: string;

        persona?: string;

        prompt?: string;

        title?: string;
      }

      export namespace EdgeCase {
        /**
         * One mock answer of a tool in one flow or edge case, naming its `toolName`.
         * `argumentMatch` lists the arguments it is for, by name, and without it the
         * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
         * default) gives `response`, `FAILS` says that it failed, with `message`,
         * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
         * reached. `responses` are given one after the other, then `response`. `response`
         * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
         */
        export interface MockAnswer {
          toolName: string;

          argumentMatch?: { [key: string]: string | number | boolean | null };

          message?: string;

          outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

          response?: unknown;

          responses?: Array<unknown>;
        }
      }

      /**
       * One mock answer of a tool in one flow or edge case, naming its `toolName`.
       * `argumentMatch` lists the arguments it is for, by name, and without it the
       * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
       * default) gives `response`, `FAILS` says that it failed, with `message`,
       * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
       * reached. `responses` are given one after the other, then `response`. `response`
       * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
       */
      export interface MockAnswer {
        toolName: string;

        argumentMatch?: { [key: string]: string | number | boolean | null };

        message?: string;

        outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

        response?: unknown;

        responses?: Array<unknown>;
      }
    }

    export interface ScriptedFlowConfig {
      graph: Array<ConfigAPI.ConfigFlowStep>;

      kind: 'flow';

      name: string;

      type: 'scripted';

      adherence?: 'LOOSE' | 'STRICT';

      agents?: Array<string>;

      branchingMode?: 'DETERMINISTIC' | 'ADAPTIVE';

      description?: string | null;

      environment?: string;

      expectations?: Array<string>;

      folder?: string;

      mockAnswers?: Array<ScriptedFlowConfig.MockAnswer>;

      offScript?: ScriptedFlowConfig.OffScript;

      persona?: string;

      title?: string;
    }

    export namespace ScriptedFlowConfig {
      /**
       * One mock answer of a tool in one flow or edge case, naming its `toolName`.
       * `argumentMatch` lists the arguments it is for, by name, and without it the
       * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
       * default) gives `response`, `FAILS` says that it failed, with `message`,
       * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
       * reached. `responses` are given one after the other, then `response`. `response`
       * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
       */
      export interface MockAnswer {
        toolName: string;

        argumentMatch?: { [key: string]: string | number | boolean | null };

        message?: string;

        outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

        response?: unknown;

        responses?: Array<unknown>;
      }

      export interface OffScript {
        maxAttempts?: number;

        reaction?: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

        sayLine?: string;

        then?: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

        waitSeconds?: number;
      }
    }

    export interface CollectorConfig {
      kind: 'collector';

      metrics: Array<string | CollectorConfig.CollectorMetricConfig>;

      modality: 'voice' | 'chat' | 'call';

      name: string;

      displayName?: string;

      filters?: Array<CollectorConfig.Filter>;

      status?: 'ACTIVE' | 'INACTIVE';
    }

    export namespace CollectorConfig {
      export interface CollectorMetricConfig {
        metric: string;

        excludedPhrases?: Array<string>;

        pronunciation?: CollectorMetricConfig.Pronunciation;

        screeningBrief?: string;

        verifiedProperties?: Array<string>;

        voicemailScript?: string;
      }

      export namespace CollectorMetricConfig {
        export interface Pronunciation {
          list: string;

          strictness?: 'STRICT' | 'NORMAL' | 'LENIENT';
        }
      }

      export interface Filter {
        conditions: Array<Filter.UnionMember0 | Filter.UnionMember1>;
      }

      export namespace Filter {
        export interface UnionMember0 {
          key: string;

          type:
            | 'AGENT'
            | 'CALL_SOURCE'
            | 'CALL_PROPERTY'
            | 'INTEGRATION'
            | 'CALL_DIRECTION'
            | 'CALL_ENDED_STATUS';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'GREATER_THAN'
            | 'LESS_THAN'
            | 'GREATER_THAN_OR_EQUALS'
            | 'LESS_THAN_OR_EQUALS';

          value?: string;
        }

        export interface UnionMember1 {
          operator: 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS';

          type: 'CALL_DURATION';

          value: string;
        }
      }
    }

    export interface MetricConfig {
      kind: 'metric';

      name: string;

      prompt: string;

      type: 'BOOLEAN' | 'SCALE' | 'NUMERIC' | 'TEXT' | 'CLASSIFICATION';

      applicabilityCondition?: string;

      calculationType?: 'LLM_JUDGE';

      contexts?: Array<'CALL' | 'SEGMENT' | 'TURN'>;

      displayName?: string;

      falseLabel?: string;

      gradesShortCalls?: boolean;

      maxSelections?: number;

      options?: Array<MetricConfig.Option>;

      participantRole?: 'AGENT' | 'CUSTOMER';

      scaleLabels?: Array<MetricConfig.ScaleLabel>;

      scaleMax?: number;

      scaleMin?: number;

      scope?: 'GLOBAL' | 'PER_PARTICIPANT';

      trueLabel?: string;
    }

    export namespace MetricConfig {
      export interface Option {
        displayOrder: number;

        label: string;

        description?: string;
      }

      export interface ScaleLabel {
        displayOrder: number;

        label: string;

        rangeMax: number;

        rangeMin: number;

        colorHex?: string;

        description?: string;
      }
    }

    export interface APICheckMetricConfig {
      calculationType: 'HTTP_REQUEST';

      httpRequest: APICheckMetricConfig.HTTPRequest;

      kind: 'metric';

      name: string;

      displayName?: string;

      falseLabel?: string;

      gradesShortCalls?: boolean;

      trueLabel?: string;
    }

    export namespace APICheckMetricConfig {
      export interface HTTPRequest {
        url: string;

        body?: string;

        headers?: { [key: string]: string };

        maxAttempts?: number;

        method?: 'GET' | 'POST';

        timeoutMs?: number;
      }
    }

    export interface ThresholdMetricConfig {
      calculationType: 'THRESHOLD';

      kind: 'metric';

      name: string;

      operator:
        | 'GREATER_THAN'
        | 'GREATER_THAN_OR_EQUALS'
        | 'LESS_THAN'
        | 'LESS_THAN_OR_EQUALS'
        | 'EQUALS'
        | 'NOT_EQUALS';

      sourceMetric: string;

      value: string | number | boolean;

      aggregationMode?: 'EACH' | 'COUNT' | 'AVERAGE' | 'MIN' | 'MAX' | 'MEDIAN' | 'P95' | 'P99' | 'SUM';

      countThreshold?: number;

      falseLabel?: string;

      opensIssues?: boolean;

      sourceParticipantRole?: 'AGENT' | 'CUSTOMER';

      sourceVariant?: string;

      trueLabel?: string;
    }

    export interface SimulationPlanConfig {
      agentEndpoints: Array<SimulationPlanConfig.AgentEndpoint>;

      direction: 'INBOUND' | 'OUTBOUND';

      kind: 'simulationPlan';

      maxDurationSeconds: number;

      metrics: Array<string | SimulationPlanConfig.SimulationPlanMetricConfig>;

      name: string;

      callsPerSecond?: number | null;

      description?: string | null;

      endCallPhrases?: Array<string>;

      endCallReasons?: Array<string>;

      enrichWithLiveConversation?: boolean;

      executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

      flowSequences?: Array<SimulationPlanConfig.FlowSequence>;

      flows?: Array<SimulationPlanConfig.Flow>;

      includeAutomaticMetrics?: boolean;

      includeFlowMetrics?: boolean;

      iterations?: number;

      maxConcurrentJobs?: number;

      maxInvalidatedRetries?: number;

      maxNoResponseRetries?: number;

      noResponseRetryBackoffSeconds?: number;

      notify?: SimulationPlanConfig.Notify;

      rampUpSeconds?: number | null;

      schedule?:
        | SimulationPlanConfig.UnionMember0
        | SimulationPlanConfig.UnionMember1
        | SimulationPlanConfig.UnionMember2
        | SimulationPlanConfig.UnionMember3
        | SimulationPlanConfig.UnionMember4
        | SimulationPlanConfig.UnionMember5;

      silenceTimeoutSeconds?: number;

      template?: 'manual';
    }

    export namespace SimulationPlanConfig {
      export interface AgentEndpoint {
        agent: string;

        direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

        environment?: string;

        value?: string;
      }

      export interface SimulationPlanMetricConfig {
        metric: string;

        minPassRate?: number;

        pronunciation?: SimulationPlanMetricConfig.Pronunciation;
      }

      export namespace SimulationPlanMetricConfig {
        export interface Pronunciation {
          list: string;

          strictness?: 'STRICT' | 'NORMAL' | 'LENIENT';
        }
      }

      export interface FlowSequence {
        name: string;

        steps: Array<FlowSequence.Step>;

        customers?: Array<FlowSequence.Customer>;

        iterations?: number;

        onStepFailure?: 'stop' | 'continue';

        waitBetweenStepsSeconds?: number;
      }

      export namespace FlowSequence {
        export interface Step {
          edgeCase?: string;

          flow?: string;

          system?: string;

          variables?: { [key: string]: string };
        }

        export interface Customer {
          persona: string;

          label?: string;

          variables?: { [key: string]: string };
        }
      }

      export interface Flow {
        edgeCases?: Array<string>;

        environmentOverride?: string;

        flow?: string;

        happyPath?: boolean;

        personaOverride?: string;

        system?: string;
      }

      export interface Notify {
        email?: boolean | Array<string>;

        slack?: Array<Notify.Slack>;
      }

      export namespace Notify {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface UnionMember0 {
        type: 'hourly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        minute?: number;

        timezone?: string;
      }

      export interface UnionMember1 {
        everyMinutes: number;

        type: 'interval';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember2 {
        time: string;

        type: 'daily';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember3 {
        days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

        time: string;

        type: 'weekly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember4 {
        dayOfMonth: number;

        time: string;

        type: 'monthly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember5 {
        at: string;

        type: 'once';

        enabled?: boolean;

        timezone?: string;
      }
    }

    export interface QaSimulationPlanConfig {
      agentEndpoints: Array<QaSimulationPlanConfig.AgentEndpoint>;

      direction: 'INBOUND' | 'OUTBOUND';

      environment: string;

      kind: 'simulationPlan';

      maxDurationSeconds: number;

      name: string;

      persona: string;

      questions: Array<QaSimulationPlanConfig.Question>;

      template: 'question-answer-check';

      callsPerSecond?: number | null;

      description?: string | null;

      endCallPhrases?: Array<string>;

      endCallReasons?: Array<string>;

      enrichWithLiveConversation?: boolean;

      executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

      gradeWithKnowledgeBase?: boolean;

      includeAutomaticMetrics?: boolean;

      includeFlowMetrics?: boolean;

      iterations?: number;

      maxConcurrentJobs?: number;

      maxInvalidatedRetries?: number;

      maxNoResponseRetries?: number;

      metrics?: Array<string>;

      noResponseRetryBackoffSeconds?: number;

      notify?: QaSimulationPlanConfig.Notify;

      rampUpSeconds?: number | null;

      schedule?:
        | QaSimulationPlanConfig.UnionMember0
        | QaSimulationPlanConfig.UnionMember1
        | QaSimulationPlanConfig.UnionMember2
        | QaSimulationPlanConfig.UnionMember3
        | QaSimulationPlanConfig.UnionMember4
        | QaSimulationPlanConfig.UnionMember5;

      silenceTimeoutSeconds?: number;
    }

    export namespace QaSimulationPlanConfig {
      export interface AgentEndpoint {
        agent: string;

        direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

        environment?: string;

        value?: string;
      }

      export interface Question {
        ask: string;

        expect?: string;

        name?: string;
      }

      export interface Notify {
        email?: boolean | Array<string>;

        slack?: Array<Notify.Slack>;
      }

      export namespace Notify {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface UnionMember0 {
        type: 'hourly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        minute?: number;

        timezone?: string;
      }

      export interface UnionMember1 {
        everyMinutes: number;

        type: 'interval';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember2 {
        time: string;

        type: 'daily';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember3 {
        days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

        time: string;

        type: 'weekly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember4 {
        dayOfMonth: number;

        time: string;

        type: 'monthly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember5 {
        at: string;

        type: 'once';

        enabled?: boolean;

        timezone?: string;
      }
    }

    export interface SimulationGroupConfig {
      kind: 'simulationGroup';

      name: string;

      plans: Array<string>;

      description?: string | null;

      notify?: SimulationGroupConfig.Notify;

      schedule?:
        | SimulationGroupConfig.UnionMember0
        | SimulationGroupConfig.UnionMember1
        | SimulationGroupConfig.UnionMember2
        | SimulationGroupConfig.UnionMember3
        | SimulationGroupConfig.UnionMember4
        | SimulationGroupConfig.UnionMember5;
    }

    export namespace SimulationGroupConfig {
      export interface Notify {
        email?: boolean | Array<string>;

        slack?: Array<Notify.Slack>;
      }

      export namespace Notify {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface UnionMember0 {
        type: 'hourly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        minute?: number;

        timezone?: string;
      }

      export interface UnionMember1 {
        everyMinutes: number;

        type: 'interval';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember2 {
        time: string;

        type: 'daily';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember3 {
        days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

        time: string;

        type: 'weekly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember4 {
        dayOfMonth: number;

        time: string;

        type: 'monthly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember5 {
        at: string;

        type: 'once';

        enabled?: boolean;

        timezone?: string;
      }
    }

    export interface AlertConfig {
      kind: 'alert';

      name: string;

      trigger:
        | AlertConfig.AlertThresholdTrigger
        | AlertConfig.AlertEventTrigger
        | AlertConfig.AlertSimulationTrigger;

      actions?: AlertConfig.Actions;

      displayName?: string;

      enabled?: boolean;
    }

    export namespace AlertConfig {
      export interface AlertThresholdTrigger {
        metric: string;

        type: 'threshold';

        aggregation?: 'COUNT' | 'RATE_PER_MINUTE' | 'MEAN' | 'SUM';

        consecutiveOpen?: number;

        consecutiveResolve?: number;

        evaluation?: 'WINDOW' | 'EACH_CALL';

        filters?: Array<AlertThresholdTrigger.Filter>;

        grouping?: 'NONE' | 'BY_AGENT';

        metricVariant?: string;

        minSampleSize?: number;

        operator?: 'GT' | 'GTE' | 'LT' | 'LTE';

        resolveWhen?: 'CHECKS_PASS' | 'NO_FAILURES_FOR';

        scope?: 'ALL' | 'LIVE' | 'SIMULATED';

        thresholdValue?: number;

        windowMinutes?: number;
      }

      export namespace AlertThresholdTrigger {
        export interface Filter {
          conditions: Array<Filter.UnionMember0 | Filter.UnionMember1>;
        }

        export namespace Filter {
          export interface UnionMember0 {
            key: string;

            type:
              | 'AGENT'
              | 'CALL_SOURCE'
              | 'CALL_PROPERTY'
              | 'INTEGRATION'
              | 'CALL_DIRECTION'
              | 'CALL_ENDED_STATUS';

            operator?:
              | 'EQUALS'
              | 'NOT_EQUALS'
              | 'CONTAINS'
              | 'STARTS_WITH'
              | 'GREATER_THAN'
              | 'LESS_THAN'
              | 'GREATER_THAN_OR_EQUALS'
              | 'LESS_THAN_OR_EQUALS';

            value?: string;
          }

          export interface UnionMember1 {
            operator: 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS';

            type: 'CALL_DURATION';

            value: string;
          }
        }
      }

      export interface AlertEventTrigger {
        events: Array<
          | 'CALL_ANALYSIS_COMPLETED'
          | 'CALL_ANALYSIS_FAILED'
          | 'CALL_ANALYSIS_CANCELLED'
          | 'SIMULATION_RUN_PLAN_JOB_STARTED'
          | 'SIMULATION_RUN_PLAN_JOB_COMPLETED'
          | 'SIMULATION_RUN_PLAN_JOB_FAILED'
          | 'SIMULATION_RUN_PLAN_JOB_CANCELLED'
          | 'SIMULATION_JOB_STARTED'
          | 'SIMULATION_JOB_COMPLETED'
          | 'SIMULATION_JOB_FAILED'
          | 'SIMULATION_JOB_CANCELLED'
          | 'METRIC_COLLECTION_JOB_COMPLETED'
          | 'METRIC_COLLECTION_JOB_FAILED'
          | 'CHAT_ANALYSIS_COMPLETED'
          | 'CHAT_ANALYSIS_FAILED'
          | 'ISSUE_OPENED'
          | 'ISSUE_RESOLVED'
          | 'SIMULATION_RESOURCE_GENERATION_COMPLETED'
          | 'SIMULATION_RESOURCE_GENERATION_FAILED'
        >;

        type: 'event';
      }

      export interface AlertSimulationTrigger {
        conditions: Array<'SUCCESS' | 'FAILURE' | 'THRESHOLD_FAILED'>;

        type: 'simulation';

        deliveryFormat?: 'MESSAGE' | 'PDF';

        plan?: string;
      }

      export interface Actions {
        slack?: Array<Actions.Slack>;

        webhooks?: Array<string>;
      }

      export namespace Actions {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }
    }

    export interface ToolConfig {
      kind: 'tool';

      name: string;

      agent?: string;

      changesData?: boolean;

      description?: string | null;

      expectedResult?: string | null;

      handler?:
        | ToolConfig.UnionMember0
        | ToolConfig.UnionMember1
        | ToolConfig.UnionMember2
        | ToolConfig.ToolDeviceHandler;

      /**
       * What the tool does in tests: `REAL` really calls it, `MOCK` never does and gives
       * its mock answers, or "Done." without one that fits. `null` takes the choice
       * back. A new tool that changes data starts as `MOCK` when this is left out.
       */
      inTests?: 'REAL' | 'MOCK' | null;

      invocationCriteria?: string | null;

      messages?: ToolConfig.Messages;

      mockAnswers?: Array<ToolConfig.MockAnswer>;

      parameters?: { [key: string]: 'string' | 'number' | 'boolean' };

      responseFields?: Array<string>;
    }

    export namespace ToolConfig {
      export interface UnionMember0 {
        type: 'http';

        url: string;

        body?: string;

        headers?: { [key: string]: string };

        method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

        timeoutMs?: number;
      }

      export interface UnionMember1 {
        appointmentTypes: Array<UnionMember1.AppointmentType>;

        calendarConnection: string;

        operation:
          | 'CHECK_AVAILABILITY'
          | 'BOOK'
          | 'LOOKUP_BOOKING'
          | 'RESCHEDULE'
          | 'CANCEL'
          | 'LIST_BOOKINGS';

        type: 'calendar';

        simulate?: boolean | null;
      }

      export namespace UnionMember1 {
        export interface AppointmentType {
          name: string;

          calendarTarget?: string | null;

          durationMinutes?: number | null;

          eventTypeId?: number | null;

          eventTypeUri?: string | null;

          goHighLevelCalendar?: string | null;

          whenToUse?: string | null;
        }
      }

      export interface UnionMember2 {
        type: 'transfer';

        briefing?: UnionMember2.UnionMember0 | UnionMember2.UnionMember1;

        extension?: string;

        headers?: { [key: string]: string };

        lookup?: UnionMember2.Lookup;

        to?: string;
      }

      export namespace UnionMember2 {
        export interface UnionMember0 {
          text: string;

          type: 'text';
        }

        export interface UnionMember1 {
          type: 'summary';
        }

        export interface Lookup {
          url: string;

          body?: string;

          headers?: { [key: string]: string };

          method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

          timeoutMs?: number;
        }
      }

      export interface ToolDeviceHandler {
        type: 'device';

        timeoutMs?: number;
      }

      export interface Messages {
        before?: string;

        failure?: string;

        slow?: string;
      }

      /**
       * One mock answer of a tool. `argumentMatch` lists the arguments it is for, by
       * name, and without it the answer is for every call. `outcome` is what the tool
       * does: `ANSWERS` (the default) gives `response`, `FAILS` says that it failed,
       * with `message`, `NO_ANSWER` says nothing until its time is up, and
       * `NOT_CONNECTED` cannot be reached. `responses` are given one after the other,
       * then `response`. `response` and `responses` go only with `ANSWERS`, and
       * `message` only with `FAILS`.
       */
      export interface MockAnswer {
        argumentMatch?: { [key: string]: string | number | boolean | null };

        message?: string;

        outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

        response?: unknown;

        responses?: Array<unknown>;
      }
    }

    export interface DashboardConfig {
      kind: 'dashboard';

      name: string;

      description?: string;

      displayName?: string;

      filters?: Array<DashboardConfig.Filter>;

      isDefault?: boolean;

      timeRange?:
        | DashboardConfig.UnionMember0
        | DashboardConfig.UnionMember1
        | DashboardConfig.UnionMember2
        | DashboardConfig.UnionMember3;

      widgets?: Array<DashboardConfig.Widget>;
    }

    export namespace DashboardConfig {
      export interface Filter {
        type:
          | 'METRIC_PROPERTY'
          | 'CALL_PROPERTY'
          | 'AGENT_PROPERTY'
          | 'CALL_ID'
          | 'MODALITY'
          | 'DATASET'
          | 'METRIC_VALUE';

        operator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO'
          | 'CONTAINS'
          | 'STARTS_WITH'
          | 'IS_SET'
          | 'IS_NOT_SET';

        property?: string;

        value?: string | number | boolean;
      }

      export interface UnionMember0 {
        type: 'LAST';

        unit: 'DAYS' | 'WEEKS' | 'MONTHS';

        value: number;
      }

      export interface UnionMember1 {
        period:
          | 'TODAY'
          | 'YESTERDAY'
          | 'THIS_WEEK'
          | 'LAST_WEEK'
          | 'THIS_MONTH'
          | 'LAST_MONTH'
          | 'THIS_YEAR'
          | 'LAST_YEAR';

        type: 'CALENDAR_ALIGNED';
      }

      export interface UnionMember2 {
        from: string;

        to: string;

        type: 'FIXED';
      }

      export interface UnionMember3 {
        from: string;

        type: 'SINCE';
      }

      export interface Widget {
        measures: Array<Widget.Measure>;

        name: string;

        comparisonGroups?: Array<Widget.ComparisonGroup>;

        comparisonMode?: 'NONE' | 'PREVIOUS_PERIOD';

        description?: string;

        display?: 'LINE' | 'NUMBER' | 'RADAR' | 'STACKED_BAR' | 'TABLE';

        filters?: Array<Widget.Filter>;

        interval?: 'HOUR' | 'DAY' | 'WEEK' | 'MONTH';

        size?: 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE';
      }

      export namespace Widget {
        export interface Measure {
          aggregation?: 'COUNT' | 'AVG' | 'MIN' | 'MAX' | 'SUM' | 'MEDIAN' | 'PERCENTILE' | 'PASS_RATE';

          breakdown?: Measure.Breakdown;

          color?:
            | 'GREEN'
            | 'RED'
            | 'ORANGE'
            | 'PURPLE'
            | 'GREY'
            | 'BLUE'
            | 'PEACH'
            | 'TEAL'
            | 'INDIGO'
            | 'AMBER'
            | 'ROSE'
            | 'CYAN';

          distinctBy?: 'NONE' | 'CALL';

          filters?: Array<Measure.Filter>;

          isBaseline?: boolean;

          metric?: string;

          nestedAggregation?: 'COUNT' | 'AVG' | 'MIN' | 'MAX' | 'SUM' | 'MEDIAN' | 'PERCENTILE' | 'PASS_RATE';

          nestedAggregationPercentile?: number;

          passOperator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'GREATER_THAN'
            | 'GREATER_THAN_OR_EQUAL_TO'
            | 'LESS_THAN'
            | 'LESS_THAN_OR_EQUAL_TO'
            | 'CONTAINS'
            | 'STARTS_WITH';

          passValue?: string | number | boolean;

          percentile?: number;

          type?: 'METRIC' | 'CONVERSATION' | 'UPTIME';
        }

        export namespace Measure {
          export interface Breakdown {
            type: 'METRIC_PROPERTY' | 'CALL_PROPERTY' | 'AGENT_PROPERTY' | 'DATASET';

            property?: string;
          }

          export interface Filter {
            type:
              | 'METRIC_PROPERTY'
              | 'CALL_PROPERTY'
              | 'AGENT_PROPERTY'
              | 'CALL_ID'
              | 'MODALITY'
              | 'DATASET'
              | 'METRIC_VALUE';

            operator?:
              | 'EQUALS'
              | 'NOT_EQUALS'
              | 'GREATER_THAN'
              | 'GREATER_THAN_OR_EQUAL_TO'
              | 'LESS_THAN'
              | 'LESS_THAN_OR_EQUAL_TO'
              | 'CONTAINS'
              | 'STARTS_WITH'
              | 'IS_SET'
              | 'IS_NOT_SET';

            property?: string;

            value?: string | number | boolean;
          }
        }

        export interface ComparisonGroup {
          filters: Array<ComparisonGroup.Filter>;

          name: string;

          color?:
            | 'GREEN'
            | 'RED'
            | 'ORANGE'
            | 'PURPLE'
            | 'GREY'
            | 'BLUE'
            | 'PEACH'
            | 'TEAL'
            | 'INDIGO'
            | 'AMBER'
            | 'ROSE'
            | 'CYAN';
        }

        export namespace ComparisonGroup {
          export interface Filter {
            type:
              | 'METRIC_PROPERTY'
              | 'CALL_PROPERTY'
              | 'AGENT_PROPERTY'
              | 'CALL_ID'
              | 'MODALITY'
              | 'DATASET'
              | 'METRIC_VALUE';

            operator?:
              | 'EQUALS'
              | 'NOT_EQUALS'
              | 'GREATER_THAN'
              | 'GREATER_THAN_OR_EQUAL_TO'
              | 'LESS_THAN'
              | 'LESS_THAN_OR_EQUAL_TO'
              | 'CONTAINS'
              | 'STARTS_WITH'
              | 'IS_SET'
              | 'IS_NOT_SET';

            property?: string;

            value?: string | number | boolean;
          }
        }

        export interface Filter {
          type:
            | 'METRIC_PROPERTY'
            | 'CALL_PROPERTY'
            | 'AGENT_PROPERTY'
            | 'CALL_ID'
            | 'MODALITY'
            | 'DATASET'
            | 'METRIC_VALUE';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'GREATER_THAN'
            | 'GREATER_THAN_OR_EQUAL_TO'
            | 'LESS_THAN'
            | 'LESS_THAN_OR_EQUAL_TO'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'IS_SET'
            | 'IS_NOT_SET';

          property?: string;

          value?: string | number | boolean;
        }
      }
    }

    export interface LiveReportConfig {
      kind: 'liveReport';

      name: string;

      agent?: string;

      cadence?: 'DAILY' | 'WEEKLY' | 'MONTHLY';

      dashboard?: string;

      deliveryHour?: number;

      description?: string;

      displayName?: string;

      enabled?: boolean;

      filters?: Array<LiveReportConfig.Filter>;

      includeTranscriptExcerpts?: boolean;

      notify?: LiveReportConfig.Notify;

      targets?: Array<LiveReportConfig.Target>;

      timezone?: string;
    }

    export namespace LiveReportConfig {
      export interface Filter {
        type: 'CALL_PROPERTY' | 'MODALITY' | 'DATASET' | 'METRIC_VALUE';

        operator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO'
          | 'CONTAINS'
          | 'STARTS_WITH'
          | 'IS_SET'
          | 'IS_NOT_SET';

        property?: string;

        value?: string | number | boolean;
      }

      export interface Notify {
        email?: boolean | Array<string>;

        slack?: Array<Notify.Slack>;
      }

      export namespace Notify {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface Target {
        metric: string;

        value: number;

        aggregation?: 'PASS_RATE' | 'AVG' | 'MEDIAN' | 'PERCENTILE' | 'MIN' | 'MAX';

        comparator?: 'AT_LEAST' | 'AT_MOST';

        label?: string;

        passOperator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO';

        passValue?: string | number | boolean;

        percentile?: number;
      }
    }

    export interface PronunciationListConfig {
      kind: 'pronunciationList';

      language: string;

      name: string;

      description?: string;

      displayName?: string;

      entries?: Array<string | PronunciationListConfig.UnionMember1>;
    }

    export namespace PronunciationListConfig {
      export interface UnionMember1 {
        word: string;

        pronunciations?: Array<UnionMember1.Pronunciation>;
      }

      export namespace UnionMember1 {
        export interface Pronunciation {
          ipa: string;
        }
      }
    }

    export interface KnowledgeBaseConfig {
      kind: 'knowledgeBase';

      name: string;

      content?: string;

      description?: string;

      displayName?: string;

      url?: string;
    }
  }

  export interface Source {
    agents?: Array<Source.Agent>;

    branch?: string;

    commitSha?: string;

    /**
     * Whether the client read this from a GitHub Actions run or from git in the folder
     */
    origin?: 'GITHUB_ACTIONS' | 'GIT';

    /**
     * The repository on its host, without an address or a sign-in
     */
    repository?: string;

    repositoryHost?: string;

    /**
     * The folder the paths in the config are read from, from the top of the
     * repository: the config folder, or for a TypeScript config the folder the apply
     * ran in. Empty when it is the top itself
     */
    root?: string;

    /**
     * What an apply that changes nothing does with the repository and branch Roark
     * already has for an agent. `SAVE`, also when left out: this apply takes their
     * place. `SAVE_BRANCH`: its branch does, in the same repository only. `KEEP`: both
     * stay. What stayed is in `keptSources`. An apply that changes something always
     * takes their place
     */
    whenUnchanged?: 'SAVE' | 'SAVE_BRANCH' | 'KEEP';
  }

  export namespace Source {
    export interface Agent {
      /**
       * The name the config gives the agent
       */
      name: string;

      /**
       * The config file of the agent, from the top of the repository
       */
      file?: string;

      /**
       * The project the agent is listed under, in a bundle sent with an organization key
       */
      project?: string;

      /**
       * The files its values were loaded from with `file://`. `at` is where the value
       * is, such as `prompt` or `settings.subAgents.0.systemPrompt`
       */
      valueFiles?: Array<Agent.ValueFile>;
    }

    export namespace Agent {
      export interface ValueFile {
        at: string;

        file: string;
      }
    }
  }
}

export interface ConfigFlowStep {
  type:
    | 'AGENT_TURN'
    | 'CUSTOMER_TURN'
    | 'CUSTOMER_FIRST_MESSAGE'
    | 'CUSTOMER_VERBATIM_TURN'
    | 'CUSTOMER_SILENCE'
    | 'CUSTOMER_AUDIO'
    | 'CUSTOMER_DTMF'
    | 'AGENT_DTMF'
    | 'VOICEMAIL'
    | 'SCENARIO_LINK'
    | 'CUSTOMER_HANDOFF';

  audioClip?:
    | 'HOLD_MUSIC_CLASSICAL_PIANO'
    | 'HOLD_MUSIC_CLASSICAL_ORCHESTRA'
    | 'HOLD_MUSIC_STRING_QUARTET'
    | 'HOLD_MUSIC_AMBIENT'
    | 'HOLD_MUSIC_SMOOTH_JAZZ'
    | 'HOLD_MUSIC_SOFT_SYNTH'
    | 'HOLD_BEEP'
    | 'RINGBACK_US'
    | 'RINGBACK_UK';

  content?: string;

  dtmfDigits?: string;

  endsCall?: boolean;

  flow?: string;

  handoffPersona?: string;

  mergeInto?: Array<string>;

  offScript?: ConfigFlowStep.OffScript;

  ref?: string;

  /**
   * Removed. Use `stage` with `required: true`.
   */
  requiredForValidRun?: boolean;

  silenceDurationSeconds?: number;

  stage?: string | ConfigFlowStep.UnionMember1;

  steps?: Array<ConfigAPI.ConfigFlowStep>;
}

export namespace ConfigFlowStep {
  export interface OffScript {
    maxAttempts?: number;

    reaction?: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

    sayLine?: string;

    then?: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

    waitSeconds?: number;
  }

  export interface UnionMember1 {
    name: string;

    analyze?: boolean;

    required?: boolean;
  }
}

export interface ConfigApplyResponse {
  data: ConfigApplyResponse.Data;
}

export namespace ConfigApplyResponse {
  export interface Data {
    changes: Array<Data.Change>;

    summary: Data.Summary;

    /**
     * Set when the apply changed nothing and ran from another repository or branch
     * than the one Roark has for its agents: the ones Roark keeps
     */
    keptSources?: Array<Data.KeptSource>;
  }

  export namespace Data {
    export interface Change {
      configKey: string;

      kind:
        | 'agent'
        | 'persona'
        | 'httpRequestDefinition'
        | 'flow'
        | 'collector'
        | 'metric'
        | 'simulationPlan'
        | 'simulationGroup'
        | 'alert'
        | 'tool'
        | 'dashboard'
        | 'liveReport'
        | 'pronunciationList'
        | 'knowledgeBase'
        | 'project'
        | 'member';

      name: string;

      op: 'create' | 'update' | 'delete' | 'noop';

      status: 'applied' | 'skipped' | 'failed';

      id?: string;

      detail?: string;

      error?: string;

      project?: string;

      signingSecret?: string;
    }

    export interface Summary {
      create: number;

      delete: number;

      failed: number;

      noop: number;

      update: number;
    }

    export interface KeptSource {
      /**
       * Null when no apply named it
       */
      branch: string | null;

      repository: string;
    }
  }
}

export interface ConfigDiffResponse {
  data: ConfigDiffResponse.Data;
}

export namespace ConfigDiffResponse {
  export interface Data {
    changes: Array<Data.Change>;

    summary: Data.Summary;
  }

  export namespace Data {
    export interface Change {
      configKey: string;

      kind:
        | 'agent'
        | 'persona'
        | 'httpRequestDefinition'
        | 'flow'
        | 'collector'
        | 'metric'
        | 'simulationPlan'
        | 'simulationGroup'
        | 'alert'
        | 'tool'
        | 'dashboard'
        | 'liveReport'
        | 'pronunciationList'
        | 'knowledgeBase'
        | 'project'
        | 'member';

      name: string;

      op: 'create' | 'update' | 'delete' | 'noop';

      detail?: string;

      project?: string;
    }

    export interface Summary {
      create: number;

      delete: number;

      noop: number;

      update: number;
    }
  }
}

export interface ConfigApplyParams {
  resources: Array<
    | ConfigApplyParams.AgentConfig
    | ConfigApplyParams.HTTPRequestDefinitionConfig
    | ConfigApplyParams.PersonaConfig
    | ConfigApplyParams.ImprovFlowConfig
    | ConfigApplyParams.ScriptedFlowConfig
    | ConfigApplyParams.CollectorConfig
    | ConfigApplyParams.MetricConfig
    | ConfigApplyParams.APICheckMetricConfig
    | ConfigApplyParams.ThresholdMetricConfig
    | ConfigApplyParams.SimulationPlanConfig
    | ConfigApplyParams.QaSimulationPlanConfig
    | ConfigApplyParams.SimulationGroupConfig
    | ConfigApplyParams.AlertConfig
    | ConfigApplyParams.ToolConfig
    | ConfigApplyParams.DashboardConfig
    | ConfigApplyParams.LiveReportConfig
    | ConfigApplyParams.PronunciationListConfig
    | ConfigApplyParams.KnowledgeBaseConfig
    | ConfigApplyParams.ProjectConfig
  >;

  prune?: boolean;

  saveAsDraft?: boolean;

  source?: ConfigApplyParams.Source;
}

export namespace ConfigApplyParams {
  export interface AgentConfig {
    kind: 'agent';

    name: string;

    autoimprove?: AgentConfig.Autoimprove;

    customId?: string | null;

    description?: string | null;

    /**
     * What the device the agent runs on brings to a call: its tools, and what it says
     * about where it is. Tests use it when the agent's `deviceToolSource` is `DEVICE`,
     * and always mock its tools.
     */
    deviceTools?: AgentConfig.DeviceTools | null;

    displayName?: string;

    endpoints?: Array<AgentConfig.Endpoint>;

    greeting?: string;

    jobDescription?: string;

    knowledgeBases?: Array<string>;

    language?: string;

    llm?: AgentConfig.Llm;

    modalities?: Array<'voice' | 'chat' | 'call'>;

    prompt?: string | null;

    provider?:
      | 'roark'
      | 'custom'
      | 'vapi'
      | 'retell'
      | 'elevenlabs'
      | 'livekit'
      | 'livekit-self-hosted'
      | 'leaping'
      | 'bland'
      | 'api'
      | 'kore'
      | 'google-ces'
      | 'pipecat-cloud'
      | 'pipecat-self-hosted';

    setUpMetrics?: boolean;

    setUpTests?: boolean;

    settings?: AgentConfig.Settings;

    stt?: AgentConfig.Stt;

    tools?: Array<string>;

    tts?: AgentConfig.Tts;

    voice?: string;
  }

  export namespace AgentConfig {
    export interface Autoimprove {
      autopilot?: 'PREPARE' | 'OFF';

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
     * What the device the agent runs on brings to a call: its tools, and what it says
     * about where it is. Tests use it when the agent's `deviceToolSource` is `DEVICE`,
     * and always mock its tools.
     */
    export interface DeviceTools {
      /**
       * The tools of the device, at most 64, and 64 KB as JSON without their answers.
       */
      tools: Array<DeviceTools.Tool>;

      /**
       * A name for the device, shown where a test used it.
       */
      name?: string;

      /**
       * What a device would tell the agent about where it is, at most 8192 bytes.
       */
      place?: string;

      /**
       * The IANA timezone of the place. The agent is told the current time there when a
       * test starts.
       */
      timezone?: string;
    }

    export namespace DeviceTools {
      /**
       * One tool the device brings, as the device sends it, and with `answers` what it
       * answers in tests. No test reaches a real device. Left out, `answers` stay as
       * they are.
       */
      export interface Tool {
        description: string;

        name: string;

        answers?: Array<Tool.Answer>;

        changesData?: boolean;

        parameters?: Tool.Parameters;

        timeoutMs?: number;
      }

      export namespace Tool {
        /**
         * One mock answer of a tool. `argumentMatch` lists the arguments it is for, by
         * name, and without it the answer is for every call. `outcome` is what the tool
         * does: `ANSWERS` (the default) gives `response`, `FAILS` says that it failed,
         * with `message`, `NO_ANSWER` says nothing until its time is up, and
         * `NOT_CONNECTED` cannot be reached. `responses` are given one after the other,
         * then `response`. `response` and `responses` go only with `ANSWERS`, and
         * `message` only with `FAILS`.
         */
        export interface Answer {
          argumentMatch?: { [key: string]: string | number | boolean | null };

          message?: string;

          outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

          response?: unknown;

          responses?: Array<unknown>;
        }

        export interface Parameters {
          type: 'object';

          $defs?: { [key: string]: { [key: string]: unknown } };

          definitions?: { [key: string]: { [key: string]: unknown } };

          properties?: { [key: string]: { [key: string]: unknown } };

          required?: Array<string>;
        }
      }
    }

    export interface Endpoint {
      direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

      environment?: string;

      outboundDialHttpRequestDefinition?: string;

      outboundDialType?: 'NONE' | 'HTTP_REQUEST';

      type?: 'PHONE' | 'WEBSOCKET';

      value?: string;
    }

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
    }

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

      knowledgeBases?: Array<string>;

      language?: string | null;

      modalities?: Array<'voice' | 'chat' | 'call'>;

      subAgents?: Array<Settings.SubAgent>;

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
      export interface SubAgent {
        key: string;

        handoffs?: Array<SubAgent.Handoff>;

        isInitial?: boolean;

        modelConfigs?: Array<SubAgent.UnionMember0 | SubAgent.UnionMember1>;

        name?: string | null;

        systemPrompt?: string | null;

        tools?: Array<string>;
      }

      export namespace SubAgent {
        export interface Handoff {
          description: string;

          to: string;

          history?: 'SHARED' | 'NONE';

          note?: string | null;

          once?: boolean;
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
      }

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
    }

    export interface Tts {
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

      model?: string;
    }
  }

  export interface HTTPRequestDefinitionConfig {
    kind: 'httpRequestDefinition';

    name: string;

    url: string;

    body?: string;

    description?: string | null;

    headers?: { [key: string]: string };

    maxAttempts?: number;

    method?: 'POST' | 'PUT' | 'PATCH' | 'GET';

    timeoutMs?: number;
  }

  export interface PersonaConfig {
    accent:
      | 'US'
      | 'US_X_SOUTH'
      | 'GB'
      | 'ES'
      | 'DE'
      | 'IN'
      | 'FR'
      | 'NL'
      | 'SA'
      | 'GR'
      | 'AU'
      | 'IT'
      | 'ID'
      | 'TH'
      | 'JP'
      | 'NZ'
      | 'PH'
      | 'SG'
      | 'MY'
      | 'HK'
      | 'TR'
      | 'PT'
      | 'IL'
      | 'VN';

    gender: 'MALE' | 'FEMALE';

    kind: 'persona';

    language:
      | 'EN'
      | 'ES'
      | 'DE'
      | 'HI'
      | 'FR'
      | 'NL'
      | 'AR'
      | 'EL'
      | 'IT'
      | 'ID'
      | 'TH'
      | 'JA'
      | 'TL'
      | 'MS'
      | 'ZH'
      | 'TR'
      | 'PT'
      | 'HE'
      | 'GU'
      | 'MR'
      | 'TA'
      | 'TE'
      | 'VI';

    name: string;

    age?: 'CHILD' | 'TEENAGER' | 'ADULT' | 'ELDERLY';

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
      | 'TRAIN';

    backstoryPrompt?: string | null;

    baseEmotion?:
      | 'NEUTRAL'
      | 'CHEERFUL'
      | 'CONFUSED'
      | 'FRUSTRATED'
      | 'SKEPTICAL'
      | 'RUSHED'
      | 'DISTRACTED'
      | 'ANGRY'
      | 'ANXIOUS'
      | 'SAD';

    confirmationStyle?: 'EXPLICIT' | 'VAGUE';

    description?: string | null;

    displayName?: string;

    hasDisfluencies?: boolean;

    idleMessageMaxSpokenCount?: number;

    idleMessageResetCountOnUserSpeechEnabled?: boolean;

    idleMessages?: Array<string> | null;

    idleTimeoutSeconds?: number;

    intentClarity?: 'CLEAR' | 'INDIRECT' | 'VAGUE';

    interruption?: 'OFF' | 'BACKCHANNEL' | 'OCCASIONAL' | 'HEAVY';

    memoryReliability?: 'HIGH' | 'LOW';

    properties?: { [key: string]: unknown };

    responseTiming?: 'RELAXED' | 'NORMAL' | 'QUICK' | 'BARGE_IN';

    secondaryLanguage?: 'EN';

    speechClarity?: 'CLEAR' | 'VAGUE' | 'RAMBLING';

    speechPace?: 'SUPER_SLOW' | 'SLOW' | 'NORMAL' | 'FAST' | 'SUPER_FAST';

    understoodLanguages?: Array<
      | 'EN'
      | 'ES'
      | 'DE'
      | 'HI'
      | 'FR'
      | 'NL'
      | 'AR'
      | 'EL'
      | 'IT'
      | 'ID'
      | 'TH'
      | 'JA'
      | 'TL'
      | 'MS'
      | 'ZH'
      | 'TR'
      | 'PT'
      | 'HE'
      | 'GU'
      | 'MR'
      | 'TA'
      | 'TE'
      | 'VI'
    >;
  }

  export interface ImprovFlowConfig {
    agents: Array<string>;

    happyPath: ImprovFlowConfig.HappyPath;

    kind: 'flow';

    name: string;

    type: 'improv';

    description?: string | null;

    edgeCases?: Array<ImprovFlowConfig.EdgeCase>;

    expectations?: Array<string>;

    folder?: string;

    mockAnswers?: Array<ImprovFlowConfig.MockAnswer>;

    title?: string;
  }

  export namespace ImprovFlowConfig {
    export interface HappyPath {
      environment: string;

      persona: string;

      expectations?: Array<string>;

      holdInstructions?: string;

      holdMaxSeconds?: number;

      holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER';

      openingLine?: string;

      prompt?: string;

      title?: string;
    }

    export interface EdgeCase {
      name: string;

      environment?: string;

      expectations?: Array<string>;

      holdInstructions?: string;

      holdMaxSeconds?: number;

      holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER';

      includeFlowExpectations?: boolean;

      mockAnswers?: Array<EdgeCase.MockAnswer>;

      openingLine?: string;

      persona?: string;

      prompt?: string;

      title?: string;
    }

    export namespace EdgeCase {
      /**
       * One mock answer of a tool in one flow or edge case, naming its `toolName`.
       * `argumentMatch` lists the arguments it is for, by name, and without it the
       * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
       * default) gives `response`, `FAILS` says that it failed, with `message`,
       * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
       * reached. `responses` are given one after the other, then `response`. `response`
       * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
       */
      export interface MockAnswer {
        toolName: string;

        argumentMatch?: { [key: string]: string | number | boolean | null };

        message?: string;

        outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

        response?: unknown;

        responses?: Array<unknown>;
      }
    }

    /**
     * One mock answer of a tool in one flow or edge case, naming its `toolName`.
     * `argumentMatch` lists the arguments it is for, by name, and without it the
     * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
     * default) gives `response`, `FAILS` says that it failed, with `message`,
     * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
     * reached. `responses` are given one after the other, then `response`. `response`
     * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
     */
    export interface MockAnswer {
      toolName: string;

      argumentMatch?: { [key: string]: string | number | boolean | null };

      message?: string;

      outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

      response?: unknown;

      responses?: Array<unknown>;
    }
  }

  export interface ScriptedFlowConfig {
    graph: Array<ConfigFlowStep>;

    kind: 'flow';

    name: string;

    type: 'scripted';

    adherence?: 'LOOSE' | 'STRICT';

    agents?: Array<string>;

    branchingMode?: 'DETERMINISTIC' | 'ADAPTIVE';

    description?: string | null;

    environment?: string;

    expectations?: Array<string>;

    folder?: string;

    mockAnswers?: Array<ScriptedFlowConfig.MockAnswer>;

    offScript?: ScriptedFlowConfig.OffScript;

    persona?: string;

    title?: string;
  }

  export namespace ScriptedFlowConfig {
    /**
     * One mock answer of a tool in one flow or edge case, naming its `toolName`.
     * `argumentMatch` lists the arguments it is for, by name, and without it the
     * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
     * default) gives `response`, `FAILS` says that it failed, with `message`,
     * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
     * reached. `responses` are given one after the other, then `response`. `response`
     * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
     */
    export interface MockAnswer {
      toolName: string;

      argumentMatch?: { [key: string]: string | number | boolean | null };

      message?: string;

      outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

      response?: unknown;

      responses?: Array<unknown>;
    }

    export interface OffScript {
      maxAttempts?: number;

      reaction?: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

      sayLine?: string;

      then?: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

      waitSeconds?: number;
    }
  }

  export interface CollectorConfig {
    kind: 'collector';

    metrics: Array<string | CollectorConfig.CollectorMetricConfig>;

    modality: 'voice' | 'chat' | 'call';

    name: string;

    displayName?: string;

    filters?: Array<CollectorConfig.Filter>;

    status?: 'ACTIVE' | 'INACTIVE';
  }

  export namespace CollectorConfig {
    export interface CollectorMetricConfig {
      metric: string;

      excludedPhrases?: Array<string>;

      pronunciation?: CollectorMetricConfig.Pronunciation;

      screeningBrief?: string;

      verifiedProperties?: Array<string>;

      voicemailScript?: string;
    }

    export namespace CollectorMetricConfig {
      export interface Pronunciation {
        list: string;

        strictness?: 'STRICT' | 'NORMAL' | 'LENIENT';
      }
    }

    export interface Filter {
      conditions: Array<Filter.UnionMember0 | Filter.UnionMember1>;
    }

    export namespace Filter {
      export interface UnionMember0 {
        key: string;

        type:
          | 'AGENT'
          | 'CALL_SOURCE'
          | 'CALL_PROPERTY'
          | 'INTEGRATION'
          | 'CALL_DIRECTION'
          | 'CALL_ENDED_STATUS';

        operator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'CONTAINS'
          | 'STARTS_WITH'
          | 'GREATER_THAN'
          | 'LESS_THAN'
          | 'GREATER_THAN_OR_EQUALS'
          | 'LESS_THAN_OR_EQUALS';

        value?: string;
      }

      export interface UnionMember1 {
        operator: 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS';

        type: 'CALL_DURATION';

        value: string;
      }
    }
  }

  export interface MetricConfig {
    kind: 'metric';

    name: string;

    prompt: string;

    type: 'BOOLEAN' | 'SCALE' | 'NUMERIC' | 'TEXT' | 'CLASSIFICATION';

    applicabilityCondition?: string;

    calculationType?: 'LLM_JUDGE';

    contexts?: Array<'CALL' | 'SEGMENT' | 'TURN'>;

    displayName?: string;

    falseLabel?: string;

    gradesShortCalls?: boolean;

    maxSelections?: number;

    options?: Array<MetricConfig.Option>;

    participantRole?: 'AGENT' | 'CUSTOMER';

    scaleLabels?: Array<MetricConfig.ScaleLabel>;

    scaleMax?: number;

    scaleMin?: number;

    scope?: 'GLOBAL' | 'PER_PARTICIPANT';

    trueLabel?: string;
  }

  export namespace MetricConfig {
    export interface Option {
      displayOrder: number;

      label: string;

      description?: string;
    }

    export interface ScaleLabel {
      displayOrder: number;

      label: string;

      rangeMax: number;

      rangeMin: number;

      colorHex?: string;

      description?: string;
    }
  }

  export interface APICheckMetricConfig {
    calculationType: 'HTTP_REQUEST';

    httpRequest: APICheckMetricConfig.HTTPRequest;

    kind: 'metric';

    name: string;

    displayName?: string;

    falseLabel?: string;

    gradesShortCalls?: boolean;

    trueLabel?: string;
  }

  export namespace APICheckMetricConfig {
    export interface HTTPRequest {
      url: string;

      body?: string;

      headers?: { [key: string]: string };

      maxAttempts?: number;

      method?: 'GET' | 'POST';

      timeoutMs?: number;
    }
  }

  export interface ThresholdMetricConfig {
    calculationType: 'THRESHOLD';

    kind: 'metric';

    name: string;

    operator:
      | 'GREATER_THAN'
      | 'GREATER_THAN_OR_EQUALS'
      | 'LESS_THAN'
      | 'LESS_THAN_OR_EQUALS'
      | 'EQUALS'
      | 'NOT_EQUALS';

    sourceMetric: string;

    value: string | number | boolean;

    aggregationMode?: 'EACH' | 'COUNT' | 'AVERAGE' | 'MIN' | 'MAX' | 'MEDIAN' | 'P95' | 'P99' | 'SUM';

    countThreshold?: number;

    falseLabel?: string;

    opensIssues?: boolean;

    sourceParticipantRole?: 'AGENT' | 'CUSTOMER';

    sourceVariant?: string;

    trueLabel?: string;
  }

  export interface SimulationPlanConfig {
    agentEndpoints: Array<SimulationPlanConfig.AgentEndpoint>;

    direction: 'INBOUND' | 'OUTBOUND';

    kind: 'simulationPlan';

    maxDurationSeconds: number;

    metrics: Array<string | SimulationPlanConfig.SimulationPlanMetricConfig>;

    name: string;

    callsPerSecond?: number | null;

    description?: string | null;

    endCallPhrases?: Array<string>;

    endCallReasons?: Array<string>;

    enrichWithLiveConversation?: boolean;

    executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

    flowSequences?: Array<SimulationPlanConfig.FlowSequence>;

    flows?: Array<SimulationPlanConfig.Flow>;

    includeAutomaticMetrics?: boolean;

    includeFlowMetrics?: boolean;

    iterations?: number;

    maxConcurrentJobs?: number;

    maxInvalidatedRetries?: number;

    maxNoResponseRetries?: number;

    noResponseRetryBackoffSeconds?: number;

    notify?: SimulationPlanConfig.Notify;

    rampUpSeconds?: number | null;

    schedule?:
      | SimulationPlanConfig.UnionMember0
      | SimulationPlanConfig.UnionMember1
      | SimulationPlanConfig.UnionMember2
      | SimulationPlanConfig.UnionMember3
      | SimulationPlanConfig.UnionMember4
      | SimulationPlanConfig.UnionMember5;

    silenceTimeoutSeconds?: number;

    template?: 'manual';
  }

  export namespace SimulationPlanConfig {
    export interface AgentEndpoint {
      agent: string;

      direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

      environment?: string;

      value?: string;
    }

    export interface SimulationPlanMetricConfig {
      metric: string;

      minPassRate?: number;

      pronunciation?: SimulationPlanMetricConfig.Pronunciation;
    }

    export namespace SimulationPlanMetricConfig {
      export interface Pronunciation {
        list: string;

        strictness?: 'STRICT' | 'NORMAL' | 'LENIENT';
      }
    }

    export interface FlowSequence {
      name: string;

      steps: Array<FlowSequence.Step>;

      customers?: Array<FlowSequence.Customer>;

      iterations?: number;

      onStepFailure?: 'stop' | 'continue';

      waitBetweenStepsSeconds?: number;
    }

    export namespace FlowSequence {
      export interface Step {
        edgeCase?: string;

        flow?: string;

        system?: string;

        variables?: { [key: string]: string };
      }

      export interface Customer {
        persona: string;

        label?: string;

        variables?: { [key: string]: string };
      }
    }

    export interface Flow {
      edgeCases?: Array<string>;

      environmentOverride?: string;

      flow?: string;

      happyPath?: boolean;

      personaOverride?: string;

      system?: string;
    }

    export interface Notify {
      email?: boolean | Array<string>;

      slack?: Array<Notify.Slack>;
    }

    export namespace Notify {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface UnionMember0 {
      type: 'hourly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      minute?: number;

      timezone?: string;
    }

    export interface UnionMember1 {
      everyMinutes: number;

      type: 'interval';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember2 {
      time: string;

      type: 'daily';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember3 {
      days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

      time: string;

      type: 'weekly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember4 {
      dayOfMonth: number;

      time: string;

      type: 'monthly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember5 {
      at: string;

      type: 'once';

      enabled?: boolean;

      timezone?: string;
    }
  }

  export interface QaSimulationPlanConfig {
    agentEndpoints: Array<QaSimulationPlanConfig.AgentEndpoint>;

    direction: 'INBOUND' | 'OUTBOUND';

    environment: string;

    kind: 'simulationPlan';

    maxDurationSeconds: number;

    name: string;

    persona: string;

    questions: Array<QaSimulationPlanConfig.Question>;

    template: 'question-answer-check';

    callsPerSecond?: number | null;

    description?: string | null;

    endCallPhrases?: Array<string>;

    endCallReasons?: Array<string>;

    enrichWithLiveConversation?: boolean;

    executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

    gradeWithKnowledgeBase?: boolean;

    includeAutomaticMetrics?: boolean;

    includeFlowMetrics?: boolean;

    iterations?: number;

    maxConcurrentJobs?: number;

    maxInvalidatedRetries?: number;

    maxNoResponseRetries?: number;

    metrics?: Array<string>;

    noResponseRetryBackoffSeconds?: number;

    notify?: QaSimulationPlanConfig.Notify;

    rampUpSeconds?: number | null;

    schedule?:
      | QaSimulationPlanConfig.UnionMember0
      | QaSimulationPlanConfig.UnionMember1
      | QaSimulationPlanConfig.UnionMember2
      | QaSimulationPlanConfig.UnionMember3
      | QaSimulationPlanConfig.UnionMember4
      | QaSimulationPlanConfig.UnionMember5;

    silenceTimeoutSeconds?: number;
  }

  export namespace QaSimulationPlanConfig {
    export interface AgentEndpoint {
      agent: string;

      direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

      environment?: string;

      value?: string;
    }

    export interface Question {
      ask: string;

      expect?: string;

      name?: string;
    }

    export interface Notify {
      email?: boolean | Array<string>;

      slack?: Array<Notify.Slack>;
    }

    export namespace Notify {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface UnionMember0 {
      type: 'hourly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      minute?: number;

      timezone?: string;
    }

    export interface UnionMember1 {
      everyMinutes: number;

      type: 'interval';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember2 {
      time: string;

      type: 'daily';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember3 {
      days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

      time: string;

      type: 'weekly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember4 {
      dayOfMonth: number;

      time: string;

      type: 'monthly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember5 {
      at: string;

      type: 'once';

      enabled?: boolean;

      timezone?: string;
    }
  }

  export interface SimulationGroupConfig {
    kind: 'simulationGroup';

    name: string;

    plans: Array<string>;

    description?: string | null;

    notify?: SimulationGroupConfig.Notify;

    schedule?:
      | SimulationGroupConfig.UnionMember0
      | SimulationGroupConfig.UnionMember1
      | SimulationGroupConfig.UnionMember2
      | SimulationGroupConfig.UnionMember3
      | SimulationGroupConfig.UnionMember4
      | SimulationGroupConfig.UnionMember5;
  }

  export namespace SimulationGroupConfig {
    export interface Notify {
      email?: boolean | Array<string>;

      slack?: Array<Notify.Slack>;
    }

    export namespace Notify {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface UnionMember0 {
      type: 'hourly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      minute?: number;

      timezone?: string;
    }

    export interface UnionMember1 {
      everyMinutes: number;

      type: 'interval';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember2 {
      time: string;

      type: 'daily';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember3 {
      days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

      time: string;

      type: 'weekly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember4 {
      dayOfMonth: number;

      time: string;

      type: 'monthly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember5 {
      at: string;

      type: 'once';

      enabled?: boolean;

      timezone?: string;
    }
  }

  export interface AlertConfig {
    kind: 'alert';

    name: string;

    trigger:
      | AlertConfig.AlertThresholdTrigger
      | AlertConfig.AlertEventTrigger
      | AlertConfig.AlertSimulationTrigger;

    actions?: AlertConfig.Actions;

    displayName?: string;

    enabled?: boolean;
  }

  export namespace AlertConfig {
    export interface AlertThresholdTrigger {
      metric: string;

      type: 'threshold';

      aggregation?: 'COUNT' | 'RATE_PER_MINUTE' | 'MEAN' | 'SUM';

      consecutiveOpen?: number;

      consecutiveResolve?: number;

      evaluation?: 'WINDOW' | 'EACH_CALL';

      filters?: Array<AlertThresholdTrigger.Filter>;

      grouping?: 'NONE' | 'BY_AGENT';

      metricVariant?: string;

      minSampleSize?: number;

      operator?: 'GT' | 'GTE' | 'LT' | 'LTE';

      resolveWhen?: 'CHECKS_PASS' | 'NO_FAILURES_FOR';

      scope?: 'ALL' | 'LIVE' | 'SIMULATED';

      thresholdValue?: number;

      windowMinutes?: number;
    }

    export namespace AlertThresholdTrigger {
      export interface Filter {
        conditions: Array<Filter.UnionMember0 | Filter.UnionMember1>;
      }

      export namespace Filter {
        export interface UnionMember0 {
          key: string;

          type:
            | 'AGENT'
            | 'CALL_SOURCE'
            | 'CALL_PROPERTY'
            | 'INTEGRATION'
            | 'CALL_DIRECTION'
            | 'CALL_ENDED_STATUS';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'GREATER_THAN'
            | 'LESS_THAN'
            | 'GREATER_THAN_OR_EQUALS'
            | 'LESS_THAN_OR_EQUALS';

          value?: string;
        }

        export interface UnionMember1 {
          operator: 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS';

          type: 'CALL_DURATION';

          value: string;
        }
      }
    }

    export interface AlertEventTrigger {
      events: Array<
        | 'CALL_ANALYSIS_COMPLETED'
        | 'CALL_ANALYSIS_FAILED'
        | 'CALL_ANALYSIS_CANCELLED'
        | 'SIMULATION_RUN_PLAN_JOB_STARTED'
        | 'SIMULATION_RUN_PLAN_JOB_COMPLETED'
        | 'SIMULATION_RUN_PLAN_JOB_FAILED'
        | 'SIMULATION_RUN_PLAN_JOB_CANCELLED'
        | 'SIMULATION_JOB_STARTED'
        | 'SIMULATION_JOB_COMPLETED'
        | 'SIMULATION_JOB_FAILED'
        | 'SIMULATION_JOB_CANCELLED'
        | 'METRIC_COLLECTION_JOB_COMPLETED'
        | 'METRIC_COLLECTION_JOB_FAILED'
        | 'CHAT_ANALYSIS_COMPLETED'
        | 'CHAT_ANALYSIS_FAILED'
        | 'ISSUE_OPENED'
        | 'ISSUE_RESOLVED'
        | 'SIMULATION_RESOURCE_GENERATION_COMPLETED'
        | 'SIMULATION_RESOURCE_GENERATION_FAILED'
      >;

      type: 'event';
    }

    export interface AlertSimulationTrigger {
      conditions: Array<'SUCCESS' | 'FAILURE' | 'THRESHOLD_FAILED'>;

      type: 'simulation';

      deliveryFormat?: 'MESSAGE' | 'PDF';

      plan?: string;
    }

    export interface Actions {
      slack?: Array<Actions.Slack>;

      webhooks?: Array<string>;
    }

    export namespace Actions {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }
  }

  export interface ToolConfig {
    kind: 'tool';

    name: string;

    agent?: string;

    changesData?: boolean;

    description?: string | null;

    expectedResult?: string | null;

    handler?:
      | ToolConfig.UnionMember0
      | ToolConfig.UnionMember1
      | ToolConfig.UnionMember2
      | ToolConfig.ToolDeviceHandler;

    /**
     * What the tool does in tests: `REAL` really calls it, `MOCK` never does and gives
     * its mock answers, or "Done." without one that fits. `null` takes the choice
     * back. A new tool that changes data starts as `MOCK` when this is left out.
     */
    inTests?: 'REAL' | 'MOCK' | null;

    invocationCriteria?: string | null;

    messages?: ToolConfig.Messages;

    mockAnswers?: Array<ToolConfig.MockAnswer>;

    parameters?: { [key: string]: 'string' | 'number' | 'boolean' };

    responseFields?: Array<string>;
  }

  export namespace ToolConfig {
    export interface UnionMember0 {
      type: 'http';

      url: string;

      body?: string;

      headers?: { [key: string]: string };

      method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

      timeoutMs?: number;
    }

    export interface UnionMember1 {
      appointmentTypes: Array<UnionMember1.AppointmentType>;

      calendarConnection: string;

      operation: 'CHECK_AVAILABILITY' | 'BOOK' | 'LOOKUP_BOOKING' | 'RESCHEDULE' | 'CANCEL' | 'LIST_BOOKINGS';

      type: 'calendar';

      simulate?: boolean | null;
    }

    export namespace UnionMember1 {
      export interface AppointmentType {
        name: string;

        calendarTarget?: string | null;

        durationMinutes?: number | null;

        eventTypeId?: number | null;

        eventTypeUri?: string | null;

        goHighLevelCalendar?: string | null;

        whenToUse?: string | null;
      }
    }

    export interface UnionMember2 {
      type: 'transfer';

      briefing?: UnionMember2.UnionMember0 | UnionMember2.UnionMember1;

      extension?: string;

      headers?: { [key: string]: string };

      lookup?: UnionMember2.Lookup;

      to?: string;
    }

    export namespace UnionMember2 {
      export interface UnionMember0 {
        text: string;

        type: 'text';
      }

      export interface UnionMember1 {
        type: 'summary';
      }

      export interface Lookup {
        url: string;

        body?: string;

        headers?: { [key: string]: string };

        method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

        timeoutMs?: number;
      }
    }

    export interface ToolDeviceHandler {
      type: 'device';

      timeoutMs?: number;
    }

    export interface Messages {
      before?: string;

      failure?: string;

      slow?: string;
    }

    /**
     * One mock answer of a tool. `argumentMatch` lists the arguments it is for, by
     * name, and without it the answer is for every call. `outcome` is what the tool
     * does: `ANSWERS` (the default) gives `response`, `FAILS` says that it failed,
     * with `message`, `NO_ANSWER` says nothing until its time is up, and
     * `NOT_CONNECTED` cannot be reached. `responses` are given one after the other,
     * then `response`. `response` and `responses` go only with `ANSWERS`, and
     * `message` only with `FAILS`.
     */
    export interface MockAnswer {
      argumentMatch?: { [key: string]: string | number | boolean | null };

      message?: string;

      outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

      response?: unknown;

      responses?: Array<unknown>;
    }
  }

  export interface DashboardConfig {
    kind: 'dashboard';

    name: string;

    description?: string;

    displayName?: string;

    filters?: Array<DashboardConfig.Filter>;

    isDefault?: boolean;

    timeRange?:
      | DashboardConfig.UnionMember0
      | DashboardConfig.UnionMember1
      | DashboardConfig.UnionMember2
      | DashboardConfig.UnionMember3;

    widgets?: Array<DashboardConfig.Widget>;
  }

  export namespace DashboardConfig {
    export interface Filter {
      type:
        | 'METRIC_PROPERTY'
        | 'CALL_PROPERTY'
        | 'AGENT_PROPERTY'
        | 'CALL_ID'
        | 'MODALITY'
        | 'DATASET'
        | 'METRIC_VALUE';

      operator?:
        | 'EQUALS'
        | 'NOT_EQUALS'
        | 'GREATER_THAN'
        | 'GREATER_THAN_OR_EQUAL_TO'
        | 'LESS_THAN'
        | 'LESS_THAN_OR_EQUAL_TO'
        | 'CONTAINS'
        | 'STARTS_WITH'
        | 'IS_SET'
        | 'IS_NOT_SET';

      property?: string;

      value?: string | number | boolean;
    }

    export interface UnionMember0 {
      type: 'LAST';

      unit: 'DAYS' | 'WEEKS' | 'MONTHS';

      value: number;
    }

    export interface UnionMember1 {
      period:
        | 'TODAY'
        | 'YESTERDAY'
        | 'THIS_WEEK'
        | 'LAST_WEEK'
        | 'THIS_MONTH'
        | 'LAST_MONTH'
        | 'THIS_YEAR'
        | 'LAST_YEAR';

      type: 'CALENDAR_ALIGNED';
    }

    export interface UnionMember2 {
      from: string;

      to: string;

      type: 'FIXED';
    }

    export interface UnionMember3 {
      from: string;

      type: 'SINCE';
    }

    export interface Widget {
      measures: Array<Widget.Measure>;

      name: string;

      comparisonGroups?: Array<Widget.ComparisonGroup>;

      comparisonMode?: 'NONE' | 'PREVIOUS_PERIOD';

      description?: string;

      display?: 'LINE' | 'NUMBER' | 'RADAR' | 'STACKED_BAR' | 'TABLE';

      filters?: Array<Widget.Filter>;

      interval?: 'HOUR' | 'DAY' | 'WEEK' | 'MONTH';

      size?: 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE';
    }

    export namespace Widget {
      export interface Measure {
        aggregation?: 'COUNT' | 'AVG' | 'MIN' | 'MAX' | 'SUM' | 'MEDIAN' | 'PERCENTILE' | 'PASS_RATE';

        breakdown?: Measure.Breakdown;

        color?:
          | 'GREEN'
          | 'RED'
          | 'ORANGE'
          | 'PURPLE'
          | 'GREY'
          | 'BLUE'
          | 'PEACH'
          | 'TEAL'
          | 'INDIGO'
          | 'AMBER'
          | 'ROSE'
          | 'CYAN';

        distinctBy?: 'NONE' | 'CALL';

        filters?: Array<Measure.Filter>;

        isBaseline?: boolean;

        metric?: string;

        nestedAggregation?: 'COUNT' | 'AVG' | 'MIN' | 'MAX' | 'SUM' | 'MEDIAN' | 'PERCENTILE' | 'PASS_RATE';

        nestedAggregationPercentile?: number;

        passOperator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO'
          | 'CONTAINS'
          | 'STARTS_WITH';

        passValue?: string | number | boolean;

        percentile?: number;

        type?: 'METRIC' | 'CONVERSATION' | 'UPTIME';
      }

      export namespace Measure {
        export interface Breakdown {
          type: 'METRIC_PROPERTY' | 'CALL_PROPERTY' | 'AGENT_PROPERTY' | 'DATASET';

          property?: string;
        }

        export interface Filter {
          type:
            | 'METRIC_PROPERTY'
            | 'CALL_PROPERTY'
            | 'AGENT_PROPERTY'
            | 'CALL_ID'
            | 'MODALITY'
            | 'DATASET'
            | 'METRIC_VALUE';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'GREATER_THAN'
            | 'GREATER_THAN_OR_EQUAL_TO'
            | 'LESS_THAN'
            | 'LESS_THAN_OR_EQUAL_TO'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'IS_SET'
            | 'IS_NOT_SET';

          property?: string;

          value?: string | number | boolean;
        }
      }

      export interface ComparisonGroup {
        filters: Array<ComparisonGroup.Filter>;

        name: string;

        color?:
          | 'GREEN'
          | 'RED'
          | 'ORANGE'
          | 'PURPLE'
          | 'GREY'
          | 'BLUE'
          | 'PEACH'
          | 'TEAL'
          | 'INDIGO'
          | 'AMBER'
          | 'ROSE'
          | 'CYAN';
      }

      export namespace ComparisonGroup {
        export interface Filter {
          type:
            | 'METRIC_PROPERTY'
            | 'CALL_PROPERTY'
            | 'AGENT_PROPERTY'
            | 'CALL_ID'
            | 'MODALITY'
            | 'DATASET'
            | 'METRIC_VALUE';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'GREATER_THAN'
            | 'GREATER_THAN_OR_EQUAL_TO'
            | 'LESS_THAN'
            | 'LESS_THAN_OR_EQUAL_TO'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'IS_SET'
            | 'IS_NOT_SET';

          property?: string;

          value?: string | number | boolean;
        }
      }

      export interface Filter {
        type:
          | 'METRIC_PROPERTY'
          | 'CALL_PROPERTY'
          | 'AGENT_PROPERTY'
          | 'CALL_ID'
          | 'MODALITY'
          | 'DATASET'
          | 'METRIC_VALUE';

        operator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO'
          | 'CONTAINS'
          | 'STARTS_WITH'
          | 'IS_SET'
          | 'IS_NOT_SET';

        property?: string;

        value?: string | number | boolean;
      }
    }
  }

  export interface LiveReportConfig {
    kind: 'liveReport';

    name: string;

    agent?: string;

    cadence?: 'DAILY' | 'WEEKLY' | 'MONTHLY';

    dashboard?: string;

    deliveryHour?: number;

    description?: string;

    displayName?: string;

    enabled?: boolean;

    filters?: Array<LiveReportConfig.Filter>;

    includeTranscriptExcerpts?: boolean;

    notify?: LiveReportConfig.Notify;

    targets?: Array<LiveReportConfig.Target>;

    timezone?: string;
  }

  export namespace LiveReportConfig {
    export interface Filter {
      type: 'CALL_PROPERTY' | 'MODALITY' | 'DATASET' | 'METRIC_VALUE';

      operator?:
        | 'EQUALS'
        | 'NOT_EQUALS'
        | 'GREATER_THAN'
        | 'GREATER_THAN_OR_EQUAL_TO'
        | 'LESS_THAN'
        | 'LESS_THAN_OR_EQUAL_TO'
        | 'CONTAINS'
        | 'STARTS_WITH'
        | 'IS_SET'
        | 'IS_NOT_SET';

      property?: string;

      value?: string | number | boolean;
    }

    export interface Notify {
      email?: boolean | Array<string>;

      slack?: Array<Notify.Slack>;
    }

    export namespace Notify {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface Target {
      metric: string;

      value: number;

      aggregation?: 'PASS_RATE' | 'AVG' | 'MEDIAN' | 'PERCENTILE' | 'MIN' | 'MAX';

      comparator?: 'AT_LEAST' | 'AT_MOST';

      label?: string;

      passOperator?:
        | 'EQUALS'
        | 'NOT_EQUALS'
        | 'GREATER_THAN'
        | 'GREATER_THAN_OR_EQUAL_TO'
        | 'LESS_THAN'
        | 'LESS_THAN_OR_EQUAL_TO';

      passValue?: string | number | boolean;

      percentile?: number;
    }
  }

  export interface PronunciationListConfig {
    kind: 'pronunciationList';

    language: string;

    name: string;

    description?: string;

    displayName?: string;

    entries?: Array<string | PronunciationListConfig.UnionMember1>;
  }

  export namespace PronunciationListConfig {
    export interface UnionMember1 {
      word: string;

      pronunciations?: Array<UnionMember1.Pronunciation>;
    }

    export namespace UnionMember1 {
      export interface Pronunciation {
        ipa: string;
      }
    }
  }

  export interface KnowledgeBaseConfig {
    kind: 'knowledgeBase';

    name: string;

    content?: string;

    description?: string;

    displayName?: string;

    url?: string;
  }

  export interface ProjectConfig {
    kind: 'project';

    name: string;

    category?:
      | 'HEALTHCARE'
      | 'FINANCIAL'
      | 'RETAIL'
      | 'HOSPITALITY'
      | 'AUTOMOTIVE'
      | 'GOVERNMENT'
      | 'EDUCATION'
      | 'REAL_ESTATE'
      | 'OTHER';

    dataStorageRegion?: 'US_EAST_1' | 'EU_WEST_1';

    description?: string;

    displayName?: string;

    issueSensitivity?: 'LOW' | 'NORMAL' | 'HIGH';

    members?: Array<ProjectConfig.Member>;

    resources?: Array<
      | ProjectConfig.AgentConfig
      | ProjectConfig.HTTPRequestDefinitionConfig
      | ProjectConfig.PersonaConfig
      | ProjectConfig.ImprovFlowConfig
      | ProjectConfig.ScriptedFlowConfig
      | ProjectConfig.CollectorConfig
      | ProjectConfig.MetricConfig
      | ProjectConfig.APICheckMetricConfig
      | ProjectConfig.ThresholdMetricConfig
      | ProjectConfig.SimulationPlanConfig
      | ProjectConfig.QaSimulationPlanConfig
      | ProjectConfig.SimulationGroupConfig
      | ProjectConfig.AlertConfig
      | ProjectConfig.ToolConfig
      | ProjectConfig.DashboardConfig
      | ProjectConfig.LiveReportConfig
      | ProjectConfig.PronunciationListConfig
      | ProjectConfig.KnowledgeBaseConfig
    >;
  }

  export namespace ProjectConfig {
    export interface Member {
      email: string;

      role: 'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER';
    }

    export interface AgentConfig {
      kind: 'agent';

      name: string;

      autoimprove?: AgentConfig.Autoimprove;

      customId?: string | null;

      description?: string | null;

      /**
       * What the device the agent runs on brings to a call: its tools, and what it says
       * about where it is. Tests use it when the agent's `deviceToolSource` is `DEVICE`,
       * and always mock its tools.
       */
      deviceTools?: AgentConfig.DeviceTools | null;

      displayName?: string;

      endpoints?: Array<AgentConfig.Endpoint>;

      greeting?: string;

      jobDescription?: string;

      knowledgeBases?: Array<string>;

      language?: string;

      llm?: AgentConfig.Llm;

      modalities?: Array<'voice' | 'chat' | 'call'>;

      prompt?: string | null;

      provider?:
        | 'roark'
        | 'custom'
        | 'vapi'
        | 'retell'
        | 'elevenlabs'
        | 'livekit'
        | 'livekit-self-hosted'
        | 'leaping'
        | 'bland'
        | 'api'
        | 'kore'
        | 'google-ces'
        | 'pipecat-cloud'
        | 'pipecat-self-hosted';

      setUpMetrics?: boolean;

      setUpTests?: boolean;

      settings?: AgentConfig.Settings;

      stt?: AgentConfig.Stt;

      tools?: Array<string>;

      tts?: AgentConfig.Tts;

      voice?: string;
    }

    export namespace AgentConfig {
      export interface Autoimprove {
        autopilot?: 'PREPARE' | 'OFF';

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
       * What the device the agent runs on brings to a call: its tools, and what it says
       * about where it is. Tests use it when the agent's `deviceToolSource` is `DEVICE`,
       * and always mock its tools.
       */
      export interface DeviceTools {
        /**
         * The tools of the device, at most 64, and 64 KB as JSON without their answers.
         */
        tools: Array<DeviceTools.Tool>;

        /**
         * A name for the device, shown where a test used it.
         */
        name?: string;

        /**
         * What a device would tell the agent about where it is, at most 8192 bytes.
         */
        place?: string;

        /**
         * The IANA timezone of the place. The agent is told the current time there when a
         * test starts.
         */
        timezone?: string;
      }

      export namespace DeviceTools {
        /**
         * One tool the device brings, as the device sends it, and with `answers` what it
         * answers in tests. No test reaches a real device. Left out, `answers` stay as
         * they are.
         */
        export interface Tool {
          description: string;

          name: string;

          answers?: Array<Tool.Answer>;

          changesData?: boolean;

          parameters?: Tool.Parameters;

          timeoutMs?: number;
        }

        export namespace Tool {
          /**
           * One mock answer of a tool. `argumentMatch` lists the arguments it is for, by
           * name, and without it the answer is for every call. `outcome` is what the tool
           * does: `ANSWERS` (the default) gives `response`, `FAILS` says that it failed,
           * with `message`, `NO_ANSWER` says nothing until its time is up, and
           * `NOT_CONNECTED` cannot be reached. `responses` are given one after the other,
           * then `response`. `response` and `responses` go only with `ANSWERS`, and
           * `message` only with `FAILS`.
           */
          export interface Answer {
            argumentMatch?: { [key: string]: string | number | boolean | null };

            message?: string;

            outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

            response?: unknown;

            responses?: Array<unknown>;
          }

          export interface Parameters {
            type: 'object';

            $defs?: { [key: string]: { [key: string]: unknown } };

            definitions?: { [key: string]: { [key: string]: unknown } };

            properties?: { [key: string]: { [key: string]: unknown } };

            required?: Array<string>;
          }
        }
      }

      export interface Endpoint {
        direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

        environment?: string;

        outboundDialHttpRequestDefinition?: string;

        outboundDialType?: 'NONE' | 'HTTP_REQUEST';

        type?: 'PHONE' | 'WEBSOCKET';

        value?: string;
      }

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
      }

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

        knowledgeBases?: Array<string>;

        language?: string | null;

        modalities?: Array<'voice' | 'chat' | 'call'>;

        subAgents?: Array<Settings.SubAgent>;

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
        export interface SubAgent {
          key: string;

          handoffs?: Array<SubAgent.Handoff>;

          isInitial?: boolean;

          modelConfigs?: Array<SubAgent.UnionMember0 | SubAgent.UnionMember1>;

          name?: string | null;

          systemPrompt?: string | null;

          tools?: Array<string>;
        }

        export namespace SubAgent {
          export interface Handoff {
            description: string;

            to: string;

            history?: 'SHARED' | 'NONE';

            note?: string | null;

            once?: boolean;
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
        }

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
      }

      export interface Tts {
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

        model?: string;
      }
    }

    export interface HTTPRequestDefinitionConfig {
      kind: 'httpRequestDefinition';

      name: string;

      url: string;

      body?: string;

      description?: string | null;

      headers?: { [key: string]: string };

      maxAttempts?: number;

      method?: 'POST' | 'PUT' | 'PATCH' | 'GET';

      timeoutMs?: number;
    }

    export interface PersonaConfig {
      accent:
        | 'US'
        | 'US_X_SOUTH'
        | 'GB'
        | 'ES'
        | 'DE'
        | 'IN'
        | 'FR'
        | 'NL'
        | 'SA'
        | 'GR'
        | 'AU'
        | 'IT'
        | 'ID'
        | 'TH'
        | 'JP'
        | 'NZ'
        | 'PH'
        | 'SG'
        | 'MY'
        | 'HK'
        | 'TR'
        | 'PT'
        | 'IL'
        | 'VN';

      gender: 'MALE' | 'FEMALE';

      kind: 'persona';

      language:
        | 'EN'
        | 'ES'
        | 'DE'
        | 'HI'
        | 'FR'
        | 'NL'
        | 'AR'
        | 'EL'
        | 'IT'
        | 'ID'
        | 'TH'
        | 'JA'
        | 'TL'
        | 'MS'
        | 'ZH'
        | 'TR'
        | 'PT'
        | 'HE'
        | 'GU'
        | 'MR'
        | 'TA'
        | 'TE'
        | 'VI';

      name: string;

      age?: 'CHILD' | 'TEENAGER' | 'ADULT' | 'ELDERLY';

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
        | 'TRAIN';

      backstoryPrompt?: string | null;

      baseEmotion?:
        | 'NEUTRAL'
        | 'CHEERFUL'
        | 'CONFUSED'
        | 'FRUSTRATED'
        | 'SKEPTICAL'
        | 'RUSHED'
        | 'DISTRACTED'
        | 'ANGRY'
        | 'ANXIOUS'
        | 'SAD';

      confirmationStyle?: 'EXPLICIT' | 'VAGUE';

      description?: string | null;

      displayName?: string;

      hasDisfluencies?: boolean;

      idleMessageMaxSpokenCount?: number;

      idleMessageResetCountOnUserSpeechEnabled?: boolean;

      idleMessages?: Array<string> | null;

      idleTimeoutSeconds?: number;

      intentClarity?: 'CLEAR' | 'INDIRECT' | 'VAGUE';

      interruption?: 'OFF' | 'BACKCHANNEL' | 'OCCASIONAL' | 'HEAVY';

      memoryReliability?: 'HIGH' | 'LOW';

      properties?: { [key: string]: unknown };

      responseTiming?: 'RELAXED' | 'NORMAL' | 'QUICK' | 'BARGE_IN';

      secondaryLanguage?: 'EN';

      speechClarity?: 'CLEAR' | 'VAGUE' | 'RAMBLING';

      speechPace?: 'SUPER_SLOW' | 'SLOW' | 'NORMAL' | 'FAST' | 'SUPER_FAST';

      understoodLanguages?: Array<
        | 'EN'
        | 'ES'
        | 'DE'
        | 'HI'
        | 'FR'
        | 'NL'
        | 'AR'
        | 'EL'
        | 'IT'
        | 'ID'
        | 'TH'
        | 'JA'
        | 'TL'
        | 'MS'
        | 'ZH'
        | 'TR'
        | 'PT'
        | 'HE'
        | 'GU'
        | 'MR'
        | 'TA'
        | 'TE'
        | 'VI'
      >;
    }

    export interface ImprovFlowConfig {
      agents: Array<string>;

      happyPath: ImprovFlowConfig.HappyPath;

      kind: 'flow';

      name: string;

      type: 'improv';

      description?: string | null;

      edgeCases?: Array<ImprovFlowConfig.EdgeCase>;

      expectations?: Array<string>;

      folder?: string;

      mockAnswers?: Array<ImprovFlowConfig.MockAnswer>;

      title?: string;
    }

    export namespace ImprovFlowConfig {
      export interface HappyPath {
        environment: string;

        persona: string;

        expectations?: Array<string>;

        holdInstructions?: string;

        holdMaxSeconds?: number;

        holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER';

        openingLine?: string;

        prompt?: string;

        title?: string;
      }

      export interface EdgeCase {
        name: string;

        environment?: string;

        expectations?: Array<string>;

        holdInstructions?: string;

        holdMaxSeconds?: number;

        holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER';

        includeFlowExpectations?: boolean;

        mockAnswers?: Array<EdgeCase.MockAnswer>;

        openingLine?: string;

        persona?: string;

        prompt?: string;

        title?: string;
      }

      export namespace EdgeCase {
        /**
         * One mock answer of a tool in one flow or edge case, naming its `toolName`.
         * `argumentMatch` lists the arguments it is for, by name, and without it the
         * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
         * default) gives `response`, `FAILS` says that it failed, with `message`,
         * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
         * reached. `responses` are given one after the other, then `response`. `response`
         * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
         */
        export interface MockAnswer {
          toolName: string;

          argumentMatch?: { [key: string]: string | number | boolean | null };

          message?: string;

          outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

          response?: unknown;

          responses?: Array<unknown>;
        }
      }

      /**
       * One mock answer of a tool in one flow or edge case, naming its `toolName`.
       * `argumentMatch` lists the arguments it is for, by name, and without it the
       * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
       * default) gives `response`, `FAILS` says that it failed, with `message`,
       * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
       * reached. `responses` are given one after the other, then `response`. `response`
       * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
       */
      export interface MockAnswer {
        toolName: string;

        argumentMatch?: { [key: string]: string | number | boolean | null };

        message?: string;

        outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

        response?: unknown;

        responses?: Array<unknown>;
      }
    }

    export interface ScriptedFlowConfig {
      graph: Array<ConfigFlowStep>;

      kind: 'flow';

      name: string;

      type: 'scripted';

      adherence?: 'LOOSE' | 'STRICT';

      agents?: Array<string>;

      branchingMode?: 'DETERMINISTIC' | 'ADAPTIVE';

      description?: string | null;

      environment?: string;

      expectations?: Array<string>;

      folder?: string;

      mockAnswers?: Array<ScriptedFlowConfig.MockAnswer>;

      offScript?: ScriptedFlowConfig.OffScript;

      persona?: string;

      title?: string;
    }

    export namespace ScriptedFlowConfig {
      /**
       * One mock answer of a tool in one flow or edge case, naming its `toolName`.
       * `argumentMatch` lists the arguments it is for, by name, and without it the
       * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
       * default) gives `response`, `FAILS` says that it failed, with `message`,
       * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
       * reached. `responses` are given one after the other, then `response`. `response`
       * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
       */
      export interface MockAnswer {
        toolName: string;

        argumentMatch?: { [key: string]: string | number | boolean | null };

        message?: string;

        outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

        response?: unknown;

        responses?: Array<unknown>;
      }

      export interface OffScript {
        maxAttempts?: number;

        reaction?: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

        sayLine?: string;

        then?: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

        waitSeconds?: number;
      }
    }

    export interface CollectorConfig {
      kind: 'collector';

      metrics: Array<string | CollectorConfig.CollectorMetricConfig>;

      modality: 'voice' | 'chat' | 'call';

      name: string;

      displayName?: string;

      filters?: Array<CollectorConfig.Filter>;

      status?: 'ACTIVE' | 'INACTIVE';
    }

    export namespace CollectorConfig {
      export interface CollectorMetricConfig {
        metric: string;

        excludedPhrases?: Array<string>;

        pronunciation?: CollectorMetricConfig.Pronunciation;

        screeningBrief?: string;

        verifiedProperties?: Array<string>;

        voicemailScript?: string;
      }

      export namespace CollectorMetricConfig {
        export interface Pronunciation {
          list: string;

          strictness?: 'STRICT' | 'NORMAL' | 'LENIENT';
        }
      }

      export interface Filter {
        conditions: Array<Filter.UnionMember0 | Filter.UnionMember1>;
      }

      export namespace Filter {
        export interface UnionMember0 {
          key: string;

          type:
            | 'AGENT'
            | 'CALL_SOURCE'
            | 'CALL_PROPERTY'
            | 'INTEGRATION'
            | 'CALL_DIRECTION'
            | 'CALL_ENDED_STATUS';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'GREATER_THAN'
            | 'LESS_THAN'
            | 'GREATER_THAN_OR_EQUALS'
            | 'LESS_THAN_OR_EQUALS';

          value?: string;
        }

        export interface UnionMember1 {
          operator: 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS';

          type: 'CALL_DURATION';

          value: string;
        }
      }
    }

    export interface MetricConfig {
      kind: 'metric';

      name: string;

      prompt: string;

      type: 'BOOLEAN' | 'SCALE' | 'NUMERIC' | 'TEXT' | 'CLASSIFICATION';

      applicabilityCondition?: string;

      calculationType?: 'LLM_JUDGE';

      contexts?: Array<'CALL' | 'SEGMENT' | 'TURN'>;

      displayName?: string;

      falseLabel?: string;

      gradesShortCalls?: boolean;

      maxSelections?: number;

      options?: Array<MetricConfig.Option>;

      participantRole?: 'AGENT' | 'CUSTOMER';

      scaleLabels?: Array<MetricConfig.ScaleLabel>;

      scaleMax?: number;

      scaleMin?: number;

      scope?: 'GLOBAL' | 'PER_PARTICIPANT';

      trueLabel?: string;
    }

    export namespace MetricConfig {
      export interface Option {
        displayOrder: number;

        label: string;

        description?: string;
      }

      export interface ScaleLabel {
        displayOrder: number;

        label: string;

        rangeMax: number;

        rangeMin: number;

        colorHex?: string;

        description?: string;
      }
    }

    export interface APICheckMetricConfig {
      calculationType: 'HTTP_REQUEST';

      httpRequest: APICheckMetricConfig.HTTPRequest;

      kind: 'metric';

      name: string;

      displayName?: string;

      falseLabel?: string;

      gradesShortCalls?: boolean;

      trueLabel?: string;
    }

    export namespace APICheckMetricConfig {
      export interface HTTPRequest {
        url: string;

        body?: string;

        headers?: { [key: string]: string };

        maxAttempts?: number;

        method?: 'GET' | 'POST';

        timeoutMs?: number;
      }
    }

    export interface ThresholdMetricConfig {
      calculationType: 'THRESHOLD';

      kind: 'metric';

      name: string;

      operator:
        | 'GREATER_THAN'
        | 'GREATER_THAN_OR_EQUALS'
        | 'LESS_THAN'
        | 'LESS_THAN_OR_EQUALS'
        | 'EQUALS'
        | 'NOT_EQUALS';

      sourceMetric: string;

      value: string | number | boolean;

      aggregationMode?: 'EACH' | 'COUNT' | 'AVERAGE' | 'MIN' | 'MAX' | 'MEDIAN' | 'P95' | 'P99' | 'SUM';

      countThreshold?: number;

      falseLabel?: string;

      opensIssues?: boolean;

      sourceParticipantRole?: 'AGENT' | 'CUSTOMER';

      sourceVariant?: string;

      trueLabel?: string;
    }

    export interface SimulationPlanConfig {
      agentEndpoints: Array<SimulationPlanConfig.AgentEndpoint>;

      direction: 'INBOUND' | 'OUTBOUND';

      kind: 'simulationPlan';

      maxDurationSeconds: number;

      metrics: Array<string | SimulationPlanConfig.SimulationPlanMetricConfig>;

      name: string;

      callsPerSecond?: number | null;

      description?: string | null;

      endCallPhrases?: Array<string>;

      endCallReasons?: Array<string>;

      enrichWithLiveConversation?: boolean;

      executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

      flowSequences?: Array<SimulationPlanConfig.FlowSequence>;

      flows?: Array<SimulationPlanConfig.Flow>;

      includeAutomaticMetrics?: boolean;

      includeFlowMetrics?: boolean;

      iterations?: number;

      maxConcurrentJobs?: number;

      maxInvalidatedRetries?: number;

      maxNoResponseRetries?: number;

      noResponseRetryBackoffSeconds?: number;

      notify?: SimulationPlanConfig.Notify;

      rampUpSeconds?: number | null;

      schedule?:
        | SimulationPlanConfig.UnionMember0
        | SimulationPlanConfig.UnionMember1
        | SimulationPlanConfig.UnionMember2
        | SimulationPlanConfig.UnionMember3
        | SimulationPlanConfig.UnionMember4
        | SimulationPlanConfig.UnionMember5;

      silenceTimeoutSeconds?: number;

      template?: 'manual';
    }

    export namespace SimulationPlanConfig {
      export interface AgentEndpoint {
        agent: string;

        direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

        environment?: string;

        value?: string;
      }

      export interface SimulationPlanMetricConfig {
        metric: string;

        minPassRate?: number;

        pronunciation?: SimulationPlanMetricConfig.Pronunciation;
      }

      export namespace SimulationPlanMetricConfig {
        export interface Pronunciation {
          list: string;

          strictness?: 'STRICT' | 'NORMAL' | 'LENIENT';
        }
      }

      export interface FlowSequence {
        name: string;

        steps: Array<FlowSequence.Step>;

        customers?: Array<FlowSequence.Customer>;

        iterations?: number;

        onStepFailure?: 'stop' | 'continue';

        waitBetweenStepsSeconds?: number;
      }

      export namespace FlowSequence {
        export interface Step {
          edgeCase?: string;

          flow?: string;

          system?: string;

          variables?: { [key: string]: string };
        }

        export interface Customer {
          persona: string;

          label?: string;

          variables?: { [key: string]: string };
        }
      }

      export interface Flow {
        edgeCases?: Array<string>;

        environmentOverride?: string;

        flow?: string;

        happyPath?: boolean;

        personaOverride?: string;

        system?: string;
      }

      export interface Notify {
        email?: boolean | Array<string>;

        slack?: Array<Notify.Slack>;
      }

      export namespace Notify {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface UnionMember0 {
        type: 'hourly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        minute?: number;

        timezone?: string;
      }

      export interface UnionMember1 {
        everyMinutes: number;

        type: 'interval';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember2 {
        time: string;

        type: 'daily';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember3 {
        days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

        time: string;

        type: 'weekly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember4 {
        dayOfMonth: number;

        time: string;

        type: 'monthly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember5 {
        at: string;

        type: 'once';

        enabled?: boolean;

        timezone?: string;
      }
    }

    export interface QaSimulationPlanConfig {
      agentEndpoints: Array<QaSimulationPlanConfig.AgentEndpoint>;

      direction: 'INBOUND' | 'OUTBOUND';

      environment: string;

      kind: 'simulationPlan';

      maxDurationSeconds: number;

      name: string;

      persona: string;

      questions: Array<QaSimulationPlanConfig.Question>;

      template: 'question-answer-check';

      callsPerSecond?: number | null;

      description?: string | null;

      endCallPhrases?: Array<string>;

      endCallReasons?: Array<string>;

      enrichWithLiveConversation?: boolean;

      executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

      gradeWithKnowledgeBase?: boolean;

      includeAutomaticMetrics?: boolean;

      includeFlowMetrics?: boolean;

      iterations?: number;

      maxConcurrentJobs?: number;

      maxInvalidatedRetries?: number;

      maxNoResponseRetries?: number;

      metrics?: Array<string>;

      noResponseRetryBackoffSeconds?: number;

      notify?: QaSimulationPlanConfig.Notify;

      rampUpSeconds?: number | null;

      schedule?:
        | QaSimulationPlanConfig.UnionMember0
        | QaSimulationPlanConfig.UnionMember1
        | QaSimulationPlanConfig.UnionMember2
        | QaSimulationPlanConfig.UnionMember3
        | QaSimulationPlanConfig.UnionMember4
        | QaSimulationPlanConfig.UnionMember5;

      silenceTimeoutSeconds?: number;
    }

    export namespace QaSimulationPlanConfig {
      export interface AgentEndpoint {
        agent: string;

        direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

        environment?: string;

        value?: string;
      }

      export interface Question {
        ask: string;

        expect?: string;

        name?: string;
      }

      export interface Notify {
        email?: boolean | Array<string>;

        slack?: Array<Notify.Slack>;
      }

      export namespace Notify {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface UnionMember0 {
        type: 'hourly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        minute?: number;

        timezone?: string;
      }

      export interface UnionMember1 {
        everyMinutes: number;

        type: 'interval';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember2 {
        time: string;

        type: 'daily';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember3 {
        days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

        time: string;

        type: 'weekly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember4 {
        dayOfMonth: number;

        time: string;

        type: 'monthly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember5 {
        at: string;

        type: 'once';

        enabled?: boolean;

        timezone?: string;
      }
    }

    export interface SimulationGroupConfig {
      kind: 'simulationGroup';

      name: string;

      plans: Array<string>;

      description?: string | null;

      notify?: SimulationGroupConfig.Notify;

      schedule?:
        | SimulationGroupConfig.UnionMember0
        | SimulationGroupConfig.UnionMember1
        | SimulationGroupConfig.UnionMember2
        | SimulationGroupConfig.UnionMember3
        | SimulationGroupConfig.UnionMember4
        | SimulationGroupConfig.UnionMember5;
    }

    export namespace SimulationGroupConfig {
      export interface Notify {
        email?: boolean | Array<string>;

        slack?: Array<Notify.Slack>;
      }

      export namespace Notify {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface UnionMember0 {
        type: 'hourly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        minute?: number;

        timezone?: string;
      }

      export interface UnionMember1 {
        everyMinutes: number;

        type: 'interval';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember2 {
        time: string;

        type: 'daily';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember3 {
        days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

        time: string;

        type: 'weekly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember4 {
        dayOfMonth: number;

        time: string;

        type: 'monthly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember5 {
        at: string;

        type: 'once';

        enabled?: boolean;

        timezone?: string;
      }
    }

    export interface AlertConfig {
      kind: 'alert';

      name: string;

      trigger:
        | AlertConfig.AlertThresholdTrigger
        | AlertConfig.AlertEventTrigger
        | AlertConfig.AlertSimulationTrigger;

      actions?: AlertConfig.Actions;

      displayName?: string;

      enabled?: boolean;
    }

    export namespace AlertConfig {
      export interface AlertThresholdTrigger {
        metric: string;

        type: 'threshold';

        aggregation?: 'COUNT' | 'RATE_PER_MINUTE' | 'MEAN' | 'SUM';

        consecutiveOpen?: number;

        consecutiveResolve?: number;

        evaluation?: 'WINDOW' | 'EACH_CALL';

        filters?: Array<AlertThresholdTrigger.Filter>;

        grouping?: 'NONE' | 'BY_AGENT';

        metricVariant?: string;

        minSampleSize?: number;

        operator?: 'GT' | 'GTE' | 'LT' | 'LTE';

        resolveWhen?: 'CHECKS_PASS' | 'NO_FAILURES_FOR';

        scope?: 'ALL' | 'LIVE' | 'SIMULATED';

        thresholdValue?: number;

        windowMinutes?: number;
      }

      export namespace AlertThresholdTrigger {
        export interface Filter {
          conditions: Array<Filter.UnionMember0 | Filter.UnionMember1>;
        }

        export namespace Filter {
          export interface UnionMember0 {
            key: string;

            type:
              | 'AGENT'
              | 'CALL_SOURCE'
              | 'CALL_PROPERTY'
              | 'INTEGRATION'
              | 'CALL_DIRECTION'
              | 'CALL_ENDED_STATUS';

            operator?:
              | 'EQUALS'
              | 'NOT_EQUALS'
              | 'CONTAINS'
              | 'STARTS_WITH'
              | 'GREATER_THAN'
              | 'LESS_THAN'
              | 'GREATER_THAN_OR_EQUALS'
              | 'LESS_THAN_OR_EQUALS';

            value?: string;
          }

          export interface UnionMember1 {
            operator: 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS';

            type: 'CALL_DURATION';

            value: string;
          }
        }
      }

      export interface AlertEventTrigger {
        events: Array<
          | 'CALL_ANALYSIS_COMPLETED'
          | 'CALL_ANALYSIS_FAILED'
          | 'CALL_ANALYSIS_CANCELLED'
          | 'SIMULATION_RUN_PLAN_JOB_STARTED'
          | 'SIMULATION_RUN_PLAN_JOB_COMPLETED'
          | 'SIMULATION_RUN_PLAN_JOB_FAILED'
          | 'SIMULATION_RUN_PLAN_JOB_CANCELLED'
          | 'SIMULATION_JOB_STARTED'
          | 'SIMULATION_JOB_COMPLETED'
          | 'SIMULATION_JOB_FAILED'
          | 'SIMULATION_JOB_CANCELLED'
          | 'METRIC_COLLECTION_JOB_COMPLETED'
          | 'METRIC_COLLECTION_JOB_FAILED'
          | 'CHAT_ANALYSIS_COMPLETED'
          | 'CHAT_ANALYSIS_FAILED'
          | 'ISSUE_OPENED'
          | 'ISSUE_RESOLVED'
          | 'SIMULATION_RESOURCE_GENERATION_COMPLETED'
          | 'SIMULATION_RESOURCE_GENERATION_FAILED'
        >;

        type: 'event';
      }

      export interface AlertSimulationTrigger {
        conditions: Array<'SUCCESS' | 'FAILURE' | 'THRESHOLD_FAILED'>;

        type: 'simulation';

        deliveryFormat?: 'MESSAGE' | 'PDF';

        plan?: string;
      }

      export interface Actions {
        slack?: Array<Actions.Slack>;

        webhooks?: Array<string>;
      }

      export namespace Actions {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }
    }

    export interface ToolConfig {
      kind: 'tool';

      name: string;

      agent?: string;

      changesData?: boolean;

      description?: string | null;

      expectedResult?: string | null;

      handler?:
        | ToolConfig.UnionMember0
        | ToolConfig.UnionMember1
        | ToolConfig.UnionMember2
        | ToolConfig.ToolDeviceHandler;

      /**
       * What the tool does in tests: `REAL` really calls it, `MOCK` never does and gives
       * its mock answers, or "Done." without one that fits. `null` takes the choice
       * back. A new tool that changes data starts as `MOCK` when this is left out.
       */
      inTests?: 'REAL' | 'MOCK' | null;

      invocationCriteria?: string | null;

      messages?: ToolConfig.Messages;

      mockAnswers?: Array<ToolConfig.MockAnswer>;

      parameters?: { [key: string]: 'string' | 'number' | 'boolean' };

      responseFields?: Array<string>;
    }

    export namespace ToolConfig {
      export interface UnionMember0 {
        type: 'http';

        url: string;

        body?: string;

        headers?: { [key: string]: string };

        method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

        timeoutMs?: number;
      }

      export interface UnionMember1 {
        appointmentTypes: Array<UnionMember1.AppointmentType>;

        calendarConnection: string;

        operation:
          | 'CHECK_AVAILABILITY'
          | 'BOOK'
          | 'LOOKUP_BOOKING'
          | 'RESCHEDULE'
          | 'CANCEL'
          | 'LIST_BOOKINGS';

        type: 'calendar';

        simulate?: boolean | null;
      }

      export namespace UnionMember1 {
        export interface AppointmentType {
          name: string;

          calendarTarget?: string | null;

          durationMinutes?: number | null;

          eventTypeId?: number | null;

          eventTypeUri?: string | null;

          goHighLevelCalendar?: string | null;

          whenToUse?: string | null;
        }
      }

      export interface UnionMember2 {
        type: 'transfer';

        briefing?: UnionMember2.UnionMember0 | UnionMember2.UnionMember1;

        extension?: string;

        headers?: { [key: string]: string };

        lookup?: UnionMember2.Lookup;

        to?: string;
      }

      export namespace UnionMember2 {
        export interface UnionMember0 {
          text: string;

          type: 'text';
        }

        export interface UnionMember1 {
          type: 'summary';
        }

        export interface Lookup {
          url: string;

          body?: string;

          headers?: { [key: string]: string };

          method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

          timeoutMs?: number;
        }
      }

      export interface ToolDeviceHandler {
        type: 'device';

        timeoutMs?: number;
      }

      export interface Messages {
        before?: string;

        failure?: string;

        slow?: string;
      }

      /**
       * One mock answer of a tool. `argumentMatch` lists the arguments it is for, by
       * name, and without it the answer is for every call. `outcome` is what the tool
       * does: `ANSWERS` (the default) gives `response`, `FAILS` says that it failed,
       * with `message`, `NO_ANSWER` says nothing until its time is up, and
       * `NOT_CONNECTED` cannot be reached. `responses` are given one after the other,
       * then `response`. `response` and `responses` go only with `ANSWERS`, and
       * `message` only with `FAILS`.
       */
      export interface MockAnswer {
        argumentMatch?: { [key: string]: string | number | boolean | null };

        message?: string;

        outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

        response?: unknown;

        responses?: Array<unknown>;
      }
    }

    export interface DashboardConfig {
      kind: 'dashboard';

      name: string;

      description?: string;

      displayName?: string;

      filters?: Array<DashboardConfig.Filter>;

      isDefault?: boolean;

      timeRange?:
        | DashboardConfig.UnionMember0
        | DashboardConfig.UnionMember1
        | DashboardConfig.UnionMember2
        | DashboardConfig.UnionMember3;

      widgets?: Array<DashboardConfig.Widget>;
    }

    export namespace DashboardConfig {
      export interface Filter {
        type:
          | 'METRIC_PROPERTY'
          | 'CALL_PROPERTY'
          | 'AGENT_PROPERTY'
          | 'CALL_ID'
          | 'MODALITY'
          | 'DATASET'
          | 'METRIC_VALUE';

        operator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO'
          | 'CONTAINS'
          | 'STARTS_WITH'
          | 'IS_SET'
          | 'IS_NOT_SET';

        property?: string;

        value?: string | number | boolean;
      }

      export interface UnionMember0 {
        type: 'LAST';

        unit: 'DAYS' | 'WEEKS' | 'MONTHS';

        value: number;
      }

      export interface UnionMember1 {
        period:
          | 'TODAY'
          | 'YESTERDAY'
          | 'THIS_WEEK'
          | 'LAST_WEEK'
          | 'THIS_MONTH'
          | 'LAST_MONTH'
          | 'THIS_YEAR'
          | 'LAST_YEAR';

        type: 'CALENDAR_ALIGNED';
      }

      export interface UnionMember2 {
        from: string;

        to: string;

        type: 'FIXED';
      }

      export interface UnionMember3 {
        from: string;

        type: 'SINCE';
      }

      export interface Widget {
        measures: Array<Widget.Measure>;

        name: string;

        comparisonGroups?: Array<Widget.ComparisonGroup>;

        comparisonMode?: 'NONE' | 'PREVIOUS_PERIOD';

        description?: string;

        display?: 'LINE' | 'NUMBER' | 'RADAR' | 'STACKED_BAR' | 'TABLE';

        filters?: Array<Widget.Filter>;

        interval?: 'HOUR' | 'DAY' | 'WEEK' | 'MONTH';

        size?: 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE';
      }

      export namespace Widget {
        export interface Measure {
          aggregation?: 'COUNT' | 'AVG' | 'MIN' | 'MAX' | 'SUM' | 'MEDIAN' | 'PERCENTILE' | 'PASS_RATE';

          breakdown?: Measure.Breakdown;

          color?:
            | 'GREEN'
            | 'RED'
            | 'ORANGE'
            | 'PURPLE'
            | 'GREY'
            | 'BLUE'
            | 'PEACH'
            | 'TEAL'
            | 'INDIGO'
            | 'AMBER'
            | 'ROSE'
            | 'CYAN';

          distinctBy?: 'NONE' | 'CALL';

          filters?: Array<Measure.Filter>;

          isBaseline?: boolean;

          metric?: string;

          nestedAggregation?: 'COUNT' | 'AVG' | 'MIN' | 'MAX' | 'SUM' | 'MEDIAN' | 'PERCENTILE' | 'PASS_RATE';

          nestedAggregationPercentile?: number;

          passOperator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'GREATER_THAN'
            | 'GREATER_THAN_OR_EQUAL_TO'
            | 'LESS_THAN'
            | 'LESS_THAN_OR_EQUAL_TO'
            | 'CONTAINS'
            | 'STARTS_WITH';

          passValue?: string | number | boolean;

          percentile?: number;

          type?: 'METRIC' | 'CONVERSATION' | 'UPTIME';
        }

        export namespace Measure {
          export interface Breakdown {
            type: 'METRIC_PROPERTY' | 'CALL_PROPERTY' | 'AGENT_PROPERTY' | 'DATASET';

            property?: string;
          }

          export interface Filter {
            type:
              | 'METRIC_PROPERTY'
              | 'CALL_PROPERTY'
              | 'AGENT_PROPERTY'
              | 'CALL_ID'
              | 'MODALITY'
              | 'DATASET'
              | 'METRIC_VALUE';

            operator?:
              | 'EQUALS'
              | 'NOT_EQUALS'
              | 'GREATER_THAN'
              | 'GREATER_THAN_OR_EQUAL_TO'
              | 'LESS_THAN'
              | 'LESS_THAN_OR_EQUAL_TO'
              | 'CONTAINS'
              | 'STARTS_WITH'
              | 'IS_SET'
              | 'IS_NOT_SET';

            property?: string;

            value?: string | number | boolean;
          }
        }

        export interface ComparisonGroup {
          filters: Array<ComparisonGroup.Filter>;

          name: string;

          color?:
            | 'GREEN'
            | 'RED'
            | 'ORANGE'
            | 'PURPLE'
            | 'GREY'
            | 'BLUE'
            | 'PEACH'
            | 'TEAL'
            | 'INDIGO'
            | 'AMBER'
            | 'ROSE'
            | 'CYAN';
        }

        export namespace ComparisonGroup {
          export interface Filter {
            type:
              | 'METRIC_PROPERTY'
              | 'CALL_PROPERTY'
              | 'AGENT_PROPERTY'
              | 'CALL_ID'
              | 'MODALITY'
              | 'DATASET'
              | 'METRIC_VALUE';

            operator?:
              | 'EQUALS'
              | 'NOT_EQUALS'
              | 'GREATER_THAN'
              | 'GREATER_THAN_OR_EQUAL_TO'
              | 'LESS_THAN'
              | 'LESS_THAN_OR_EQUAL_TO'
              | 'CONTAINS'
              | 'STARTS_WITH'
              | 'IS_SET'
              | 'IS_NOT_SET';

            property?: string;

            value?: string | number | boolean;
          }
        }

        export interface Filter {
          type:
            | 'METRIC_PROPERTY'
            | 'CALL_PROPERTY'
            | 'AGENT_PROPERTY'
            | 'CALL_ID'
            | 'MODALITY'
            | 'DATASET'
            | 'METRIC_VALUE';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'GREATER_THAN'
            | 'GREATER_THAN_OR_EQUAL_TO'
            | 'LESS_THAN'
            | 'LESS_THAN_OR_EQUAL_TO'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'IS_SET'
            | 'IS_NOT_SET';

          property?: string;

          value?: string | number | boolean;
        }
      }
    }

    export interface LiveReportConfig {
      kind: 'liveReport';

      name: string;

      agent?: string;

      cadence?: 'DAILY' | 'WEEKLY' | 'MONTHLY';

      dashboard?: string;

      deliveryHour?: number;

      description?: string;

      displayName?: string;

      enabled?: boolean;

      filters?: Array<LiveReportConfig.Filter>;

      includeTranscriptExcerpts?: boolean;

      notify?: LiveReportConfig.Notify;

      targets?: Array<LiveReportConfig.Target>;

      timezone?: string;
    }

    export namespace LiveReportConfig {
      export interface Filter {
        type: 'CALL_PROPERTY' | 'MODALITY' | 'DATASET' | 'METRIC_VALUE';

        operator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO'
          | 'CONTAINS'
          | 'STARTS_WITH'
          | 'IS_SET'
          | 'IS_NOT_SET';

        property?: string;

        value?: string | number | boolean;
      }

      export interface Notify {
        email?: boolean | Array<string>;

        slack?: Array<Notify.Slack>;
      }

      export namespace Notify {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface Target {
        metric: string;

        value: number;

        aggregation?: 'PASS_RATE' | 'AVG' | 'MEDIAN' | 'PERCENTILE' | 'MIN' | 'MAX';

        comparator?: 'AT_LEAST' | 'AT_MOST';

        label?: string;

        passOperator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO';

        passValue?: string | number | boolean;

        percentile?: number;
      }
    }

    export interface PronunciationListConfig {
      kind: 'pronunciationList';

      language: string;

      name: string;

      description?: string;

      displayName?: string;

      entries?: Array<string | PronunciationListConfig.UnionMember1>;
    }

    export namespace PronunciationListConfig {
      export interface UnionMember1 {
        word: string;

        pronunciations?: Array<UnionMember1.Pronunciation>;
      }

      export namespace UnionMember1 {
        export interface Pronunciation {
          ipa: string;
        }
      }
    }

    export interface KnowledgeBaseConfig {
      kind: 'knowledgeBase';

      name: string;

      content?: string;

      description?: string;

      displayName?: string;

      url?: string;
    }
  }

  export interface Source {
    agents?: Array<Source.Agent>;

    branch?: string;

    commitSha?: string;

    /**
     * Whether the client read this from a GitHub Actions run or from git in the folder
     */
    origin?: 'GITHUB_ACTIONS' | 'GIT';

    /**
     * The repository on its host, without an address or a sign-in
     */
    repository?: string;

    repositoryHost?: string;

    /**
     * The folder the paths in the config are read from, from the top of the
     * repository: the config folder, or for a TypeScript config the folder the apply
     * ran in. Empty when it is the top itself
     */
    root?: string;

    /**
     * What an apply that changes nothing does with the repository and branch Roark
     * already has for an agent. `SAVE`, also when left out: this apply takes their
     * place. `SAVE_BRANCH`: its branch does, in the same repository only. `KEEP`: both
     * stay. What stayed is in `keptSources`. An apply that changes something always
     * takes their place
     */
    whenUnchanged?: 'SAVE' | 'SAVE_BRANCH' | 'KEEP';
  }

  export namespace Source {
    export interface Agent {
      /**
       * The name the config gives the agent
       */
      name: string;

      /**
       * The config file of the agent, from the top of the repository
       */
      file?: string;

      /**
       * The project the agent is listed under, in a bundle sent with an organization key
       */
      project?: string;

      /**
       * The files its values were loaded from with `file://`. `at` is where the value
       * is, such as `prompt` or `settings.subAgents.0.systemPrompt`
       */
      valueFiles?: Array<Agent.ValueFile>;
    }

    export namespace Agent {
      export interface ValueFile {
        at: string;

        file: string;
      }
    }
  }
}

export interface ConfigDiffParams {
  resources: Array<
    | ConfigDiffParams.AgentConfig
    | ConfigDiffParams.HTTPRequestDefinitionConfig
    | ConfigDiffParams.PersonaConfig
    | ConfigDiffParams.ImprovFlowConfig
    | ConfigDiffParams.ScriptedFlowConfig
    | ConfigDiffParams.CollectorConfig
    | ConfigDiffParams.MetricConfig
    | ConfigDiffParams.APICheckMetricConfig
    | ConfigDiffParams.ThresholdMetricConfig
    | ConfigDiffParams.SimulationPlanConfig
    | ConfigDiffParams.QaSimulationPlanConfig
    | ConfigDiffParams.SimulationGroupConfig
    | ConfigDiffParams.AlertConfig
    | ConfigDiffParams.ToolConfig
    | ConfigDiffParams.DashboardConfig
    | ConfigDiffParams.LiveReportConfig
    | ConfigDiffParams.PronunciationListConfig
    | ConfigDiffParams.KnowledgeBaseConfig
    | ConfigDiffParams.ProjectConfig
  >;

  prune?: boolean;

  saveAsDraft?: boolean;

  source?: ConfigDiffParams.Source;
}

export namespace ConfigDiffParams {
  export interface AgentConfig {
    kind: 'agent';

    name: string;

    autoimprove?: AgentConfig.Autoimprove;

    customId?: string | null;

    description?: string | null;

    /**
     * What the device the agent runs on brings to a call: its tools, and what it says
     * about where it is. Tests use it when the agent's `deviceToolSource` is `DEVICE`,
     * and always mock its tools.
     */
    deviceTools?: AgentConfig.DeviceTools | null;

    displayName?: string;

    endpoints?: Array<AgentConfig.Endpoint>;

    greeting?: string;

    jobDescription?: string;

    knowledgeBases?: Array<string>;

    language?: string;

    llm?: AgentConfig.Llm;

    modalities?: Array<'voice' | 'chat' | 'call'>;

    prompt?: string | null;

    provider?:
      | 'roark'
      | 'custom'
      | 'vapi'
      | 'retell'
      | 'elevenlabs'
      | 'livekit'
      | 'livekit-self-hosted'
      | 'leaping'
      | 'bland'
      | 'api'
      | 'kore'
      | 'google-ces'
      | 'pipecat-cloud'
      | 'pipecat-self-hosted';

    setUpMetrics?: boolean;

    setUpTests?: boolean;

    settings?: AgentConfig.Settings;

    stt?: AgentConfig.Stt;

    tools?: Array<string>;

    tts?: AgentConfig.Tts;

    voice?: string;
  }

  export namespace AgentConfig {
    export interface Autoimprove {
      autopilot?: 'PREPARE' | 'OFF';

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
     * What the device the agent runs on brings to a call: its tools, and what it says
     * about where it is. Tests use it when the agent's `deviceToolSource` is `DEVICE`,
     * and always mock its tools.
     */
    export interface DeviceTools {
      /**
       * The tools of the device, at most 64, and 64 KB as JSON without their answers.
       */
      tools: Array<DeviceTools.Tool>;

      /**
       * A name for the device, shown where a test used it.
       */
      name?: string;

      /**
       * What a device would tell the agent about where it is, at most 8192 bytes.
       */
      place?: string;

      /**
       * The IANA timezone of the place. The agent is told the current time there when a
       * test starts.
       */
      timezone?: string;
    }

    export namespace DeviceTools {
      /**
       * One tool the device brings, as the device sends it, and with `answers` what it
       * answers in tests. No test reaches a real device. Left out, `answers` stay as
       * they are.
       */
      export interface Tool {
        description: string;

        name: string;

        answers?: Array<Tool.Answer>;

        changesData?: boolean;

        parameters?: Tool.Parameters;

        timeoutMs?: number;
      }

      export namespace Tool {
        /**
         * One mock answer of a tool. `argumentMatch` lists the arguments it is for, by
         * name, and without it the answer is for every call. `outcome` is what the tool
         * does: `ANSWERS` (the default) gives `response`, `FAILS` says that it failed,
         * with `message`, `NO_ANSWER` says nothing until its time is up, and
         * `NOT_CONNECTED` cannot be reached. `responses` are given one after the other,
         * then `response`. `response` and `responses` go only with `ANSWERS`, and
         * `message` only with `FAILS`.
         */
        export interface Answer {
          argumentMatch?: { [key: string]: string | number | boolean | null };

          message?: string;

          outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

          response?: unknown;

          responses?: Array<unknown>;
        }

        export interface Parameters {
          type: 'object';

          $defs?: { [key: string]: { [key: string]: unknown } };

          definitions?: { [key: string]: { [key: string]: unknown } };

          properties?: { [key: string]: { [key: string]: unknown } };

          required?: Array<string>;
        }
      }
    }

    export interface Endpoint {
      direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

      environment?: string;

      outboundDialHttpRequestDefinition?: string;

      outboundDialType?: 'NONE' | 'HTTP_REQUEST';

      type?: 'PHONE' | 'WEBSOCKET';

      value?: string;
    }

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
    }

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

      knowledgeBases?: Array<string>;

      language?: string | null;

      modalities?: Array<'voice' | 'chat' | 'call'>;

      subAgents?: Array<Settings.SubAgent>;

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
      export interface SubAgent {
        key: string;

        handoffs?: Array<SubAgent.Handoff>;

        isInitial?: boolean;

        modelConfigs?: Array<SubAgent.UnionMember0 | SubAgent.UnionMember1>;

        name?: string | null;

        systemPrompt?: string | null;

        tools?: Array<string>;
      }

      export namespace SubAgent {
        export interface Handoff {
          description: string;

          to: string;

          history?: 'SHARED' | 'NONE';

          note?: string | null;

          once?: boolean;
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
      }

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
    }

    export interface Tts {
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

      model?: string;
    }
  }

  export interface HTTPRequestDefinitionConfig {
    kind: 'httpRequestDefinition';

    name: string;

    url: string;

    body?: string;

    description?: string | null;

    headers?: { [key: string]: string };

    maxAttempts?: number;

    method?: 'POST' | 'PUT' | 'PATCH' | 'GET';

    timeoutMs?: number;
  }

  export interface PersonaConfig {
    accent:
      | 'US'
      | 'US_X_SOUTH'
      | 'GB'
      | 'ES'
      | 'DE'
      | 'IN'
      | 'FR'
      | 'NL'
      | 'SA'
      | 'GR'
      | 'AU'
      | 'IT'
      | 'ID'
      | 'TH'
      | 'JP'
      | 'NZ'
      | 'PH'
      | 'SG'
      | 'MY'
      | 'HK'
      | 'TR'
      | 'PT'
      | 'IL'
      | 'VN';

    gender: 'MALE' | 'FEMALE';

    kind: 'persona';

    language:
      | 'EN'
      | 'ES'
      | 'DE'
      | 'HI'
      | 'FR'
      | 'NL'
      | 'AR'
      | 'EL'
      | 'IT'
      | 'ID'
      | 'TH'
      | 'JA'
      | 'TL'
      | 'MS'
      | 'ZH'
      | 'TR'
      | 'PT'
      | 'HE'
      | 'GU'
      | 'MR'
      | 'TA'
      | 'TE'
      | 'VI';

    name: string;

    age?: 'CHILD' | 'TEENAGER' | 'ADULT' | 'ELDERLY';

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
      | 'TRAIN';

    backstoryPrompt?: string | null;

    baseEmotion?:
      | 'NEUTRAL'
      | 'CHEERFUL'
      | 'CONFUSED'
      | 'FRUSTRATED'
      | 'SKEPTICAL'
      | 'RUSHED'
      | 'DISTRACTED'
      | 'ANGRY'
      | 'ANXIOUS'
      | 'SAD';

    confirmationStyle?: 'EXPLICIT' | 'VAGUE';

    description?: string | null;

    displayName?: string;

    hasDisfluencies?: boolean;

    idleMessageMaxSpokenCount?: number;

    idleMessageResetCountOnUserSpeechEnabled?: boolean;

    idleMessages?: Array<string> | null;

    idleTimeoutSeconds?: number;

    intentClarity?: 'CLEAR' | 'INDIRECT' | 'VAGUE';

    interruption?: 'OFF' | 'BACKCHANNEL' | 'OCCASIONAL' | 'HEAVY';

    memoryReliability?: 'HIGH' | 'LOW';

    properties?: { [key: string]: unknown };

    responseTiming?: 'RELAXED' | 'NORMAL' | 'QUICK' | 'BARGE_IN';

    secondaryLanguage?: 'EN';

    speechClarity?: 'CLEAR' | 'VAGUE' | 'RAMBLING';

    speechPace?: 'SUPER_SLOW' | 'SLOW' | 'NORMAL' | 'FAST' | 'SUPER_FAST';

    understoodLanguages?: Array<
      | 'EN'
      | 'ES'
      | 'DE'
      | 'HI'
      | 'FR'
      | 'NL'
      | 'AR'
      | 'EL'
      | 'IT'
      | 'ID'
      | 'TH'
      | 'JA'
      | 'TL'
      | 'MS'
      | 'ZH'
      | 'TR'
      | 'PT'
      | 'HE'
      | 'GU'
      | 'MR'
      | 'TA'
      | 'TE'
      | 'VI'
    >;
  }

  export interface ImprovFlowConfig {
    agents: Array<string>;

    happyPath: ImprovFlowConfig.HappyPath;

    kind: 'flow';

    name: string;

    type: 'improv';

    description?: string | null;

    edgeCases?: Array<ImprovFlowConfig.EdgeCase>;

    expectations?: Array<string>;

    folder?: string;

    mockAnswers?: Array<ImprovFlowConfig.MockAnswer>;

    title?: string;
  }

  export namespace ImprovFlowConfig {
    export interface HappyPath {
      environment: string;

      persona: string;

      expectations?: Array<string>;

      holdInstructions?: string;

      holdMaxSeconds?: number;

      holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER';

      openingLine?: string;

      prompt?: string;

      title?: string;
    }

    export interface EdgeCase {
      name: string;

      environment?: string;

      expectations?: Array<string>;

      holdInstructions?: string;

      holdMaxSeconds?: number;

      holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER';

      includeFlowExpectations?: boolean;

      mockAnswers?: Array<EdgeCase.MockAnswer>;

      openingLine?: string;

      persona?: string;

      prompt?: string;

      title?: string;
    }

    export namespace EdgeCase {
      /**
       * One mock answer of a tool in one flow or edge case, naming its `toolName`.
       * `argumentMatch` lists the arguments it is for, by name, and without it the
       * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
       * default) gives `response`, `FAILS` says that it failed, with `message`,
       * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
       * reached. `responses` are given one after the other, then `response`. `response`
       * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
       */
      export interface MockAnswer {
        toolName: string;

        argumentMatch?: { [key: string]: string | number | boolean | null };

        message?: string;

        outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

        response?: unknown;

        responses?: Array<unknown>;
      }
    }

    /**
     * One mock answer of a tool in one flow or edge case, naming its `toolName`.
     * `argumentMatch` lists the arguments it is for, by name, and without it the
     * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
     * default) gives `response`, `FAILS` says that it failed, with `message`,
     * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
     * reached. `responses` are given one after the other, then `response`. `response`
     * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
     */
    export interface MockAnswer {
      toolName: string;

      argumentMatch?: { [key: string]: string | number | boolean | null };

      message?: string;

      outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

      response?: unknown;

      responses?: Array<unknown>;
    }
  }

  export interface ScriptedFlowConfig {
    graph: Array<ConfigFlowStep>;

    kind: 'flow';

    name: string;

    type: 'scripted';

    adherence?: 'LOOSE' | 'STRICT';

    agents?: Array<string>;

    branchingMode?: 'DETERMINISTIC' | 'ADAPTIVE';

    description?: string | null;

    environment?: string;

    expectations?: Array<string>;

    folder?: string;

    mockAnswers?: Array<ScriptedFlowConfig.MockAnswer>;

    offScript?: ScriptedFlowConfig.OffScript;

    persona?: string;

    title?: string;
  }

  export namespace ScriptedFlowConfig {
    /**
     * One mock answer of a tool in one flow or edge case, naming its `toolName`.
     * `argumentMatch` lists the arguments it is for, by name, and without it the
     * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
     * default) gives `response`, `FAILS` says that it failed, with `message`,
     * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
     * reached. `responses` are given one after the other, then `response`. `response`
     * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
     */
    export interface MockAnswer {
      toolName: string;

      argumentMatch?: { [key: string]: string | number | boolean | null };

      message?: string;

      outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

      response?: unknown;

      responses?: Array<unknown>;
    }

    export interface OffScript {
      maxAttempts?: number;

      reaction?: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

      sayLine?: string;

      then?: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

      waitSeconds?: number;
    }
  }

  export interface CollectorConfig {
    kind: 'collector';

    metrics: Array<string | CollectorConfig.CollectorMetricConfig>;

    modality: 'voice' | 'chat' | 'call';

    name: string;

    displayName?: string;

    filters?: Array<CollectorConfig.Filter>;

    status?: 'ACTIVE' | 'INACTIVE';
  }

  export namespace CollectorConfig {
    export interface CollectorMetricConfig {
      metric: string;

      excludedPhrases?: Array<string>;

      pronunciation?: CollectorMetricConfig.Pronunciation;

      screeningBrief?: string;

      verifiedProperties?: Array<string>;

      voicemailScript?: string;
    }

    export namespace CollectorMetricConfig {
      export interface Pronunciation {
        list: string;

        strictness?: 'STRICT' | 'NORMAL' | 'LENIENT';
      }
    }

    export interface Filter {
      conditions: Array<Filter.UnionMember0 | Filter.UnionMember1>;
    }

    export namespace Filter {
      export interface UnionMember0 {
        key: string;

        type:
          | 'AGENT'
          | 'CALL_SOURCE'
          | 'CALL_PROPERTY'
          | 'INTEGRATION'
          | 'CALL_DIRECTION'
          | 'CALL_ENDED_STATUS';

        operator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'CONTAINS'
          | 'STARTS_WITH'
          | 'GREATER_THAN'
          | 'LESS_THAN'
          | 'GREATER_THAN_OR_EQUALS'
          | 'LESS_THAN_OR_EQUALS';

        value?: string;
      }

      export interface UnionMember1 {
        operator: 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS';

        type: 'CALL_DURATION';

        value: string;
      }
    }
  }

  export interface MetricConfig {
    kind: 'metric';

    name: string;

    prompt: string;

    type: 'BOOLEAN' | 'SCALE' | 'NUMERIC' | 'TEXT' | 'CLASSIFICATION';

    applicabilityCondition?: string;

    calculationType?: 'LLM_JUDGE';

    contexts?: Array<'CALL' | 'SEGMENT' | 'TURN'>;

    displayName?: string;

    falseLabel?: string;

    gradesShortCalls?: boolean;

    maxSelections?: number;

    options?: Array<MetricConfig.Option>;

    participantRole?: 'AGENT' | 'CUSTOMER';

    scaleLabels?: Array<MetricConfig.ScaleLabel>;

    scaleMax?: number;

    scaleMin?: number;

    scope?: 'GLOBAL' | 'PER_PARTICIPANT';

    trueLabel?: string;
  }

  export namespace MetricConfig {
    export interface Option {
      displayOrder: number;

      label: string;

      description?: string;
    }

    export interface ScaleLabel {
      displayOrder: number;

      label: string;

      rangeMax: number;

      rangeMin: number;

      colorHex?: string;

      description?: string;
    }
  }

  export interface APICheckMetricConfig {
    calculationType: 'HTTP_REQUEST';

    httpRequest: APICheckMetricConfig.HTTPRequest;

    kind: 'metric';

    name: string;

    displayName?: string;

    falseLabel?: string;

    gradesShortCalls?: boolean;

    trueLabel?: string;
  }

  export namespace APICheckMetricConfig {
    export interface HTTPRequest {
      url: string;

      body?: string;

      headers?: { [key: string]: string };

      maxAttempts?: number;

      method?: 'GET' | 'POST';

      timeoutMs?: number;
    }
  }

  export interface ThresholdMetricConfig {
    calculationType: 'THRESHOLD';

    kind: 'metric';

    name: string;

    operator:
      | 'GREATER_THAN'
      | 'GREATER_THAN_OR_EQUALS'
      | 'LESS_THAN'
      | 'LESS_THAN_OR_EQUALS'
      | 'EQUALS'
      | 'NOT_EQUALS';

    sourceMetric: string;

    value: string | number | boolean;

    aggregationMode?: 'EACH' | 'COUNT' | 'AVERAGE' | 'MIN' | 'MAX' | 'MEDIAN' | 'P95' | 'P99' | 'SUM';

    countThreshold?: number;

    falseLabel?: string;

    opensIssues?: boolean;

    sourceParticipantRole?: 'AGENT' | 'CUSTOMER';

    sourceVariant?: string;

    trueLabel?: string;
  }

  export interface SimulationPlanConfig {
    agentEndpoints: Array<SimulationPlanConfig.AgentEndpoint>;

    direction: 'INBOUND' | 'OUTBOUND';

    kind: 'simulationPlan';

    maxDurationSeconds: number;

    metrics: Array<string | SimulationPlanConfig.SimulationPlanMetricConfig>;

    name: string;

    callsPerSecond?: number | null;

    description?: string | null;

    endCallPhrases?: Array<string>;

    endCallReasons?: Array<string>;

    enrichWithLiveConversation?: boolean;

    executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

    flowSequences?: Array<SimulationPlanConfig.FlowSequence>;

    flows?: Array<SimulationPlanConfig.Flow>;

    includeAutomaticMetrics?: boolean;

    includeFlowMetrics?: boolean;

    iterations?: number;

    maxConcurrentJobs?: number;

    maxInvalidatedRetries?: number;

    maxNoResponseRetries?: number;

    noResponseRetryBackoffSeconds?: number;

    notify?: SimulationPlanConfig.Notify;

    rampUpSeconds?: number | null;

    schedule?:
      | SimulationPlanConfig.UnionMember0
      | SimulationPlanConfig.UnionMember1
      | SimulationPlanConfig.UnionMember2
      | SimulationPlanConfig.UnionMember3
      | SimulationPlanConfig.UnionMember4
      | SimulationPlanConfig.UnionMember5;

    silenceTimeoutSeconds?: number;

    template?: 'manual';
  }

  export namespace SimulationPlanConfig {
    export interface AgentEndpoint {
      agent: string;

      direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

      environment?: string;

      value?: string;
    }

    export interface SimulationPlanMetricConfig {
      metric: string;

      minPassRate?: number;

      pronunciation?: SimulationPlanMetricConfig.Pronunciation;
    }

    export namespace SimulationPlanMetricConfig {
      export interface Pronunciation {
        list: string;

        strictness?: 'STRICT' | 'NORMAL' | 'LENIENT';
      }
    }

    export interface FlowSequence {
      name: string;

      steps: Array<FlowSequence.Step>;

      customers?: Array<FlowSequence.Customer>;

      iterations?: number;

      onStepFailure?: 'stop' | 'continue';

      waitBetweenStepsSeconds?: number;
    }

    export namespace FlowSequence {
      export interface Step {
        edgeCase?: string;

        flow?: string;

        system?: string;

        variables?: { [key: string]: string };
      }

      export interface Customer {
        persona: string;

        label?: string;

        variables?: { [key: string]: string };
      }
    }

    export interface Flow {
      edgeCases?: Array<string>;

      environmentOverride?: string;

      flow?: string;

      happyPath?: boolean;

      personaOverride?: string;

      system?: string;
    }

    export interface Notify {
      email?: boolean | Array<string>;

      slack?: Array<Notify.Slack>;
    }

    export namespace Notify {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface UnionMember0 {
      type: 'hourly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      minute?: number;

      timezone?: string;
    }

    export interface UnionMember1 {
      everyMinutes: number;

      type: 'interval';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember2 {
      time: string;

      type: 'daily';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember3 {
      days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

      time: string;

      type: 'weekly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember4 {
      dayOfMonth: number;

      time: string;

      type: 'monthly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember5 {
      at: string;

      type: 'once';

      enabled?: boolean;

      timezone?: string;
    }
  }

  export interface QaSimulationPlanConfig {
    agentEndpoints: Array<QaSimulationPlanConfig.AgentEndpoint>;

    direction: 'INBOUND' | 'OUTBOUND';

    environment: string;

    kind: 'simulationPlan';

    maxDurationSeconds: number;

    name: string;

    persona: string;

    questions: Array<QaSimulationPlanConfig.Question>;

    template: 'question-answer-check';

    callsPerSecond?: number | null;

    description?: string | null;

    endCallPhrases?: Array<string>;

    endCallReasons?: Array<string>;

    enrichWithLiveConversation?: boolean;

    executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

    gradeWithKnowledgeBase?: boolean;

    includeAutomaticMetrics?: boolean;

    includeFlowMetrics?: boolean;

    iterations?: number;

    maxConcurrentJobs?: number;

    maxInvalidatedRetries?: number;

    maxNoResponseRetries?: number;

    metrics?: Array<string>;

    noResponseRetryBackoffSeconds?: number;

    notify?: QaSimulationPlanConfig.Notify;

    rampUpSeconds?: number | null;

    schedule?:
      | QaSimulationPlanConfig.UnionMember0
      | QaSimulationPlanConfig.UnionMember1
      | QaSimulationPlanConfig.UnionMember2
      | QaSimulationPlanConfig.UnionMember3
      | QaSimulationPlanConfig.UnionMember4
      | QaSimulationPlanConfig.UnionMember5;

    silenceTimeoutSeconds?: number;
  }

  export namespace QaSimulationPlanConfig {
    export interface AgentEndpoint {
      agent: string;

      direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

      environment?: string;

      value?: string;
    }

    export interface Question {
      ask: string;

      expect?: string;

      name?: string;
    }

    export interface Notify {
      email?: boolean | Array<string>;

      slack?: Array<Notify.Slack>;
    }

    export namespace Notify {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface UnionMember0 {
      type: 'hourly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      minute?: number;

      timezone?: string;
    }

    export interface UnionMember1 {
      everyMinutes: number;

      type: 'interval';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember2 {
      time: string;

      type: 'daily';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember3 {
      days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

      time: string;

      type: 'weekly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember4 {
      dayOfMonth: number;

      time: string;

      type: 'monthly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember5 {
      at: string;

      type: 'once';

      enabled?: boolean;

      timezone?: string;
    }
  }

  export interface SimulationGroupConfig {
    kind: 'simulationGroup';

    name: string;

    plans: Array<string>;

    description?: string | null;

    notify?: SimulationGroupConfig.Notify;

    schedule?:
      | SimulationGroupConfig.UnionMember0
      | SimulationGroupConfig.UnionMember1
      | SimulationGroupConfig.UnionMember2
      | SimulationGroupConfig.UnionMember3
      | SimulationGroupConfig.UnionMember4
      | SimulationGroupConfig.UnionMember5;
  }

  export namespace SimulationGroupConfig {
    export interface Notify {
      email?: boolean | Array<string>;

      slack?: Array<Notify.Slack>;
    }

    export namespace Notify {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface UnionMember0 {
      type: 'hourly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      minute?: number;

      timezone?: string;
    }

    export interface UnionMember1 {
      everyMinutes: number;

      type: 'interval';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember2 {
      time: string;

      type: 'daily';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember3 {
      days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

      time: string;

      type: 'weekly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember4 {
      dayOfMonth: number;

      time: string;

      type: 'monthly';

      enabled?: boolean;

      endDate?: string;

      maxRuns?: number;

      timezone?: string;
    }

    export interface UnionMember5 {
      at: string;

      type: 'once';

      enabled?: boolean;

      timezone?: string;
    }
  }

  export interface AlertConfig {
    kind: 'alert';

    name: string;

    trigger:
      | AlertConfig.AlertThresholdTrigger
      | AlertConfig.AlertEventTrigger
      | AlertConfig.AlertSimulationTrigger;

    actions?: AlertConfig.Actions;

    displayName?: string;

    enabled?: boolean;
  }

  export namespace AlertConfig {
    export interface AlertThresholdTrigger {
      metric: string;

      type: 'threshold';

      aggregation?: 'COUNT' | 'RATE_PER_MINUTE' | 'MEAN' | 'SUM';

      consecutiveOpen?: number;

      consecutiveResolve?: number;

      evaluation?: 'WINDOW' | 'EACH_CALL';

      filters?: Array<AlertThresholdTrigger.Filter>;

      grouping?: 'NONE' | 'BY_AGENT';

      metricVariant?: string;

      minSampleSize?: number;

      operator?: 'GT' | 'GTE' | 'LT' | 'LTE';

      resolveWhen?: 'CHECKS_PASS' | 'NO_FAILURES_FOR';

      scope?: 'ALL' | 'LIVE' | 'SIMULATED';

      thresholdValue?: number;

      windowMinutes?: number;
    }

    export namespace AlertThresholdTrigger {
      export interface Filter {
        conditions: Array<Filter.UnionMember0 | Filter.UnionMember1>;
      }

      export namespace Filter {
        export interface UnionMember0 {
          key: string;

          type:
            | 'AGENT'
            | 'CALL_SOURCE'
            | 'CALL_PROPERTY'
            | 'INTEGRATION'
            | 'CALL_DIRECTION'
            | 'CALL_ENDED_STATUS';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'GREATER_THAN'
            | 'LESS_THAN'
            | 'GREATER_THAN_OR_EQUALS'
            | 'LESS_THAN_OR_EQUALS';

          value?: string;
        }

        export interface UnionMember1 {
          operator: 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS';

          type: 'CALL_DURATION';

          value: string;
        }
      }
    }

    export interface AlertEventTrigger {
      events: Array<
        | 'CALL_ANALYSIS_COMPLETED'
        | 'CALL_ANALYSIS_FAILED'
        | 'CALL_ANALYSIS_CANCELLED'
        | 'SIMULATION_RUN_PLAN_JOB_STARTED'
        | 'SIMULATION_RUN_PLAN_JOB_COMPLETED'
        | 'SIMULATION_RUN_PLAN_JOB_FAILED'
        | 'SIMULATION_RUN_PLAN_JOB_CANCELLED'
        | 'SIMULATION_JOB_STARTED'
        | 'SIMULATION_JOB_COMPLETED'
        | 'SIMULATION_JOB_FAILED'
        | 'SIMULATION_JOB_CANCELLED'
        | 'METRIC_COLLECTION_JOB_COMPLETED'
        | 'METRIC_COLLECTION_JOB_FAILED'
        | 'CHAT_ANALYSIS_COMPLETED'
        | 'CHAT_ANALYSIS_FAILED'
        | 'ISSUE_OPENED'
        | 'ISSUE_RESOLVED'
        | 'SIMULATION_RESOURCE_GENERATION_COMPLETED'
        | 'SIMULATION_RESOURCE_GENERATION_FAILED'
      >;

      type: 'event';
    }

    export interface AlertSimulationTrigger {
      conditions: Array<'SUCCESS' | 'FAILURE' | 'THRESHOLD_FAILED'>;

      type: 'simulation';

      deliveryFormat?: 'MESSAGE' | 'PDF';

      plan?: string;
    }

    export interface Actions {
      slack?: Array<Actions.Slack>;

      webhooks?: Array<string>;
    }

    export namespace Actions {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }
  }

  export interface ToolConfig {
    kind: 'tool';

    name: string;

    agent?: string;

    changesData?: boolean;

    description?: string | null;

    expectedResult?: string | null;

    handler?:
      | ToolConfig.UnionMember0
      | ToolConfig.UnionMember1
      | ToolConfig.UnionMember2
      | ToolConfig.ToolDeviceHandler;

    /**
     * What the tool does in tests: `REAL` really calls it, `MOCK` never does and gives
     * its mock answers, or "Done." without one that fits. `null` takes the choice
     * back. A new tool that changes data starts as `MOCK` when this is left out.
     */
    inTests?: 'REAL' | 'MOCK' | null;

    invocationCriteria?: string | null;

    messages?: ToolConfig.Messages;

    mockAnswers?: Array<ToolConfig.MockAnswer>;

    parameters?: { [key: string]: 'string' | 'number' | 'boolean' };

    responseFields?: Array<string>;
  }

  export namespace ToolConfig {
    export interface UnionMember0 {
      type: 'http';

      url: string;

      body?: string;

      headers?: { [key: string]: string };

      method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

      timeoutMs?: number;
    }

    export interface UnionMember1 {
      appointmentTypes: Array<UnionMember1.AppointmentType>;

      calendarConnection: string;

      operation: 'CHECK_AVAILABILITY' | 'BOOK' | 'LOOKUP_BOOKING' | 'RESCHEDULE' | 'CANCEL' | 'LIST_BOOKINGS';

      type: 'calendar';

      simulate?: boolean | null;
    }

    export namespace UnionMember1 {
      export interface AppointmentType {
        name: string;

        calendarTarget?: string | null;

        durationMinutes?: number | null;

        eventTypeId?: number | null;

        eventTypeUri?: string | null;

        goHighLevelCalendar?: string | null;

        whenToUse?: string | null;
      }
    }

    export interface UnionMember2 {
      type: 'transfer';

      briefing?: UnionMember2.UnionMember0 | UnionMember2.UnionMember1;

      extension?: string;

      headers?: { [key: string]: string };

      lookup?: UnionMember2.Lookup;

      to?: string;
    }

    export namespace UnionMember2 {
      export interface UnionMember0 {
        text: string;

        type: 'text';
      }

      export interface UnionMember1 {
        type: 'summary';
      }

      export interface Lookup {
        url: string;

        body?: string;

        headers?: { [key: string]: string };

        method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

        timeoutMs?: number;
      }
    }

    export interface ToolDeviceHandler {
      type: 'device';

      timeoutMs?: number;
    }

    export interface Messages {
      before?: string;

      failure?: string;

      slow?: string;
    }

    /**
     * One mock answer of a tool. `argumentMatch` lists the arguments it is for, by
     * name, and without it the answer is for every call. `outcome` is what the tool
     * does: `ANSWERS` (the default) gives `response`, `FAILS` says that it failed,
     * with `message`, `NO_ANSWER` says nothing until its time is up, and
     * `NOT_CONNECTED` cannot be reached. `responses` are given one after the other,
     * then `response`. `response` and `responses` go only with `ANSWERS`, and
     * `message` only with `FAILS`.
     */
    export interface MockAnswer {
      argumentMatch?: { [key: string]: string | number | boolean | null };

      message?: string;

      outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

      response?: unknown;

      responses?: Array<unknown>;
    }
  }

  export interface DashboardConfig {
    kind: 'dashboard';

    name: string;

    description?: string;

    displayName?: string;

    filters?: Array<DashboardConfig.Filter>;

    isDefault?: boolean;

    timeRange?:
      | DashboardConfig.UnionMember0
      | DashboardConfig.UnionMember1
      | DashboardConfig.UnionMember2
      | DashboardConfig.UnionMember3;

    widgets?: Array<DashboardConfig.Widget>;
  }

  export namespace DashboardConfig {
    export interface Filter {
      type:
        | 'METRIC_PROPERTY'
        | 'CALL_PROPERTY'
        | 'AGENT_PROPERTY'
        | 'CALL_ID'
        | 'MODALITY'
        | 'DATASET'
        | 'METRIC_VALUE';

      operator?:
        | 'EQUALS'
        | 'NOT_EQUALS'
        | 'GREATER_THAN'
        | 'GREATER_THAN_OR_EQUAL_TO'
        | 'LESS_THAN'
        | 'LESS_THAN_OR_EQUAL_TO'
        | 'CONTAINS'
        | 'STARTS_WITH'
        | 'IS_SET'
        | 'IS_NOT_SET';

      property?: string;

      value?: string | number | boolean;
    }

    export interface UnionMember0 {
      type: 'LAST';

      unit: 'DAYS' | 'WEEKS' | 'MONTHS';

      value: number;
    }

    export interface UnionMember1 {
      period:
        | 'TODAY'
        | 'YESTERDAY'
        | 'THIS_WEEK'
        | 'LAST_WEEK'
        | 'THIS_MONTH'
        | 'LAST_MONTH'
        | 'THIS_YEAR'
        | 'LAST_YEAR';

      type: 'CALENDAR_ALIGNED';
    }

    export interface UnionMember2 {
      from: string;

      to: string;

      type: 'FIXED';
    }

    export interface UnionMember3 {
      from: string;

      type: 'SINCE';
    }

    export interface Widget {
      measures: Array<Widget.Measure>;

      name: string;

      comparisonGroups?: Array<Widget.ComparisonGroup>;

      comparisonMode?: 'NONE' | 'PREVIOUS_PERIOD';

      description?: string;

      display?: 'LINE' | 'NUMBER' | 'RADAR' | 'STACKED_BAR' | 'TABLE';

      filters?: Array<Widget.Filter>;

      interval?: 'HOUR' | 'DAY' | 'WEEK' | 'MONTH';

      size?: 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE';
    }

    export namespace Widget {
      export interface Measure {
        aggregation?: 'COUNT' | 'AVG' | 'MIN' | 'MAX' | 'SUM' | 'MEDIAN' | 'PERCENTILE' | 'PASS_RATE';

        breakdown?: Measure.Breakdown;

        color?:
          | 'GREEN'
          | 'RED'
          | 'ORANGE'
          | 'PURPLE'
          | 'GREY'
          | 'BLUE'
          | 'PEACH'
          | 'TEAL'
          | 'INDIGO'
          | 'AMBER'
          | 'ROSE'
          | 'CYAN';

        distinctBy?: 'NONE' | 'CALL';

        filters?: Array<Measure.Filter>;

        isBaseline?: boolean;

        metric?: string;

        nestedAggregation?: 'COUNT' | 'AVG' | 'MIN' | 'MAX' | 'SUM' | 'MEDIAN' | 'PERCENTILE' | 'PASS_RATE';

        nestedAggregationPercentile?: number;

        passOperator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO'
          | 'CONTAINS'
          | 'STARTS_WITH';

        passValue?: string | number | boolean;

        percentile?: number;

        type?: 'METRIC' | 'CONVERSATION' | 'UPTIME';
      }

      export namespace Measure {
        export interface Breakdown {
          type: 'METRIC_PROPERTY' | 'CALL_PROPERTY' | 'AGENT_PROPERTY' | 'DATASET';

          property?: string;
        }

        export interface Filter {
          type:
            | 'METRIC_PROPERTY'
            | 'CALL_PROPERTY'
            | 'AGENT_PROPERTY'
            | 'CALL_ID'
            | 'MODALITY'
            | 'DATASET'
            | 'METRIC_VALUE';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'GREATER_THAN'
            | 'GREATER_THAN_OR_EQUAL_TO'
            | 'LESS_THAN'
            | 'LESS_THAN_OR_EQUAL_TO'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'IS_SET'
            | 'IS_NOT_SET';

          property?: string;

          value?: string | number | boolean;
        }
      }

      export interface ComparisonGroup {
        filters: Array<ComparisonGroup.Filter>;

        name: string;

        color?:
          | 'GREEN'
          | 'RED'
          | 'ORANGE'
          | 'PURPLE'
          | 'GREY'
          | 'BLUE'
          | 'PEACH'
          | 'TEAL'
          | 'INDIGO'
          | 'AMBER'
          | 'ROSE'
          | 'CYAN';
      }

      export namespace ComparisonGroup {
        export interface Filter {
          type:
            | 'METRIC_PROPERTY'
            | 'CALL_PROPERTY'
            | 'AGENT_PROPERTY'
            | 'CALL_ID'
            | 'MODALITY'
            | 'DATASET'
            | 'METRIC_VALUE';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'GREATER_THAN'
            | 'GREATER_THAN_OR_EQUAL_TO'
            | 'LESS_THAN'
            | 'LESS_THAN_OR_EQUAL_TO'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'IS_SET'
            | 'IS_NOT_SET';

          property?: string;

          value?: string | number | boolean;
        }
      }

      export interface Filter {
        type:
          | 'METRIC_PROPERTY'
          | 'CALL_PROPERTY'
          | 'AGENT_PROPERTY'
          | 'CALL_ID'
          | 'MODALITY'
          | 'DATASET'
          | 'METRIC_VALUE';

        operator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO'
          | 'CONTAINS'
          | 'STARTS_WITH'
          | 'IS_SET'
          | 'IS_NOT_SET';

        property?: string;

        value?: string | number | boolean;
      }
    }
  }

  export interface LiveReportConfig {
    kind: 'liveReport';

    name: string;

    agent?: string;

    cadence?: 'DAILY' | 'WEEKLY' | 'MONTHLY';

    dashboard?: string;

    deliveryHour?: number;

    description?: string;

    displayName?: string;

    enabled?: boolean;

    filters?: Array<LiveReportConfig.Filter>;

    includeTranscriptExcerpts?: boolean;

    notify?: LiveReportConfig.Notify;

    targets?: Array<LiveReportConfig.Target>;

    timezone?: string;
  }

  export namespace LiveReportConfig {
    export interface Filter {
      type: 'CALL_PROPERTY' | 'MODALITY' | 'DATASET' | 'METRIC_VALUE';

      operator?:
        | 'EQUALS'
        | 'NOT_EQUALS'
        | 'GREATER_THAN'
        | 'GREATER_THAN_OR_EQUAL_TO'
        | 'LESS_THAN'
        | 'LESS_THAN_OR_EQUAL_TO'
        | 'CONTAINS'
        | 'STARTS_WITH'
        | 'IS_SET'
        | 'IS_NOT_SET';

      property?: string;

      value?: string | number | boolean;
    }

    export interface Notify {
      email?: boolean | Array<string>;

      slack?: Array<Notify.Slack>;
    }

    export namespace Notify {
      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface Target {
      metric: string;

      value: number;

      aggregation?: 'PASS_RATE' | 'AVG' | 'MEDIAN' | 'PERCENTILE' | 'MIN' | 'MAX';

      comparator?: 'AT_LEAST' | 'AT_MOST';

      label?: string;

      passOperator?:
        | 'EQUALS'
        | 'NOT_EQUALS'
        | 'GREATER_THAN'
        | 'GREATER_THAN_OR_EQUAL_TO'
        | 'LESS_THAN'
        | 'LESS_THAN_OR_EQUAL_TO';

      passValue?: string | number | boolean;

      percentile?: number;
    }
  }

  export interface PronunciationListConfig {
    kind: 'pronunciationList';

    language: string;

    name: string;

    description?: string;

    displayName?: string;

    entries?: Array<string | PronunciationListConfig.UnionMember1>;
  }

  export namespace PronunciationListConfig {
    export interface UnionMember1 {
      word: string;

      pronunciations?: Array<UnionMember1.Pronunciation>;
    }

    export namespace UnionMember1 {
      export interface Pronunciation {
        ipa: string;
      }
    }
  }

  export interface KnowledgeBaseConfig {
    kind: 'knowledgeBase';

    name: string;

    content?: string;

    description?: string;

    displayName?: string;

    url?: string;
  }

  export interface ProjectConfig {
    kind: 'project';

    name: string;

    category?:
      | 'HEALTHCARE'
      | 'FINANCIAL'
      | 'RETAIL'
      | 'HOSPITALITY'
      | 'AUTOMOTIVE'
      | 'GOVERNMENT'
      | 'EDUCATION'
      | 'REAL_ESTATE'
      | 'OTHER';

    dataStorageRegion?: 'US_EAST_1' | 'EU_WEST_1';

    description?: string;

    displayName?: string;

    issueSensitivity?: 'LOW' | 'NORMAL' | 'HIGH';

    members?: Array<ProjectConfig.Member>;

    resources?: Array<
      | ProjectConfig.AgentConfig
      | ProjectConfig.HTTPRequestDefinitionConfig
      | ProjectConfig.PersonaConfig
      | ProjectConfig.ImprovFlowConfig
      | ProjectConfig.ScriptedFlowConfig
      | ProjectConfig.CollectorConfig
      | ProjectConfig.MetricConfig
      | ProjectConfig.APICheckMetricConfig
      | ProjectConfig.ThresholdMetricConfig
      | ProjectConfig.SimulationPlanConfig
      | ProjectConfig.QaSimulationPlanConfig
      | ProjectConfig.SimulationGroupConfig
      | ProjectConfig.AlertConfig
      | ProjectConfig.ToolConfig
      | ProjectConfig.DashboardConfig
      | ProjectConfig.LiveReportConfig
      | ProjectConfig.PronunciationListConfig
      | ProjectConfig.KnowledgeBaseConfig
    >;
  }

  export namespace ProjectConfig {
    export interface Member {
      email: string;

      role: 'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER';
    }

    export interface AgentConfig {
      kind: 'agent';

      name: string;

      autoimprove?: AgentConfig.Autoimprove;

      customId?: string | null;

      description?: string | null;

      /**
       * What the device the agent runs on brings to a call: its tools, and what it says
       * about where it is. Tests use it when the agent's `deviceToolSource` is `DEVICE`,
       * and always mock its tools.
       */
      deviceTools?: AgentConfig.DeviceTools | null;

      displayName?: string;

      endpoints?: Array<AgentConfig.Endpoint>;

      greeting?: string;

      jobDescription?: string;

      knowledgeBases?: Array<string>;

      language?: string;

      llm?: AgentConfig.Llm;

      modalities?: Array<'voice' | 'chat' | 'call'>;

      prompt?: string | null;

      provider?:
        | 'roark'
        | 'custom'
        | 'vapi'
        | 'retell'
        | 'elevenlabs'
        | 'livekit'
        | 'livekit-self-hosted'
        | 'leaping'
        | 'bland'
        | 'api'
        | 'kore'
        | 'google-ces'
        | 'pipecat-cloud'
        | 'pipecat-self-hosted';

      setUpMetrics?: boolean;

      setUpTests?: boolean;

      settings?: AgentConfig.Settings;

      stt?: AgentConfig.Stt;

      tools?: Array<string>;

      tts?: AgentConfig.Tts;

      voice?: string;
    }

    export namespace AgentConfig {
      export interface Autoimprove {
        autopilot?: 'PREPARE' | 'OFF';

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
       * What the device the agent runs on brings to a call: its tools, and what it says
       * about where it is. Tests use it when the agent's `deviceToolSource` is `DEVICE`,
       * and always mock its tools.
       */
      export interface DeviceTools {
        /**
         * The tools of the device, at most 64, and 64 KB as JSON without their answers.
         */
        tools: Array<DeviceTools.Tool>;

        /**
         * A name for the device, shown where a test used it.
         */
        name?: string;

        /**
         * What a device would tell the agent about where it is, at most 8192 bytes.
         */
        place?: string;

        /**
         * The IANA timezone of the place. The agent is told the current time there when a
         * test starts.
         */
        timezone?: string;
      }

      export namespace DeviceTools {
        /**
         * One tool the device brings, as the device sends it, and with `answers` what it
         * answers in tests. No test reaches a real device. Left out, `answers` stay as
         * they are.
         */
        export interface Tool {
          description: string;

          name: string;

          answers?: Array<Tool.Answer>;

          changesData?: boolean;

          parameters?: Tool.Parameters;

          timeoutMs?: number;
        }

        export namespace Tool {
          /**
           * One mock answer of a tool. `argumentMatch` lists the arguments it is for, by
           * name, and without it the answer is for every call. `outcome` is what the tool
           * does: `ANSWERS` (the default) gives `response`, `FAILS` says that it failed,
           * with `message`, `NO_ANSWER` says nothing until its time is up, and
           * `NOT_CONNECTED` cannot be reached. `responses` are given one after the other,
           * then `response`. `response` and `responses` go only with `ANSWERS`, and
           * `message` only with `FAILS`.
           */
          export interface Answer {
            argumentMatch?: { [key: string]: string | number | boolean | null };

            message?: string;

            outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

            response?: unknown;

            responses?: Array<unknown>;
          }

          export interface Parameters {
            type: 'object';

            $defs?: { [key: string]: { [key: string]: unknown } };

            definitions?: { [key: string]: { [key: string]: unknown } };

            properties?: { [key: string]: { [key: string]: unknown } };

            required?: Array<string>;
          }
        }
      }

      export interface Endpoint {
        direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

        environment?: string;

        outboundDialHttpRequestDefinition?: string;

        outboundDialType?: 'NONE' | 'HTTP_REQUEST';

        type?: 'PHONE' | 'WEBSOCKET';

        value?: string;
      }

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
      }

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

        knowledgeBases?: Array<string>;

        language?: string | null;

        modalities?: Array<'voice' | 'chat' | 'call'>;

        subAgents?: Array<Settings.SubAgent>;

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
        export interface SubAgent {
          key: string;

          handoffs?: Array<SubAgent.Handoff>;

          isInitial?: boolean;

          modelConfigs?: Array<SubAgent.UnionMember0 | SubAgent.UnionMember1>;

          name?: string | null;

          systemPrompt?: string | null;

          tools?: Array<string>;
        }

        export namespace SubAgent {
          export interface Handoff {
            description: string;

            to: string;

            history?: 'SHARED' | 'NONE';

            note?: string | null;

            once?: boolean;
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
        }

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
      }

      export interface Tts {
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

        model?: string;
      }
    }

    export interface HTTPRequestDefinitionConfig {
      kind: 'httpRequestDefinition';

      name: string;

      url: string;

      body?: string;

      description?: string | null;

      headers?: { [key: string]: string };

      maxAttempts?: number;

      method?: 'POST' | 'PUT' | 'PATCH' | 'GET';

      timeoutMs?: number;
    }

    export interface PersonaConfig {
      accent:
        | 'US'
        | 'US_X_SOUTH'
        | 'GB'
        | 'ES'
        | 'DE'
        | 'IN'
        | 'FR'
        | 'NL'
        | 'SA'
        | 'GR'
        | 'AU'
        | 'IT'
        | 'ID'
        | 'TH'
        | 'JP'
        | 'NZ'
        | 'PH'
        | 'SG'
        | 'MY'
        | 'HK'
        | 'TR'
        | 'PT'
        | 'IL'
        | 'VN';

      gender: 'MALE' | 'FEMALE';

      kind: 'persona';

      language:
        | 'EN'
        | 'ES'
        | 'DE'
        | 'HI'
        | 'FR'
        | 'NL'
        | 'AR'
        | 'EL'
        | 'IT'
        | 'ID'
        | 'TH'
        | 'JA'
        | 'TL'
        | 'MS'
        | 'ZH'
        | 'TR'
        | 'PT'
        | 'HE'
        | 'GU'
        | 'MR'
        | 'TA'
        | 'TE'
        | 'VI';

      name: string;

      age?: 'CHILD' | 'TEENAGER' | 'ADULT' | 'ELDERLY';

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
        | 'TRAIN';

      backstoryPrompt?: string | null;

      baseEmotion?:
        | 'NEUTRAL'
        | 'CHEERFUL'
        | 'CONFUSED'
        | 'FRUSTRATED'
        | 'SKEPTICAL'
        | 'RUSHED'
        | 'DISTRACTED'
        | 'ANGRY'
        | 'ANXIOUS'
        | 'SAD';

      confirmationStyle?: 'EXPLICIT' | 'VAGUE';

      description?: string | null;

      displayName?: string;

      hasDisfluencies?: boolean;

      idleMessageMaxSpokenCount?: number;

      idleMessageResetCountOnUserSpeechEnabled?: boolean;

      idleMessages?: Array<string> | null;

      idleTimeoutSeconds?: number;

      intentClarity?: 'CLEAR' | 'INDIRECT' | 'VAGUE';

      interruption?: 'OFF' | 'BACKCHANNEL' | 'OCCASIONAL' | 'HEAVY';

      memoryReliability?: 'HIGH' | 'LOW';

      properties?: { [key: string]: unknown };

      responseTiming?: 'RELAXED' | 'NORMAL' | 'QUICK' | 'BARGE_IN';

      secondaryLanguage?: 'EN';

      speechClarity?: 'CLEAR' | 'VAGUE' | 'RAMBLING';

      speechPace?: 'SUPER_SLOW' | 'SLOW' | 'NORMAL' | 'FAST' | 'SUPER_FAST';

      understoodLanguages?: Array<
        | 'EN'
        | 'ES'
        | 'DE'
        | 'HI'
        | 'FR'
        | 'NL'
        | 'AR'
        | 'EL'
        | 'IT'
        | 'ID'
        | 'TH'
        | 'JA'
        | 'TL'
        | 'MS'
        | 'ZH'
        | 'TR'
        | 'PT'
        | 'HE'
        | 'GU'
        | 'MR'
        | 'TA'
        | 'TE'
        | 'VI'
      >;
    }

    export interface ImprovFlowConfig {
      agents: Array<string>;

      happyPath: ImprovFlowConfig.HappyPath;

      kind: 'flow';

      name: string;

      type: 'improv';

      description?: string | null;

      edgeCases?: Array<ImprovFlowConfig.EdgeCase>;

      expectations?: Array<string>;

      folder?: string;

      mockAnswers?: Array<ImprovFlowConfig.MockAnswer>;

      title?: string;
    }

    export namespace ImprovFlowConfig {
      export interface HappyPath {
        environment: string;

        persona: string;

        expectations?: Array<string>;

        holdInstructions?: string;

        holdMaxSeconds?: number;

        holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER';

        openingLine?: string;

        prompt?: string;

        title?: string;
      }

      export interface EdgeCase {
        name: string;

        environment?: string;

        expectations?: Array<string>;

        holdInstructions?: string;

        holdMaxSeconds?: number;

        holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER';

        includeFlowExpectations?: boolean;

        mockAnswers?: Array<EdgeCase.MockAnswer>;

        openingLine?: string;

        persona?: string;

        prompt?: string;

        title?: string;
      }

      export namespace EdgeCase {
        /**
         * One mock answer of a tool in one flow or edge case, naming its `toolName`.
         * `argumentMatch` lists the arguments it is for, by name, and without it the
         * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
         * default) gives `response`, `FAILS` says that it failed, with `message`,
         * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
         * reached. `responses` are given one after the other, then `response`. `response`
         * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
         */
        export interface MockAnswer {
          toolName: string;

          argumentMatch?: { [key: string]: string | number | boolean | null };

          message?: string;

          outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

          response?: unknown;

          responses?: Array<unknown>;
        }
      }

      /**
       * One mock answer of a tool in one flow or edge case, naming its `toolName`.
       * `argumentMatch` lists the arguments it is for, by name, and without it the
       * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
       * default) gives `response`, `FAILS` says that it failed, with `message`,
       * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
       * reached. `responses` are given one after the other, then `response`. `response`
       * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
       */
      export interface MockAnswer {
        toolName: string;

        argumentMatch?: { [key: string]: string | number | boolean | null };

        message?: string;

        outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

        response?: unknown;

        responses?: Array<unknown>;
      }
    }

    export interface ScriptedFlowConfig {
      graph: Array<ConfigFlowStep>;

      kind: 'flow';

      name: string;

      type: 'scripted';

      adherence?: 'LOOSE' | 'STRICT';

      agents?: Array<string>;

      branchingMode?: 'DETERMINISTIC' | 'ADAPTIVE';

      description?: string | null;

      environment?: string;

      expectations?: Array<string>;

      folder?: string;

      mockAnswers?: Array<ScriptedFlowConfig.MockAnswer>;

      offScript?: ScriptedFlowConfig.OffScript;

      persona?: string;

      title?: string;
    }

    export namespace ScriptedFlowConfig {
      /**
       * One mock answer of a tool in one flow or edge case, naming its `toolName`.
       * `argumentMatch` lists the arguments it is for, by name, and without it the
       * answer is for every call. `outcome` is what the tool does: `ANSWERS` (the
       * default) gives `response`, `FAILS` says that it failed, with `message`,
       * `NO_ANSWER` says nothing until its time is up, and `NOT_CONNECTED` cannot be
       * reached. `responses` are given one after the other, then `response`. `response`
       * and `responses` go only with `ANSWERS`, and `message` only with `FAILS`.
       */
      export interface MockAnswer {
        toolName: string;

        argumentMatch?: { [key: string]: string | number | boolean | null };

        message?: string;

        outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

        response?: unknown;

        responses?: Array<unknown>;
      }

      export interface OffScript {
        maxAttempts?: number;

        reaction?: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

        sayLine?: string;

        then?: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

        waitSeconds?: number;
      }
    }

    export interface CollectorConfig {
      kind: 'collector';

      metrics: Array<string | CollectorConfig.CollectorMetricConfig>;

      modality: 'voice' | 'chat' | 'call';

      name: string;

      displayName?: string;

      filters?: Array<CollectorConfig.Filter>;

      status?: 'ACTIVE' | 'INACTIVE';
    }

    export namespace CollectorConfig {
      export interface CollectorMetricConfig {
        metric: string;

        excludedPhrases?: Array<string>;

        pronunciation?: CollectorMetricConfig.Pronunciation;

        screeningBrief?: string;

        verifiedProperties?: Array<string>;

        voicemailScript?: string;
      }

      export namespace CollectorMetricConfig {
        export interface Pronunciation {
          list: string;

          strictness?: 'STRICT' | 'NORMAL' | 'LENIENT';
        }
      }

      export interface Filter {
        conditions: Array<Filter.UnionMember0 | Filter.UnionMember1>;
      }

      export namespace Filter {
        export interface UnionMember0 {
          key: string;

          type:
            | 'AGENT'
            | 'CALL_SOURCE'
            | 'CALL_PROPERTY'
            | 'INTEGRATION'
            | 'CALL_DIRECTION'
            | 'CALL_ENDED_STATUS';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'GREATER_THAN'
            | 'LESS_THAN'
            | 'GREATER_THAN_OR_EQUALS'
            | 'LESS_THAN_OR_EQUALS';

          value?: string;
        }

        export interface UnionMember1 {
          operator: 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS';

          type: 'CALL_DURATION';

          value: string;
        }
      }
    }

    export interface MetricConfig {
      kind: 'metric';

      name: string;

      prompt: string;

      type: 'BOOLEAN' | 'SCALE' | 'NUMERIC' | 'TEXT' | 'CLASSIFICATION';

      applicabilityCondition?: string;

      calculationType?: 'LLM_JUDGE';

      contexts?: Array<'CALL' | 'SEGMENT' | 'TURN'>;

      displayName?: string;

      falseLabel?: string;

      gradesShortCalls?: boolean;

      maxSelections?: number;

      options?: Array<MetricConfig.Option>;

      participantRole?: 'AGENT' | 'CUSTOMER';

      scaleLabels?: Array<MetricConfig.ScaleLabel>;

      scaleMax?: number;

      scaleMin?: number;

      scope?: 'GLOBAL' | 'PER_PARTICIPANT';

      trueLabel?: string;
    }

    export namespace MetricConfig {
      export interface Option {
        displayOrder: number;

        label: string;

        description?: string;
      }

      export interface ScaleLabel {
        displayOrder: number;

        label: string;

        rangeMax: number;

        rangeMin: number;

        colorHex?: string;

        description?: string;
      }
    }

    export interface APICheckMetricConfig {
      calculationType: 'HTTP_REQUEST';

      httpRequest: APICheckMetricConfig.HTTPRequest;

      kind: 'metric';

      name: string;

      displayName?: string;

      falseLabel?: string;

      gradesShortCalls?: boolean;

      trueLabel?: string;
    }

    export namespace APICheckMetricConfig {
      export interface HTTPRequest {
        url: string;

        body?: string;

        headers?: { [key: string]: string };

        maxAttempts?: number;

        method?: 'GET' | 'POST';

        timeoutMs?: number;
      }
    }

    export interface ThresholdMetricConfig {
      calculationType: 'THRESHOLD';

      kind: 'metric';

      name: string;

      operator:
        | 'GREATER_THAN'
        | 'GREATER_THAN_OR_EQUALS'
        | 'LESS_THAN'
        | 'LESS_THAN_OR_EQUALS'
        | 'EQUALS'
        | 'NOT_EQUALS';

      sourceMetric: string;

      value: string | number | boolean;

      aggregationMode?: 'EACH' | 'COUNT' | 'AVERAGE' | 'MIN' | 'MAX' | 'MEDIAN' | 'P95' | 'P99' | 'SUM';

      countThreshold?: number;

      falseLabel?: string;

      opensIssues?: boolean;

      sourceParticipantRole?: 'AGENT' | 'CUSTOMER';

      sourceVariant?: string;

      trueLabel?: string;
    }

    export interface SimulationPlanConfig {
      agentEndpoints: Array<SimulationPlanConfig.AgentEndpoint>;

      direction: 'INBOUND' | 'OUTBOUND';

      kind: 'simulationPlan';

      maxDurationSeconds: number;

      metrics: Array<string | SimulationPlanConfig.SimulationPlanMetricConfig>;

      name: string;

      callsPerSecond?: number | null;

      description?: string | null;

      endCallPhrases?: Array<string>;

      endCallReasons?: Array<string>;

      enrichWithLiveConversation?: boolean;

      executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

      flowSequences?: Array<SimulationPlanConfig.FlowSequence>;

      flows?: Array<SimulationPlanConfig.Flow>;

      includeAutomaticMetrics?: boolean;

      includeFlowMetrics?: boolean;

      iterations?: number;

      maxConcurrentJobs?: number;

      maxInvalidatedRetries?: number;

      maxNoResponseRetries?: number;

      noResponseRetryBackoffSeconds?: number;

      notify?: SimulationPlanConfig.Notify;

      rampUpSeconds?: number | null;

      schedule?:
        | SimulationPlanConfig.UnionMember0
        | SimulationPlanConfig.UnionMember1
        | SimulationPlanConfig.UnionMember2
        | SimulationPlanConfig.UnionMember3
        | SimulationPlanConfig.UnionMember4
        | SimulationPlanConfig.UnionMember5;

      silenceTimeoutSeconds?: number;

      template?: 'manual';
    }

    export namespace SimulationPlanConfig {
      export interface AgentEndpoint {
        agent: string;

        direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

        environment?: string;

        value?: string;
      }

      export interface SimulationPlanMetricConfig {
        metric: string;

        minPassRate?: number;

        pronunciation?: SimulationPlanMetricConfig.Pronunciation;
      }

      export namespace SimulationPlanMetricConfig {
        export interface Pronunciation {
          list: string;

          strictness?: 'STRICT' | 'NORMAL' | 'LENIENT';
        }
      }

      export interface FlowSequence {
        name: string;

        steps: Array<FlowSequence.Step>;

        customers?: Array<FlowSequence.Customer>;

        iterations?: number;

        onStepFailure?: 'stop' | 'continue';

        waitBetweenStepsSeconds?: number;
      }

      export namespace FlowSequence {
        export interface Step {
          edgeCase?: string;

          flow?: string;

          system?: string;

          variables?: { [key: string]: string };
        }

        export interface Customer {
          persona: string;

          label?: string;

          variables?: { [key: string]: string };
        }
      }

      export interface Flow {
        edgeCases?: Array<string>;

        environmentOverride?: string;

        flow?: string;

        happyPath?: boolean;

        personaOverride?: string;

        system?: string;
      }

      export interface Notify {
        email?: boolean | Array<string>;

        slack?: Array<Notify.Slack>;
      }

      export namespace Notify {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface UnionMember0 {
        type: 'hourly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        minute?: number;

        timezone?: string;
      }

      export interface UnionMember1 {
        everyMinutes: number;

        type: 'interval';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember2 {
        time: string;

        type: 'daily';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember3 {
        days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

        time: string;

        type: 'weekly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember4 {
        dayOfMonth: number;

        time: string;

        type: 'monthly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember5 {
        at: string;

        type: 'once';

        enabled?: boolean;

        timezone?: string;
      }
    }

    export interface QaSimulationPlanConfig {
      agentEndpoints: Array<QaSimulationPlanConfig.AgentEndpoint>;

      direction: 'INBOUND' | 'OUTBOUND';

      environment: string;

      kind: 'simulationPlan';

      maxDurationSeconds: number;

      name: string;

      persona: string;

      questions: Array<QaSimulationPlanConfig.Question>;

      template: 'question-answer-check';

      callsPerSecond?: number | null;

      description?: string | null;

      endCallPhrases?: Array<string>;

      endCallReasons?: Array<string>;

      enrichWithLiveConversation?: boolean;

      executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

      gradeWithKnowledgeBase?: boolean;

      includeAutomaticMetrics?: boolean;

      includeFlowMetrics?: boolean;

      iterations?: number;

      maxConcurrentJobs?: number;

      maxInvalidatedRetries?: number;

      maxNoResponseRetries?: number;

      metrics?: Array<string>;

      noResponseRetryBackoffSeconds?: number;

      notify?: QaSimulationPlanConfig.Notify;

      rampUpSeconds?: number | null;

      schedule?:
        | QaSimulationPlanConfig.UnionMember0
        | QaSimulationPlanConfig.UnionMember1
        | QaSimulationPlanConfig.UnionMember2
        | QaSimulationPlanConfig.UnionMember3
        | QaSimulationPlanConfig.UnionMember4
        | QaSimulationPlanConfig.UnionMember5;

      silenceTimeoutSeconds?: number;
    }

    export namespace QaSimulationPlanConfig {
      export interface AgentEndpoint {
        agent: string;

        direction?: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

        environment?: string;

        value?: string;
      }

      export interface Question {
        ask: string;

        expect?: string;

        name?: string;
      }

      export interface Notify {
        email?: boolean | Array<string>;

        slack?: Array<Notify.Slack>;
      }

      export namespace Notify {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface UnionMember0 {
        type: 'hourly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        minute?: number;

        timezone?: string;
      }

      export interface UnionMember1 {
        everyMinutes: number;

        type: 'interval';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember2 {
        time: string;

        type: 'daily';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember3 {
        days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

        time: string;

        type: 'weekly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember4 {
        dayOfMonth: number;

        time: string;

        type: 'monthly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember5 {
        at: string;

        type: 'once';

        enabled?: boolean;

        timezone?: string;
      }
    }

    export interface SimulationGroupConfig {
      kind: 'simulationGroup';

      name: string;

      plans: Array<string>;

      description?: string | null;

      notify?: SimulationGroupConfig.Notify;

      schedule?:
        | SimulationGroupConfig.UnionMember0
        | SimulationGroupConfig.UnionMember1
        | SimulationGroupConfig.UnionMember2
        | SimulationGroupConfig.UnionMember3
        | SimulationGroupConfig.UnionMember4
        | SimulationGroupConfig.UnionMember5;
    }

    export namespace SimulationGroupConfig {
      export interface Notify {
        email?: boolean | Array<string>;

        slack?: Array<Notify.Slack>;
      }

      export namespace Notify {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface UnionMember0 {
        type: 'hourly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        minute?: number;

        timezone?: string;
      }

      export interface UnionMember1 {
        everyMinutes: number;

        type: 'interval';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember2 {
        time: string;

        type: 'daily';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember3 {
        days: Array<'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'>;

        time: string;

        type: 'weekly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember4 {
        dayOfMonth: number;

        time: string;

        type: 'monthly';

        enabled?: boolean;

        endDate?: string;

        maxRuns?: number;

        timezone?: string;
      }

      export interface UnionMember5 {
        at: string;

        type: 'once';

        enabled?: boolean;

        timezone?: string;
      }
    }

    export interface AlertConfig {
      kind: 'alert';

      name: string;

      trigger:
        | AlertConfig.AlertThresholdTrigger
        | AlertConfig.AlertEventTrigger
        | AlertConfig.AlertSimulationTrigger;

      actions?: AlertConfig.Actions;

      displayName?: string;

      enabled?: boolean;
    }

    export namespace AlertConfig {
      export interface AlertThresholdTrigger {
        metric: string;

        type: 'threshold';

        aggregation?: 'COUNT' | 'RATE_PER_MINUTE' | 'MEAN' | 'SUM';

        consecutiveOpen?: number;

        consecutiveResolve?: number;

        evaluation?: 'WINDOW' | 'EACH_CALL';

        filters?: Array<AlertThresholdTrigger.Filter>;

        grouping?: 'NONE' | 'BY_AGENT';

        metricVariant?: string;

        minSampleSize?: number;

        operator?: 'GT' | 'GTE' | 'LT' | 'LTE';

        resolveWhen?: 'CHECKS_PASS' | 'NO_FAILURES_FOR';

        scope?: 'ALL' | 'LIVE' | 'SIMULATED';

        thresholdValue?: number;

        windowMinutes?: number;
      }

      export namespace AlertThresholdTrigger {
        export interface Filter {
          conditions: Array<Filter.UnionMember0 | Filter.UnionMember1>;
        }

        export namespace Filter {
          export interface UnionMember0 {
            key: string;

            type:
              | 'AGENT'
              | 'CALL_SOURCE'
              | 'CALL_PROPERTY'
              | 'INTEGRATION'
              | 'CALL_DIRECTION'
              | 'CALL_ENDED_STATUS';

            operator?:
              | 'EQUALS'
              | 'NOT_EQUALS'
              | 'CONTAINS'
              | 'STARTS_WITH'
              | 'GREATER_THAN'
              | 'LESS_THAN'
              | 'GREATER_THAN_OR_EQUALS'
              | 'LESS_THAN_OR_EQUALS';

            value?: string;
          }

          export interface UnionMember1 {
            operator: 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS';

            type: 'CALL_DURATION';

            value: string;
          }
        }
      }

      export interface AlertEventTrigger {
        events: Array<
          | 'CALL_ANALYSIS_COMPLETED'
          | 'CALL_ANALYSIS_FAILED'
          | 'CALL_ANALYSIS_CANCELLED'
          | 'SIMULATION_RUN_PLAN_JOB_STARTED'
          | 'SIMULATION_RUN_PLAN_JOB_COMPLETED'
          | 'SIMULATION_RUN_PLAN_JOB_FAILED'
          | 'SIMULATION_RUN_PLAN_JOB_CANCELLED'
          | 'SIMULATION_JOB_STARTED'
          | 'SIMULATION_JOB_COMPLETED'
          | 'SIMULATION_JOB_FAILED'
          | 'SIMULATION_JOB_CANCELLED'
          | 'METRIC_COLLECTION_JOB_COMPLETED'
          | 'METRIC_COLLECTION_JOB_FAILED'
          | 'CHAT_ANALYSIS_COMPLETED'
          | 'CHAT_ANALYSIS_FAILED'
          | 'ISSUE_OPENED'
          | 'ISSUE_RESOLVED'
          | 'SIMULATION_RESOURCE_GENERATION_COMPLETED'
          | 'SIMULATION_RESOURCE_GENERATION_FAILED'
        >;

        type: 'event';
      }

      export interface AlertSimulationTrigger {
        conditions: Array<'SUCCESS' | 'FAILURE' | 'THRESHOLD_FAILED'>;

        type: 'simulation';

        deliveryFormat?: 'MESSAGE' | 'PDF';

        plan?: string;
      }

      export interface Actions {
        slack?: Array<Actions.Slack>;

        webhooks?: Array<string>;
      }

      export namespace Actions {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }
    }

    export interface ToolConfig {
      kind: 'tool';

      name: string;

      agent?: string;

      changesData?: boolean;

      description?: string | null;

      expectedResult?: string | null;

      handler?:
        | ToolConfig.UnionMember0
        | ToolConfig.UnionMember1
        | ToolConfig.UnionMember2
        | ToolConfig.ToolDeviceHandler;

      /**
       * What the tool does in tests: `REAL` really calls it, `MOCK` never does and gives
       * its mock answers, or "Done." without one that fits. `null` takes the choice
       * back. A new tool that changes data starts as `MOCK` when this is left out.
       */
      inTests?: 'REAL' | 'MOCK' | null;

      invocationCriteria?: string | null;

      messages?: ToolConfig.Messages;

      mockAnswers?: Array<ToolConfig.MockAnswer>;

      parameters?: { [key: string]: 'string' | 'number' | 'boolean' };

      responseFields?: Array<string>;
    }

    export namespace ToolConfig {
      export interface UnionMember0 {
        type: 'http';

        url: string;

        body?: string;

        headers?: { [key: string]: string };

        method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

        timeoutMs?: number;
      }

      export interface UnionMember1 {
        appointmentTypes: Array<UnionMember1.AppointmentType>;

        calendarConnection: string;

        operation:
          | 'CHECK_AVAILABILITY'
          | 'BOOK'
          | 'LOOKUP_BOOKING'
          | 'RESCHEDULE'
          | 'CANCEL'
          | 'LIST_BOOKINGS';

        type: 'calendar';

        simulate?: boolean | null;
      }

      export namespace UnionMember1 {
        export interface AppointmentType {
          name: string;

          calendarTarget?: string | null;

          durationMinutes?: number | null;

          eventTypeId?: number | null;

          eventTypeUri?: string | null;

          goHighLevelCalendar?: string | null;

          whenToUse?: string | null;
        }
      }

      export interface UnionMember2 {
        type: 'transfer';

        briefing?: UnionMember2.UnionMember0 | UnionMember2.UnionMember1;

        extension?: string;

        headers?: { [key: string]: string };

        lookup?: UnionMember2.Lookup;

        to?: string;
      }

      export namespace UnionMember2 {
        export interface UnionMember0 {
          text: string;

          type: 'text';
        }

        export interface UnionMember1 {
          type: 'summary';
        }

        export interface Lookup {
          url: string;

          body?: string;

          headers?: { [key: string]: string };

          method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

          timeoutMs?: number;
        }
      }

      export interface ToolDeviceHandler {
        type: 'device';

        timeoutMs?: number;
      }

      export interface Messages {
        before?: string;

        failure?: string;

        slow?: string;
      }

      /**
       * One mock answer of a tool. `argumentMatch` lists the arguments it is for, by
       * name, and without it the answer is for every call. `outcome` is what the tool
       * does: `ANSWERS` (the default) gives `response`, `FAILS` says that it failed,
       * with `message`, `NO_ANSWER` says nothing until its time is up, and
       * `NOT_CONNECTED` cannot be reached. `responses` are given one after the other,
       * then `response`. `response` and `responses` go only with `ANSWERS`, and
       * `message` only with `FAILS`.
       */
      export interface MockAnswer {
        argumentMatch?: { [key: string]: string | number | boolean | null };

        message?: string;

        outcome?: 'ANSWERS' | 'FAILS' | 'NO_ANSWER' | 'NOT_CONNECTED';

        response?: unknown;

        responses?: Array<unknown>;
      }
    }

    export interface DashboardConfig {
      kind: 'dashboard';

      name: string;

      description?: string;

      displayName?: string;

      filters?: Array<DashboardConfig.Filter>;

      isDefault?: boolean;

      timeRange?:
        | DashboardConfig.UnionMember0
        | DashboardConfig.UnionMember1
        | DashboardConfig.UnionMember2
        | DashboardConfig.UnionMember3;

      widgets?: Array<DashboardConfig.Widget>;
    }

    export namespace DashboardConfig {
      export interface Filter {
        type:
          | 'METRIC_PROPERTY'
          | 'CALL_PROPERTY'
          | 'AGENT_PROPERTY'
          | 'CALL_ID'
          | 'MODALITY'
          | 'DATASET'
          | 'METRIC_VALUE';

        operator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO'
          | 'CONTAINS'
          | 'STARTS_WITH'
          | 'IS_SET'
          | 'IS_NOT_SET';

        property?: string;

        value?: string | number | boolean;
      }

      export interface UnionMember0 {
        type: 'LAST';

        unit: 'DAYS' | 'WEEKS' | 'MONTHS';

        value: number;
      }

      export interface UnionMember1 {
        period:
          | 'TODAY'
          | 'YESTERDAY'
          | 'THIS_WEEK'
          | 'LAST_WEEK'
          | 'THIS_MONTH'
          | 'LAST_MONTH'
          | 'THIS_YEAR'
          | 'LAST_YEAR';

        type: 'CALENDAR_ALIGNED';
      }

      export interface UnionMember2 {
        from: string;

        to: string;

        type: 'FIXED';
      }

      export interface UnionMember3 {
        from: string;

        type: 'SINCE';
      }

      export interface Widget {
        measures: Array<Widget.Measure>;

        name: string;

        comparisonGroups?: Array<Widget.ComparisonGroup>;

        comparisonMode?: 'NONE' | 'PREVIOUS_PERIOD';

        description?: string;

        display?: 'LINE' | 'NUMBER' | 'RADAR' | 'STACKED_BAR' | 'TABLE';

        filters?: Array<Widget.Filter>;

        interval?: 'HOUR' | 'DAY' | 'WEEK' | 'MONTH';

        size?: 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE';
      }

      export namespace Widget {
        export interface Measure {
          aggregation?: 'COUNT' | 'AVG' | 'MIN' | 'MAX' | 'SUM' | 'MEDIAN' | 'PERCENTILE' | 'PASS_RATE';

          breakdown?: Measure.Breakdown;

          color?:
            | 'GREEN'
            | 'RED'
            | 'ORANGE'
            | 'PURPLE'
            | 'GREY'
            | 'BLUE'
            | 'PEACH'
            | 'TEAL'
            | 'INDIGO'
            | 'AMBER'
            | 'ROSE'
            | 'CYAN';

          distinctBy?: 'NONE' | 'CALL';

          filters?: Array<Measure.Filter>;

          isBaseline?: boolean;

          metric?: string;

          nestedAggregation?: 'COUNT' | 'AVG' | 'MIN' | 'MAX' | 'SUM' | 'MEDIAN' | 'PERCENTILE' | 'PASS_RATE';

          nestedAggregationPercentile?: number;

          passOperator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'GREATER_THAN'
            | 'GREATER_THAN_OR_EQUAL_TO'
            | 'LESS_THAN'
            | 'LESS_THAN_OR_EQUAL_TO'
            | 'CONTAINS'
            | 'STARTS_WITH';

          passValue?: string | number | boolean;

          percentile?: number;

          type?: 'METRIC' | 'CONVERSATION' | 'UPTIME';
        }

        export namespace Measure {
          export interface Breakdown {
            type: 'METRIC_PROPERTY' | 'CALL_PROPERTY' | 'AGENT_PROPERTY' | 'DATASET';

            property?: string;
          }

          export interface Filter {
            type:
              | 'METRIC_PROPERTY'
              | 'CALL_PROPERTY'
              | 'AGENT_PROPERTY'
              | 'CALL_ID'
              | 'MODALITY'
              | 'DATASET'
              | 'METRIC_VALUE';

            operator?:
              | 'EQUALS'
              | 'NOT_EQUALS'
              | 'GREATER_THAN'
              | 'GREATER_THAN_OR_EQUAL_TO'
              | 'LESS_THAN'
              | 'LESS_THAN_OR_EQUAL_TO'
              | 'CONTAINS'
              | 'STARTS_WITH'
              | 'IS_SET'
              | 'IS_NOT_SET';

            property?: string;

            value?: string | number | boolean;
          }
        }

        export interface ComparisonGroup {
          filters: Array<ComparisonGroup.Filter>;

          name: string;

          color?:
            | 'GREEN'
            | 'RED'
            | 'ORANGE'
            | 'PURPLE'
            | 'GREY'
            | 'BLUE'
            | 'PEACH'
            | 'TEAL'
            | 'INDIGO'
            | 'AMBER'
            | 'ROSE'
            | 'CYAN';
        }

        export namespace ComparisonGroup {
          export interface Filter {
            type:
              | 'METRIC_PROPERTY'
              | 'CALL_PROPERTY'
              | 'AGENT_PROPERTY'
              | 'CALL_ID'
              | 'MODALITY'
              | 'DATASET'
              | 'METRIC_VALUE';

            operator?:
              | 'EQUALS'
              | 'NOT_EQUALS'
              | 'GREATER_THAN'
              | 'GREATER_THAN_OR_EQUAL_TO'
              | 'LESS_THAN'
              | 'LESS_THAN_OR_EQUAL_TO'
              | 'CONTAINS'
              | 'STARTS_WITH'
              | 'IS_SET'
              | 'IS_NOT_SET';

            property?: string;

            value?: string | number | boolean;
          }
        }

        export interface Filter {
          type:
            | 'METRIC_PROPERTY'
            | 'CALL_PROPERTY'
            | 'AGENT_PROPERTY'
            | 'CALL_ID'
            | 'MODALITY'
            | 'DATASET'
            | 'METRIC_VALUE';

          operator?:
            | 'EQUALS'
            | 'NOT_EQUALS'
            | 'GREATER_THAN'
            | 'GREATER_THAN_OR_EQUAL_TO'
            | 'LESS_THAN'
            | 'LESS_THAN_OR_EQUAL_TO'
            | 'CONTAINS'
            | 'STARTS_WITH'
            | 'IS_SET'
            | 'IS_NOT_SET';

          property?: string;

          value?: string | number | boolean;
        }
      }
    }

    export interface LiveReportConfig {
      kind: 'liveReport';

      name: string;

      agent?: string;

      cadence?: 'DAILY' | 'WEEKLY' | 'MONTHLY';

      dashboard?: string;

      deliveryHour?: number;

      description?: string;

      displayName?: string;

      enabled?: boolean;

      filters?: Array<LiveReportConfig.Filter>;

      includeTranscriptExcerpts?: boolean;

      notify?: LiveReportConfig.Notify;

      targets?: Array<LiveReportConfig.Target>;

      timezone?: string;
    }

    export namespace LiveReportConfig {
      export interface Filter {
        type: 'CALL_PROPERTY' | 'MODALITY' | 'DATASET' | 'METRIC_VALUE';

        operator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO'
          | 'CONTAINS'
          | 'STARTS_WITH'
          | 'IS_SET'
          | 'IS_NOT_SET';

        property?: string;

        value?: string | number | boolean;
      }

      export interface Notify {
        email?: boolean | Array<string>;

        slack?: Array<Notify.Slack>;
      }

      export namespace Notify {
        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface Target {
        metric: string;

        value: number;

        aggregation?: 'PASS_RATE' | 'AVG' | 'MEDIAN' | 'PERCENTILE' | 'MIN' | 'MAX';

        comparator?: 'AT_LEAST' | 'AT_MOST';

        label?: string;

        passOperator?:
          | 'EQUALS'
          | 'NOT_EQUALS'
          | 'GREATER_THAN'
          | 'GREATER_THAN_OR_EQUAL_TO'
          | 'LESS_THAN'
          | 'LESS_THAN_OR_EQUAL_TO';

        passValue?: string | number | boolean;

        percentile?: number;
      }
    }

    export interface PronunciationListConfig {
      kind: 'pronunciationList';

      language: string;

      name: string;

      description?: string;

      displayName?: string;

      entries?: Array<string | PronunciationListConfig.UnionMember1>;
    }

    export namespace PronunciationListConfig {
      export interface UnionMember1 {
        word: string;

        pronunciations?: Array<UnionMember1.Pronunciation>;
      }

      export namespace UnionMember1 {
        export interface Pronunciation {
          ipa: string;
        }
      }
    }

    export interface KnowledgeBaseConfig {
      kind: 'knowledgeBase';

      name: string;

      content?: string;

      description?: string;

      displayName?: string;

      url?: string;
    }
  }

  export interface Source {
    agents?: Array<Source.Agent>;

    branch?: string;

    commitSha?: string;

    /**
     * Whether the client read this from a GitHub Actions run or from git in the folder
     */
    origin?: 'GITHUB_ACTIONS' | 'GIT';

    /**
     * The repository on its host, without an address or a sign-in
     */
    repository?: string;

    repositoryHost?: string;

    /**
     * The folder the paths in the config are read from, from the top of the
     * repository: the config folder, or for a TypeScript config the folder the apply
     * ran in. Empty when it is the top itself
     */
    root?: string;

    /**
     * What an apply that changes nothing does with the repository and branch Roark
     * already has for an agent. `SAVE`, also when left out: this apply takes their
     * place. `SAVE_BRANCH`: its branch does, in the same repository only. `KEEP`: both
     * stay. What stayed is in `keptSources`. An apply that changes something always
     * takes their place
     */
    whenUnchanged?: 'SAVE' | 'SAVE_BRANCH' | 'KEEP';
  }

  export namespace Source {
    export interface Agent {
      /**
       * The name the config gives the agent
       */
      name: string;

      /**
       * The config file of the agent, from the top of the repository
       */
      file?: string;

      /**
       * The project the agent is listed under, in a bundle sent with an organization key
       */
      project?: string;

      /**
       * The files its values were loaded from with `file://`. `at` is where the value
       * is, such as `prompt` or `settings.subAgents.0.systemPrompt`
       */
      valueFiles?: Array<Agent.ValueFile>;
    }

    export namespace Agent {
      export interface ValueFile {
        at: string;

        file: string;
      }
    }
  }
}

export declare namespace Config {
  export {
    type Bundle as Bundle,
    type ConfigFlowStep as ConfigFlowStep,
    type ConfigApplyResponse as ConfigApplyResponse,
    type ConfigDiffResponse as ConfigDiffResponse,
    type ConfigApplyParams as ConfigApplyParams,
    type ConfigDiffParams as ConfigDiffParams,
  };
}
