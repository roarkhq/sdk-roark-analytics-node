// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class SimulationRunPlan extends APIResource {
  /**
   * Creates a new simulation run plan.
   *
   * To run a simulation, use POST /v1/simulation/run instead: it starts a run from a
   * plan or from an inline configuration, and takes runtime variables. Create a plan
   * here when you want a reusable, named one to run later.
   *
   * Send `template` instead of a full configuration to save one of the built-in
   * templates as a plan. It takes the same fields as the template variant of POST
   * /v1/simulation/run, builds the same plan, and never starts it.
   *
   * To compare one property, attach the flow once and send `comparisonProperty` with
   * the `comparisonValues` to run: the plan attaches the flow once per value.
   *
   * @example
   * ```ts
   * const simulationRunPlan =
   *   await client.simulationRunPlan.create({
   *     agentEndpoints: [
   *       { id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
   *     ],
   *     direction: 'INBOUND',
   *     maxSimulationDurationSeconds: 300,
   *     name: 'My Run Plan',
   *   });
   * ```
   */
  create(
    body: SimulationRunPlanCreateParams,
    options?: RequestOptions,
  ): APIPromise<SimulationRunPlanCreateResponse> {
    return this._client.post('/v1/simulation/plan', { body, ...options });
  }

  /**
   * Updates an existing simulation run plan by its ID. An agent's Autoimprove suite
   * (`isAutoimproveSuite`) cannot be changed: Roark keeps it, and the request is
   * refused with 409 `autoimprove_suite_locked`. Copy it to change a copy.
   *
   * @example
   * ```ts
   * const simulationRunPlan =
   *   await client.simulationRunPlan.update(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  update(
    planID: string,
    body: SimulationRunPlanUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SimulationRunPlanUpdateResponse> {
    return this._client.put(path`/v1/simulation/plan/${planID}`, { body, ...options });
  }

  /**
   * Returns a paginated list of simulation run plans. Optionally filter by search
   * text or agent ID.
   *
   * @example
   * ```ts
   * const simulationRunPlans =
   *   await client.simulationRunPlan.list();
   * ```
   */
  list(
    query: SimulationRunPlanListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SimulationRunPlanListResponse> {
    return this._client.get('/v1/simulation/plan', { query, ...options });
  }

  /**
   * Soft-deletes a simulation run plan by its ID. An agent's Autoimprove suite
   * (`isAutoimproveSuite`) cannot be deleted: the request is refused with 409
   * `autoimprove_suite_locked`.
   *
   * @example
   * ```ts
   * const simulationRunPlan =
   *   await client.simulationRunPlan.delete(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  delete(planID: string, options?: RequestOptions): APIPromise<SimulationRunPlanDeleteResponse> {
    return this._client.delete(path`/v1/simulation/plan/${planID}`, options);
  }

  /**
   * Returns a specific simulation run plan by its ID.
   *
   * @example
   * ```ts
   * const response = await client.simulationRunPlan.getByID(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  getByID(planID: string, options?: RequestOptions): APIPromise<SimulationRunPlanGetByIDResponse> {
    return this._client.get(path`/v1/simulation/plan/${planID}`, options);
  }
}

export interface SimulationRunPlanCreateResponse {
  /**
   * Response when creating a run plan, optionally including a triggered job
   */
  data: SimulationRunPlanCreateResponse.Data;
}

export namespace SimulationRunPlanCreateResponse {
  /**
   * Response when creating a run plan, optionally including a triggered job
   */
  export interface Data {
    /**
     * A simulation run plan defining the test matrix
     */
    runPlan: Data.RunPlan;

    /**
     * Response when triggering a simulation run plan
     */
    runPlanJob?: Data.RunPlanJob | null;
  }

  export namespace Data {
    /**
     * A simulation run plan defining the test matrix
     */
    export interface RunPlan {
      /**
       * Unique identifier of the run plan
       */
      id: string;

      /**
       * Agent endpoints included in this run plan
       */
      agentEndpoints: Array<RunPlan.AgentEndpoint>;

      /**
       * The most simulations a run starts per second (0.01-10), fractional allowed: 0.2
       * starts one every 5 seconds. Omitted or `null` starts them as fast as
       * `maxConcurrentJobs` allows. The concurrency limit still applies on top, so a run
       * holds the rate only while calls last under `maxConcurrentJobs` /
       * `callsPerSecond` seconds. A run reports the rate it achieved as
       * `dialRate.achievedCallsPerSecond`. A rate above the project's concurrency limit
       * / 30 is refused with 400: that limit could only hold it with calls under 30
       * seconds.
       */
      callsPerSecond: number | null;

      /**
       * The reference value of `comparisonProperty`, such as `NONE` for
       * `BACKGROUND_NOISE`: shown first in the results. Whether a value did
       * significantly worse does not depend on it: that is decided against every other
       * value combined (see `sweepAttribution`). `null` when no comparison is declared,
       * or when the property has no obvious norm and none was chosen.
       */
      comparisonBaseline: string | null;

      /**
       * The property of the caller or their surroundings this plan investigates, such as
       * `BACKGROUND_NOISE`. The run report compares the arms on it. `null` means the
       * report works out for itself which property varies.
       */
      comparisonProperty:
        | 'ACCENT'
        | 'AGE'
        | 'BACKGROUND_NOISE'
        | 'BACKGROUND_NOISE_VOLUME'
        | 'BASE_EMOTION'
        | 'CONFIRMATION_STYLE'
        | 'GENDER'
        | 'INTENT_CLARITY'
        | 'LANGUAGE'
        | 'INTERRUPTION'
        | 'LINE_QUALITY'
        | 'MEMORY_RELIABILITY'
        | 'RESPONSE_TIMING'
        | 'SPEECH_CLARITY'
        | 'SPEECH_PACE'
        | null;

      /**
       * The Core Analysis metrics every run collects on every simulation, on top of
       * `metrics`: timing, latency, turn-taking and how the call ended. Read-only: a run
       * adds them by itself, and a simulation collects only the ones that apply to it (a
       * chat skips the call-only ones). They cost nothing and never decide pass or fail.
       * To gate a run on one, add its check to `metrics`, such as
       * `agent_responsive_check`.
       */
      coreMetrics: Array<RunPlan.CoreMetric>;

      /**
       * When the run plan was created
       */
      createdAt: string;

      /**
       * Direction of the simulation (INBOUND or OUTBOUND)
       */
      direction: 'INBOUND' | 'OUTBOUND';

      /**
       * Phrases that trigger end of call. Empty array means disabled.
       */
      endCallPhrases: Array<string>;

      /**
       * Semantic conditions that trigger end of call. The LLM evaluates the conversation
       * against these conditions. Empty array means disabled.
       */
      endCallReasons: Array<string>;

      /**
       * Whether this plan merges the customer's own live recording into each simulation.
       */
      enrichWithLiveConversation: boolean;

      /**
       * Deprecated: Use metrics instead. Evaluators included in this run plan.
       */
      evaluators: Array<RunPlan.Evaluator>;

      /**
       * Execution mode (PARALLEL or SEQUENTIAL)
       */
      executionMode: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

      /**
       * Flow sequences in this run plan, in order. Empty for a plan without any.
       */
      flowSequences: Array<RunPlan.FlowSequence>;

      /**
       * Customer flows included in this run plan
       */
      flows: Array<RunPlan.Flow>;

      /**
       * Whether this plan lets a run add metrics by itself off the attached flows (Agent
       * Expectations, Keypad Entry), on top of its own list. False means no flow-earned
       * metrics: the run collects `metrics` plus the Core Analysis set in `coreMetrics`,
       * which every run collects whatever this is set to.
       */
      includeAutomaticMetrics: boolean;

      /**
       * Whether this plan also collects each attached flow's own metrics, on top of its
       * own list.
       */
      includeFlowMetrics: boolean;

      /**
       * Whether this plan is an agent's Autoimprove suite: the scenarios and checks
       * Roark keeps from the fixes approved on the agent. Roark changes it; PUT and
       * DELETE on it return 409 `autoimprove_suite_locked`. You can run it, or copy it
       * and change the copy.
       */
      isAutoimproveSuite: boolean;

      /**
       * Whether this plan is managed by config as code. A managed plan is reconciled
       * from your config: PUT and DELETE on it return 409, and changes belong in the
       * config file.
       */
      isConfigManaged: boolean;

      /**
       * Number of iterations to run for each test case
       */
      iterationCount: number;

      /**
       * Maximum number of concurrent simulation jobs
       */
      maxConcurrentJobs: number;

      /**
       * How many more times to run a test case when an attempt is invalidated (0-3). 0
       * turns retries off. An attempt is invalidated when it cannot be scored: your
       * agent never responded, a strict flow went off script at a step that invalidates
       * the call, the call ended before a stage its flow requires, or an issue on
       * Roark’s side affected it. Failed checks are never retried.
       *
       * Each retry is a separate attempt, so a plan retrying N times can place up to N +
       * 1 calls per test case. A retry is billed like any other attempt, except that
       * calls invalidated because nobody spoke, or by an issue on Roark’s side, are
       * never charged. A retry after your agent never responded waits
       * `noResponseRetryBackoffSeconds`; any other retry starts straight away. Every
       * invalidated attempt stays on the run with its own call, and the run settles once
       * each test case has a final attempt. A flow sequence step is retried only when
       * your agent never responded: the sequence decides a step as soon as its call
       * ends.
       */
      maxInvalidatedRetries: number;

      /**
       * @deprecated Deprecated: the same value as `maxInvalidatedRetries`, which
       * replaced it.
       */
      maxNoResponseRetries: number;

      /**
       * Maximum duration in seconds for each simulation
       */
      maxSimulationDurationSeconds: number;

      /**
       * Metric definitions included in this run plan
       */
      metrics: Array<RunPlan.Metric>;

      /**
       * Name of the run plan
       */
      name: string;

      /**
       * Seconds the retry of an attempt your agent never responded on waits before it
       * dials (30-600). Any other retry starts straight away. Only used when
       * `maxInvalidatedRetries` is above 0.
       */
      noResponseRetryBackoffSeconds: number;

      /**
       * Where each run's report announces itself once it is ready. Email off and no
       * Slack channels means the plan sends none.
       */
      notifications: RunPlan.Notifications;

      /**
       * Personas included in this run plan. Only meaningful alongside `scenarios`.
       */
      personas: Array<RunPlan.Persona>;

      /**
       * Seconds over which the rate climbs linearly from 0 to `callsPerSecond` (0-3600).
       * Omitted, `null` or 0 starts at the full rate. Only used with `callsPerSecond`.
       */
      rampUpSeconds: number | null;

      /**
       * @deprecated Deprecated: use `flows` instead. Scenarios included in this run
       * plan.
       */
      scenarios: Array<RunPlan.Scenario>;

      /**
       * Timeout in seconds for silence detection
       */
      silenceTimeoutSeconds: number;

      /**
       * The built-in template this plan was created from, as listed by GET
       * /v1/simulation/template. `null` for a plan described field by field. Recorded
       * once at creation: the plan does not follow later changes to the template.
       */
      template: string | null;

      /**
       * Total number of test cases generated from the plan configuration
       */
      testCaseCount: number;

      /**
       * When the run plan was last updated
       */
      updatedAt: string;

      /**
       * Description of the run plan
       */
      description?: string | null;
    }

    export namespace RunPlan {
      export interface AgentEndpoint {
        id: string;
      }

      export interface CoreMetric {
        /**
         * Metric definition ID
         */
        id: string;

        /**
         * Stable metric slug
         */
        slug: string;
      }

      export interface Evaluator {
        id: string;
      }

      export interface FlowSequence {
        id: string;

        /**
         * Empty when the sequence runs as its first step's persona.
         */
        customers: Array<FlowSequence.Customer>;

        /**
         * Null follows the plan's `iterationCount`.
         */
        iterationCount: number | null;

        name: string;

        /**
         * `STOP` skips the remaining steps when a step does not complete, `CONTINUE` runs
         * them anyway.
         */
        onStepFailure: 'STOP' | 'CONTINUE';

        steps: Array<FlowSequence.Step>;

        /**
         * Seconds between one step's call ending and the next step dialling.
         */
        waitBetweenStepsSeconds: number;
      }

      export namespace FlowSequence {
        export interface Customer {
          /**
           * Null shows the persona's name.
           */
          label: string | null;

          personaId: string;

          variables?: { [key: string]: string };
        }

        export interface Step {
          /**
           * The customer flow this step runs.
           */
          id: string;

          /**
           * The edge case this step runs. Null runs the happy path.
           */
          edgeCase: Step.EdgeCase | null;

          /**
           * This step's `{{variable}}` values.
           */
          variables?: { [key: string]: string };
        }

        export namespace Step {
          /**
           * The edge case this step runs. Null runs the happy path.
           */
          export interface EdgeCase {
            id: string;
          }
        }
      }

      /**
       * One customer flow attached to a run plan, and which of its ways of running you
       * cover.
       *
       * Attaching the same flow more than once with different overrides is how you fan
       * it out across personas, environments or values.
       */
      export interface Flow {
        /**
         * The customer flow to run.
         */
        id?: string;

        /**
         * `"ALL"` runs every edge case the flow has when the run starts, so one added
         * later is covered. An array runs only the ones you name, each able to carry its
         * own persona override and values.
         */
        edgeCases?: 'ALL' | Array<Flow.UnionMember1>;

        /**
         * Runs everything this attachment resolves in that environment instead of its own:
         * one of this project's environments or a Roark preset. Omitted or `null` runs
         * each one in its own. Attach the same flow twice with different values to run it
         * in both.
         */
        environmentOverrideId?: string | null;

        /**
         * Run the flow's happy path. Resolved when the run starts, so it follows the flow.
         */
        happyPath?: boolean;

        /**
         * Persona and environment properties to change for this attachment only, without
         * editing the persona or the environment themselves. Each entry patches the
         * per-run snapshot this attachment records, so the flow runs as a caller with that
         * accent, or over that background noise, and everything else stays as authored.
         *
         * This is how you attach the same flow twice and vary one thing between them,
         * which is what a sweep template builds for you. One value per property; a
         * property named twice is rejected.
         */
        overrides?: Array<Flow.Override>;

        /**
         * Alias of `personaOverrideId`, accepted for compatibility. Use
         * `personaOverrideId` for new integrations. Sending both with different values is
         * rejected.
         */
        personaId?: string | null;

        /**
         * Runs everything this attachment resolves as that persona instead of its own.
         */
        personaOverrideId?: string | null;

        /**
         * The Roark-curated flow to run, by its stable slug. Use instead of `id` for a run
         * you keep in version control: a curated flow’s id differs between deployments,
         * its slug does not. Your own flows have no slug and are named by `id`.
         */
        slug?: string;

        /**
         * Values for everything it resolves.
         */
        variables?: { [key: string]: string };
      }

      export namespace Flow {
        export interface UnionMember1 {
          /**
           * The edge case to run.
           */
          id?: string;

          /**
           * Alias of `personaOverrideId`, accepted for compatibility. Use
           * `personaOverrideId` for new integrations. Sending both with different values is
           * rejected.
           */
          personaId?: string | null;

          /**
           * Run this one as that persona instead of its own.
           */
          personaOverrideId?: string | null;

          /**
           * The edge case to run, by its stable slug, matched within this flow. Use instead
           * of `id` for a run you keep in version control: a curated edge case’s id differs
           * between deployments and changes outright if it is renamed. Your own edge cases
           * have no slug and are named by `id`.
           */
          slug?: string;

          /**
           * Values for this one only.
           */
          variables?: { [key: string]: string };
        }

