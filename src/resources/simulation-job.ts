// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class SimulationJob extends APIResource {
  /**
   * Get a individual simulation run directly by its ID. This is generally part of a
   * larger simulation run plan job.
   *
   * @example
   * ```ts
   * const response = await client.simulationJob.getByID(
   *   '7f3e4d2c-8a91-4b5c-9e6f-1a2b3c4d5e6f',
   * );
   * ```
   */
  getByID(jobID: string, options?: RequestOptions): APIPromise<SimulationJobGetByIDResponse> {
    return this._client.get(path`/v1/simulation/job/${jobID}`, options);
  }

  /**
   * Find the matching simulation using the number used by the Roark simulation
   * agent.
   *
   * @example
   * ```ts
   * const response = await client.simulationJob.lookup({
   *   roarkPhoneNumber: 'roarkPhoneNumber',
   * });
   * ```
   */
  lookup(
    query: SimulationJobLookupParams,
    options?: RequestOptions,
  ): APIPromise<SimulationJobLookupResponse> {
    return this._client.get('/v1/simulation/job/lookup', { query, ...options });
  }
}

export interface SimulationJobGetByIDResponse {
  /**
   * Simulation job with related entities
   */
  data: SimulationJobGetByIDResponse.Data;
}

export namespace SimulationJobGetByIDResponse {
  /**
   * Simulation job with related entities
   */
  export interface Data {
    /**
     * Agent endpoint used in a simulation
     */
    agentEndpoint: Data.AgentEndpoint;

    /**
     * This simulation’s place among its test case’s attempts: 1 for the first, 2 for
     * the first retry. Above 1 only when an earlier attempt was retried: your agent
     * never spoke on it, or it was invalidated for an issue on Roark’s side.
     */
    attemptNumber: number;

    /**
     * The background noise the call actually ran with. `persona.backgroundNoise` is
     * only what the persona was set to; a flow’s environment overrides it, and on a
     * background-noise sweep every arm’s persona says NONE while the arms differ here.
     * Filter by arm on this field.
     */
    backgroundNoise: Data.BackgroundNoise;

    /**
     * When the job was created
     */
    createdAt: string;

    /**
     * What happened to this run's live-conversation enrichment, and what scoring fell
     * back to when none arrived.
     */
    enrichment: Data.Enrichment;

    /**
     * Why a FAILED job failed, in a sentence, when there is one: what to change when
     * the test was refused before it started because a tool cannot be mocked, or what
     * your endpoint answered when it refused to set up the call. Null for every other
     * failure and for a job that did not fail.
     */
    failureMessage: string | null;

    /**
     * Who a FAILED or TIMED_OUT job failed because of. Null when the job did not fail,
     * and on a FAILED job when the test was refused before it started: a tool of your
     * agent is set to be mocked in tests and cannot be. `AGENT`: your agent under test
     * did not answer, was busy, declined, hung up or went silent, or your endpoint
     * that sets up the call (the outbound dial request, or the one that creates a
     * LiveKit room) refused. This is a real result. `ROARK`: the simulation itself
     * failed on the Roark platform (pipeline, capacity or analysis). It says nothing
     * about your agent, and the run report leaves these jobs out of every count.
     */
    failureOwner: 'ROARK' | 'AGENT' | null;

    /**
     * Where this job sits in a flow sequence. Null for a job outside one.
     */
    flowSequence: Data.FlowSequence | null;

    /**
     * Present when the simulation was invalidated: its result does not count. `reason`
     * says why. It keeps its transcript and recording, but nothing scores it and it is
     * left out of every run total.
     */
    invalidation: Data.Invalidation | null;

    persona: Data.Persona;

    /**
     * Processing status
     */
    processingStatus: string;

    /**
     * This simulation's 1-based place in its run's queue, in the order the queue
     * releases simulations. Null unless the status is QUEUED.
     */
    queuePosition: number | null;

    /**
     * The simulation this one retries: one your agent never spoke on, or one
     * invalidated for an issue on Roark’s side. Null on a test case’s first attempt.
     */
    retryOfSimulationJobId: string | null;

    runPlan: Data.RunPlan;

    /**
     * Scenario used in a simulation
     */
    scenario: Data.Scenario;

    /**
     * When a `RETRY_SCHEDULED` retry dials, ISO 8601. Null on a first attempt.
     */
    scheduledAt: string | null;