        /**
         * One persona or environment property, changed for this flow attachment only.
         */
        export interface Override {
          property:
            | 'ACCENT'
            | 'AGE'
            | 'BACKGROUND_NOISE'
            | 'BACKGROUND_NOISE_VOLUME'
            | 'BASE_EMOTION'
            | 'CONFIRMATION_STYLE'
            | 'GENDER'
            | 'INTENT_CLARITY'
            | 'LANGUAGE'
            | 'INTERRUPTION'
            | 'LINE_QUALITY'
            | 'MEMORY_RELIABILITY'
            | 'RESPONSE_TIMING'
            | 'SPEECH_CLARITY'
            | 'SPEECH_PACE';

          value: string;
        }
      }

      export interface Metric {
        id: string;

        /**
         * Which side of an enriched run this metric is scored on. `null` means the
         * default, SIMULATED.
         */
        conversationSource: 'SIMULATED' | 'LIVE' | null;

        /**
         * THE BAR. The share of the run's simulations (0-100) that must pass this check.
         * `null` means the 80% default.
         */
        minPassRate: number | null;

        /**
         * Which conversations this metric runs on: `CUSTOM` for those of your own flows,
         * `SYSTEM` for those of Roark's flows, such as the attack tests. `null` means
         * every conversation.
         */
        runsOnFlows: 'SYSTEM' | 'CUSTOM' | null;

        /**
         * Per-metric settings on a plan. A field the metric does not take is rejected with
         * a 400.
         */
        settings: Metric.Settings | null;
      }

      export namespace Metric {
        /**
         * Per-metric settings on a plan. A field the metric does not take is rejected with
         * a 400.
         */
        export interface Settings {
          pronunciation?: Settings.Pronunciation;
        }

        export namespace Settings {
          export interface Pronunciation {
            /**
             * The pronunciation list to score the agent against: one of yours, or one of
             * Roark's.
             */
            listId: string;

            /**
             * How close the spoken pronunciation has to be to one of the list's
             * pronunciations: STRICT, NORMAL (the default) or LENIENT.
             */
            strictness: 'STRICT' | 'NORMAL' | 'LENIENT';
          }
        }
      }

      /**
       * Where each run's report announces itself once it is ready. Email off and no
       * Slack channels means the plan sends none.
       */
      export interface Notifications {
        email: Notifications.Email;

        slack: Array<Notifications.Slack>;
      }

      export namespace Notifications {
        export interface Email {
          enabled: boolean;

          recipients: Array<string>;
        }

        export interface Slack {
          channelId: string;

          channelName: string;
        }
      }

      export interface Persona {
        id: string;
      }

      export interface Scenario {
        id: string;

        /**
         * Template variables for this scenario instance. Absent when no variables are set.
         * The same scenario can appear multiple times with different variables.
         */
        variables?: { [key: string]: string };
      }
    }

    /**
     * Response when triggering a simulation run plan
     */
    export interface RunPlanJob {
      /**
       * When the job was created
       */
      createdAt: string;

      /**
       * ID of the simulation run plan that was executed
       */
      simulationRunPlanId: string;

      /**
       * ID of the simulation run plan job that was created
       */
      simulationRunPlanJobId: string;

      /**
       * Initial status of the job
       */
      status:
        | 'PENDING'
        | 'QUEUED'
        | 'CREATING_SNAPSHOTS'
        | 'CREATING_SIMULATIONS'
        | 'PREPARING_CAPACITY'
        | 'RUNNING_SIMULATIONS'
        | 'COMPLETED'
        | 'FAILED'
        | 'TIMED_OUT'
        | 'CANCELLED'
        | 'CANCELLING'
        | 'ENDING_SIMULATIONS';
    }
  }
}

export interface SimulationRunPlanUpdateResponse {
  /**
   * A simulation run plan defining the test matrix
   */
  data: SimulationRunPlanUpdateResponse.Data;
}

export namespace SimulationRunPlanUpdateResponse {
  /**
   * A simulation run plan defining the test matrix
   */
  export interface Data {
    /**
     * Unique identifier of the run plan
     */
    id: string;

    /**
     * Agent endpoints included in this run plan
     */
    agentEndpoints: Array<Data.AgentEndpoint>;

    /**
     * The most simulations a run starts per second (0.01-10), fractional allowed: 0.2
     * starts one every 5 seconds. Omitted or `null` starts them as fast as
     * `maxConcurrentJobs` allows. The concurrency limit still applies on top, so a run
     * holds the rate only while calls last under `maxConcurrentJobs` /
     * `callsPerSecond` seconds. A run reports the rate it achieved as
     * `dialRate.achievedCallsPerSecond`. A rate above the project's concurrency limit
     * / 30 is refused with 400: that limit could only hold it with calls under 30
     * seconds.
     */
    callsPerSecond: number | null;

    /**
     * The reference value of `comparisonProperty`, such as `NONE` for
     * `BACKGROUND_NOISE`: shown first in the results. Whether a value did
     * significantly worse does not depend on it: that is decided against every other
     * value combined (see `sweepAttribution`). `null` when no comparison is declared,
     * or when the property has no obvious norm and none was chosen.
     */
    comparisonBaseline: string | null;

    /**
     * The property of the caller or their surroundings this plan investigates, such as
     * `BACKGROUND_NOISE`. The run report compares the arms on it. `null` means the
     * report works out for itself which property varies.
     */
    comparisonProperty:
      | 'ACCENT'
      | 'AGE'
      | 'BACKGROUND_NOISE'
      | 'BACKGROUND_NOISE_VOLUME'
      | 'BASE_EMOTION'
      | 'CONFIRMATION_STYLE'
      | 'GENDER'
      | 'INTENT_CLARITY'
      | 'LANGUAGE'
      | 'INTERRUPTION'
      | 'LINE_QUALITY'
      | 'MEMORY_RELIABILITY'
      | 'RESPONSE_TIMING'
      | 'SPEECH_CLARITY'
      | 'SPEECH_PACE'
      | null;

    /**
     * The Core Analysis metrics every run collects on every simulation, on top of
     * `metrics`: timing, latency, turn-taking and how the call ended. Read-only: a run
     * adds them by itself, and a simulation collects only the ones that apply to it (a
     * chat skips the call-only ones). They cost nothing and never decide pass or fail.
     * To gate a run on one, add its check to `metrics`, such as
     * `agent_responsive_check`.
     */
    coreMetrics: Array<Data.CoreMetric>;

    /**
     * When the run plan was created
     */
    createdAt: string;

    /**
     * Direction of the simulation (INBOUND or OUTBOUND)
     */
    direction: 'INBOUND' | 'OUTBOUND';

    /**
     * Phrases that trigger end of call. Empty array means disabled.
     */
    endCallPhrases: Array<string>;

    /**
     * Semantic conditions that trigger end of call. The LLM evaluates the conversation
     * against these conditions. Empty array means disabled.
     */
    endCallReasons: Array<string>;

    /**
     * Whether this plan merges the customer's own live recording into each simulation.
     */
    enrichWithLiveConversation: boolean;

    /**
     * Deprecated: Use metrics instead. Evaluators included in this run plan.
     */
    evaluators: Array<Data.Evaluator>;

    /**
     * Execution mode (PARALLEL or SEQUENTIAL)
     */
    executionMode: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

    /**
     * Flow sequences in this run plan, in order. Empty for a plan without any.
     */
    flowSequences: Array<Data.FlowSequence>;

    /**
     * Customer flows included in this run plan
     */
    flows: Array<Data.Flow>;

    /**
     * Whether this plan lets a run add metrics by itself off the attached flows (Agent
     * Expectations, Keypad Entry), on top of its own list. False means no flow-earned
     * metrics: the run collects `metrics` plus the Core Analysis set in `coreMetrics`,
     * which every run collects whatever this is set to.
     */
    includeAutomaticMetrics: boolean;

    /**
     * Whether this plan also collects each attached flow's own metrics, on top of its
     * own list.
     */
    includeFlowMetrics: boolean;

    /**
     * Whether this plan is an agent's Autoimprove suite: the scenarios and checks
     * Roark keeps from the fixes approved on the agent. Roark changes it; PUT and
     * DELETE on it return 409 `autoimprove_suite_locked`. You can run it, or copy it
     * and change the copy.
     */
    isAutoimproveSuite: boolean;

    /**
     * Whether this plan is managed by config as code. A managed plan is reconciled
     * from your config: PUT and DELETE on it return 409, and changes belong in the
     * config file.
     */
    isConfigManaged: boolean;

    /**
     * Number of iterations to run for each test case
     */
    iterationCount: number;

    /**
     * Maximum number of concurrent simulation jobs
     */
    maxConcurrentJobs: number;

    /**
     * How many more times to run a test case when an attempt is invalidated (0-3). 0
     * turns retries off. An attempt is invalidated when it cannot be scored: your
     * agent never responded, a strict flow went off script at a step that invalidates
     * the call, the call ended before a stage its flow requires, or an issue on
     * Roark’s side affected it. Failed checks are never retried.
     *
     * Each retry is a separate attempt, so a plan retrying N times can place up to N +
     * 1 calls per test case. A retry is billed like any other attempt, except that
     * calls invalidated because nobody spoke, or by an issue on Roark’s side, are
     * never charged. A retry after your agent never responded waits
     * `noResponseRetryBackoffSeconds`; any other retry starts straight away. Every
     * invalidated attempt stays on the run with its own call, and the run settles once
     * each test case has a final attempt. A flow sequence step is retried only when
     * your agent never responded: the sequence decides a step as soon as its call
     * ends.
     */
    maxInvalidatedRetries: number;

    /**
     * @deprecated Deprecated: the same value as `maxInvalidatedRetries`, which
     * replaced it.
     */
    maxNoResponseRetries: number;

    /**
     * Maximum duration in seconds for each simulation
     */
    maxSimulationDurationSeconds: number;

    /**
     * Metric definitions included in this run plan
     */
    metrics: Array<Data.Metric>;

    /**
     * Name of the run plan
     */
    name: string;

    /**
     * Seconds the retry of an attempt your agent never responded on waits before it
     * dials (30-600). Any other retry starts straight away. Only used when
     * `maxInvalidatedRetries` is above 0.
     */
    noResponseRetryBackoffSeconds: number;

    /**
     * Where each run's report announces itself once it is ready. Email off and no
     * Slack channels means the plan sends none.
     */
    notifications: Data.Notifications;

    /**
     * Personas included in this run plan. Only meaningful alongside `scenarios`.
     */
    personas: Array<Data.Persona>;

    /**
     * Seconds over which the rate climbs linearly from 0 to `callsPerSecond` (0-3600).
     * Omitted, `null` or 0 starts at the full rate. Only used with `callsPerSecond`.
     */
    rampUpSeconds: number | null;

    /**
     * @deprecated Deprecated: use `flows` instead. Scenarios included in this run
     * plan.
     */
    scenarios: Array<Data.Scenario>;

    /**
     * Timeout in seconds for silence detection
     */
    silenceTimeoutSeconds: number;

    /**
     * The built-in template this plan was created from, as listed by GET
     * /v1/simulation/template. `null` for a plan described field by field. Recorded
     * once at creation: the plan does not follow later changes to the template.
     */
    template: string | null;

    /**
     * Total number of test cases generated from the plan configuration
     */
    testCaseCount: number;

    /**
     * When the run plan was last updated
     */
    updatedAt: string;

    /**
     * Description of the run plan
     */
    description?: string | null;
  }

  export namespace Data {
    export interface AgentEndpoint {
      id: string;
    }

    export interface CoreMetric {
      /**
       * Metric definition ID
       */
      id: string;

      /**
       * Stable metric slug
       */
      slug: string;
    }

    export interface Evaluator {
      id: string;
    }

    export interface FlowSequence {
      id: string;

      /**
       * Empty when the sequence runs as its first step's persona.
       */
      customers: Array<FlowSequence.Customer>;

      /**
       * Null follows the plan's `iterationCount`.
       */
      iterationCount: number | null;

      name: string;

      /**
       * `STOP` skips the remaining steps when a step does not complete, `CONTINUE` runs
       * them anyway.
       */
      onStepFailure: 'STOP' | 'CONTINUE';

      steps: Array<FlowSequence.Step>;

      /**
       * Seconds between one step's call ending and the next step dialling.
       */
      waitBetweenStepsSeconds: number;
    }

    export namespace FlowSequence {
      export interface Customer {
        /**
         * Null shows the persona's name.
         */
        label: string | null;

        personaId: string;

        variables?: { [key: string]: string };
      }

      export interface Step {
        /**
         * The customer flow this step runs.
         */
        id: string;

        /**
         * The edge case this step runs. Null runs the happy path.
         */
        edgeCase: Step.EdgeCase | null;

        /**
         * This step's `{{variable}}` values.
         */
        variables?: { [key: string]: string };
      }

      export namespace Step {
        /**
         * The edge case this step runs. Null runs the happy path.
         */
        export interface EdgeCase {
          id: string;
        }
      }
    }

    /**
     * One customer flow attached to a run plan, and which of its ways of running you
     * cover.
     *
     * Attaching the same flow more than once with different overrides is how you fan
     * it out across personas, environments or values.
     */
    export interface Flow {
      /**
       * The customer flow to run.
       */
      id?: string;

      /**
       * `"ALL"` runs every edge case the flow has when the run starts, so one added
       * later is covered. An array runs only the ones you name, each able to carry its
       * own persona override and values.
       */
      edgeCases?: 'ALL' | Array<Flow.UnionMember1>;

      /**
       * Runs everything this attachment resolves in that environment instead of its own:
       * one of this project's environments or a Roark preset. Omitted or `null` runs
       * each one in its own. Attach the same flow twice with different values to run it
       * in both.
       */
      environmentOverrideId?: string | null;

      /**
       * Run the flow's happy path. Resolved when the run starts, so it follows the flow.
       */
      happyPath?: boolean;

      /**
       * Persona and environment properties to change for this attachment only, without
       * editing the persona or the environment themselves. Each entry patches the
       * per-run snapshot this attachment records, so the flow runs as a caller with that
       * accent, or over that background noise, and everything else stays as authored.
       *
       * This is how you attach the same flow twice and vary one thing between them,
       * which is what a sweep template builds for you. One value per property; a
       * property named twice is rejected.
       */
      overrides?: Array<Flow.Override>;

      /**
       * Alias of `personaOverrideId`, accepted for compatibility. Use
       * `personaOverrideId` for new integrations. Sending both with different values is
       * rejected.
       */
      personaId?: string | null;

      /**
       * Runs everything this attachment resolves as that persona instead of its own.
       */
      personaOverrideId?: string | null;

      /**
       * The Roark-curated flow to run, by its stable slug. Use instead of `id` for a run
       * you keep in version control: a curated flow’s id differs between deployments,
       * its slug does not. Your own flows have no slug and are named by `id`.
       */
      slug?: string;

      /**
       * Values for everything it resolves.
       */
      variables?: { [key: string]: string };
    }

    export namespace Flow {
      export interface UnionMember1 {
        /**
         * The edge case to run.
         */
        id?: string;

        /**
         * Alias of `personaOverrideId`, accepted for compatibility. Use
         * `personaOverrideId` for new integrations. Sending both with different values is
         * rejected.
         */
        personaId?: string | null;

        /**
         * Run this one as that persona instead of its own.
         */
        personaOverrideId?: string | null;

        /**
         * The edge case to run, by its stable slug, matched within this flow. Use instead
         * of `id` for a run you keep in version control: a curated edge case’s id differs
         * between deployments and changes outright if it is renamed. Your own edge cases
         * have no slug and are named by `id`.
         */
        slug?: string;

        /**
         * Values for this one only.
         */
        variables?: { [key: string]: string };
      }

      /**
       * One persona or environment property, changed for this flow attachment only.
       */
      export interface Override {
        property:
          | 'ACCENT'
          | 'AGE'
          | 'BACKGROUND_NOISE'
          | 'BACKGROUND_NOISE_VOLUME'
          | 'BASE_EMOTION'
          | 'CONFIRMATION_STYLE'
          | 'GENDER'
          | 'INTENT_CLARITY'
          | 'LANGUAGE'
          | 'INTERRUPTION'
          | 'LINE_QUALITY'
          | 'MEMORY_RELIABILITY'
          | 'RESPONSE_TIMING'
          | 'SPEECH_CLARITY'
          | 'SPEECH_PACE';

        value: string;
      }
    }

    export interface Metric {
      id: string;

      /**
       * Which side of an enriched run this metric is scored on. `null` means the
       * default, SIMULATED.
       */
      conversationSource: 'SIMULATED' | 'LIVE' | null;

      /**
       * THE BAR. The share of the run's simulations (0-100) that must pass this check.
       * `null` means the 80% default.
       */
      minPassRate: number | null;

      /**
       * Which conversations this metric runs on: `CUSTOM` for those of your own flows,
       * `SYSTEM` for those of Roark's flows, such as the attack tests. `null` means
       * every conversation.
       */
      runsOnFlows: 'SYSTEM' | 'CUSTOM' | null;

      /**
       * Per-metric settings on a plan. A field the metric does not take is rejected with
       * a 400.
       */
      settings: Metric.Settings | null;
    }

    export namespace Metric {
      /**
       * Per-metric settings on a plan. A field the metric does not take is rejected with
       * a 400.
       */
      export interface Settings {
        pronunciation?: Settings.Pronunciation;
      }

      export namespace Settings {
        export interface Pronunciation {
          /**
           * The pronunciation list to score the agent against: one of yours, or one of
           * Roark's.
           */
          listId: string;

          /**
           * How close the spoken pronunciation has to be to one of the list's
           * pronunciations: STRICT, NORMAL (the default) or LENIENT.
           */
          strictness: 'STRICT' | 'NORMAL' | 'LENIENT';
        }
      }
    }

    /**
     * Where each run's report announces itself once it is ready. Email off and no
     * Slack channels means the plan sends none.
     */
    export interface Notifications {
      email: Notifications.Email;

      slack: Array<Notifications.Slack>;
    }

    export namespace Notifications {
      export interface Email {
        enabled: boolean;

        recipients: Array<string>;
      }

      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface Persona {
      id: string;
    }

    export interface Scenario {
      id: string;

      /**
       * Template variables for this scenario instance. Absent when no variables are set.
       * The same scenario can appear multiple times with different variables.
       */
      variables?: { [key: string]: string };
    }
  }
}

/**
 * Paginated list of simulation run plans
 */
export interface SimulationRunPlanListResponse {
  data: Array<SimulationRunPlanListResponse.Data>;

  pagination: SimulationRunPlanListResponse.Pagination;
}

export namespace SimulationRunPlanListResponse {
  /**
   * A simulation run plan defining the test matrix
   */
  export interface Data {
    /**
     * Unique identifier of the run plan
     */
    id: string;

    /**
     * Agent endpoints included in this run plan
     */
    agentEndpoints: Array<Data.AgentEndpoint>;

    /**
     * The most simulations a run starts per second (0.01-10), fractional allowed: 0.2
     * starts one every 5 seconds. Omitted or `null` starts them as fast as
     * `maxConcurrentJobs` allows. The concurrency limit still applies on top, so a run
     * holds the rate only while calls last under `maxConcurrentJobs` /
     * `callsPerSecond` seconds. A run reports the rate it achieved as
     * `dialRate.achievedCallsPerSecond`. A rate above the project's concurrency limit
     * / 30 is refused with 400: that limit could only hold it with calls under 30
     * seconds.
     */
    callsPerSecond: number | null;

    /**
     * The reference value of `comparisonProperty`, such as `NONE` for
     * `BACKGROUND_NOISE`: shown first in the results. Whether a value did
     * significantly worse does not depend on it: that is decided against every other
     * value combined (see `sweepAttribution`). `null` when no comparison is declared,
     * or when the property has no obvious norm and none was chosen.
     */
    comparisonBaseline: string | null;

    /**
     * The property of the caller or their surroundings this plan investigates, such as
     * `BACKGROUND_NOISE`. The run report compares the arms on it. `null` means the
     * report works out for itself which property varies.
     */
    comparisonProperty:
      | 'ACCENT'
      | 'AGE'
      | 'BACKGROUND_NOISE'
      | 'BACKGROUND_NOISE_VOLUME'
      | 'BASE_EMOTION'
      | 'CONFIRMATION_STYLE'
      | 'GENDER'
      | 'INTENT_CLARITY'
      | 'LANGUAGE'
      | 'INTERRUPTION'
      | 'LINE_QUALITY'
      | 'MEMORY_RELIABILITY'
      | 'RESPONSE_TIMING'
      | 'SPEECH_CLARITY'
      | 'SPEECH_PACE'
      | null;

    /**
     * The Core Analysis metrics every run collects on every simulation, on top of
     * `metrics`: timing, latency, turn-taking and how the call ended. Read-only: a run
     * adds them by itself, and a simulation collects only the ones that apply to it (a
     * chat skips the call-only ones). They cost nothing and never decide pass or fail.
     * To gate a run on one, add its check to `metrics`, such as
     * `agent_responsive_check`.
     */
    coreMetrics: Array<Data.CoreMetric>;

    /**
     * When the run plan was created
     */
    createdAt: string;

    /**
     * Direction of the simulation (INBOUND or OUTBOUND)
     */
    direction: 'INBOUND' | 'OUTBOUND';

    /**
     * Phrases that trigger end of call. Empty array means disabled.
     */
    endCallPhrases: Array<string>;

    /**
     * Semantic conditions that trigger end of call. The LLM evaluates the conversation
     * against these conditions. Empty array means disabled.
     */
    endCallReasons: Array<string>;

    /**
     * Whether this plan merges the customer's own live recording into each simulation.
     */
    enrichWithLiveConversation: boolean;

    /**
     * Deprecated: Use metrics instead. Evaluators included in this run plan.
     */
    evaluators: Array<Data.Evaluator>;

    /**
     * Execution mode (PARALLEL or SEQUENTIAL)
     */
    executionMode: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

    /**
     * Flow sequences in this run plan, in order. Empty for a plan without any.
     */
    flowSequences: Array<Data.FlowSequence>;

    /**
     * Customer flows included in this run plan
     */
    flows: Array<Data.Flow>;

    /**
     * Whether this plan lets a run add metrics by itself off the attached flows (Agent
     * Expectations, Keypad Entry), on top of its own list. False means no flow-earned
     * metrics: the run collects `metrics` plus the Core Analysis set in `coreMetrics`,
     * which every run collects whatever this is set to.
     */
    includeAutomaticMetrics: boolean;

    /**
     * Whether this plan also collects each attached flow's own metrics, on top of its
     * own list.
     */
    includeFlowMetrics: boolean;

    /**
     * Whether this plan is an agent's Autoimprove suite: the scenarios and checks
     * Roark keeps from the fixes approved on the agent. Roark changes it; PUT and
     * DELETE on it return 409 `autoimprove_suite_locked`. You can run it, or copy it
     * and change the copy.
     */
    isAutoimproveSuite: boolean;

    /**
     * Whether this plan is managed by config as code. A managed plan is reconciled
     * from your config: PUT and DELETE on it return 409, and changes belong in the
     * config file.
     */
    isConfigManaged: boolean;

    /**
     * Number of iterations to run for each test case
     */
    iterationCount: number;

    /**
     * Maximum number of concurrent simulation jobs
     */
    maxConcurrentJobs: number;

    /**
     * How many more times to run a test case when an attempt is invalidated (0-3). 0
     * turns retries off. An attempt is invalidated when it cannot be scored: your
     * agent never responded, a strict flow went off script at a step that invalidates
     * the call, the call ended before a stage its flow requires, or an issue on
     * Roark’s side affected it. Failed checks are never retried.
     *
     * Each retry is a separate attempt, so a plan retrying N times can place up to N +
     * 1 calls per test case. A retry is billed like any other attempt, except that
     * calls invalidated because nobody spoke, or by an issue on Roark’s side, are
     * never charged. A retry after your agent never responded waits
     * `noResponseRetryBackoffSeconds`; any other retry starts straight away. Every
     * invalidated attempt stays on the run with its own call, and the run settles once
     * each test case has a final attempt. A flow sequence step is retried only when
     * your agent never responded: the sequence decides a step as soon as its call
     * ends.
     */
    maxInvalidatedRetries: number;

    /**
     * @deprecated Deprecated: the same value as `maxInvalidatedRetries`, which
     * replaced it.
     */
    maxNoResponseRetries: number;

    /**
     * Maximum duration in seconds for each simulation
     */
    maxSimulationDurationSeconds: number;

    /**
     * Metric definitions included in this run plan
     */
    metrics: Array<Data.Metric>;

    /**
     * Name of the run plan
     */
    name: string;

    /**
     * Seconds the retry of an attempt your agent never responded on waits before it
     * dials (30-600). Any other retry starts straight away. Only used when
     * `maxInvalidatedRetries` is above 0.
     */
    noResponseRetryBackoffSeconds: number;

    /**
     * Where each run's report announces itself once it is ready. Email off and no
     * Slack channels means the plan sends none.
     */
    notifications: Data.Notifications;

    /**
     * Personas included in this run plan. Only meaningful alongside `scenarios`.
     */
    personas: Array<Data.Persona>;

    /**
     * Seconds over which the rate climbs linearly from 0 to `callsPerSecond` (0-3600).
     * Omitted, `null` or 0 starts at the full rate. Only used with `callsPerSecond`.
     */
    rampUpSeconds: number | null;

    /**
     * @deprecated Deprecated: use `flows` instead. Scenarios included in this run
     * plan.
     */
    scenarios: Array<Data.Scenario>;

    /**
     * Timeout in seconds for silence detection
     */
    silenceTimeoutSeconds: number;

    /**
     * The built-in template this plan was created from, as listed by GET
     * /v1/simulation/template. `null` for a plan described field by field. Recorded
     * once at creation: the plan does not follow later changes to the template.
     */
    template: string | null;

    /**
     * Total number of test cases generated from the plan configuration
     */
    testCaseCount: number;

    /**
     * When the run plan was last updated
     */
    updatedAt: string;

    /**
     * Description of the run plan
     */
    description?: string | null;
  }

  export namespace Data {
    export interface AgentEndpoint {
      id: string;
    }

    export interface CoreMetric {
      /**
       * Metric definition ID
       */
      id: string;

      /**
       * Stable metric slug
       */
      slug: string;
    }

    export interface Evaluator {
      id: string;
    }

    export interface FlowSequence {
      id: string;

      /**
       * Empty when the sequence runs as its first step's persona.
       */
      customers: Array<FlowSequence.Customer>;

      /**
       * Null follows the plan's `iterationCount`.
       */
      iterationCount: number | null;

      name: string;

      /**
       * `STOP` skips the remaining steps when a step does not complete, `CONTINUE` runs
       * them anyway.
       */
      onStepFailure: 'STOP' | 'CONTINUE';

      steps: Array<FlowSequence.Step>;

      /**
       * Seconds between one step's call ending and the next step dialling.
       */
      waitBetweenStepsSeconds: number;
    }

    export namespace FlowSequence {
      export interface Customer {
        /**
         * Null shows the persona's name.
         */
        label: string | null;

        personaId: string;

        variables?: { [key: string]: string };
      }

      export interface Step {
        /**
         * The customer flow this step runs.
         */
        id: string;

        /**
         * The edge case this step runs. Null runs the happy path.
         */
        edgeCase: Step.EdgeCase | null;

        /**
         * This step's `{{variable}}` values.
         */
        variables?: { [key: string]: string };
      }

      export namespace Step {
        /**
         * The edge case this step runs. Null runs the happy path.
         */
        export interface EdgeCase {
          id: string;
        }
      }
    }

    /**
     * One customer flow attached to a run plan, and which of its ways of running you
     * cover.
     *
     * Attaching the same flow more than once with different overrides is how you fan
     * it out across personas, environments or values.
     */
    export interface Flow {
      /**
       * The customer flow to run.
       */
      id?: string;

      /**
       * `"ALL"` runs every edge case the flow has when the run starts, so one added
       * later is covered. An array runs only the ones you name, each able to carry its
       * own persona override and values.
       */
      edgeCases?: 'ALL' | Array<Flow.UnionMember1>;

      /**
       * Runs everything this attachment resolves in that environment instead of its own:
       * one of this project's environments or a Roark preset. Omitted or `null` runs
       * each one in its own. Attach the same flow twice with different values to run it
       * in both.
       */
      environmentOverrideId?: string | null;

      /**
       * Run the flow's happy path. Resolved when the run starts, so it follows the flow.
       */
      happyPath?: boolean;

      /**
       * Persona and environment properties to change for this attachment only, without
       * editing the persona or the environment themselves. Each entry patches the
       * per-run snapshot this attachment records, so the flow runs as a caller with that
       * accent, or over that background noise, and everything else stays as authored.
       *
       * This is how you attach the same flow twice and vary one thing between them,
       * which is what a sweep template builds for you. One value per property; a
       * property named twice is rejected.
       */
      overrides?: Array<Flow.Override>;

      /**
       * Alias of `personaOverrideId`, accepted for compatibility. Use
       * `personaOverrideId` for new integrations. Sending both with different values is
       * rejected.
       */
      personaId?: string | null;

      /**
       * Runs everything this attachment resolves as that persona instead of its own.
       */
      personaOverrideId?: string | null;

      /**
       * The Roark-curated flow to run, by its stable slug. Use instead of `id` for a run
       * you keep in version control: a curated flow’s id differs between deployments,
       * its slug does not. Your own flows have no slug and are named by `id`.
       */
      slug?: string;

      /**
       * Values for everything it resolves.
       */
      variables?: { [key: string]: string };
    }

    export namespace Flow {
      export interface UnionMember1 {
        /**
         * The edge case to run.
         */
        id?: string;

        /**
         * Alias of `personaOverrideId`, accepted for compatibility. Use
         * `personaOverrideId` for new integrations. Sending both with different values is
         * rejected.
         */
        personaId?: string | null;

        /**
         * Run this one as that persona instead of its own.
         */
        personaOverrideId?: string | null;

        /**
         * The edge case to run, by its stable slug, matched within this flow. Use instead
         * of `id` for a run you keep in version control: a curated edge case’s id differs
         * between deployments and changes outright if it is renamed. Your own edge cases
         * have no slug and are named by `id`.
         */
        slug?: string;

        /**
         * Values for this one only.
         */
        variables?: { [key: string]: string };
      }

      /**
       * One persona or environment property, changed for this flow attachment only.
       */
      export interface Override {
        property:
          | 'ACCENT'
          | 'AGE'
          | 'BACKGROUND_NOISE'
          | 'BACKGROUND_NOISE_VOLUME'
          | 'BASE_EMOTION'
          | 'CONFIRMATION_STYLE'
          | 'GENDER'
          | 'INTENT_CLARITY'
          | 'LANGUAGE'
          | 'INTERRUPTION'
          | 'LINE_QUALITY'
          | 'MEMORY_RELIABILITY'
          | 'RESPONSE_TIMING'
          | 'SPEECH_CLARITY'
          | 'SPEECH_PACE';

        value: string;
      }
    }

    export interface Metric {
      id: string;

      /**
       * Which side of an enriched run this metric is scored on. `null` means the
       * default, SIMULATED.
       */
      conversationSource: 'SIMULATED' | 'LIVE' | null;

      /**
       * THE BAR. The share of the run's simulations (0-100) that must pass this check.
       * `null` means the 80% default.
       */
      minPassRate: number | null;

      /**
       * Which conversations this metric runs on: `CUSTOM` for those of your own flows,
       * `SYSTEM` for those of Roark's flows, such as the attack tests. `null` means
       * every conversation.
       */
      runsOnFlows: 'SYSTEM' | 'CUSTOM' | null;

      /**
       * Per-metric settings on a plan. A field the metric does not take is rejected with
       * a 400.
       */
      settings: Metric.Settings | null;
    }