    /**
     * Simulation job ID
     */
    simulationJobId: string;

    /**
     * Job status. `RETRY_SCHEDULED` is the retry of an invalidated simulation, waiting
     * to dial (for the plan’s `noResponseRetryBackoffSeconds` when your agent never
     * spoke on the simulation it retries).
     */
    status: string;

    /**
     * ID of the call created for this simulation job. Null if the call has not been
     * created yet.
     */
    callId?: string | null;

    /**
     * When the job completed
     */
    completedAt?: string | null;

    /**
     * Phone number provisioned by Roark for this simulation job in E.164 format. Null
     * if the simulation job is queued and has not been assigned a phone number yet.
     */
    roarkPhoneNumber?: string | null;

    /**
     * When the job started
     */
    startedAt?: string | null;
  }

  export namespace Data {
    /**
     * Agent endpoint used in a simulation
     */
    export interface AgentEndpoint {
      /**
       * Agent endpoint ID
       */
      id: string;

      /**
       * Agent endpoint name
       */
      name: string;

      /**
       * Agent endpoint phone number
       */
      phoneNumber: string | null;

      /**
       * Agent endpoint type
       */
      type:
        | 'PHONE'
        | 'WEBSOCKET'
        | 'LIVEKIT'
        | 'SMALL_WEBRTC'
        | 'ELEVENLABS_WS'
        | 'KORE'
        | 'GOOGLE_CES'
        | 'DAILY'
        | 'ROARK_WEBRTC'
        | 'ROARK_DEVICE';
    }

    /**
     * The background noise the call actually ran with. `persona.backgroundNoise` is
     * only what the persona was set to; a flow’s environment overrides it, and on a
     * background-noise sweep every arm’s persona says NONE while the arms differ here.
     * Filter by arm on this field.
     */
    export interface BackgroundNoise {
      /**
       * The noise bed the simulated caller was placed with. NONE when the call ran in
       * silence.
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
        | 'TRAIN';

      /**
       * Linear gain (0..1) the bed played at. 1 is as loud as the caller’s voice.
       */
      backgroundNoiseVolume: number;

      /**
       * `ENVIRONMENT` when the flow’s environment decided the bed (a sweep arm, or an
       * environment with noise), `PERSONA` when the persona’s own setting did.
       */
      source: 'ENVIRONMENT' | 'PERSONA';
    }

    /**
     * What happened to this run's live-conversation enrichment, and what scoring fell
     * back to when none arrived.
     */
    export interface Enrichment {
      /**
       * How the wait for the live conversation resolved. `WAITING` means the run is
       * holding open for it right now. `MERGED` means it arrived and live-sourced
       * metrics were scored against it. `TIMED_OUT` and `SKIPPED` both mean it never
       * arrived, so scoring fell back to the simulated side: read
       * `metricsScoredOnSimulationInstead` and `metricsNotCollected` for what that cost.
       * `UNKNOWN` is a run that finished before Roark started recording this.
       */
      outcome: 'NOT_REQUESTED' | 'WAITING' | 'MERGED' | 'TIMED_OUT' | 'SKIPPED' | 'UNKNOWN';

      /**
       * Whether the run plan asked for the customer's live conversation to be merged
       * into this run.
       */
      requested: boolean;

      /**
       * Metrics that only support the live side and so were not scored at all. Null on
       * runs that predate this recording.
       */
      metricsNotCollected?: number | null;

      /**
       * Metrics that asked for the live side and were scored against the simulated side
       * because no live conversation arrived. Null on runs that predate this recording.
       */
      metricsScoredOnSimulationInstead?: number | null;

      /**
       * When the wait ended, however it ended. Null if it never waited or is still
       * waiting.
       */
      waitEndedAt?: string | null;

      /**
       * When the run began holding open for the live conversation. Null if it never
       * waited.
       */
      waitStartedAt?: string | null;
    }

    /**
     * Where this job sits in a flow sequence. Null for a job outside one.
     */
    export interface FlowSequence {
      flowSequenceRunId: string;

      /**
       * The step was skipped because an earlier step did not complete. Its status is
       * CANCELLED and it placed no call.
       */
      skipped: boolean;

      step: number;
    }

    /**
     * Present when the simulation was invalidated: its result does not count. `reason`
     * says why. It keeps its transcript and recording, but nothing scores it and it is
     * left out of every run total.
     */
    export interface Invalidation {
      /**
       * When the simulation was invalidated.
       */
      invalidatedAt: string;

      /**
       * Why the simulation was invalidated. `SCRIPT_DIVERGED`: a strict flow went off
       * script at a step whose off-script policy is HANG_UP_INVALIDATE.
       * `REQUIRED_STAGE_INCOMPLETE`: the call ended before it got through a stage its
       * flow requires. `AGENT_NEVER_SPOKE`: your agent answered and never said a word
       * (it hung up within seconds, or the line stayed silent until the simulated caller
       * gave up), so there was nothing to grade. It also covers a simulation nobody
       * spoke on because both sides waited for the other: `detail` then says so.
       * `ROARK_ISSUE`: something on Roark’s side (our simulated caller, its speech
       * recognition or our platform) affected the call. Not counted against your agent.
       * Not charged on current billing plans. `CALLER_NEVER_TOOK_OVER`: the flow’s
       * opening persona never handed the phone to the persona under test, an issue on
       * Roark’s side. Not charged on current billing plans.
       */
      reason:
        | 'SCRIPT_DIVERGED'
        | 'REQUIRED_STEP_NOT_REACHED'
        | 'REQUIRED_STAGE_INCOMPLETE'
        | 'CALLER_NEVER_TOOK_OVER'
        | 'AGENT_NEVER_SPOKE'
        | 'ROARK_ISSUE';

      /**
       * One sentence: where the script was left and what your agent did instead.
       */
      detail?: string | null;
    }

    export interface Persona {
      /**
       * Unique identifier of the persona
       */
      id: string;

      /**
       * Accent of the persona, defined using ISO 3166-1 alpha-2 country codes with
       * optional variants
       */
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

      /**
       * How old the caller sounds and behaves. Only ages the persona's accent has a
       * voice for are accepted; defaults to ADULT, which every accent supports.
       */
      age: 'CHILD' | 'TEENAGER' | 'ADULT' | 'ELDERLY';

      /**
       * Background noise setting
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
        | 'TRAIN';

      /**
       * Base emotional state of the persona
       */
      baseEmotion:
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

      /**
       * How the persona confirms information
       */
      confirmationStyle: 'EXPLICIT' | 'VAGUE';

      /**
       * Creation timestamp
       */
      createdAt: string;

      /**
       * Gender of the persona
       */
      gender: 'MALE' | 'FEMALE';

      /**
       * Whether the persona uses filler words like "um" and "uh"
       */
      hasDisfluencies: boolean;

      /**
       * Maximum number of idle messages the persona will send before giving up
       */
      idleMessageMaxSpokenCount: number;

      /**
       * Whether the idle message counter resets when the agent speaks
       */
      idleMessageResetCountOnUserSpeechEnabled: boolean;

      /**
       * Messages the persona will say when the agent goes silent during a call. null =
       * "Automatic": language-appropriate defaults are used at call time.
       */
      idleMessages: Array<string> | null;

      /**
       * Seconds of silence before the persona sends an idle message
       */
      idleTimeoutSeconds: number;

      /**
       * How clearly the persona expresses their intentions
       */
      intentClarity: 'CLEAR' | 'INDIRECT' | 'VAGUE';

      /**
       * How much the persona talks over the agent while it is still speaking. OFF waits
       * its turn. BACKCHANNEL makes listening noises ("mm-hm") over the agent without
       * taking the floor, which tests whether the agent wrongly stops for them.
       * OCCASIONAL also cuts in where a caller like this plausibly would, and HEAVY does
       * so readily, though never on every turn. The moments are chosen from what the
       * agent is saying, such as reading back a number or starting a long explanation,
       * not on a timer. A customer flow can also say exactly when to cut in, which
       * applies at any level.
       */
      interruption: 'OFF' | 'BACKCHANNEL' | 'OCCASIONAL' | 'HEAVY';

      /**
       * Primary language ISO 639-1 code for the persona
       */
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

      /**
       * How reliable the persona's memory is
       */
      memoryReliability: 'HIGH' | 'LOW';

      /**
       * The name the agent will identify as during conversations
       */
      name: string;

      /**
       * Additional custom properties about the persona
       */
      properties: { [key: string]: unknown };