    export namespace Metric {
      /**
       * Per-metric settings on a plan. A field the metric does not take is rejected with
       * a 400.
       */
      export interface Settings {
        pronunciation?: Settings.Pronunciation;
      }

      export namespace Settings {
        export interface Pronunciation {
          /**
           * The pronunciation list to score the agent against: one of yours, or one of
           * Roark's.
           */
          listId: string;

          /**
           * How close the spoken pronunciation has to be to one of the list's
           * pronunciations: STRICT, NORMAL (the default) or LENIENT.
           */
          strictness: 'STRICT' | 'NORMAL' | 'LENIENT';
        }
      }
    }

    /**
     * Where each run's report announces itself once it is ready. Email off and no
     * Slack channels means the plan sends none.
     */
    export interface Notifications {
      email: Notifications.Email;

      slack: Array<Notifications.Slack>;
    }

    export namespace Notifications {
      export interface Email {
        enabled: boolean;

        recipients: Array<string>;
      }

      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface Persona {
      id: string;
    }

    export interface Scenario {
      id: string;

      /**
       * Template variables for this scenario instance. Absent when no variables are set.
       * The same scenario can appear multiple times with different variables.
       */
      variables?: { [key: string]: string };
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

export interface SimulationRunPlanDeleteResponse {
  data: SimulationRunPlanDeleteResponse.Data;
}

export namespace SimulationRunPlanDeleteResponse {
  export interface Data {
    /**
     * Whether the run plan was deleted
     */
    deleted: boolean;
  }
}

export interface SimulationRunPlanGetByIDResponse {
  /**
   * A simulation run plan defining the test matrix
   */
  data: SimulationRunPlanGetByIDResponse.Data;
}

export namespace SimulationRunPlanGetByIDResponse {
  /**
   * A simulation run plan defining the test matrix
   */
  export interface Data {
    /**
     * Unique identifier of the run plan
     */
    id: string;

    /**
     * Agent endpoints included in this run plan
     */
    agentEndpoints: Array<Data.AgentEndpoint>;

    /**
     * The most simulations a run starts per second (0.01-10), fractional allowed: 0.2
     * starts one every 5 seconds. Omitted or `null` starts them as fast as
     * `maxConcurrentJobs` allows. The concurrency limit still applies on top, so a run
     * holds the rate only while calls last under `maxConcurrentJobs` /
     * `callsPerSecond` seconds. A run reports the rate it achieved as
     * `dialRate.achievedCallsPerSecond`. A rate above the project's concurrency limit
     * / 30 is refused with 400: that limit could only hold it with calls under 30
     * seconds.
     */
    callsPerSecond: number | null;

    /**
     * The reference value of `comparisonProperty`, such as `NONE` for
     * `BACKGROUND_NOISE`: shown first in the results. Whether a value did
     * significantly worse does not depend on it: that is decided against every other
     * value combined (see `sweepAttribution`). `null` when no comparison is declared,
     * or when the property has no obvious norm and none was chosen.
     */
    comparisonBaseline: string | null;

    /**
     * The property of the caller or their surroundings this plan investigates, such as
     * `BACKGROUND_NOISE`. The run report compares the arms on it. `null` means the
     * report works out for itself which property varies.
     */
    comparisonProperty:
      | 'ACCENT'
      | 'AGE'
      | 'BACKGROUND_NOISE'
      | 'BACKGROUND_NOISE_VOLUME'
      | 'BASE_EMOTION'
      | 'CONFIRMATION_STYLE'
      | 'GENDER'
      | 'INTENT_CLARITY'
      | 'LANGUAGE'
      | 'INTERRUPTION'
      | 'LINE_QUALITY'
      | 'MEMORY_RELIABILITY'
      | 'RESPONSE_TIMING'
      | 'SPEECH_CLARITY'
      | 'SPEECH_PACE'
      | null;

    /**
     * The Core Analysis metrics every run collects on every simulation, on top of
     * `metrics`: timing, latency, turn-taking and how the call ended. Read-only: a run
     * adds them by itself, and a simulation collects only the ones that apply to it (a
     * chat skips the call-only ones). They cost nothing and never decide pass or fail.
     * To gate a run on one, add its check to `metrics`, such as
     * `agent_responsive_check`.
     */
    coreMetrics: Array<Data.CoreMetric>;

    /**
     * When the run plan was created
     */
    createdAt: string;

    /**
     * Direction of the simulation (INBOUND or OUTBOUND)
     */
    direction: 'INBOUND' | 'OUTBOUND';

    /**
     * Phrases that trigger end of call. Empty array means disabled.
     */
    endCallPhrases: Array<string>;

    /**
     * Semantic conditions that trigger end of call. The LLM evaluates the conversation
     * against these conditions. Empty array means disabled.
     */
    endCallReasons: Array<string>;

    /**
     * Whether this plan merges the customer's own live recording into each simulation.
     */
    enrichWithLiveConversation: boolean;

    /**
     * Deprecated: Use metrics instead. Evaluators included in this run plan.
     */
    evaluators: Array<Data.Evaluator>;

    /**
     * Execution mode (PARALLEL or SEQUENTIAL)
     */
    executionMode: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

    /**
     * Flow sequences in this run plan, in order. Empty for a plan without any.
     */
    flowSequences: Array<Data.FlowSequence>;

    /**
     * Customer flows included in this run plan
     */
    flows: Array<Data.Flow>;

    /**
     * Whether this plan lets a run add metrics by itself off the attached flows (Agent
     * Expectations, Keypad Entry), on top of its own list. False means no flow-earned
     * metrics: the run collects `metrics` plus the Core Analysis set in `coreMetrics`,
     * which every run collects whatever this is set to.
     */
    includeAutomaticMetrics: boolean;

    /**
     * Whether this plan also collects each attached flow's own metrics, on top of its
     * own list.
     */
    includeFlowMetrics: boolean;

    /**
     * Whether this plan is an agent's Autoimprove suite: the scenarios and checks
     * Roark keeps from the fixes approved on the agent. Roark changes it; PUT and
     * DELETE on it return 409 `autoimprove_suite_locked`. You can run it, or copy it
     * and change the copy.
     */
    isAutoimproveSuite: boolean;

    /**
     * Whether this plan is managed by config as code. A managed plan is reconciled
     * from your config: PUT and DELETE on it return 409, and changes belong in the
     * config file.
     */
    isConfigManaged: boolean;

    /**
     * Number of iterations to run for each test case
     */
    iterationCount: number;

    /**
     * Maximum number of concurrent simulation jobs
     */
    maxConcurrentJobs: number;

    /**
     * How many more times to run a test case when an attempt is invalidated (0-3). 0
     * turns retries off. An attempt is invalidated when it cannot be scored: your
     * agent never responded, a strict flow went off script at a step that invalidates
     * the call, the call ended before a stage its flow requires, or an issue on
     * Roark’s side affected it. Failed checks are never retried.
     *
     * Each retry is a separate attempt, so a plan retrying N times can place up to N +
     * 1 calls per test case. A retry is billed like any other attempt, except that
     * calls invalidated because nobody spoke, or by an issue on Roark’s side, are
     * never charged. A retry after your agent never responded waits
     * `noResponseRetryBackoffSeconds`; any other retry starts straight away. Every
     * invalidated attempt stays on the run with its own call, and the run settles once
     * each test case has a final attempt. A flow sequence step is retried only when
     * your agent never responded: the sequence decides a step as soon as its call
     * ends.
     */
    maxInvalidatedRetries: number;

    /**
     * @deprecated Deprecated: the same value as `maxInvalidatedRetries`, which
     * replaced it.
     */
    maxNoResponseRetries: number;

    /**
     * Maximum duration in seconds for each simulation
     */
    maxSimulationDurationSeconds: number;

    /**
     * Metric definitions included in this run plan
     */
    metrics: Array<Data.Metric>;

    /**
     * Name of the run plan
     */
    name: string;

    /**
     * Seconds the retry of an attempt your agent never responded on waits before it
     * dials (30-600). Any other retry starts straight away. Only used when
     * `maxInvalidatedRetries` is above 0.
     */
    noResponseRetryBackoffSeconds: number;

    /**
     * Where each run's report announces itself once it is ready. Email off and no
     * Slack channels means the plan sends none.
     */
    notifications: Data.Notifications;

    /**
     * Personas included in this run plan. Only meaningful alongside `scenarios`.
     */
    personas: Array<Data.Persona>;

    /**
     * Seconds over which the rate climbs linearly from 0 to `callsPerSecond` (0-3600).
     * Omitted, `null` or 0 starts at the full rate. Only used with `callsPerSecond`.
     */
    rampUpSeconds: number | null;

    /**
     * @deprecated Deprecated: use `flows` instead. Scenarios included in this run
     * plan.
     */
    scenarios: Array<Data.Scenario>;

    /**
     * Timeout in seconds for silence detection
     */
    silenceTimeoutSeconds: number;

    /**
     * The built-in template this plan was created from, as listed by GET
     * /v1/simulation/template. `null` for a plan described field by field. Recorded
     * once at creation: the plan does not follow later changes to the template.
     */
    template: string | null;

    /**
     * Total number of test cases generated from the plan configuration
     */
    testCaseCount: number;

    /**
     * When the run plan was last updated
     */
    updatedAt: string;

    /**
     * Description of the run plan
     */
    description?: string | null;
  }

  export namespace Data {
    export interface AgentEndpoint {
      id: string;
    }

    export interface CoreMetric {
      /**
       * Metric definition ID
       */
      id: string;

      /**
       * Stable metric slug
       */
      slug: string;
    }

    export interface Evaluator {
      id: string;
    }

    export interface FlowSequence {
      id: string;

      /**
       * Empty when the sequence runs as its first step's persona.
       */
      customers: Array<FlowSequence.Customer>;

      /**
       * Null follows the plan's `iterationCount`.
       */
      iterationCount: number | null;

      name: string;

      /**
       * `STOP` skips the remaining steps when a step does not complete, `CONTINUE` runs
       * them anyway.
       */
      onStepFailure: 'STOP' | 'CONTINUE';

      steps: Array<FlowSequence.Step>;

      /**
       * Seconds between one step's call ending and the next step dialling.
       */
      waitBetweenStepsSeconds: number;
    }

    export namespace FlowSequence {
      export interface Customer {
        /**
         * Null shows the persona's name.
         */
        label: string | null;

        personaId: string;

        variables?: { [key: string]: string };
      }

      export interface Step {
        /**
         * The customer flow this step runs.
         */
        id: string;

        /**
         * The edge case this step runs. Null runs the happy path.
         */
        edgeCase: Step.EdgeCase | null;

        /**
         * This step's `{{variable}}` values.
         */
        variables?: { [key: string]: string };
      }

      export namespace Step {
        /**
         * The edge case this step runs. Null runs the happy path.
         */
        export interface EdgeCase {
          id: string;
        }
      }
    }

    /**
     * One customer flow attached to a run plan, and which of its ways of running you
     * cover.
     *
     * Attaching the same flow more than once with different overrides is how you fan
     * it out across personas, environments or values.
     */
    export interface Flow {
      /**
       * The customer flow to run.
       */
      id?: string;

      /**
       * `"ALL"` runs every edge case the flow has when the run starts, so one added
       * later is covered. An array runs only the ones you name, each able to carry its
       * own persona override and values.
       */
      edgeCases?: 'ALL' | Array<Flow.UnionMember1>;

      /**
       * Runs everything this attachment resolves in that environment instead of its own:
       * one of this project's environments or a Roark preset. Omitted or `null` runs
       * each one in its own. Attach the same flow twice with different values to run it
       * in both.
       */
      environmentOverrideId?: string | null;

      /**
       * Run the flow's happy path. Resolved when the run starts, so it follows the flow.
       */
      happyPath?: boolean;

      /**
       * Persona and environment properties to change for this attachment only, without
       * editing the persona or the environment themselves. Each entry patches the
       * per-run snapshot this attachment records, so the flow runs as a caller with that
       * accent, or over that background noise, and everything else stays as authored.
       *
       * This is how you attach the same flow twice and vary one thing between them,
       * which is what a sweep template builds for you. One value per property; a
       * property named twice is rejected.
       */
      overrides?: Array<Flow.Override>;

      /**
       * Alias of `personaOverrideId`, accepted for compatibility. Use
       * `personaOverrideId` for new integrations. Sending both with different values is
       * rejected.
       */
      personaId?: string | null;

      /**
       * Runs everything this attachment resolves as that persona instead of its own.
       */
      personaOverrideId?: string | null;

      /**
       * The Roark-curated flow to run, by its stable slug. Use instead of `id` for a run
       * you keep in version control: a curated flow’s id differs between deployments,
       * its slug does not. Your own flows have no slug and are named by `id`.
       */
      slug?: string;

      /**
       * Values for everything it resolves.
       */
      variables?: { [key: string]: string };
    }

    export namespace Flow {
      export interface UnionMember1 {
        /**
         * The edge case to run.
         */
        id?: string;

        /**
         * Alias of `personaOverrideId`, accepted for compatibility. Use
         * `personaOverrideId` for new integrations. Sending both with different values is
         * rejected.
         */
        personaId?: string | null;

        /**
         * Run this one as that persona instead of its own.
         */
        personaOverrideId?: string | null;

        /**
         * The edge case to run, by its stable slug, matched within this flow. Use instead
         * of `id` for a run you keep in version control: a curated edge case’s id differs
         * between deployments and changes outright if it is renamed. Your own edge cases
         * have no slug and are named by `id`.
         */
        slug?: string;

        /**
         * Values for this one only.
         */
        variables?: { [key: string]: string };
      }

      /**
       * One persona or environment property, changed for this flow attachment only.
       */
      export interface Override {
        property:
          | 'ACCENT'
          | 'AGE'
          | 'BACKGROUND_NOISE'
          | 'BACKGROUND_NOISE_VOLUME'
          | 'BASE_EMOTION'
          | 'CONFIRMATION_STYLE'
          | 'GENDER'
          | 'INTENT_CLARITY'
          | 'LANGUAGE'
          | 'INTERRUPTION'
          | 'LINE_QUALITY'
          | 'MEMORY_RELIABILITY'
          | 'RESPONSE_TIMING'
          | 'SPEECH_CLARITY'
          | 'SPEECH_PACE';

        value: string;
      }
    }

    export interface Metric {
      id: string;

      /**
       * Which side of an enriched run this metric is scored on. `null` means the
       * default, SIMULATED.
       */
      conversationSource: 'SIMULATED' | 'LIVE' | null;

      /**
       * THE BAR. The share of the run's simulations (0-100) that must pass this check.
       * `null` means the 80% default.
       */
      minPassRate: number | null;

      /**
       * Which conversations this metric runs on: `CUSTOM` for those of your own flows,
       * `SYSTEM` for those of Roark's flows, such as the attack tests. `null` means
       * every conversation.
       */
      runsOnFlows: 'SYSTEM' | 'CUSTOM' | null;

      /**
       * Per-metric settings on a plan. A field the metric does not take is rejected with
       * a 400.
       */
      settings: Metric.Settings | null;
    }

    export namespace Metric {
      /**
       * Per-metric settings on a plan. A field the metric does not take is rejected with
       * a 400.
       */
      export interface Settings {
        pronunciation?: Settings.Pronunciation;
      }

      export namespace Settings {
        export interface Pronunciation {
          /**
           * The pronunciation list to score the agent against: one of yours, or one of
           * Roark's.
           */
          listId: string;

          /**
           * How close the spoken pronunciation has to be to one of the list's
           * pronunciations: STRICT, NORMAL (the default) or LENIENT.
           */
          strictness: 'STRICT' | 'NORMAL' | 'LENIENT';
        }
      }
    }

    /**
     * Where each run's report announces itself once it is ready. Email off and no
     * Slack channels means the plan sends none.
     */
    export interface Notifications {
      email: Notifications.Email;