      /**
       * Deprecated and inert: it no longer affects the call. It set how long the persona
       * waited once the agent stopped talking, and measured across production
       * simulations it moved the reply gap by less than the noise floor, because model
       * and speech latency dominate it. Every persona now uses one voice-activity
       * profile. Use `interruption` for a caller who talks over the agent. Still
       * accepted and stored so existing clients keep working. BARGE_IN is stored as
       * `responseTiming: QUICK` with `interruption: OCCASIONAL`.
       */
      responseTiming: 'RELAXED' | 'NORMAL' | 'QUICK' | 'BARGE_IN';

      /**
       * Speech clarity of the persona
       */
      speechClarity: 'CLEAR' | 'VAGUE' | 'RAMBLING';

      /**
       * Speech pace of the persona
       */
      speechPace: 'SUPER_SLOW' | 'SLOW' | 'NORMAL' | 'FAST' | 'SUPER_FAST';

      /**
       * Languages the persona can understand. Multilingual combinations are limited by
       * multilingual speech recognition support.
       */
      understoodLanguages: Array<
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

      /**
       * Last update timestamp
       */
      updatedAt: string;

      /**
       * Background story and behavioral patterns for the persona
       */
      backstoryPrompt?: string | null;

      /**
       * Human-readable description of the persona
       */
      description?: string | null;

      /**
       * Label shown in place of the name across the dashboard (e.g. a short descriptor
       * like "Irate Escalator"). The persona still identifies as `name` on calls. Omit
       * or set null to display the name itself.
       */
      displayName?: string | null;

      /**
       * The E.164 number every call with this persona uses, when Roark has pinned one
       * for your project. Present only when set; read-only.
       */
      phoneNumber?: string;

      /**
       * Secondary language ISO 639-1 code for code-switching (e.g., Hinglish, Spanglish)
       */
      secondaryLanguage?: 'EN' | null;
    }

    export interface RunPlan {
      /**
       * Run plan ID
       */
      id: string;

      /**
       * Run plan name
       */
      name: string;

      /**
       * Run-plan-level variables resolved for this job, keyed by variable name. Values
       * are stringified by their declared type.
       */
      variables: { [key: string]: string };
    }

    /**
     * Scenario used in a simulation
     */
    export interface Scenario {
      /**
       * Scenario ID
       */
      id: string;

      /**
       * Scenario description
       */
      description?: string | null;
    }
  }
}

export interface SimulationJobLookupResponse {
  /**
   * Simulation job with related entities
   */
  data: SimulationJobLookupResponse.Data;
}

export namespace SimulationJobLookupResponse {
  /**
   * Simulation job with related entities
   */
  export interface Data {
    /**
     * Agent endpoint used in a simulation
     */
    agentEndpoint: Data.AgentEndpoint;

    /**
     * This simulation’s place among its test case’s attempts: 1 for the first, 2 for
     * the first retry. Above 1 only when an earlier attempt was retried: your agent
     * never spoke on it, or it was invalidated for an issue on Roark’s side.
     */
    attemptNumber: number;

    /**
     * The background noise the call actually ran with. `persona.backgroundNoise` is
     * only what the persona was set to; a flow’s environment overrides it, and on a
     * background-noise sweep every arm’s persona says NONE while the arms differ here.
     * Filter by arm on this field.
     */
    backgroundNoise: Data.BackgroundNoise;

    /**
     * When the job was created
     */
    createdAt: string;

    /**
     * What happened to this run's live-conversation enrichment, and what scoring fell
     * back to when none arrived.
     */
    enrichment: Data.Enrichment;

    /**
     * Why a FAILED job failed, in a sentence, when there is one: what to change when
     * the test was refused before it started because a tool cannot be mocked, or what
     * your endpoint answered when it refused to set up the call. Null for every other
     * failure and for a job that did not fail.
     */
    failureMessage: string | null;

    /**
     * Who a FAILED or TIMED_OUT job failed because of. Null when the job did not fail,
     * and on a FAILED job when the test was refused before it started: a tool of your
     * agent is set to be mocked in tests and cannot be. `AGENT`: your agent under test
     * did not answer, was busy, declined, hung up or went silent, or your endpoint
     * that sets up the call (the outbound dial request, or the one that creates a
     * LiveKit room) refused. This is a real result. `ROARK`: the simulation itself
     * failed on the Roark platform (pipeline, capacity or analysis). It says nothing
     * about your agent, and the run report leaves these jobs out of every count.
     */
    failureOwner: 'ROARK' | 'AGENT' | null;

    /**
     * Where this job sits in a flow sequence. Null for a job outside one.
     */
    flowSequence: Data.FlowSequence | null;

    /**
     * Present when the simulation was invalidated: its result does not count. `reason`
     * says why. It keeps its transcript and recording, but nothing scores it and it is
     * left out of every run total.
     */
    invalidation: Data.Invalidation | null;

    persona: Data.Persona;

    /**
     * Processing status
     */
    processingStatus: string;

    /**
     * This simulation's 1-based place in its run's queue, in the order the queue
     * releases simulations. Null unless the status is QUEUED.
     */
    queuePosition: number | null;

    /**
     * The simulation this one retries: one your agent never spoke on, or one
     * invalidated for an issue on Roark’s side. Null on a test case’s first attempt.
     */
    retryOfSimulationJobId: string | null;

    runPlan: Data.RunPlan;

    /**
     * Scenario used in a simulation
     */
    scenario: Data.Scenario;

    /**
     * When a `RETRY_SCHEDULED` retry dials, ISO 8601. Null on a first attempt.
     */
    scheduledAt: string | null;

    /**
     * Simulation job ID
     */
    simulationJobId: string;

    /**
     * Job status. `RETRY_SCHEDULED` is the retry of an invalidated simulation, waiting
     * to dial (for the plan’s `noResponseRetryBackoffSeconds` when your agent never
     * spoke on the simulation it retries).
     */
    status: string;

    /**
     * ID of the call created for this simulation job. Null if the call has not been
     * created yet.
     */
    callId?: string | null;

    /**
     * When the job completed
     */
    completedAt?: string | null;

    /**
     * Phone number provisioned by Roark for this simulation job in E.164 format. Null
     * if the simulation job is queued and has not been assigned a phone number yet.
     */
    roarkPhoneNumber?: string | null;

    /**
     * When the job started
     */
    startedAt?: string | null;
  }

  export namespace Data {
    /**
     * Agent endpoint used in a simulation
     */
    export interface AgentEndpoint {
      /**
       * Agent endpoint ID
       */
      id: string;

      /**
       * Agent endpoint name
       */
      name: string;

      /**
       * Agent endpoint phone number
       */
      phoneNumber: string | null;

      /**
       * Agent endpoint type
       */
      type:
        | 'PHONE'
        | 'WEBSOCKET'
        | 'LIVEKIT'
        | 'SMALL_WEBRTC'
        | 'ELEVENLABS_WS'
        | 'KORE'
        | 'GOOGLE_CES'
        | 'DAILY'
        | 'ROARK_WEBRTC'
        | 'ROARK_DEVICE';
    }

    /**
     * The background noise the call actually ran with. `persona.backgroundNoise` is
     * only what the persona was set to; a flow’s environment overrides it, and on a
     * background-noise sweep every arm’s persona says NONE while the arms differ here.
     * Filter by arm on this field.
     */
    export interface BackgroundNoise {
      /**
       * The noise bed the simulated caller was placed with. NONE when the call ran in
       * silence.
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
        | 'TRAIN';

      /**
       * Linear gain (0..1) the bed played at. 1 is as loud as the caller’s voice.
       */
      backgroundNoiseVolume: number;

      /**
       * `ENVIRONMENT` when the flow’s environment decided the bed (a sweep arm, or an
       * environment with noise), `PERSONA` when the persona’s own setting did.
       */
      source: 'ENVIRONMENT' | 'PERSONA';
    }

    /**
     * What happened to this run's live-conversation enrichment, and what scoring fell
     * back to when none arrived.
     */
    export interface Enrichment {
      /**
       * How the wait for the live conversation resolved. `WAITING` means the run is
       * holding open for it right now. `MERGED` means it arrived and live-sourced
       * metrics were scored against it. `TIMED_OUT` and `SKIPPED` both mean it never
       * arrived, so scoring fell back to the simulated side: read
       * `metricsScoredOnSimulationInstead` and `metricsNotCollected` for what that cost.
       * `UNKNOWN` is a run that finished before Roark started recording this.
       */
      outcome: 'NOT_REQUESTED' | 'WAITING' | 'MERGED' | 'TIMED_OUT' | 'SKIPPED' | 'UNKNOWN';