      slack: Array<Notifications.Slack>;
    }

    export namespace Notifications {
      export interface Email {
        enabled: boolean;

        recipients: Array<string>;
      }

      export interface Slack {
        channelId: string;

        channelName: string;
      }
    }

    export interface Persona {
      id: string;
    }

    export interface Scenario {
      id: string;

      /**
       * Template variables for this scenario instance. Absent when no variables are set.
       * The same scenario can appear multiple times with different variables.
       */
      variables?: { [key: string]: string };
    }
  }
}

export type SimulationRunPlanCreateParams =
  | SimulationRunPlanCreateParams.CreateRunPlanFromConfig
  | SimulationRunPlanCreateParams.CreateRunPlanFromTemplate;

export declare namespace SimulationRunPlanCreateParams {
  export interface CreateRunPlanFromConfig {
    /**
     * Agent endpoints to include in this run plan
     */
    agentEndpoints: Array<CreateRunPlanFromConfig.AgentEndpoint>;

    /**
     * Direction of the simulation (INBOUND or OUTBOUND)
     */
    direction: 'INBOUND' | 'OUTBOUND';

    /**
     * Maximum duration in seconds for each simulation
     */
    maxSimulationDurationSeconds: number;

    /**
     * Name of the run plan
     */
    name: string;

    /**
     * @deprecated Deprecated: use POST /v1/simulation/run, which starts a run and
     * accepts runtime `variables` as well. This flag runs the plan with only the
     * values pinned on it.
     */
    autoRun?: boolean;

    /**
     * The most simulations a run starts per second (0.01-10), fractional allowed: 0.2
     * starts one every 5 seconds. Omitted or `null` starts them as fast as
     * `maxConcurrentJobs` allows. The concurrency limit still applies on top, so a run
     * holds the rate only while calls last under `maxConcurrentJobs` /
     * `callsPerSecond` seconds. A run reports the rate it achieved as
     * `dialRate.achievedCallsPerSecond`. A rate above the project's concurrency limit
     * / 30 is refused with 400: that limit could only hold it with calls under 30
     * seconds.
     */
    callsPerSecond?: number | null;

    /**
     * The reference value of `comparisonProperty`, for example `NONE` for
     * `BACKGROUND_NOISE` or `NORMAL` for `SPEECH_PACE`: shown first in the results.
     * Must be a value that property can take. Whether a value did significantly worse
     * does not depend on it: that is decided against every other value combined (see
     * `sweepAttribution`).
     *
     * Stored rather than assumed, so the report can say "compared against US accent"
     * instead of implying Roark decided which value is normal. Omit it and the
     * property's own norm is used, as the dashboard prefills it, or none when your
     * `comparisonValues` leave the norm out. `GENDER` has no norm, so choose the one
     * you are testing against.
     */
    comparisonBaseline?: string | null;

    /**
     * The property this run plan investigates: the one thing its arms differ by.
     *
     * Set it and the run report compares the arms on that property, so a run answers
     * "what did background noise cost" rather than just "what did each arm score".
     * Every value is a field already recorded on each call, so the report can label an
     * arm `CRYING_BABY` rather than repeating a flow variant's title.
     *
     * Omit it and the report still compares when it can: it detects which property
     * varies across the arms. Setting it is what tells the written summary what you
     * were trying to find out, which detection cannot infer.
     */
    comparisonProperty?:
      | 'ACCENT'
      | 'AGE'
      | 'BACKGROUND_NOISE'
      | 'BACKGROUND_NOISE_VOLUME'
      | 'BASE_EMOTION'
      | 'CONFIRMATION_STYLE'
      | 'GENDER'
      | 'INTENT_CLARITY'
      | 'LANGUAGE'
      | 'INTERRUPTION'
      | 'LINE_QUALITY'
      | 'MEMORY_RELIABILITY'
      | 'RESPONSE_TIMING'
      | 'SPEECH_CLARITY'
      | 'SPEECH_PACE'
      | null;

    /**
     * The arms to run, for a plan that sweeps `comparisonProperty`. This is what the
     * plan costs: the flow is attached once per arm, so ten arms is ten times the
     * calls of one.
     *
     * Attach each flow once, as you would without a comparison: the plan builds the
     * arms, running the happy path or edge cases you selected under every arm. Built
     * arms need at least 5 calls per arm (`iterationCount` times the test cases per
     * arm), or the plan is refused with `400`. Flows that all carry `overrides` on
     * `comparisonProperty` already are the arms and are kept as you wrote them; a mix
     * of flows with and without one is refused.
     *
     * Each entry is one arm. A bare value runs it plain: `"CITY"`. An object runs the
     * value with something pinned on that arm only, such as a noise level per bed:
     * `{ "value": "OFFICE", "backgroundNoiseVolume": 0.6 }` plays OFFICE at 60% while
     * the other beds keep the default. List a value more than once with different pins
     * to run it as several arms: DRIVING at 0.7 and DRIVING at 1 are two arms,
     * reported as `Driving (70% noise)` and `Driving (100% noise)`, and `"DRIVING"`
     * beside them keeps the plain arm too. The sweep still varies one property; what
     * an arm pins is part of "everything else" for that arm only, so the report still
     * compares the arms on `comparisonProperty`.
     *
     * Omit it to run every value the property has, plain, which for `ACCENT` is more
     * than twenty. A `comparisonBaseline` outside the values listed is rejected,
     * because it would anchor every difference to an arm the run never made. A value
     * the property cannot take, a pin the sweep cannot account for, or the same arm
     * listed twice is rejected with `400`.
     *
     * Not stored as a field: the arms are the values. Reading the plan back returns
     * them as its flow attachments, each with its pins as `overrides`.
     */
    comparisonValues?: Array<string | CreateRunPlanFromConfig.ComparisonArm>;

    /**
     * Description of the run plan
     */
    description?: string;

    /**
     * Phrases that trigger end of call. Empty array disables the feature.
     */
    endCallPhrases?: Array<string>;

    /**
     * Semantic conditions that trigger end of call. The LLM evaluates the conversation
     * against these conditions. Empty array disables the feature.
     */
    endCallReasons?: Array<string>;

    /**
     * Merge the customer's own recording of the real call into each simulation, so
     * metrics can be scored against the live leg as well as the simulated one. This is
     * the API equivalent of the dashboard's live-enrichment toggle.
     *
     * With this on, the run provisions a phone number and holds each call open for up
     * to 15 minutes waiting for a matching call to be posted to POST /v1/call. A call
     * matches on the provisioned number (`roarkPhoneNumber` on the job) with a start
     * time inside the simulation window. If nothing arrives, the simulation still
     * completes and any `LIVE`-sourced metric produces no value.
     *
     * Required by any metric whose `requiresLiveConversation` is true: without it that
     * metric is silently skipped.
     */
    enrichWithLiveConversation?: boolean;

    /**
     * Execution mode (PARALLEL or SEQUENTIAL)
     */
    executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

    /**
     * Flow sequences to run (at most 20): flows one simulated customer goes through in
     * order. A plan can mix them with `flows`.
     */
    flowSequences?: Array<CreateRunPlanFromConfig.FlowSequence>;

    /**
     * Customer flows to include in this run plan. The same flow can appear more than
     * once with a different persona override, different variables, or different
     * `overrides`: attaching it once per value of one property is how you compare that
     * property without a template.
     */
    flows?: Array<CreateRunPlanFromConfig.Flow>;

    /**
     * Let the run add metrics by itself off the attached flows, on top of the
     * `metrics` named here.
     *
     * Two attach this way today: Agent Expectations wherever an attached flow has
     * agent expectations written on it, and Keypad Entry wherever one has steps where
     * the agent is expected to press keys. Both grade something authored on the flow
     * that nothing else measures, which is why it is on by default.
     *
     * Set false when no flow-earned metric should be added: a plan testing only
     * whether the caller can complete the flow may not want the agent graded on its
     * expectations as well. False also pins the plan against any flow-earned metric
     * Roark adds later. It does not affect the Core Analysis metrics (`coreMetrics` on
     * the plan), which every run collects and which never decide pass or fail.
     */
    includeAutomaticMetrics?: boolean;

    /**
     * Also collect each attached flow's own metrics, on top of the `metrics` named
     * here.
     *
     * Default true, which is what you want when you brought your own flows and their
     * graders. Set false for a run whose metric list is meant to be exhaustive: a
     * template like Load Testing or Voicemail deliberately grades a narrow set, and
     * inheriting every flow metric on top multiplies analysis cost across the volume
     * without adding signal.
     *
     * GET /v1/simulation/template returns the value each template expects.
     */
    includeFlowMetrics?: boolean;

    /**
     * Number of iterations to run for each test case (1-10000)
     */
    iterationCount?: number;

    /**
     * Maximum number of concurrent simulation jobs
     */
    maxConcurrentJobs?: number;

    /**
     * How many more times to run a test case when an attempt is invalidated (0-3). 0
     * turns retries off. An attempt is invalidated when it cannot be scored: your
     * agent never responded, a strict flow went off script at a step that invalidates
     * the call, the call ended before a stage its flow requires, or an issue on
     * Roark’s side affected it. Failed checks are never retried.
     *
     * Each retry is a separate attempt, so a plan retrying N times can place up to N +
     * 1 calls per test case. A retry is billed like any other attempt, except that
     * calls invalidated because nobody spoke, or by an issue on Roark’s side, are
     * never charged. A retry after your agent never responded waits
     * `noResponseRetryBackoffSeconds`; any other retry starts straight away. Every
     * invalidated attempt stays on the run with its own call, and the run settles once
     * each test case has a final attempt. A flow sequence step is retried only when
     * your agent never responded: the sequence decides a step as soon as its call
     * ends.
     *
     * Defaults to 0.
     */
    maxInvalidatedRetries?: number;

    /**
     * @deprecated Deprecated: use `maxInvalidatedRetries`, which retries every
     * invalidated attempt, not only those your agent never responded on. Still
     * accepted (0-10) and read as `maxInvalidatedRetries`, capped at 3; ignored when
     * `maxInvalidatedRetries` is given.
     */
    maxNoResponseRetries?: number;

    /**
     * Metric definitions to include in this run plan. Reference each by `id` (UUID) or
     * `slug`.
     *
     * Optional when the attached `flows` carry the grading: metrics a flow declares
     * itself (with `includeFlowMetrics`), or the Agent Expectations and Keypad Entry
     * metrics a run adds for flows with expectations or expected keypad entries (with
     * `includeAutomaticMetrics`). A plan with nothing to grade is rejected with a 400.
     */
    metrics?: Array<CreateRunPlanFromConfig.Metric>;

    /**
     * Seconds the retry of an attempt your agent never responded on waits before it
     * dials (30-600). Any other retry starts straight away. Only used when
     * `maxInvalidatedRetries` is above 0.
     */
    noResponseRetryBackoffSeconds?: number;

    /**
     * Email and/or Slack delivery of each run's report once it is ready, with the
     * report PDF attached. Each run announces once, off its first report. Omitted: no
     * notifications.
     */
    notifications?: CreateRunPlanFromConfig.Notifications;

    /**
     * Personas to include in this run plan. Required with `scenarios`; ignored with
     * `flows`, where each variant carries its own persona.
     */
    personas?: Array<CreateRunPlanFromConfig.Persona>;

    /**
     * Seconds over which the rate climbs linearly from 0 to `callsPerSecond` (0-3600).
     * Omitted, `null` or 0 starts at the full rate. Only used with `callsPerSecond`.
     */
    rampUpSeconds?: number | null;

    /**
     * @deprecated Deprecated: use `flows` instead. Scenarios to include in this run
     * plan. The same scenario ID can appear multiple times with different variables.
     */
    scenarios?: Array<CreateRunPlanFromConfig.Scenario>;

    /**
     * Timeout in seconds for silence detection
     */
    silenceTimeoutSeconds?: number;
  }

  export namespace CreateRunPlanFromConfig {
    export interface AgentEndpoint {
      id: string;
    }

    /**
     * One arm of a sweep: the swept value it runs, and what it pins besides that
     * value. The OFFICE arm of a BACKGROUND_NOISE sweep playing at 60% while the other
     * beds keep their level is `{ "value": "OFFICE", "backgroundNoiseVolume": 0.6 }`.
     * The report compares the arms on the swept property only, so each sweep may pin
     * just what its experiment calls for: a BACKGROUND_NOISE sweep may pin
     * `backgroundNoiseVolume`, and no other sweep pins anything yet. A pin the sweep
     * cannot account for is rejected with `400`.
     */
    export interface ComparisonArm {
      /**
       * The swept value this arm runs, a value of `comparisonProperty`.
       */
      value: string;

      /**
       * The noise level this arm plays at, 0 to 1. The environment default is 0.1. Only
       * a `BACKGROUND_NOISE` sweep may pin it.
       */
      backgroundNoiseVolume?: number;
    }

    /**
     * Flows one simulated customer goes through in order, one conversation after
     * another.
     */
    export interface FlowSequence {
      /**
       * Shown on the run and in its results.
       */
      name: string;

      /**
       * The flows, in the order they dial (2 to 10). A step dials only after the
       * previous step's conversation has ended.
       */
      steps: Array<FlowSequence.Step>;

      /**
       * The sequence's id, as a read returns it. Send it on update to keep the
       * sequence's identity.
       */
      id?: string;

      /**
       * Who goes through the sequence. Each customer runs every step of one iteration as
       * their persona, from one caller number (a later iteration may use another
       * number), with their values, and runs of the same customer never overlap.
       * Different customers run in parallel up to the plan's `maxConcurrentJobs`.
       * Omitted runs as the first step's persona, one run after another.
       */
      customers?: Array<FlowSequence.Customer>;

      /**
       * Runs per customer, instead of the plan's `iterationCount`.
       */
      iterationCount?: number | null;

      /**
       * What happens when a step does not complete (no answer, busy, a call that hit its
       * maximum duration, an `invalidation`, a cancel): `STOP` (default) skips the
       * remaining steps, `CONTINUE` runs them anyway. A failed check is not a step that
       * did not complete.
       */
      onStepFailure?: 'STOP' | 'CONTINUE';

      /**
       * Seconds between one step's call ending and the next step dialling (0 to 900,
       * default 0). The sequence keeps its concurrency slot meanwhile.
       */
      waitBetweenStepsSeconds?: number;
    }

    export namespace FlowSequence {
      /**
       * One step of a flow sequence: one conversation, running one flow.
       */
      export interface Step {
        /**
         * The customer flow this step runs.
         */
        id?: string;

        /**
         * The flow's edge case this step runs. Omitted or null runs the flow's happy path.
         */
        edgeCase?: Step.EdgeCase | null;

        /**
         * The Roark-curated flow this step runs, by its stable slug. Use instead of `id`.
         */
        slug?: string;

        /**
         * `{{variable}}` values, by name. A customer's value wins over the step's, both
         * win over the plan's, and values given when the run starts win over all of them.
         */
        variables?: { [key: string]: string };
      }

      export namespace Step {
        /**
         * The flow's edge case this step runs. Omitted or null runs the flow's happy path.
         */
        export interface EdgeCase {
          /**
           * The edge case to run.
           */
          id?: string;

          /**
           * The Roark-curated edge case to run, by its stable slug, matched within this
           * step’s flow.
           */
          slug?: string;
        }
      }

      /**
       * One simulated customer of a flow sequence. Every step of their run uses this
       * persona and these values.
       */
      export interface Customer {
        /**
         * The persona every step of this customer runs as.
         */
        personaId: string;

        /**
         * A name for this customer in results. Omitted shows the persona's name.
         */
        label?: string | null;

        /**
         * `{{variable}}` values, by name. A customer's value wins over the step's, both
         * win over the plan's, and values given when the run starts win over all of them.
         */
        variables?: { [key: string]: string };
      }
    }