      /**
       * Whether the run plan asked for the customer's live conversation to be merged
       * into this run.
       */
      requested: boolean;

      /**
       * Metrics that only support the live side and so were not scored at all. Null on
       * runs that predate this recording.
       */
      metricsNotCollected?: number | null;

      /**
       * Metrics that asked for the live side and were scored against the simulated side
       * because no live conversation arrived. Null on runs that predate this recording.
       */
      metricsScoredOnSimulationInstead?: number | null;

      /**
       * When the wait ended, however it ended. Null if it never waited or is still
       * waiting.
       */
      waitEndedAt?: string | null;

      /**
       * When the run began holding open for the live conversation. Null if it never
       * waited.
       */
      waitStartedAt?: string | null;
    }

    /**
     * Where this job sits in a flow sequence. Null for a job outside one.
     */
    export interface FlowSequence {
      flowSequenceRunId: string;

      /**
       * The step was skipped because an earlier step did not complete. Its status is
       * CANCELLED and it placed no call.
       */
      skipped: boolean;

      step: number;
    }

    /**
     * Present when the simulation was invalidated: its result does not count. `reason`
     * says why. It keeps its transcript and recording, but nothing scores it and it is
     * left out of every run total.
     */
    export interface Invalidation {
      /**
       * When the simulation was invalidated.
       */
      invalidatedAt: string;

      /**
       * Why the simulation was invalidated. `SCRIPT_DIVERGED`: a strict flow went off
       * script at a step whose off-script policy is HANG_UP_INVALIDATE.
       * `REQUIRED_STAGE_INCOMPLETE`: the call ended before it got through a stage its
       * flow requires. `AGENT_NEVER_SPOKE`: your agent answered and never said a word
       * (it hung up within seconds, or the line stayed silent until the simulated caller
       * gave up), so there was nothing to grade. It also covers a simulation nobody
       * spoke on because both sides waited for the other: `detail` then says so.
       * `ROARK_ISSUE`: something on Roark’s side (our simulated caller, its speech
       * recognition or our platform) affected the call. Not counted against your agent.
       * Not charged on current billing plans. `CALLER_NEVER_TOOK_OVER`: the flow’s
       * opening persona never handed the phone to the persona under test, an issue on
       * Roark’s side. Not charged on current billing plans.
       */
      reason:
        | 'SCRIPT_DIVERGED'
        | 'REQUIRED_STEP_NOT_REACHED'
        | 'REQUIRED_STAGE_INCOMPLETE'
        | 'CALLER_NEVER_TOOK_OVER'
        | 'AGENT_NEVER_SPOKE'
        | 'ROARK_ISSUE';

      /**
       * One sentence: where the script was left and what your agent did instead.
       */
      detail?: string | null;
    }

    export interface Persona {
      /**
       * Unique identifier of the persona
       */
      id: string;

      /**
       * Accent of the persona, defined using ISO 3166-1 alpha-2 country codes with
       * optional variants
       */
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

      /**
       * How old the caller sounds and behaves. Only ages the persona's accent has a
       * voice for are accepted; defaults to ADULT, which every accent supports.
       */
      age: 'CHILD' | 'TEENAGER' | 'ADULT' | 'ELDERLY';

      /**
       * Background noise setting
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
        | 'TRAIN';

      /**
       * Base emotional state of the persona
       */
      baseEmotion:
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

      /**
       * How the persona confirms information
       */
      confirmationStyle: 'EXPLICIT' | 'VAGUE';

      /**
       * Creation timestamp
       */
      createdAt: string;

      /**
       * Gender of the persona
       */
      gender: 'MALE' | 'FEMALE';

      /**
       * Whether the persona uses filler words like "um" and "uh"
       */
      hasDisfluencies: boolean;

      /**
       * Maximum number of idle messages the persona will send before giving up
       */
      idleMessageMaxSpokenCount: number;

      /**
       * Whether the idle message counter resets when the agent speaks
       */
      idleMessageResetCountOnUserSpeechEnabled: boolean;

      /**
       * Messages the persona will say when the agent goes silent during a call. null =
       * "Automatic": language-appropriate defaults are used at call time.
       */
      idleMessages: Array<string> | null;

      /**
       * Seconds of silence before the persona sends an idle message
       */
      idleTimeoutSeconds: number;

      /**
       * How clearly the persona expresses their intentions
       */
      intentClarity: 'CLEAR' | 'INDIRECT' | 'VAGUE';

      /**
       * How much the persona talks over the agent while it is still speaking. OFF waits
       * its turn. BACKCHANNEL makes listening noises ("mm-hm") over the agent without
       * taking the floor, which tests whether the agent wrongly stops for them.
       * OCCASIONAL also cuts in where a caller like this plausibly would, and HEAVY does
       * so readily, though never on every turn. The moments are chosen from what the
       * agent is saying, such as reading back a number or starting a long explanation,
       * not on a timer. A customer flow can also say exactly when to cut in, which
       * applies at any level.
       */
      interruption: 'OFF' | 'BACKCHANNEL' | 'OCCASIONAL' | 'HEAVY';

      /**
       * Primary language ISO 639-1 code for the persona
       */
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

      /**
       * How reliable the persona's memory is
       */
      memoryReliability: 'HIGH' | 'LOW';

      /**
       * The name the agent will identify as during conversations
       */
      name: string;

      /**
       * Additional custom properties about the persona
       */
      properties: { [key: string]: unknown };

      /**
       * Deprecated and inert: it no longer affects the call. It set how long the persona
       * waited once the agent stopped talking, and measured across production
       * simulations it moved the reply gap by less than the noise floor, because model
       * and speech latency dominate it. Every persona now uses one voice-activity
       * profile. Use `interruption` for a caller who talks over the agent. Still
       * accepted and stored so existing clients keep working. BARGE_IN is stored as
       * `responseTiming: QUICK` with `interruption: OCCASIONAL`.
       */
      responseTiming: 'RELAXED' | 'NORMAL' | 'QUICK' | 'BARGE_IN';

      /**
       * Speech clarity of the persona
       */
      speechClarity: 'CLEAR' | 'VAGUE' | 'RAMBLING';

      /**
       * Speech pace of the persona
       */
      speechPace: 'SUPER_SLOW' | 'SLOW' | 'NORMAL' | 'FAST' | 'SUPER_FAST';

      /**
       * Languages the persona can understand. Multilingual combinations are limited by
       * multilingual speech recognition support.
       */
      understoodLanguages: Array<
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

      /**
       * Last update timestamp
       */
      updatedAt: string;

      /**
       * Background story and behavioral patterns for the persona
       */
      backstoryPrompt?: string | null;

      /**
       * Human-readable description of the persona
       */
      description?: string | null;

      /**
       * Label shown in place of the name across the dashboard (e.g. a short descriptor
       * like "Irate Escalator"). The persona still identifies as `name` on calls. Omit
       * or set null to display the name itself.
       */
      displayName?: string | null;

      /**
       * The E.164 number every call with this persona uses, when Roark has pinned one
       * for your project. Present only when set; read-only.
       */
      phoneNumber?: string;

      /**
       * Secondary language ISO 639-1 code for code-switching (e.g., Hinglish, Spanglish)
       */
      secondaryLanguage?: 'EN' | null;
    }

    export interface RunPlan {
      /**
       * Run plan ID
       */
      id: string;

      /**
       * Run plan name
       */
      name: string;

      /**
       * Run-plan-level variables resolved for this job, keyed by variable name. Values
       * are stringified by their declared type.
       */
      variables: { [key: string]: string };
    }

    /**
     * Scenario used in a simulation
     */
    export interface Scenario {
      /**
       * Scenario ID
       */
      id: string;

      /**
       * Scenario description
       */
      description?: string | null;
    }
  }
}

export interface SimulationJobLookupParams {
  /**
   * Phone number provisioned by Roark for the simulation job in E.164 format. In the
   * case of an inbound simulation, this is the number that calls your agent; in the
   * case of an outbound simulation, this is the number you call from your agent.
   */
  roarkPhoneNumber: string;

  /**
   * ISO 8601 timestamp of when the call was received. Alternatively, any time
   * between the start and end of the call is valid. Defaults to the current time,
   * which fetches any jobs that are currently ongoing.
   */
  callReceivedAt?: string;
}

export declare namespace SimulationJob {
  export {
    type SimulationJobGetByIDResponse as SimulationJobGetByIDResponse,
    type SimulationJobLookupResponse as SimulationJobLookupResponse,
    type SimulationJobLookupParams as SimulationJobLookupParams,
  };
}