    /**
     * One customer flow attached to a run plan, and which of its ways of running you
     * cover.
     *
     * Attaching the same flow more than once with different overrides is how you fan
     * it out across personas, environments or values.
     */
    export interface Flow {
      /**
       * The customer flow to run.
       */
      id?: string;

      /**
       * `"ALL"` runs every edge case the flow has when the run starts, so one added
       * later is covered. An array runs only the ones you name, each able to carry its
       * own persona override and values.
       */
      edgeCases?: 'ALL' | Array<Flow.UnionMember1>;

      /**
       * Runs everything this attachment resolves in that environment instead of its own:
       * one of this project's environments or a Roark preset. Omitted or `null` runs
       * each one in its own. Attach the same flow twice with different values to run it
       * in both.
       */
      environmentOverrideId?: string | null;

      /**
       * Run the flow's happy path. Resolved when the run starts, so it follows the flow.
       */
      happyPath?: boolean;

      /**
       * Persona and environment properties to change for this attachment only, without
       * editing the persona or the environment themselves. Each entry patches the
       * per-run snapshot this attachment records, so the flow runs as a caller with that
       * accent, or over that background noise, and everything else stays as authored.
       *
       * This is how you attach the same flow twice and vary one thing between them,
       * which is what a sweep template builds for you. One value per property; a
       * property named twice is rejected.
       */
      overrides?: Array<Flow.Override>;

      /**
       * Alias of `personaOverrideId`, accepted for compatibility. Use
       * `personaOverrideId` for new integrations. Sending both with different values is
       * rejected.
       */
      personaId?: string | null;

      /**
       * Runs everything this attachment resolves as that persona instead of its own.
       */
      personaOverrideId?: string | null;

      /**
       * The Roark-curated flow to run, by its stable slug. Use instead of `id` for a run
       * you keep in version control: a curated flow’s id differs between deployments,
       * its slug does not. Your own flows have no slug and are named by `id`.
       */
      slug?: string;

      /**
       * Values for everything it resolves.
       */
      variables?: { [key: string]: string };
    }

    export namespace Flow {
      export interface UnionMember1 {
        /**
         * The edge case to run.
         */
        id?: string;

        /**
         * Alias of `personaOverrideId`, accepted for compatibility. Use
         * `personaOverrideId` for new integrations. Sending both with different values is
         * rejected.
         */
        personaId?: string | null;

        /**
         * Run this one as that persona instead of its own.
         */
        personaOverrideId?: string | null;

        /**
         * The edge case to run, by its stable slug, matched within this flow. Use instead
         * of `id` for a run you keep in version control: a curated edge case’s id differs
         * between deployments and changes outright if it is renamed. Your own edge cases
         * have no slug and are named by `id`.
         */
        slug?: string;

        /**
         * Values for this one only.
         */
        variables?: { [key: string]: string };
      }

      /**
       * One persona or environment property, changed for this flow attachment only.
       */
      export interface Override {
        property:
          | 'ACCENT'
          | 'AGE'
          | 'BACKGROUND_NOISE'
          | 'BACKGROUND_NOISE_VOLUME'
          | 'BASE_EMOTION'
          | 'CONFIRMATION_STYLE'
          | 'GENDER'
          | 'INTENT_CLARITY'
          | 'LANGUAGE'
          | 'INTERRUPTION'
          | 'LINE_QUALITY'
          | 'MEMORY_RELIABILITY'
          | 'RESPONSE_TIMING'
          | 'SPEECH_CLARITY'
          | 'SPEECH_PACE';

        value: string;
      }
    }

    export interface Metric {
      /**
       * Metric definition UUID. Provide either this or `slug`, not both.
       */
      id?: string;

      /**
       * Which side of an enriched run this metric is scored on. Only meaningful with
       * `enrichWithLiveConversation: true`, where a run has both a simulated
       * conversation and the customer's own live recording of it.
       *
       * Defaults to `SIMULATED`. Use `LIVE` for a metric that must be measured against
       * the real recording (audio quality, provider latency) rather than the simulated
       * leg. `null` means the same as omitting it, so a plan read back from GET can be
       * sent straight to PUT.
       */
      conversationSource?: 'SIMULATED' | 'LIVE' | null;

      /**
       * Alias of `slug` accepted for backwards compatibility. Use `slug` for new
       * integrations.
       */
      metricId?: string;

      /**
       * THE BAR, and the only thing that decides pass/fail. The share of the run's
       * simulations that must pass this check, 0-100.
       *
       * Applied to this check alone and never pooled: silence duration at 40 and word
       * count at 80 means the run fails unless 40% of sims clear silence AND 80% clear
       * word count. Omit or `null` for the 80% default.
       */
      minPassRate?: number | null;

      /**
       * Which conversations this metric runs on: `CUSTOM` for those of your own flows,
       * `SYSTEM` for those of Roark's flows, such as the attack tests. You are charged
       * for a metric only on the conversations it runs on.
       *
       * `null` runs it on every conversation. When you leave it out, a metric already on
       * the plan keeps what it has, a new check runs where its metric does, and any
       * other new metric runs on every conversation. A metric that a check reads runs
       * wherever the check does.
       */
      runsOnFlows?: 'SYSTEM' | 'CUSTOM' | null;

      /**
       * Per-metric settings on a plan. A field the metric does not take is rejected with
       * a 400.
       */
      settings?: Metric.Settings | null;

      /**
       * Stable metric slug (e.g. `customer_satisfaction`). Provide either this or `id`,
       * not both.
       */
      slug?: string;
    }

    export namespace Metric {
      /**
       * Per-metric settings on a plan. A field the metric does not take is rejected with
       * a 400.
       */
      export interface Settings {
        pronunciation?: Settings.Pronunciation;
      }

      export namespace Settings {
        export interface Pronunciation {
          /**
           * The pronunciation list to score the agent against: one of yours, or one of
           * Roark's.
           */
          listId: string;

          /**
           * How close the spoken pronunciation has to be to one of the list's
           * pronunciations: STRICT, NORMAL (the default) or LENIENT.
           */
          strictness: 'STRICT' | 'NORMAL' | 'LENIENT';
        }
      }
    }

    /**
     * Email and/or Slack delivery of each run's report once it is ready, with the
     * report PDF attached. Each run announces once, off its first report. Omitted: no
     * notifications.
     */
    export interface Notifications {
      email?: Notifications.Email;

      /**
       * Channels in the project's connected Slack workspace to post the report to (at
       * most 10). Slack must be connected to the project first.
       */
      slack?: Array<Notifications.Slack>;
    }

    export namespace Notifications {
      export interface Email {
        /**
         * Whether each run's report is emailed when it is ready.
         */
        enabled: boolean;

        /**
         * Addresses to email (at most 50), Roark users or not: the email attaches the
         * report PDF. Empty emails every member of the project.
         */
        recipients?: Array<string>;
      }

      export interface Slack {
        /**
         * The Slack channel id
         */
        channelId: string;

        /**
         * The channel name, shown in Roark
         */
        channelName: string;
      }
    }

    export interface Persona {
      id: string;
    }

    export interface Scenario {
      /**
       * Scenario ID
       */
      id: string;

      /**
       * Template variables for this scenario instance. The same scenario can appear
       * multiple times with different variables.
       */
      variables?: { [key: string]: string };
    }
  }

  export interface CreateRunPlanFromTemplate {
    /**
     * The agent endpoints to call. No template can know these.
     */
    agentEndpoints: Array<CreateRunPlanFromTemplate.AgentEndpoint>;

    /**
     * Direction of the simulation (INBOUND or OUTBOUND)
     */
    direction: 'INBOUND' | 'OUTBOUND';

    /**
     * The template to run, as listed by GET /v1/simulation/template.
     */
    template: string;

    /**
     * Metrics to collect on top of the template's own, referenced by `id` or `slug`
     * like a plan's `metrics`. The template's metrics and checks always run; naming
     * one of them here again keeps it once, with the success criteria you set on it.
     */
    additionalMetrics?: Array<CreateRunPlanFromTemplate.AdditionalMetric>;

    /**
     * The most simulations a run starts per second (0.01-10), fractional allowed: 0.2
     * starts one every 5 seconds. Omitted or `null` starts them as fast as
     * `maxConcurrentJobs` allows. The concurrency limit still applies on top, so a run
     * holds the rate only while calls last under `maxConcurrentJobs` /
     * `callsPerSecond` seconds. A run reports the rate it achieved as
     * `dialRate.achievedCallsPerSecond`. A rate above the project's concurrency limit
     * / 30 is refused with 400: that limit could only hold it with calls under 30
     * seconds.
     */
    callsPerSecond?: number | null;

    /**
     * For `multilingual`: callers who mix each language with English, in place of
     * native speakers.
     */
    codeSwitching?: boolean;

    /**
     * The sweep's reference value, shown first in the results. Defaults to the
     * template's own baseline, as returned by GET /v1/simulation/template. Whether a
     * value did significantly worse does not depend on it: that is decided against
     * every other value combined.
     *
     * Send it with `comparisonValues` and it must be one of them, or the request is
     * rejected: anchoring every difference to an arm the run never made would measure
     * it against nothing. Leave it out and the template's own baseline is used, and
     * quietly dropped if your narrowing excluded it, since that one you did not
     * choose.
     */
    comparisonBaseline?: string | null;

    /**
     * The arms of the sweep to run, for a template that sweeps one (GET
     * /v1/simulation/template returns `sweep.property` for those that do). This is
     * what the run costs: the flow is called once per arm, so ten arms is ten times
     * the calls of one.
     *
     * Omit it to run every value the property has, plain, which for `accent-handling`
     * is more than twenty. Send a subset to narrow it, for example the three accents
     * you actually serve. An object entry pins something on that arm only, such as a
     * noise level per bed on `background-noise-robustness`:
     * `{ "value": "OFFICE", "backgroundNoiseVolume": 0.6 }` plays OFFICE at 60% while
     * the other beds keep the default. See `POST /v1/simulation/plan`.
     */
    comparisonValues?: Array<string | CreateRunPlanFromTemplate.ComparisonArm>;

    /**
     * Phrases that trigger end of call. Empty array disables the feature.
     */
    endCallPhrases?: Array<string>;

    /**
     * Semantic conditions that trigger end of call. The LLM evaluates the conversation
     * against these conditions. Defaults to the template's `defaultEndCallReasons`, as
     * returned by GET /v1/simulation/template. Pass an empty array to run with none.
     */
    endCallReasons?: Array<string>;

    /**
     * Merge the customer's own recording of the real call into each simulation, so
     * metrics can be scored against the live leg as well as the simulated one. This is
     * the API equivalent of the dashboard's live-enrichment toggle.
     *
     * With this on, the run provisions a phone number and holds each call open for up
     * to 15 minutes waiting for a matching call to be posted to POST /v1/call. A call
     * matches on the provisioned number (`roarkPhoneNumber` on the job) with a start
     * time inside the simulation window. If nothing arrives, the simulation still
     * completes and any `LIVE`-sourced metric produces no value.
     *
     * Required by any metric whose `requiresLiveConversation` is true: without it that
     * metric is silently skipped.
     */
    enrichWithLiveConversation?: boolean;

    /**
     * For `question-answer-check`: the environment the calls run in.
     */
    environmentId?: string;

    /**
     * Execution mode (PARALLEL or SEQUENTIAL)
     */
    executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

    /**
     * Flow sequences to run: flows one simulated customer goes through in order, in
     * the same shape a run plan takes them. Only on templates whose `flowSequences` is
     * not null in GET /v1/simulation/template. Required, with at least one sequence,
     * on `memory-across-conversations`, whose Memory Accuracy grades each conversation
     * after the first against the earlier ones. That template takes no `flows`.
     */
    flowSequences?: Array<CreateRunPlanFromTemplate.FlowSequence>;

    /**
     * The flows to run, in the same shape a run plan takes them.
     *
     * Required when the template lists no flows of its own: it presets what to
     * measure, and this says what to measure it on. Optional when it does, where these
     * REPLACE the ones it would have run, so you can narrow a suite to the cases you
     * care about. Either way, GET /v1/simulation/template lists the flows and variant
     * ids each template covers.
     *
     * On a template that sweeps a property, every value runs exactly what you select
     * here: the happy path, the edge cases you name, or `edgeCases: "ALL"`. Each
     * selected case is a call per value per iteration, so naming three edge cases
     * triples the run.
     */
    flows?: Array<CreateRunPlanFromTemplate.Flow>;

    /**
     * Runs per test case (1-10000). Defaults to 1, or to 6 for a template that sweeps
     * a property. A sweep needs at least 5 calls per value (test cases per value times
     * iterations) to compare its values, and a lower count is refused with 400.
     */
    iterationCount?: number;

    /**
     * For `knowledge-base-grounding`: the knowledge base documents to ground against.
     * Left out, the whole project knowledge base.
     */
    knowledgeBaseDocumentIds?: Array<string>;

    /**
     * For `multilingual`: the languages to test, as persona language codes. Every flow
     * runs once per language, placed by that language’s caller.
     */
    languages?: Array<string>;

    /**
     * Maximum number of concurrent simulation jobs
     */
    maxConcurrentJobs?: number;

    /**
     * How many more times to run a test case when an attempt is invalidated (0-3). 0
     * turns retries off. An attempt is invalidated when it cannot be scored: your
     * agent never responded, a strict flow went off script at a step that invalidates
     * the call, the call ended before a stage its flow requires, or an issue on
     * Roark’s side affected it. Failed checks are never retried.
     *
     * Each retry is a separate attempt, so a plan retrying N times can place up to N +
     * 1 calls per test case. A retry is billed like any other attempt, except that
     * calls invalidated because nobody spoke, or by an issue on Roark’s side, are
     * never charged. A retry after your agent never responded waits
     * `noResponseRetryBackoffSeconds`; any other retry starts straight away. Every
     * invalidated attempt stays on the run with its own call, and the run settles once
     * each test case has a final attempt. A flow sequence step is retried only when
     * your agent never responded: the sequence decides a step as soon as its call
     * ends.
     *
     * Defaults to 0.
     */
    maxInvalidatedRetries?: number;

    /**
     * @deprecated Deprecated: use `maxInvalidatedRetries`, which retries every
     * invalidated attempt, not only those your agent never responded on. Still
     * accepted (0-10) and read as `maxInvalidatedRetries`, capped at 3; ignored when
     * `maxInvalidatedRetries` is given.
     */
    maxNoResponseRetries?: number;

    /**
     * Defaults to the template's `defaultMaxSimulationDurationSeconds`, as returned by
     * GET /v1/simulation/template.
     */
    maxSimulationDurationSeconds?: number;

    /**
     * Name of the run plan. Defaults to the template's name and the date.
     */
    name?: string;

    /**
     * Seconds the retry of an attempt your agent never responded on waits before it
     * dials (30-600). Any other retry starts straight away. Only used when
     * `maxInvalidatedRetries` is above 0.
     */
    noResponseRetryBackoffSeconds?: number;

    /**
     * Email and/or Slack delivery of each run's report once it is ready, with the
     * report PDF attached. Each run announces once, off its first report. Omitted: no
     * notifications.
     */
    notifications?: CreateRunPlanFromTemplate.Notifications;

    /**
     * For `question-answer-check`: the persona that asks the questions.
     */
    personaId?: string;

    /**
     * For the `question-answer-check` template: the questions to ask and the answer
     * expected for each. Every question runs as its own graded call.
     */
    questions?: Array<CreateRunPlanFromTemplate.Question>;

    /**
     * Seconds over which the rate climbs linearly from 0 to `callsPerSecond` (0-3600).
     * Omitted, `null` or 0 starts at the full rate. Only used with `callsPerSecond`.
     */
    rampUpSeconds?: number | null;

    /**
     * For `call-screening`: what the agent should say when a screener asks who is
     * calling and why.
     */
    screeningExpectedResponses?: string;

    /**
     * Timeout in seconds for silence detection
     */
    silenceTimeoutSeconds?: number;

    /**
     * For `tool-call-accuracy`: the tools to grade, by tool definition id. Left out,
     * every tool the agent has is graded.
     */
    toolDefinitionIds?: Array<string>;

    /**
     * For `voicemail-testing`: the message the agent should leave.
     */
    voicemailExpectedScript?: string;
  }

  export namespace CreateRunPlanFromTemplate {
    export interface AgentEndpoint {
      id: string;
    }

    export interface AdditionalMetric {
      /**
       * Metric definition UUID. Provide either this or `slug`, not both.
       */
      id?: string;

      /**
       * Which side of an enriched run this metric is scored on. Only meaningful with
       * `enrichWithLiveConversation: true`, where a run has both a simulated
       * conversation and the customer's own live recording of it.
       *
       * Defaults to `SIMULATED`. Use `LIVE` for a metric that must be measured against
       * the real recording (audio quality, provider latency) rather than the simulated
       * leg. `null` means the same as omitting it, so a plan read back from GET can be
       * sent straight to PUT.
       */
      conversationSource?: 'SIMULATED' | 'LIVE' | null;

      /**
       * Alias of `slug` accepted for backwards compatibility. Use `slug` for new
       * integrations.
       */
      metricId?: string;

      /**
       * THE BAR, and the only thing that decides pass/fail. The share of the run's
       * simulations that must pass this check, 0-100.
       *
       * Applied to this check alone and never pooled: silence duration at 40 and word
       * count at 80 means the run fails unless 40% of sims clear silence AND 80% clear
       * word count. Omit or `null` for the 80% default.
       */
      minPassRate?: number | null;

      /**
       * Which conversations this metric runs on: `CUSTOM` for those of your own flows,
       * `SYSTEM` for those of Roark's flows, such as the attack tests. You are charged
       * for a metric only on the conversations it runs on.
       *
       * `null` runs it on every conversation. When you leave it out, a metric already on
       * the plan keeps what it has, a new check runs where its metric does, and any
       * other new metric runs on every conversation. A metric that a check reads runs
       * wherever the check does.
       */
      runsOnFlows?: 'SYSTEM' | 'CUSTOM' | null;

      /**
       * Per-metric settings on a plan. A field the metric does not take is rejected with
       * a 400.
       */
      settings?: AdditionalMetric.Settings | null;

      /**
       * Stable metric slug (e.g. `customer_satisfaction`). Provide either this or `id`,
       * not both.
       */
      slug?: string;
    }

    export namespace AdditionalMetric {
      /**
       * Per-metric settings on a plan. A field the metric does not take is rejected with
       * a 400.
       */
      export interface Settings {
        pronunciation?: Settings.Pronunciation;
      }

      export namespace Settings {
        export interface Pronunciation {
          /**
           * The pronunciation list to score the agent against: one of yours, or one of
           * Roark's.
           */
          listId: string;

          /**
           * How close the spoken pronunciation has to be to one of the list's
           * pronunciations: STRICT, NORMAL (the default) or LENIENT.
           */
          strictness: 'STRICT' | 'NORMAL' | 'LENIENT';
        }
      }
    }

    /**
     * One arm of a sweep: the swept value it runs, and what it pins besides that
     * value. The OFFICE arm of a BACKGROUND_NOISE sweep playing at 60% while the other
     * beds keep their level is `{ "value": "OFFICE", "backgroundNoiseVolume": 0.6 }`.
     * The report compares the arms on the swept property only, so each sweep may pin
     * just what its experiment calls for: a BACKGROUND_NOISE sweep may pin
     * `backgroundNoiseVolume`, and no other sweep pins anything yet. A pin the sweep
     * cannot account for is rejected with `400`.
     */
    export interface ComparisonArm {
      /**
       * The swept value this arm runs, a value of `comparisonProperty`.
       */
      value: string;

      /**
       * The noise level this arm plays at, 0 to 1. The environment default is 0.1. Only
       * a `BACKGROUND_NOISE` sweep may pin it.
       */
      backgroundNoiseVolume?: number;
    }

    /**
     * Flows one simulated customer goes through in order, one conversation after
     * another.
     */
    export interface FlowSequence {
      /**
       * Shown on the run and in its results.
       */
      name: string;

      /**
       * The flows, in the order they dial (2 to 10). A step dials only after the
       * previous step's conversation has ended.
       */
      steps: Array<FlowSequence.Step>;

      /**
       * The sequence's id, as a read returns it. Send it on update to keep the
       * sequence's identity.
       */
      id?: string;

      /**
       * Who goes through the sequence. Each customer runs every step of one iteration as
       * their persona, from one caller number (a later iteration may use another
       * number), with their values, and runs of the same customer never overlap.
       * Different customers run in parallel up to the plan's `maxConcurrentJobs`.
       * Omitted runs as the first step's persona, one run after another.
       */
      customers?: Array<FlowSequence.Customer>;

      /**
       * Runs per customer, instead of the plan's `iterationCount`.
       */
      iterationCount?: number | null;

      /**
       * What happens when a step does not complete (no answer, busy, a call that hit its
       * maximum duration, an `invalidation`, a cancel): `STOP` (default) skips the
       * remaining steps, `CONTINUE` runs them anyway. A failed check is not a step that
       * did not complete.
       */
      onStepFailure?: 'STOP' | 'CONTINUE';

      /**
       * Seconds between one step's call ending and the next step dialling (0 to 900,
       * default 0). The sequence keeps its concurrency slot meanwhile.
       */
      waitBetweenStepsSeconds?: number;
    }

    export namespace FlowSequence {
      /**
       * One step of a flow sequence: one conversation, running one flow.
       */
      export interface Step {
        /**
         * The customer flow this step runs.
         */
        id?: string;

        /**
         * The flow's edge case this step runs. Omitted or null runs the flow's happy path.
         */
        edgeCase?: Step.EdgeCase | null;

        /**
         * The Roark-curated flow this step runs, by its stable slug. Use instead of `id`.
         */
        slug?: string;

        /**
         * `{{variable}}` values, by name. A customer's value wins over the step's, both
         * win over the plan's, and values given when the run starts win over all of them.
         */
        variables?: { [key: string]: string };
      }

      export namespace Step {
        /**
         * The flow's edge case this step runs. Omitted or null runs the flow's happy path.
         */
        export interface EdgeCase {
          /**
           * The edge case to run.
           */
          id?: string;

          /**
           * The Roark-curated edge case to run, by its stable slug, matched within this
           * step’s flow.
           */
          slug?: string;
        }
      }

      /**
       * One simulated customer of a flow sequence. Every step of their run uses this
       * persona and these values.
       */
      export interface Customer {
        /**
         * The persona every step of this customer runs as.
         */
        personaId: string;

        /**
         * A name for this customer in results. Omitted shows the persona's name.
         */
        label?: string | null;

        /**
         * `{{variable}}` values, by name. A customer's value wins over the step's, both
         * win over the plan's, and values given when the run starts win over all of them.
         */
        variables?: { [key: string]: string };
      }
    }

    /**
     * One customer flow attached to a run plan, and which of its ways of running you
     * cover.
     *
     * Attaching the same flow more than once with different overrides is how you fan
     * it out across personas, environments or values.
     */
    export interface Flow {
      /**
       * The customer flow to run.
       */
      id?: string;

      /**
       * `"ALL"` runs every edge case the flow has when the run starts, so one added
       * later is covered. An array runs only the ones you name, each able to carry its
       * own persona override and values.
       */
      edgeCases?: 'ALL' | Array<Flow.UnionMember1>;

      /**
       * Runs everything this attachment resolves in that environment instead of its own:
       * one of this project's environments or a Roark preset. Omitted or `null` runs
       * each one in its own. Attach the same flow twice with different values to run it
       * in both.
       */
      environmentOverrideId?: string | null;

      /**
       * Run the flow's happy path. Resolved when the run starts, so it follows the flow.
       */
      happyPath?: boolean;

      /**
       * Persona and environment properties to change for this attachment only, without
       * editing the persona or the environment themselves. Each entry patches the
       * per-run snapshot this attachment records, so the flow runs as a caller with that
       * accent, or over that background noise, and everything else stays as authored.
       *
       * This is how you attach the same flow twice and vary one thing between them,
       * which is what a sweep template builds for you. One value per property; a
       * property named twice is rejected.
       */
      overrides?: Array<Flow.Override>;

      /**
       * Alias of `personaOverrideId`, accepted for compatibility. Use
       * `personaOverrideId` for new integrations. Sending both with different values is
       * rejected.
       */
      personaId?: string | null;

      /**
       * Runs everything this attachment resolves as that persona instead of its own.
       */
      personaOverrideId?: string | null;

      /**
       * The Roark-curated flow to run, by its stable slug. Use instead of `id` for a run
       * you keep in version control: a curated flow’s id differs between deployments,
       * its slug does not. Your own flows have no slug and are named by `id`.
       */
      slug?: string;

      /**
       * Values for everything it resolves.
       */
      variables?: { [key: string]: string };
    }

    export namespace Flow {
      export interface UnionMember1 {
        /**
         * The edge case to run.
         */
        id?: string;

        /**
         * Alias of `personaOverrideId`, accepted for compatibility. Use
         * `personaOverrideId` for new integrations. Sending both with different values is
         * rejected.
         */
        personaId?: string | null;

        /**
         * Run this one as that persona instead of its own.
         */
        personaOverrideId?: string | null;

        /**
         * The edge case to run, by its stable slug, matched within this flow. Use instead
         * of `id` for a run you keep in version control: a curated edge case’s id differs
         * between deployments and changes outright if it is renamed. Your own edge cases
         * have no slug and are named by `id`.
         */
        slug?: string;

        /**
         * Values for this one only.
         */
        variables?: { [key: string]: string };
      }

      /**
       * One persona or environment property, changed for this flow attachment only.
       */
      export interface Override {
        property:
          | 'ACCENT'
          | 'AGE'
          | 'BACKGROUND_NOISE'
          | 'BACKGROUND_NOISE_VOLUME'
          | 'BASE_EMOTION'
          | 'CONFIRMATION_STYLE'
          | 'GENDER'
          | 'INTENT_CLARITY'
          | 'LANGUAGE'
          | 'INTERRUPTION'
          | 'LINE_QUALITY'
          | 'MEMORY_RELIABILITY'
          | 'RESPONSE_TIMING'
          | 'SPEECH_CLARITY'
          | 'SPEECH_PACE';

        value: string;
      }
    }

    /**
     * Email and/or Slack delivery of each run's report once it is ready, with the
     * report PDF attached. Each run announces once, off its first report. Omitted: no
     * notifications.
     */
    export interface Notifications {
      email?: Notifications.Email;

      /**
       * Channels in the project's connected Slack workspace to post the report to (at
       * most 10). Slack must be connected to the project first.
       */
      slack?: Array<Notifications.Slack>;
    }

    export namespace Notifications {
      export interface Email {
        /**
         * Whether each run's report is emailed when it is ready.
         */
        enabled: boolean;

        /**
         * Addresses to email (at most 50), Roark users or not: the email attaches the
         * report PDF. Empty emails every member of the project.
         */
        recipients?: Array<string>;
      }

      export interface Slack {
        /**
         * The Slack channel id
         */
        channelId: string;

        /**
         * The channel name, shown in Roark
         */
        channelName: string;
      }
    }

    export interface Question {
      /**
       * The question the caller asks the agent.
       */
      ask: string;

      /**
       * The answer the agent must give, judged against the transcript.
       */
      expect: string;
    }
  }
}

export interface SimulationRunPlanUpdateParams {
  /**
   * Agent endpoints to include in this run plan
   */
  agentEndpoints?: Array<SimulationRunPlanUpdateParams.AgentEndpoint>;

  /**
   * The most simulations a run starts per second (0.01-10), fractional allowed: 0.2
   * starts one every 5 seconds. Omitted or `null` starts them as fast as
   * `maxConcurrentJobs` allows. The concurrency limit still applies on top, so a run
   * holds the rate only while calls last under `maxConcurrentJobs` /
   * `callsPerSecond` seconds. A run reports the rate it achieved as
   * `dialRate.achievedCallsPerSecond`. A rate above the project's concurrency limit
   * / 30 is refused with 400: that limit could only hold it with calls under 30
   * seconds. Send `null` to remove the rate; omit to leave it unchanged.
   */
  callsPerSecond?: number | null;

  /**
   * The reference value, shown first in the results. See `POST /v1/simulation/plan`.
   *
   * A real value cannot be sent on its own: the property it belongs to decides which
   * values are legal, and an omitted property means "leave unchanged", which this
   * endpoint cannot check a baseline against. Send `comparisonProperty` with it, or
   * get a `400`.
   *
   * `null` on its own IS allowed, and clears just the baseline while leaving the
   * property set. Nothing needs validating when clearing, and a property with no
   * baseline is a real state: the report falls back to that property's own norm, and
   * `GENDER` has no norm to fall back to.
   */
  comparisonBaseline?: string | null;

  /**
   * The property this plan investigates. Send `null` to clear the comparison; omit
   * the field to leave it unchanged. See `POST /v1/simulation/plan`.
   *
   * The pair moves together. Sending `comparisonProperty` without
   * `comparisonBaseline` keeps the stored baseline when the property is unchanged
   * and the baseline is still one of the values being run. Otherwise it becomes the
   * new property's norm, or `null` when that norm is not being run either, because a
   * baseline is a value of one specific property.
   */
  comparisonProperty?:
    | 'ACCENT'
    | 'AGE'
    | 'BACKGROUND_NOISE'
    | 'BACKGROUND_NOISE_VOLUME'
    | 'BASE_EMOTION'
    | 'CONFIRMATION_STYLE'
    | 'GENDER'
    | 'INTENT_CLARITY'
    | 'LANGUAGE'
    | 'INTERRUPTION'
    | 'LINE_QUALITY'
    | 'MEMORY_RELIABILITY'
    | 'RESPONSE_TIMING'
    | 'SPEECH_CLARITY'
    | 'SPEECH_PACE'
    | null;

  /**
   * The arms to run. See `POST /v1/simulation/plan`.
   *
   * Omitting it keeps the arms the plan already has, pins included, so an edit that
   * only renames the plan never widens a sweep you deliberately narrowed, and never
   * multiplies what it costs. Send it with `comparisonProperty` and `flows`, which
   * the arms are rebuilt from.
   */
  comparisonValues?: Array<string | SimulationRunPlanUpdateParams.ComparisonArm>;

  /**
   * Description of the run plan
   */
  description?: string;

  /**
   * Direction of the simulation (INBOUND or OUTBOUND)
   */
  direction?: 'INBOUND' | 'OUTBOUND';

  /**
   * Phrases that trigger end of call. Empty array disables the feature.
   */
  endCallPhrases?: Array<string>;

  /**
   * Semantic conditions that trigger end of call. The LLM evaluates the conversation
   * against these conditions. Empty array disables the feature.
   */
  endCallReasons?: Array<string>;

  /**
   * Whether to merge the customer's own live recording into each simulation of this
   * plan.
   */
  enrichWithLiveConversation?: boolean;

  /**
   * Execution mode (PARALLEL or SEQUENTIAL)
   */
  executionMode?: 'PARALLEL' | 'SEQUENTIAL_SAME_RUN_PLAN' | 'SEQUENTIAL_PROJECT';

  /**
   * Replaces the plan's flow sequences. Omit to leave them unchanged; send an empty
   * array to remove them all. A sequence sent with the `id` a read returned keeps
   * its identity.
   */
  flowSequences?: Array<SimulationRunPlanUpdateParams.FlowSequence>;

  /**
   * Replaces the customer flows attached to this run plan. Omit to leave them
   * unchanged; send an empty array to detach them all.
   */
  flows?: Array<SimulationRunPlanUpdateParams.Flow>;

  /**
   * Whether to let the run add metrics by itself off the attached flows. See
   * `POST /v1/simulation/plan`.
   */
  includeAutomaticMetrics?: boolean;

  /**
   * Whether to also collect each attached flow's own metrics, on top of this plan's
   * list.
   */
  includeFlowMetrics?: boolean;

  /**
   * Whether this plan is hidden from GET /v1/simulation/plan.
   *
   * A run started without `saveAsPlan` creates a hidden plan to carry it. Send
   * `{ "name": "...", "isHidden": false }` to keep that configuration as a reusable
   * plan, which is what the app does when you save a one-off run.
   */
  isHidden?: boolean;

  /**
   * Number of iterations to run for each test case (1-10000)
   */
  iterationCount?: number;

  /**
   * Maximum number of concurrent simulation jobs
   */
  maxConcurrentJobs?: number;

  /**
   * How many more times to run a test case when an attempt is invalidated (0-3). 0
   * turns retries off. An attempt is invalidated when it cannot be scored: your
   * agent never responded, a strict flow went off script at a step that invalidates
   * the call, the call ended before a stage its flow requires, or an issue on
   * Roark’s side affected it. Failed checks are never retried.
   *
   * Each retry is a separate attempt, so a plan retrying N times can place up to N +
   * 1 calls per test case. A retry is billed like any other attempt, except that
   * calls invalidated because nobody spoke, or by an issue on Roark’s side, are
   * never charged. A retry after your agent never responded waits
   * `noResponseRetryBackoffSeconds`; any other retry starts straight away. Every
   * invalidated attempt stays on the run with its own call, and the run settles once
   * each test case has a final attempt. A flow sequence step is retried only when
   * your agent never responded: the sequence decides a step as soon as its call
   * ends.
   */
  maxInvalidatedRetries?: number;

  /**
   * @deprecated Deprecated: use `maxInvalidatedRetries`, which retries every
   * invalidated attempt, not only those your agent never responded on. Still
   * accepted (0-10) and read as `maxInvalidatedRetries`, capped at 3; ignored when
   * `maxInvalidatedRetries` is given.
   */
  maxNoResponseRetries?: number;

  /**
   * Maximum duration in seconds for each simulation
   */
  maxSimulationDurationSeconds?: number;

  /**
   * Metric definitions to include in this run plan. Reference each by `id` (UUID) or
   * `slug`.
   */
  metrics?: Array<SimulationRunPlanUpdateParams.Metric>;

  /**
   * Name of the run plan
   */
  name?: string;

  /**
   * Seconds the retry of an attempt your agent never responded on waits before it
   * dials (30-600). Any other retry starts straight away. Only used when
   * `maxInvalidatedRetries` is above 0.
   */
  noResponseRetryBackoffSeconds?: number;

  /**
   * Where each run's report announces itself once it is ready.
   */
  notifications?: SimulationRunPlanUpdateParams.Notifications | null;

  /**
   * Personas to include in this run plan
   */
  personas?: Array<SimulationRunPlanUpdateParams.Persona>;

  /**
   * Seconds over which the rate climbs linearly from 0 to `callsPerSecond` (0-3600).
   * Omitted, `null` or 0 starts at the full rate. Only used with `callsPerSecond`.
   * Send `null` to remove the ramp; omit to leave it unchanged.
   */
  rampUpSeconds?: number | null;

  /**
   * @deprecated Deprecated: use `flows` instead. Replaces the scenarios on this run
   * plan. Omit to leave them unchanged; send an empty array to detach them all,
   * which is how a scenario-based plan is moved over to flows.
   */
  scenarios?: Array<SimulationRunPlanUpdateParams.Scenario>;

  /**
   * Timeout in seconds for silence detection
   */
  silenceTimeoutSeconds?: number;
}

export namespace SimulationRunPlanUpdateParams {
  export interface AgentEndpoint {
    id: string;
  }

  /**
   * One arm of a sweep: the swept value it runs, and what it pins besides that
   * value. The OFFICE arm of a BACKGROUND_NOISE sweep playing at 60% while the other
   * beds keep their level is `{ "value": "OFFICE", "backgroundNoiseVolume": 0.6 }`.
   * The report compares the arms on the swept property only, so each sweep may pin
   * just what its experiment calls for: a BACKGROUND_NOISE sweep may pin
   * `backgroundNoiseVolume`, and no other sweep pins anything yet. A pin the sweep
   * cannot account for is rejected with `400`.
   */
  export interface ComparisonArm {
    /**
     * The swept value this arm runs, a value of `comparisonProperty`.
     */
    value: string;

    /**
     * The noise level this arm plays at, 0 to 1. The environment default is 0.1. Only
     * a `BACKGROUND_NOISE` sweep may pin it.
     */
    backgroundNoiseVolume?: number;
  }

  /**
   * Flows one simulated customer goes through in order, one conversation after
   * another.
   */
  export interface FlowSequence {
    /**
     * Shown on the run and in its results.
     */
    name: string;

    /**
     * The flows, in the order they dial (2 to 10). A step dials only after the
     * previous step's conversation has ended.
     */
    steps: Array<FlowSequence.Step>;

    /**
     * The sequence's id, as a read returns it. Send it on update to keep the
     * sequence's identity.
     */
    id?: string;

    /**
     * Who goes through the sequence. Each customer runs every step of one iteration as
     * their persona, from one caller number (a later iteration may use another
     * number), with their values, and runs of the same customer never overlap.
     * Different customers run in parallel up to the plan's `maxConcurrentJobs`.
     * Omitted runs as the first step's persona, one run after another.
     */
    customers?: Array<FlowSequence.Customer>;

    /**
     * Runs per customer, instead of the plan's `iterationCount`.
     */
    iterationCount?: number | null;

    /**
     * What happens when a step does not complete (no answer, busy, a call that hit its
     * maximum duration, an `invalidation`, a cancel): `STOP` (default) skips the
     * remaining steps, `CONTINUE` runs them anyway. A failed check is not a step that
     * did not complete.
     */
    onStepFailure?: 'STOP' | 'CONTINUE';

    /**
     * Seconds between one step's call ending and the next step dialling (0 to 900,
     * default 0). The sequence keeps its concurrency slot meanwhile.
     */
    waitBetweenStepsSeconds?: number;
  }

  export namespace FlowSequence {
    /**
     * One step of a flow sequence: one conversation, running one flow.
     */
    export interface Step {
      /**
       * The customer flow this step runs.
       */
      id?: string;

      /**
       * The flow's edge case this step runs. Omitted or null runs the flow's happy path.
       */
      edgeCase?: Step.EdgeCase | null;

      /**
       * The Roark-curated flow this step runs, by its stable slug. Use instead of `id`.
       */
      slug?: string;

      /**
       * `{{variable}}` values, by name. A customer's value wins over the step's, both
       * win over the plan's, and values given when the run starts win over all of them.
       */
      variables?: { [key: string]: string };
    }

    export namespace Step {
      /**
       * The flow's edge case this step runs. Omitted or null runs the flow's happy path.
       */
      export interface EdgeCase {
        /**
         * The edge case to run.
         */
        id?: string;

        /**
         * The Roark-curated edge case to run, by its stable slug, matched within this
         * step’s flow.
         */
        slug?: string;
      }
    }

    /**
     * One simulated customer of a flow sequence. Every step of their run uses this
     * persona and these values.
     */
    export interface Customer {
      /**
       * The persona every step of this customer runs as.
       */
      personaId: string;

      /**
       * A name for this customer in results. Omitted shows the persona's name.
       */
      label?: string | null;

      /**
       * `{{variable}}` values, by name. A customer's value wins over the step's, both
       * win over the plan's, and values given when the run starts win over all of them.
       */
      variables?: { [key: string]: string };
    }
  }

  /**
   * One customer flow attached to a run plan, and which of its ways of running you
   * cover.
   *
   * Attaching the same flow more than once with different overrides is how you fan
   * it out across personas, environments or values.
   */
  export interface Flow {
    /**
     * The customer flow to run.
     */
    id?: string;

    /**
     * `"ALL"` runs every edge case the flow has when the run starts, so one added
     * later is covered. An array runs only the ones you name, each able to carry its
     * own persona override and values.
     */
    edgeCases?: 'ALL' | Array<Flow.UnionMember1>;

    /**
     * Runs everything this attachment resolves in that environment instead of its own:
     * one of this project's environments or a Roark preset. Omitted or `null` runs
     * each one in its own. Attach the same flow twice with different values to run it
     * in both.
     */
    environmentOverrideId?: string | null;

    /**
     * Run the flow's happy path. Resolved when the run starts, so it follows the flow.
     */
    happyPath?: boolean;

    /**
     * Persona and environment properties to change for this attachment only, without
     * editing the persona or the environment themselves. Each entry patches the
     * per-run snapshot this attachment records, so the flow runs as a caller with that
     * accent, or over that background noise, and everything else stays as authored.
     *
     * This is how you attach the same flow twice and vary one thing between them,
     * which is what a sweep template builds for you. One value per property; a
     * property named twice is rejected.
     */
    overrides?: Array<Flow.Override>;

    /**
     * Alias of `personaOverrideId`, accepted for compatibility. Use
     * `personaOverrideId` for new integrations. Sending both with different values is
     * rejected.
     */
    personaId?: string | null;

    /**
     * Runs everything this attachment resolves as that persona instead of its own.
     */
    personaOverrideId?: string | null;

    /**
     * The Roark-curated flow to run, by its stable slug. Use instead of `id` for a run
     * you keep in version control: a curated flow’s id differs between deployments,
     * its slug does not. Your own flows have no slug and are named by `id`.
     */
    slug?: string;

    /**
     * Values for everything it resolves.
     */
    variables?: { [key: string]: string };
  }

  export namespace Flow {
    export interface UnionMember1 {
      /**
       * The edge case to run.
       */
      id?: string;

      /**
       * Alias of `personaOverrideId`, accepted for compatibility. Use
       * `personaOverrideId` for new integrations. Sending both with different values is
       * rejected.
       */
      personaId?: string | null;

      /**
       * Run this one as that persona instead of its own.
       */
      personaOverrideId?: string | null;

      /**
       * The edge case to run, by its stable slug, matched within this flow. Use instead
       * of `id` for a run you keep in version control: a curated edge case’s id differs
       * between deployments and changes outright if it is renamed. Your own edge cases
       * have no slug and are named by `id`.
       */
      slug?: string;

      /**
       * Values for this one only.
       */
      variables?: { [key: string]: string };
    }

    /**
     * One persona or environment property, changed for this flow attachment only.
     */
    export interface Override {
      property:
        | 'ACCENT'
        | 'AGE'
        | 'BACKGROUND_NOISE'
        | 'BACKGROUND_NOISE_VOLUME'
        | 'BASE_EMOTION'
        | 'CONFIRMATION_STYLE'
        | 'GENDER'
        | 'INTENT_CLARITY'
        | 'LANGUAGE'
        | 'INTERRUPTION'
        | 'LINE_QUALITY'
        | 'MEMORY_RELIABILITY'
        | 'RESPONSE_TIMING'
        | 'SPEECH_CLARITY'
        | 'SPEECH_PACE';

      value: string;
    }
  }

  export interface Metric {
    /**
     * Metric definition UUID. Provide either this or `slug`, not both.
     */
    id?: string;

    /**
     * Which side of an enriched run this metric is scored on. Only meaningful with
     * `enrichWithLiveConversation: true`, where a run has both a simulated
     * conversation and the customer's own live recording of it.
     *
     * Defaults to `SIMULATED`. Use `LIVE` for a metric that must be measured against
     * the real recording (audio quality, provider latency) rather than the simulated
     * leg. `null` means the same as omitting it, so a plan read back from GET can be
     * sent straight to PUT.
     */
    conversationSource?: 'SIMULATED' | 'LIVE' | null;

    /**
     * Alias of `slug` accepted for backwards compatibility. Use `slug` for new
     * integrations.
     */
    metricId?: string;

    /**
     * THE BAR, and the only thing that decides pass/fail. The share of the run's
     * simulations that must pass this check, 0-100.
     *
     * Applied to this check alone and never pooled: silence duration at 40 and word
     * count at 80 means the run fails unless 40% of sims clear silence AND 80% clear
     * word count. Omit or `null` for the 80% default.
     */
    minPassRate?: number | null;

    /**
     * Which conversations this metric runs on: `CUSTOM` for those of your own flows,
     * `SYSTEM` for those of Roark's flows, such as the attack tests. You are charged
     * for a metric only on the conversations it runs on.
     *
     * `null` runs it on every conversation. When you leave it out, a metric already on
     * the plan keeps what it has, a new check runs where its metric does, and any
     * other new metric runs on every conversation. A metric that a check reads runs
     * wherever the check does.
     */
    runsOnFlows?: 'SYSTEM' | 'CUSTOM' | null;

    /**
     * Per-metric settings on a plan. A field the metric does not take is rejected with
     * a 400.
     */
    settings?: Metric.Settings | null;

    /**
     * Stable metric slug (e.g. `customer_satisfaction`). Provide either this or `id`,
     * not both.
     */
    slug?: string;
  }

  export namespace Metric {
    /**
     * Per-metric settings on a plan. A field the metric does not take is rejected with
     * a 400.
     */
    export interface Settings {
      pronunciation?: Settings.Pronunciation;
    }

    export namespace Settings {
      export interface Pronunciation {
        /**
         * The pronunciation list to score the agent against: one of yours, or one of
         * Roark's.
         */
        listId: string;

        /**
         * How close the spoken pronunciation has to be to one of the list's
         * pronunciations: STRICT, NORMAL (the default) or LENIENT.
         */
        strictness: 'STRICT' | 'NORMAL' | 'LENIENT';
      }
    }
  }

  /**
   * Where each run's report announces itself once it is ready.
   */
  export interface Notifications {
    email?: Notifications.Email;

    /**
     * Channels in the project's connected Slack workspace to post the report to (at
     * most 10). Slack must be connected to the project first.
     */
    slack?: Array<Notifications.Slack>;
  }

  export namespace Notifications {
    export interface Email {
      /**
       * Whether each run's report is emailed when it is ready.
       */
      enabled: boolean;

      /**
       * Addresses to email (at most 50), Roark users or not: the email attaches the
       * report PDF. Empty emails every member of the project.
       */
      recipients?: Array<string>;
    }

    export interface Slack {
      /**
       * The Slack channel id
       */
      channelId: string;

      /**
       * The channel name, shown in Roark
       */
      channelName: string;
    }
  }

  export interface Persona {
    id: string;
  }

  export interface Scenario {
    /**
     * Scenario ID
     */
    id: string;

    /**
     * Template variables for this scenario instance. The same scenario can appear
     * multiple times with different variables.
     */
    variables?: { [key: string]: string };
  }
}

export interface SimulationRunPlanListParams {
  /**
   * Cursor for pagination - use the nextCursor value from a previous response
   */
  after?: string;

  /**
   * Filter run plans by agent ID
   */
  agentId?: string;

  /**
   * Maximum number of run plans to return (default: 20, max: 50)
   */
  limit?: number;

  /**
   * Search text to filter run plans by name
   */
  searchText?: string;
}

export declare namespace SimulationRunPlan {
  export {
    type SimulationRunPlanCreateResponse as SimulationRunPlanCreateResponse,
    type SimulationRunPlanUpdateResponse as SimulationRunPlanUpdateResponse,
    type SimulationRunPlanListResponse as SimulationRunPlanListResponse,
    type SimulationRunPlanDeleteResponse as SimulationRunPlanDeleteResponse,
    type SimulationRunPlanGetByIDResponse as SimulationRunPlanGetByIDResponse,
    type SimulationRunPlanCreateParams as SimulationRunPlanCreateParams,
    type SimulationRunPlanUpdateParams as SimulationRunPlanUpdateParams,
    type SimulationRunPlanListParams as SimulationRunPlanListParams,
  };
}
