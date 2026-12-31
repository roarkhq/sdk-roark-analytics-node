// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class SimulationRunPlanJob extends APIResource {
  /**
   * Returns a paginated list of simulation run plan jobs. Filter by status, plan ID,
   * or label to find specific simulation batches.
   *
   * @example
   * ```ts
   * const simulationRunPlanJobs =
   *   await client.simulationRunPlanJob.list();
   * ```
   */
  list(
    query: SimulationRunPlanJobListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SimulationRunPlanJobListResponse> {
    return this._client.get('/v1/simulation/plan/jobs', { query, ...options });
  }

  /**
   * Removes a finished run from the run history (a soft delete). The run stops
   * appearing in run lists, counts and plan run histories, and reading it by ID
   * returns 404.
   *
   * A run that is still in progress is refused with 409: cancel it first.
   *
   * @example
   * ```ts
   * const simulationRunPlanJob =
   *   await client.simulationRunPlanJob.delete(
   *     '7f3e4d2c-8a91-4b5c-9e6f-1a2b3c4d5e6f',
   *   );
   * ```
   */
  delete(jobID: string, options?: RequestOptions): APIPromise<SimulationRunPlanJobDeleteResponse> {
    return this._client.delete(path`/v1/simulation/plan/job/${jobID}`, options);
  }

  /**
   * Stops a run that has not finished yet. Already-finished runs are left alone.
   *
   * Intended for CI: when a pipeline is cancelled or superseded, cancelling the run
   * stops it placing calls you no longer need. Safe to call more than once.
   *
   * @example
   * ```ts
   * const response = await client.simulationRunPlanJob.cancel(
   *   '7f3e4d2c-8a91-4b5c-9e6f-1a2b3c4d5e6f',
   * );
   * ```
   */
  cancel(jobID: string, options?: RequestOptions): APIPromise<SimulationRunPlanJobCancelResponse> {
    return this._client.post(path`/v1/simulation/plan/job/${jobID}/cancel`, options);
  }

  /**
   * Request the written debrief for a settled run: executive summary, failure themes
   * and recommendations. Runs with graded calls get one automatically, so this is
   * for regenerating one (`regenerate: true`) or retrying one that failed.
   *
   * Returns immediately. Generation takes a few minutes: poll GET
   * /v1/simulation/plan/job/{jobId}/results until `debrief.status` is READY or
   * FAILED. Without `regenerate`, a debrief that is ready or already being written
   * is returned as-is.
   *
   * @example
   * ```ts
   * const response =
   *   await client.simulationRunPlanJob.createDebrief(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  createDebrief(
    jobID: string,
    body: SimulationRunPlanJobCreateDebriefParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SimulationRunPlanJobCreateDebriefResponse> {
    return this._client.post(path`/v1/simulation/plan/job/${jobID}/debrief`, { body, ...options });
  }

  /**
   * Retrieve details of a simulation plan job including all associated simulation
   * jobs (calls)
   *
   * @example
   * ```ts
   * const response = await client.simulationRunPlanJob.getByID(
   *   '7f3e4d2c-8a91-4b5c-9e6f-1a2b3c4d5e6f',
   * );
   * ```
   */
  getByID(jobID: string, options?: RequestOptions): APIPromise<SimulationRunPlanJobGetByIDResponse> {
    return this._client.get(path`/v1/simulation/plan/job/${jobID}`, options);
  }

  /**
   * The billable spend for one simulation run (run plan job), split by cost type,
   * with the spend of each simulated call in it. Safe to call while the run is in
   * progress: totals reflect the costs recorded so far. Amounts are billable spend
   * only, in exact micro-dollars (`\*UsdMicros`) and dollars (`\*Usd`, for display).
   * A simulated call invalidated because nobody spoke on it, or by an issue on
   * Roark's side, is not charged: it adds nothing to the totals and is not listed.
   * Requires an API key with the `billing:read` permission.
   *
   * @example
   * ```ts
   * const response = await client.simulationRunPlanJob.getCost(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  getCost(jobID: string, options?: RequestOptions): APIPromise<SimulationRunPlanJobGetCostResponse> {
    return this._client.get(path`/v1/simulation/plan/job/${jobID}/cost`, options);
  }

  /**
   * The run's most recent re-score, with its status and how many conversations have
   * been graded.
   *
   * @example
   * ```ts
   * const response =
   *   await client.simulationRunPlanJob.getRescore(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  getRescore(jobID: string, options?: RequestOptions): APIPromise<SimulationRunPlanJobGetRescoreResponse> {
    return this._client.get(path`/v1/simulation/plan/job/${jobID}/rescore`, options);
  }

  /**
   * Everything the run report shows, in one request: the summary and score, the
   * pass/fail verdict, per-metric aggregates, every simulation with its check
   * results, breakdowns by agent and persona, the comparison against the previous
   * run (or `compareToJobId`), the sweep attribution, how each flow sequence went,
   * and the written debrief with its executive summary, failure themes and
   * recommendations.
   *
   * Safe to call while the run is in progress: counts reflect what has landed so
   * far. `verdict` and `sweepAttribution` stay null until the run ends. The debrief
   * is generated automatically a few minutes after a run with graded calls settles;
   * poll until `debrief.status` is READY, or request one with POST
   * /v1/simulation/plan/job/{jobId}/debrief.
   *
   * @example
   * ```ts
   * const response =
   *   await client.simulationRunPlanJob.getResults('jobId');
   * ```
   */
  getResults(
    jobID: string,
    query: SimulationRunPlanJobGetResultsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SimulationRunPlanJobGetResultsResponse> {
    return this._client.get(path`/v1/simulation/plan/job/${jobID}/results`, { query, ...options });
  }

  /**
   * Grade a finished run's calls again, without placing new calls: the same calls,
   * graded on the run plan's metrics as they are now. Metrics on the plan grade
   * every call of the run, metrics attached to a flow grade that flow's calls, each
   * at its current version, and Agent Expectations grades against the flows' current
   * expectations. Use it after changing a plan's metrics, a metric, or a flow's
   * expectations, to see how the run you already have scores against them.
   *
   * The metrics graded are listed in `metrics` and become the run's metric set: the
   * run's results, checks and report read them from then on. The new values replace
   * the run's current ones; earlier values stay in each metric value's history. The
   * grading is billed like any metric collection. A run is re-scored one at a time:
   * while one re-score runs, another is refused with 409.
   *
   * Returns immediately. Poll GET /v1/simulation/plan/job/{jobId}/rescore until
   * `status` is COMPLETED or FAILED, then read the new values from GET
   * /v1/simulation/plan/job/{jobId}/results.
   *
   * @example
   * ```ts
   * const response = await client.simulationRunPlanJob.rescore(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  rescore(jobID: string, options?: RequestOptions): APIPromise<SimulationRunPlanJobRescoreResponse> {
    return this._client.post(path`/v1/simulation/plan/job/${jobID}/rescore`, options);
  }

  /**
   * Deprecated: use POST /v1/simulation/run, which does the same thing and can also
   * take the plan configuration inline, so a one-off run does not have to create a
   * plan first.
   *
   * Creates and executes a job for an existing simulation run plan. Optionally
   * provide runtime variables to override plan-defined variables.
   *
   * @deprecated
   *
   * @example
   * ```ts
   * const response = await client.simulationRunPlanJob.start(
   *   '7f3e4d2c-8a91-4b5c-9e6f-1a2b3c4d5e6f',
   * );
   * ```
   */
  start(
    planID: string,
    body: SimulationRunPlanJobStartParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SimulationRunPlanJobStartResponse> {
    return this._client.post(path`/v1/simulation/plan/${planID}/job`, { body, ...options });
  }
}

/**
 * Paginated list of simulation run plan jobs
 */
export interface SimulationRunPlanJobListResponse {
  data: Array<SimulationRunPlanJobListResponse.Data>;

  pagination: SimulationRunPlanJobListResponse.Pagination;
}

export namespace SimulationRunPlanJobListResponse {
  export interface Data {
    /**
     * The version of each Roark-hosted agent the run tested, one entry per agent.
     * Empty for agents hosted elsewhere, which Roark does not version.
     */
    agentVersions: Array<Data.AgentVersion>;

    /**
     * When the job was created
     */
    createdAt: string;

    /**
     * ID of the simulation run plan
     */
    simulationRunPlanId: string;

    /**
     * ID of the simulation run plan job
     */
    simulationRunPlanJobId: string;

    /**
     * Job status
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

    /**
     * How the job was triggered (SCHEDULED, USER_TRIGGERED_FROM_UI,
     * TRIGGERED_FROM_API, RE_RUN, or SYSTEM). SYSTEM is used when the job was started
     * by an internal admin acting on behalf of the project (the original user identity
     * is not exposed).
     */
    triggeredBy: 'SCHEDULED' | 'USER_TRIGGERED_FROM_UI' | 'RE_RUN' | 'TRIGGERED_FROM_API' | 'SYSTEM';

    /**
     * When the job ended
     */
    endedAt?: string | null;

    /**
     * When the job started
     */
    startedAt?: string | null;
  }

  export namespace Data {
    /**
     * The version of a Roark-hosted agent a run tested
     */
    export interface AgentVersion {
      /**
       * ID of the agent the run tested
       */
      agentId: string;

      /**
       * Where the version comes from. `RECORDED`: the version most of the run's
       * conversations ran on. `LIVE_AT_START`: the version that was live when the run
       * started, used when the conversations recorded none. `DRAFT`: the run tested
       * draft settings, not a published version.
       */
      source: 'RECORDED' | 'LIVE_AT_START' | 'DRAFT';

      /**
       * ID of the agent version. Null when the run tested draft settings.
       */
      agentVersionId?: string | null;

      /**
       * Version number, as shown in the app ("v6"). Null when the run tested draft
       * settings.
       */
      versionNumber?: number | null;
    }
  }

  export interface Pagination {
    /**
     * Whether there are more results available
     */
    hasMore: boolean;

    /**
     * Total number of matching plan jobs
     */
    total: number;

    /**
     * Cursor to use for fetching the next page
     */
    nextCursor?: string | null;
  }
}

export interface SimulationRunPlanJobDeleteResponse {
  /**
   * Result of deleting a simulation plan job
   */
  data: SimulationRunPlanJobDeleteResponse.Data;
}

export namespace SimulationRunPlanJobDeleteResponse {
  /**
   * Result of deleting a simulation plan job
   */
  export interface Data {
    /**
     * True when the run was removed from the run history.
     */
    deleted: boolean;

    simulationRunPlanJobId: string;
  }
}

export interface SimulationRunPlanJobCancelResponse {
  /**
   * Result of cancelling a simulation plan job
   */
  data: SimulationRunPlanJobCancelResponse.Data;
}

export namespace SimulationRunPlanJobCancelResponse {
  /**
   * Result of cancelling a simulation plan job
   */
  export interface Data {
    /**
     * True when this request stopped the run. False when it had already finished,
     * which is not an error.
     */
    cancelled: boolean;

    simulationRunPlanJobId: string;

    /**
     * The job status after the request. Unchanged when the run had already finished.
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

export interface SimulationRunPlanJobCreateDebriefResponse {
  /**
   * The run’s written debrief: executive summary, failure themes and
   * recommendations. Generated automatically when a run with graded calls settles.
   */
  data: SimulationRunPlanJobCreateDebriefResponse.Data;
}

export namespace SimulationRunPlanJobCreateDebriefResponse {
  /**
   * The run’s written debrief: executive summary, failure themes and
   * recommendations. Generated automatically when a run with graded calls settles.
   */
  export interface Data {
    completedAt: string | null;

    createdAt: string;

    debriefId: string;

    errorMessage: string | null;

    /**
     * Present once READY.
     */
    report: Data.Report | null;

    /**
     * PENDING and GENERATING while it is written (usually a few minutes), then READY
     * or FAILED.
     */
    status: 'PENDING' | 'GENERATING' | 'READY' | 'FAILED';
  }

  export namespace Data {
    /**
     * Present once READY.
     */
    export interface Report {
      /**
       * Themes whose issue was already acknowledged, or marked as not an issue, when the
       * report was written. Kept out of `themes`: the report does not raise them again.
       */
      acknowledgedThemes: Array<Report.AcknowledgedTheme>;

      executiveSummary: Report.ExecutiveSummary;

      generatedAt: string;

      keyFindings: Array<Report.KeyFinding>;

      /**
       * Behaviour the blindspot review saw that may be intended. Each is a question for
       * the agent owner, with the calls it was seen on.
       */
      questions: Array<Report.Question>;

      recommendations: Array<Report.Recommendation>;

      /**
       * Failure themes, clustered across the run’s failing calls.
       */
      themes: Array<Report.Theme>;

      /**
       * The checks against the previous run, as of generation.
       */
      trend: Report.Trend | null;

      verdict: 'PASSED' | 'THRESHOLD_FAILED';

      /**
       * One-paragraph verdict, e.g. "Not ready to promote. ..."
       */
      verdictSummary: string;

      wentWell: Array<Report.WentWell>;
    }

    export namespace Report {
      export interface AcknowledgedTheme {
        affectedCallCount: number;

        analysis: string;

        callIds: Array<string>;

        checkNames: Array<string>;

        impact: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | null;

        /**
         * The project issue the theme was recorded on, with the issue's status now. Null
         * on reports written before themes were recorded as issues, and on a theme that
         * was set aside.
         */
        issue: AcknowledgedTheme.Issue | null;

        lifecycle: 'NEW' | 'PERSISTENT' | 'IMPROVING' | 'FIXED' | null;

        /**
         * On a REVIEW theme: the measured metrics that judge this behaviour and did not
         * flag these calls. Empty when none covers it.
         */
        missedByMetrics: Array<string>;

        prevalence: 'WIDESPREAD' | 'RECURRING' | 'ISOLATED' | null;

        rootCauseChannel:
          | 'PROMPT'
          | 'VOICE_CONFIG'
          | 'STT'
          | 'SPEECH_MODEL'
          | 'LLM_MODEL'
          | 'INFRA'
          | 'EXTERNAL'
          | null;

        severity: 'HIGH' | 'MEDIUM' | 'LOW';

        slug: string;

        /**
         * CHECK when a check on the run failed. REVIEW when the blindspot review found it
         * and no measured metric did.
         */
        source: 'CHECK' | 'REVIEW';

        /**
         * On a REVIEW theme: a metric that would measure this on later runs. Null when
         * none is suggested, and for a short while after the report is ready, while
         * suggestions are worked out.
         */
        suggestedMetric: AcknowledgedTheme.SuggestedMetric | null;

        title: string;

        totalCallCount: number;
      }

      export namespace AcknowledgedTheme {
        /**
         * The project issue the theme was recorded on, with the issue's status now. Null
         * on reports written before themes were recorded as issues, and on a theme that
         * was set aside.
         */
        export interface Issue {
          id: string;

          /**
           * Lifecycle state
           */
          status: 'OPEN' | 'ACKED' | 'RESOLVED';
        }

        /**
         * On a REVIEW theme: a metric that would measure this on later runs. Null when
         * none is suggested, and for a short while after the report is ready, while
         * suggestions are worked out.
         */
        export interface SuggestedMetric {
          /**
           * What the metric measures. For CREATE_METRIC this is the rule the agent is held
           * to: use it as the instructions of a new custom metric.
           */
          description: string;

          /**
           * ADD_METRIC: a metric the project already has measures this and was not on the
           * run. CREATE_METRIC: a yes/no metric drafted for it.
           */
          kind: 'ADD_METRIC' | 'CREATE_METRIC';

          /**
           * The metric to add to the run plan: the existing one for ADD_METRIC, and the
           * created one once a CREATE_METRIC suggestion is APPLIED. Null for a drafted
           * metric that has not been created.
           */
          metricDefinitionId: string | null;

          /**
           * The suggested share of calls that must pass, 0 to 100. Null when the metric is
           * measured without counting towards the result.
           */
          minPassRate: number | null;

          name: string;

          /**
           * PROPOSED until it is added to the run plan, then APPLIED.
           */
          status: 'PROPOSED' | 'APPLIED' | 'DISMISSED';

          /**
           * For CREATE_METRIC: how the drafted metric did on this run's calls. It was tried
           * on the calls the theme rests on and on other calls of the run.
           */
          trial: SuggestedMetric.Trial | null;
        }

        export namespace SuggestedMetric {
          /**
           * For CREATE_METRIC: how the drafted metric did on this run's calls. It was tried
           * on the calls the theme rests on and on other calls of the run.
           */
          export interface Trial {
            findingCallsFailed: number;

            findingCallsTried: number;

            otherCallsFailed: number;

            otherCallsTried: number;
          }
        }
      }

      export interface ExecutiveSummary {
        paragraphs: Array<string>;

        sections: Array<ExecutiveSummary.Section>;
      }

      export namespace ExecutiveSummary {
        export interface Section {
          body: string;

          heading: string | null;

          /**
           * Ids of the checks this text names. Empty when it names none, and on reports
           * generated before references were recorded.
           */
          metricDefinitionIds: Array<string>;

          /**
           * Slugs of the failure themes this text is about. Each matches a `slug` in
           * `themes`, which lists the calls. Empty when it is about none, and on reports
           * generated before references were recorded.
           */
          themeSlugs: Array<string>;
        }
      }

      export interface KeyFinding {
        body: string;

        /**
         * The calls the finding is about.
         */
        callIds: Array<string>;

        /**
         * Ids of the checks this text names. Empty when it names none, and on reports
         * generated before references were recorded.
         */
        metricDefinitionIds: Array<string>;

        /**
         * Slugs of the failure themes this text is about. Each matches a `slug` in
         * `themes`, which lists the calls. Empty when it is about none, and on reports
         * generated before references were recorded.
         */
        themeSlugs: Array<string>;

        title: string;
      }

      export interface Question {
        affectedCallCount: number;

        analysis: string;

        callIds: Array<string>;

        impact: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

        question: string;

        slug: string;

        title: string;

        totalCallCount: number;
      }

      export interface Recommendation {
        body: string;

        channel:
          | 'PROMPT'
          | 'VOICE_CONFIG'
          | 'STT'
          | 'SPEECH_MODEL'
          | 'LLM_MODEL'
          | 'INFRA'
          | 'EXTERNAL'
          | null;

        /**
         * For a prompt fix: the text to replace.
         */
        currentText: string | null;

        order: number;

        severity: 'HIGH' | 'MEDIUM' | 'LOW' | null;

        /**
         * For a prompt fix: the replacement.
         */
        suggestedText: string | null;

        themeSlugs: Array<string>;

        title: string;
      }

      export interface Theme {
        affectedCallCount: number;

        analysis: string;

        callIds: Array<string>;

        checkNames: Array<string>;

        impact: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | null;

        /**
         * The project issue the theme was recorded on, with the issue's status now. Null
         * on reports written before themes were recorded as issues, and on a theme that
         * was set aside.
         */
        issue: Theme.Issue | null;

        lifecycle: 'NEW' | 'PERSISTENT' | 'IMPROVING' | 'FIXED' | null;

        /**
         * On a REVIEW theme: the measured metrics that judge this behaviour and did not
         * flag these calls. Empty when none covers it.
         */
        missedByMetrics: Array<string>;

        prevalence: 'WIDESPREAD' | 'RECURRING' | 'ISOLATED' | null;

        rootCauseChannel:
          | 'PROMPT'
          | 'VOICE_CONFIG'
          | 'STT'
          | 'SPEECH_MODEL'
          | 'LLM_MODEL'
          | 'INFRA'
          | 'EXTERNAL'
          | null;

        severity: 'HIGH' | 'MEDIUM' | 'LOW';

        slug: string;

        /**
         * CHECK when a check on the run failed. REVIEW when the blindspot review found it
         * and no measured metric did.
         */
        source: 'CHECK' | 'REVIEW';

        /**
         * On a REVIEW theme: a metric that would measure this on later runs. Null when
         * none is suggested, and for a short while after the report is ready, while
         * suggestions are worked out.
         */
        suggestedMetric: Theme.SuggestedMetric | null;

        title: string;

        totalCallCount: number;
      }

      export namespace Theme {
        /**
         * The project issue the theme was recorded on, with the issue's status now. Null
         * on reports written before themes were recorded as issues, and on a theme that
         * was set aside.
         */
        export interface Issue {
          id: string;

          /**
           * Lifecycle state
           */
          status: 'OPEN' | 'ACKED' | 'RESOLVED';
        }

        /**
         * On a REVIEW theme: a metric that would measure this on later runs. Null when
         * none is suggested, and for a short while after the report is ready, while
         * suggestions are worked out.
         */
        export interface SuggestedMetric {
          /**
           * What the metric measures. For CREATE_METRIC this is the rule the agent is held
           * to: use it as the instructions of a new custom metric.
           */
          description: string;

          /**
           * ADD_METRIC: a metric the project already has measures this and was not on the
           * run. CREATE_METRIC: a yes/no metric drafted for it.
           */
          kind: 'ADD_METRIC' | 'CREATE_METRIC';

          /**
           * The metric to add to the run plan: the existing one for ADD_METRIC, and the
           * created one once a CREATE_METRIC suggestion is APPLIED. Null for a drafted
           * metric that has not been created.
           */
          metricDefinitionId: string | null;

          /**
           * The suggested share of calls that must pass, 0 to 100. Null when the metric is
           * measured without counting towards the result.
           */
          minPassRate: number | null;

          name: string;

          /**
           * PROPOSED until it is added to the run plan, then APPLIED.
           */
          status: 'PROPOSED' | 'APPLIED' | 'DISMISSED';

          /**
           * For CREATE_METRIC: how the drafted metric did on this run's calls. It was tried
           * on the calls the theme rests on and on other calls of the run.
           */
          trial: SuggestedMetric.Trial | null;
        }

        export namespace SuggestedMetric {
          /**
           * For CREATE_METRIC: how the drafted metric did on this run's calls. It was tried
           * on the calls the theme rests on and on other calls of the run.
           */
          export interface Trial {
            findingCallsFailed: number;

            findingCallsTried: number;

            otherCallsFailed: number;

            otherCallsTried: number;
          }
        }
      }

      /**
       * The checks against the previous run, as of generation.
       */
      export interface Trend {
        baselineRunNumber: number | null;

        baselineRunPlanJobId: string;

        rows: Array<Trend.Row>;
      }

      export namespace Trend {
        export interface Row {
          checkName: string;

          currentPassRate: number | null;

          lifecycle: 'NEW' | 'PERSISTENT' | 'IMPROVING' | 'FIXED' | null;

          previousPassRate: number | null;
        }
      }

      export interface WentWell {
        body: string;

        /**
         * The calls the finding is about.
         */
        callIds: Array<string>;

        /**
         * Ids of the checks this text names. Empty when it names none, and on reports
         * generated before references were recorded.
         */
        metricDefinitionIds: Array<string>;

        /**
         * Slugs of the failure themes this text is about. Each matches a `slug` in
         * `themes`, which lists the calls. Empty when it is about none, and on reports
         * generated before references were recorded.
         */
        themeSlugs: Array<string>;

        title: string;
      }
    }
  }
}

export interface SimulationRunPlanJobGetByIDResponse {
  /**
   * Simulation run plan job with all associated simulation jobs
   */
  data: SimulationRunPlanJobGetByIDResponse.Data;
}

export namespace SimulationRunPlanJobGetByIDResponse {
  /**
   * Simulation run plan job with all associated simulation jobs
   */
  export interface Data {
    /**
     * The version of each Roark-hosted agent the run tested, one entry per agent.
     * Empty for agents hosted elsewhere, which Roark does not version.
     */
    agentVersions: Array<Data.AgentVersion>;

    /**
     * The run’s simulations against its test cases. Differs from a plain job count
     * only when the run retried invalidated simulations.
     */
    attemptSummary: Data.AttemptSummary;

    /**
     * When the job was created
     */
    createdAt: string;

    /**
     * One entry per customer going through a flow sequence in this run. Empty for a
     * run without sequences.
     */
    flowSequenceRuns: Array<Data.FlowSequenceRun>;

    /**
     * The run's flow sequence runs by status. `stopped` above zero means steps were
     * skipped, which the `verdict` reports only when the plan has checks.
     */
    flowSequenceSummary: Data.FlowSequenceSummary;

    /**
     * Retries waiting out their backoff, soonest first. While this is not empty the
     * run is waiting, not stuck: it settles only once every test case has a final
     * attempt. Empty when nothing is scheduled.
     */
    pendingRetries: Array<Data.PendingRetry>;

    /**
     * List of simulation jobs (calls) in this run plan job, every attempt included: an
     * attempt a retry replaced stays listed.
     */
    simulationJobs: Array<Data.SimulationJob>;

    /**
     * ID of the simulation run plan
     */
    simulationRunPlanId: string;

    /**
     * ID of the simulation run plan job
     */
    simulationRunPlanJobId: string;

    /**
     * Job status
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

    /**
     * A paced run: the dial rate it was started with, and the rate it achieved.
     */
    dialRate?: Data.DialRate | null;

    /**
     * When the job ended
     */
    endedAt?: string | null;

    /**
     * When the job started
     */
    startedAt?: string | null;

    /**
     * For a run that swept a property (accent, background noise, speech pace and so
     * on): which check failures the property caused.
     *
     * Each value is compared with every other value combined using a one-sided Fisher
     * exact test, and every comparison in the run is corrected together with
     * Benjamini-Hochberg. A value is only called worse when the difference is
     * statistically significant, so a value that happened to fail a few more
     * simulations by chance is not reported as a problem. Invalidated simulations and
     * simulations that failed on the Roark platform are left out.
     */
    sweepAttribution?: Data.SweepAttribution | null;

    /**
     * Pass/fail verdict for the run, judged against the success criteria pinned on the
     * run plan when the run started.
     */
    verdict?: Data.Verdict | null;
  }

  export namespace Data {
    /**
     * The version of a Roark-hosted agent a run tested
     */
    export interface AgentVersion {
      /**
       * ID of the agent the run tested
       */
      agentId: string;

      /**
       * Where the version comes from. `RECORDED`: the version most of the run's
       * conversations ran on. `LIVE_AT_START`: the version that was live when the run
       * started, used when the conversations recorded none. `DRAFT`: the run tested
       * draft settings, not a published version.
       */
      source: 'RECORDED' | 'LIVE_AT_START' | 'DRAFT';

      /**
       * ID of the agent version. Null when the run tested draft settings.
       */
      agentVersionId?: string | null;

      /**
       * Version number, as shown in the app ("v6"). Null when the run tested draft
       * settings.
       */
      versionNumber?: number | null;
    }

    /**
     * The run’s simulations against its test cases. Differs from a plain job count
     * only when the run retried invalidated simulations.
     */
    export interface AttemptSummary {
      /**
       * Every simulation placed, retries included. Each is a separate, billed call.
       */
      attemptCount: number;

      /**
       * Simulations placed as a retry of an earlier attempt that was invalidated.
       */
      retryCount: number;

      /**
       * Simulations your agent never spoke on, including the ones a retry replaced.
       * Leaves out the ones nobody spoke on with an agent built on Roark that waits for
       * the caller to speak first.
       */
      silentAttemptCount: number;

      /**
       * Test cases whose final attempt your agent still never spoke on. This is what the
       * `AGENT_NEVER_SPOKE` verdict failure counts.
       */
      stillSilentTestCaseCount: number;

      /**
       * Test cases in the run. Each one has a single final attempt that its result is
       * read from.
       */
      testCaseCount: number;
    }

    /**
     * One customer going through one flow sequence.
     */
    export interface FlowSequenceRun {
      id: string;

      /**
       * Who went through it. All null for a sequence with no customers listed.
       */
      customer: FlowSequenceRun.Customer;

      endedAt: string | null;

      /**
       * The plan's sequence this run came from.
       */
      flowSequenceId: string;

      /**
       * This customer's run of the sequence, from 1.
       */
      iteration: number;

      name: string;

      /**
       * While running: the earliest the next step dials (the previous call end plus the
       * wait).
       */
      nextStepNotBefore: string | null;

      /**
       * When its first step started. Null while pending.
       */
      startedAt: string | null;

      /**
       * `PENDING` until its first step dials, `RUNNING`, `COMPLETED` when every step
       * ran, `STOPPED` when a step did not complete and the rest were skipped,
       * `CANCELLED` with the run.
       */
      status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'STOPPED' | 'CANCELLED';

      /**
       * Steps in the sequence, skipped ones included.
       */
      stepCount: number;

      steps: Array<FlowSequenceRun.Step>;

      stopReason: string | null;

      /**
       * The step that did not complete, from 1.
       */
      stoppedAtStep: number | null;
    }

    export namespace FlowSequenceRun {
      /**
       * Who went through it. All null for a sequence with no customers listed.
       */
      export interface Customer {
        label: string | null;

        personaId: string | null;

        /**
         * The customer's place in the sequence's customer list, from 1. Tells apart two
         * customers with the same persona.
         */
        position: number | null;
      }

      export interface Step {
        /**
         * `WAITING` for its turn, `IN_PROGRESS`, `COMPLETED` when its conversation
         * happened (whatever its checks scored), `DID_NOT_COMPLETE` (no answer, busy, the
         * agent never spoke, the maximum duration, an invalidation, a timeout or a
         * cancel), `SKIPPED` after an earlier step did not complete under `STOP`.
         */
        outcome: 'WAITING' | 'IN_PROGRESS' | 'COMPLETED' | 'DID_NOT_COMPLETE' | 'SKIPPED';

        /**
         * The step's latest attempt.
         */
        simulationJobId: string;

        /**
         * Position in the sequence, from 1.
         */
        step: number;
      }
    }

    /**
     * The run's flow sequence runs by status. `stopped` above zero means steps were
     * skipped, which the `verdict` reports only when the plan has checks.
     */
    export interface FlowSequenceSummary {
      cancelled: number;

      /**
       * Sequence runs whose every step ran.
       */
      completed: number;

      pending: number;

      running: number;

      /**
       * Steps skipped because an earlier step did not complete.
       */
      skippedSteps: number;

      /**
       * Sequence runs that stopped because a step did not complete. Not zero means part
       * of the run was skipped, whether or not the plan has checks.
       */
      stopped: number;

      /**
       * Sequence runs: one per customer, iteration and agent endpoint.
       */
      total: number;
    }

    /**
     * A retry of an invalidated simulation, waiting to dial. One whose agent never
     * spoke waits out the plan’s `noResponseRetryBackoffSeconds` first.
     */
    export interface PendingRetry {
      /**
       * Its place among its test case’s attempts, 2 for the first retry.
       */
      attemptNumber: number;

      /**
       * The most attempts a test case can get on this run: the plan’s
       * `maxInvalidatedRetries` plus 1.
       */
      maxAttempts: number;

      /**
       * When the retry dials, ISO 8601. It may wait longer behind the run’s concurrency
       * limit.
       */
      scheduledAt: string | null;

      /**
       * The scheduled retry.
       */
      simulationJobId: string;
    }

    export interface SimulationJob {
      /**
       * Agent endpoint used in a simulation
       */
      agentEndpoint: SimulationJob.AgentEndpoint;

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
      backgroundNoise: SimulationJob.BackgroundNoise;

      /**
       * When the simulation job was created
       */
      createdAt: string;

      /**
       * Where this job sits in a flow sequence. Null for a job outside one.
       */
      flowSequence: SimulationJob.FlowSequence | null;

      /**
       * Present when the simulation was invalidated: its result does not count. `reason`
       * says why. It keeps its transcript and recording, but nothing scores it and it is
       * left out of every run total.
       */
      invalidation: SimulationJob.Invalidation | null;

      persona: SimulationJob.Persona;

      /**
       * Processing status. PENDING until the job starts connecting.
       */
      processingStatus:
        | 'PENDING'
        | 'RESERVING_CAPACITY'
        | 'CONNECTING'
        | 'WAITING_FOR_OUTBOUND_CALL'
        | 'SIMULATING'
        | 'ENDING'
        | 'ANALYZING'
        | 'WAITING_FOR_LIVE_CONVERSATION'
        | 'EVALUATING'
        | 'COLLECTING_METRICS'
        | 'COMPLETED';

      /**
       * The simulation this one retries: one your agent never spoke on, or one
       * invalidated for an issue on Roark’s side. Null on a test case’s first attempt.
       */
      retryOfSimulationJobId: string | null;

      /**
       * Scenario used in a simulation
       */
      scenario: SimulationJob.Scenario;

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
      status:
        | 'PENDING'
        | 'QUEUED'
        | 'PROCESSING'
        | 'COMPLETED'
        | 'FAILED'
        | 'TIMED_OUT'
        | 'CANCELLED'
        | 'CANCELLING'
        | 'RETRY_SCHEDULED';

      /**
       * ID of the call created for this simulation job. Null if the call has not been
       * created yet.
       */
      callId?: string | null;

      /**
       * When the simulation job completed
       */
      completedAt?: string | null;

      /**
       * Phone number provisioned by Roark for this simulation job in E.164 format. Null
       * if the simulation job is queued and has not been assigned a phone number yet.
       */
      roarkPhoneNumber?: string | null;

      /**
       * When the simulation job started
       */
      startedAt?: string | null;
    }

    export namespace SimulationJob {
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

    /**
     * A paced run: the dial rate it was started with, and the rate it achieved.
     */
    export interface DialRate {
      /**
       * Simulations started per second after the ramp, from the first start past it to
       * the last. Below the target when concurrency or phone capacity held the run back.
       * `null` until two have started.
       */
      achievedCallsPerSecond: number | null;

      /**
       * The ramp up to that rate, in seconds. `null` when the run started at the full
       * rate.
       */
      rampUpSeconds: number | null;

      /**
       * The `callsPerSecond` the plan asked for when this run started.
       */
      targetCallsPerSecond: number;
    }

    /**
     * For a run that swept a property (accent, background noise, speech pace and so
     * on): which check failures the property caused.
     *
     * Each value is compared with every other value combined using a one-sided Fisher
     * exact test, and every comparison in the run is corrected together with
     * Benjamini-Hochberg. A value is only called worse when the difference is
     * statistically significant, so a value that happened to fail a few more
     * simulations by chance is not reported as a problem. Invalidated simulations and
     * simulations that failed on the Roark platform are left out.
     */
    export interface SweepAttribution {
      /**
       * Plain sentences on what this run could not see, ready to show to a reader.
       */
      caveats: Array<string>;

      /**
       * Every check the run was graded on: `PROPERTY_ATTRIBUTABLE` first, then
       * `FOUND_UNATTRIBUTED`, then `WITHIN_NOISE`.
       */
      checks: Array<SweepAttribution.Check>;

      /**
       * The Benjamini-Hochberg false discovery rate the comparisons are held to.
       */
      falseDiscoveryRate: number;

      /**
       * The overall failure rate, 0-100, at which a check with no standout value is
       * reported as `FOUND_UNATTRIBUTED`.
       */
      foundUnattributedFailureRate: number;

      /**
       * Counted simulations a value needs before it is compared.
       */
      minArmCalls: number;

      /**
       * Roughly how many percentage points more often a value would need to fail than
       * the rest of the run to be flagged at this sample size. Optimistic: it uses
       * simulation counts rather than the verdicts on each check and ignores the
       * correction, so checks graded on fewer simulations need larger gaps. Large when
       * few simulations ran per value: finding no significant difference then means the
       * run could not see one, not that none exists.
       */
      minimumDetectableGap: number | null;

      /**
       * The values your agent never spoke on significantly more often than the rest of
       * the run, most significant first, tested the same way as `worseValues`. Empty on
       * a run with no silent simulations.
       */
      neverSpokeValues: Array<SweepAttribution.NeverSpokeValue>;

      /**
       * How many values had enough counted simulations to be compared.
       */
      testableValueCount: number;

      /**
       * How many value and check pairs were actually tested. A value can have enough
       * simulations and still go untested (no other value graded that check, or too few
       * verdicts on it). When this is 0 no comparison ran, so an empty `worseValues`
       * everywhere means nothing was tested, not that no value did worse.
       */
      testedComparisonCount: number;

      /**
       * Every value of the swept property, baseline first.
       */
      values: Array<SweepAttribution.Value>;
    }

    export namespace SweepAttribution {
      /**
       * How one check's failures relate to the swept property.
       */
      export interface Check {
        /**
         * How this check relates to the swept property:
         *
         * - `PROPERTY_ATTRIBUTABLE`: at least one value failed it significantly more often
         *   than every other value combined. `worseValues` names them. This is the only
         *   case in which a value is called worse.
         * - `FOUND_UNATTRIBUTED`: no value stands out, but the check failed on at least
         *   `foundUnattributedFailureRate`% of counted simulations overall. A real issue
         *   with the agent on which no value stood out, so the run cannot tie it to the
         *   property. It does not show the property had no effect: a small run may be
         *   unable to see one.
         * - `WITHIN_NOISE`: neither. Any differences between values are within what chance
         *   produces.
         */
        attribution: 'PROPERTY_ATTRIBUTABLE' | 'FOUND_UNATTRIBUTED' | 'WITHIN_NOISE';

        evaluated: number;

        failed: number;

        /**
         * Share of counted simulations across every value that failed the check, 0-100.
         */
        failureRate: number | null;

        metricDefinitionId: string;

        metricName: string;

        /**
         * The values significantly worse than the rest, most significant first. Empty
         * unless `attribution` is `PROPERTY_ATTRIBUTABLE`.
         */
        worseValues: Array<Check.WorseValue>;
      }

      export namespace Check {
        /**
         * A value that failed a check significantly more often than the rest of the run.
         */
        export interface WorseValue {
          /**
           * How likely a difference at least this large would be by chance alone, after
           * correcting for every comparison in the run (Benjamini-Hochberg). The value is
           * called worse only when this is at most `falseDiscoveryRate`.
           */
          adjustedPValue: number;

          evaluated: number;

          failed: number;

          /**
           * Share of the counted simulations at this value that failed the check, 0-100.
           */
          failureRate: number | null;

          /**
           * The arm's identity: the override signature its calls ran with, e.g.
           * `BACKGROUND_NOISE=DRIVING;BACKGROUND_NOISE_VOLUME=0.7`. Join on this rather than
           * on `value`: a sweep can run one value as several arms (Driving at 70% and at
           * 100%), and those share a value.
           */
          key: string;

          label: string;

          /**
           * The same share across every other value combined, 0-100. This is what the value
           * is compared with.
           */
          restFailureRate: number | null;

          value: string;
        }
      }

      /**
       * A value your agent never spoke on significantly more often than the rest of the
       * run.
       */
      export interface NeverSpokeValue {
        /**
         * How likely a difference at least this large would be by chance alone, after
         * correcting across the values (Benjamini-Hochberg).
         */
        adjustedPValue: number;

        /**
         * Simulations run at this value.
         */
        attempted: number;

        /**
         * The arm's identity: the override signature its calls ran with, e.g.
         * `BACKGROUND_NOISE=DRIVING;BACKGROUND_NOISE_VOLUME=0.7`. Join on this rather than
         * on `value`: a sweep can run one value as several arms (Driving at 70% and at
         * 100%), and those share a value.
         */
        key: string;

        label: string;

        /**
         * Simulations run across every other value combined.
         */
        restAttempted: number;

        /**
         * Simulations your agent never spoke on across every other value combined.
         */
        restSilentAttempts: number;

        /**
         * Retries placed at this value because your agent never spoke.
         */
        retries: number;

        /**
         * Simulations at this value your agent never spoke on, retried or not.
         */
        silentAttempts: number;

        value: string;
      }

      /**
       * One value of the swept property.
       */
      export interface Value {
        /**
         * Simulations run at this value. Simulations that failed on the Roark platform are
         * left out, since they say nothing about your agent.
         */
        attempted: number;

        /**
         * Simulations that actually tested the property: not invalidated, and graded by at
         * least one check. Only these are used in the comparison.
         */
        counted: number;

        /**
         * Whether this is the baseline the plan named.
         */
        isBaseline: boolean;

        /**
         * The arm's identity: the override signature its calls ran with, e.g.
         * `BACKGROUND_NOISE=DRIVING;BACKGROUND_NOISE_VOLUME=0.7`. Join on this rather than
         * on `value`: a sweep can run one value as several arms (Driving at 70% and at
         * 100%), and those share a value.
         */
        key: string;

        /**
         * The value in words, with what else the arm pinned, e.g. `American` or
         * `Driving (70% noise)`.
         */
        label: string;

        /**
         * Of `attempted`, the retries of simulations your agent never spoke on. Zero
         * unless the plan retries silent simulations.
         */
        retries: number;

        /**
         * The mean of each check's pass rate at this value, 0-100, the same rule as the
         * run's `score`. Descriptive only: a lower score alone never makes a value worse.
         * Null when nothing counted.
         */
        score: number | null;

        /**
         * Of `attempted`, the simulations your agent never spoke on, whether or not a
         * retry followed. They are invalidated, so they are never in `counted`.
         */
        silentAttempts: number;

        /**
         * Whether this value had at least `minArmCalls` counted simulations. A value below
         * that is "insufficient data": it is reported with its numbers but never compared
         * or ranked, because a rate from one or two calls cannot be told apart from luck.
         */
        testable: boolean;

        /**
         * The stored value of the swept property, e.g. `US`.
         */
        value: string;
      }
    }

    /**
     * Pass/fail verdict for the run, judged against the success criteria pinned on the
     * run plan when the run started.
     */
    export interface Verdict {
      /**
       * Every check the run was judged on, with its rate and the minimum it had to
       * reach.
       *
       * Thresholds and authored yes/no metrics only. See `SimulationRunPlanJobCheck` for
       * why a provider reading is not one.
       */
      checks: Array<Verdict.Check>;

      /**
       * Every simulation of the run that counts: the most any check can have in scope.
       * Compare a check's `inScopeSims` against it to see how much of the run the check
       * covers.
       */
      countedSims: number;

      /**
       * Every criterion the run missed. Empty when it passed.
       */
      failures: Array<
        | Verdict.UnionMember0
        | Verdict.UnionMember1
        | Verdict.UnionMember2
        | Verdict.UnionMember3
        | Verdict.UnionMember4
      >;

      /**
       * Whether every check cleared its own `minPassRate` (and the run completed with
       * full coverage). Use this as the CI exit status.
       *
       * Never derived from `score`: a run can score 95 and still fail, or score 40 and
       * still pass.
       */
      passed: boolean;

      /**
       * The run's headline quality number, 0-100: the mean of each check's own pass
       * rate.
       *
       * Every check weighs the same, however many simulations it evaluated, which is the
       * same way `passed` treats them. It is the number the Roark dashboard shows for
       * this run.
       *
       * REPORTING ONLY, for dashboards and trend lines. Nothing is judged against it.
       * Null when nothing was evaluated.
       */
      score: number | null;
    }

    export namespace Verdict {
      /**
       * How one check did. Present for every check the run was judged on, passing or
       * not.
       *
       * A check is a metric that yields a pass/fail: a threshold
       * (`Silence Duration <= 2s`) or a yes/no metric you authored. Provider readings
       * such as `Comprehension Failure` are observations, not checks: their `true` is
       * whatever the underlying field happens to mean, so they carry no passing side and
       * never appear here. Put a threshold on one to judge it.
       */
      export interface Check {
        /**
         * The flows this check is attached to. It is evaluated only on simulations of
         * these flows, and the rest of the run is out of its scope. Null when the check is
         * run-wide: attached to the run plan, so every simulation is in scope.
         */
        customerFlows: Array<Check.CustomerFlow> | null;

        evaluatedSims: number;

        /**
         * Simulations the check applies to: every counted simulation for a run-wide check,
         * those of `customerFlows` otherwise. `evaluatedSims` can be lower: a check
         * returns no verdict on a simulation with nothing for it to grade, and that
         * simulation is left out of `passRate`.
         */
        inScopeSims: number;

        /**
         * Whether `minPassRate` is the 80% default (`true`) or a minimum this metric set
         * for itself.
         */
        inherited: boolean;

        metricDefinitionId: string;

        /**
         * THE BAR it was judged against: the share of the run's simulations it had to
         * pass.
         */
        minPassRate: number;

        /**
         * This check's own pass rate, 0-100: the share of sims it evaluated that passed
         * it. Null when it evaluated nothing.
         */
        passRate: number | null;

        /**
         * `passRate >= minPassRate`. True for a check that was not applicable to any call.
         */
        passed: boolean;

        passedSims: number;

        metricName?: string | null;

        /**
         * Present and `true` when every call the check graded was not applicable to it
         * (each value has `captureStatus: NOT_APPLICABLE`). It neither passes nor fails
         * the run, and `passRate` is null.
         */
        notApplicable?: boolean;
      }

      export namespace Check {
        /**
         * A flow one of the run's metrics is attached to.
         */
        export interface CustomerFlow {
          /**
           * The flow.
           */
          id: string;

          /**
           * The flow as the run ran it. Null when no simulation of the run ran the flow.
           */
          name: string | null;
        }
      }

      export interface UnionMember0 {
        /**
         * The status the run actually ended in.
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

        type: 'RUN_NOT_COMPLETED';
      }

      export interface UnionMember1 {
        evaluatedCalls: number;

        expectedCalls: number;

        type: 'INCOMPLETE_COVERAGE';
      }

      /**
       * Your agent never spoke on more than `maxShare` percent of the run. Those
       * simulations are left out of every check, so the run fails on them whatever the
       * checks say.
       */
      export interface UnionMember2 {
        /**
         * The largest share of simulations, 0-100, your agent may never speak on while the
         * run can pass.
         */
        maxShare: number;

        /**
         * Test cases your agent never spoke on, judged on each test case’s last attempt: a
         * silent simulation a retry later reached your agent on does not count here.
         * Neither does one nobody spoke on with an agent built on Roark that waits for the
         * caller to speak first.
         */
        neverSpokeCalls: number;

        /**
         * Every test case of the run whose last attempt reached your agent, except the
         * ones it was waiting for the caller on.
         */
        totalCalls: number;

        type: 'AGENT_NEVER_SPOKE';

        /**
         * The agent as the run tested it. Null when the simulations tested more than one
         * agent.
         */
        agentName?: string | null;

        /**
         * Of `neverSpokeCalls`, the test cases on which the simulated caller was waiting
         * for your agent to speak first, so nobody spoke.
         */
        bothWaitedCalls?: number;

        /**
         * Every simulation your agent never spoke on, including the ones a retry replaced.
         * Above `neverSpokeCalls` only when the plan retries invalidated simulations
         * (`maxInvalidatedRetries`).
         */
        silentAttempts?: number;
      }

      export interface UnionMember3 {
        metricDefinitionId: string;

        type: 'METRIC_NOT_EVALUATED';

        /**
         * The check’s name, for rendering the failure.
         */
        metricName?: string | null;
      }

      export interface UnionMember4 {
        /**
         * Whether the missed minimum was the 80% default (`true`) or this metric's own.
         */
        inherited: boolean;

        metricDefinitionId: string;

        minPassRate: number;

        passRate: number;

        type: 'METRIC_BELOW_MIN_PASS_RATE';

        /**
         * The check’s name, for rendering the failure.
         */
        metricName?: string | null;
      }
    }
  }
}

export interface SimulationRunPlanJobGetCostResponse {
  data: SimulationRunPlanJobGetCostResponse.Data;
}

export namespace SimulationRunPlanJobGetCostResponse {
  export interface Data {
    /**
     * Spend by cost type. Sums to totalUsdMicros.
     */
    breakdown: Array<Data.Breakdown>;

    /**
     * Spend per simulated call in the run.
     */
    calls: Array<Data.Call>;

    currency: 'usd';

    jobId: string;

    totalUsd: number;

    /**
     * Total billable spend for the run, in micro-dollars.
     */
    totalUsdMicros: number;
  }

  export namespace Data {
    export interface Breakdown {
      /**
       * The same figure in US dollars.
       */
      amountUsd: number;

      /**
       * Billable spend for this type, in micro-dollars.
       */
      amountUsdMicros: number;

      /**
       * Units billed (see the line items for the unit).
       */
      quantity: number;

      /**
       * The cost source, e.g. SIM_PLATFORM_FEE, SIM_LLM, BUILD_PLATFORM_FEE, METRIC.
       */
      source:
        | 'SIM_PLATFORM_FEE'
        | 'SIM_TTS'
        | 'SIM_STT'
        | 'SIM_LLM'
        | 'SIM_TELEPHONY'
        | 'METRIC'
        | 'TRANSCRIPTION'
        | 'INTERNAL_LLM'
        | 'INTERNAL_STT'
        | 'PHONE_NUMBER'
        | 'AI_AGENT'
        | 'MODEL_MIGRATION'
        | 'HOSTED_AGENT_LLM'
        | 'HOSTED_AGENT_TTS'
        | 'HOSTED_AGENT_STT'
        | 'HOSTED_AGENT_TELEPHONY'
        | 'BUILD_PLATFORM_FEE'
        | 'BUILD_LLM'
        | 'BUILD_TTS'
        | 'BUILD_STT'
        | 'BUILD_TELEPHONY';

      /**
       * SIMULATION or POST_CALL.
       */
      surface: 'SIMULATION' | 'POST_CALL';
    }

    export interface Call {
      amountUsd: number;

      amountUsdMicros: number;

      breakdown: Array<Call.Breakdown>;

      /**
       * The call (voice runs) or chat (chat runs) the spend is attributed to. Null for
       * costs incurred before the conversation existed; use simulationJobId to join
       * those.
       */
      conversationId: string | null;

      simulationJobId: string | null;
    }

    export namespace Call {
      export interface Breakdown {
        /**
         * The same figure in US dollars.
         */
        amountUsd: number;

        /**
         * Billable spend for this type, in micro-dollars.
         */
        amountUsdMicros: number;

        /**
         * Units billed (see the line items for the unit).
         */
        quantity: number;

        /**
         * The cost source, e.g. SIM_PLATFORM_FEE, SIM_LLM, BUILD_PLATFORM_FEE, METRIC.
         */
        source:
          | 'SIM_PLATFORM_FEE'
          | 'SIM_TTS'
          | 'SIM_STT'
          | 'SIM_LLM'
          | 'SIM_TELEPHONY'
          | 'METRIC'
          | 'TRANSCRIPTION'
          | 'INTERNAL_LLM'
          | 'INTERNAL_STT'
          | 'PHONE_NUMBER'
          | 'AI_AGENT'
          | 'MODEL_MIGRATION'
          | 'HOSTED_AGENT_LLM'
          | 'HOSTED_AGENT_TTS'
          | 'HOSTED_AGENT_STT'
          | 'HOSTED_AGENT_TELEPHONY'
          | 'BUILD_PLATFORM_FEE'
          | 'BUILD_LLM'
          | 'BUILD_TTS'
          | 'BUILD_STT'
          | 'BUILD_TELEPHONY';

        /**
         * SIMULATION or POST_CALL.
         */
        surface: 'SIMULATION' | 'POST_CALL';
      }
    }
  }
}

export interface SimulationRunPlanJobGetRescoreResponse {
  data: SimulationRunPlanJobGetRescoreResponse.Data;
}

export namespace SimulationRunPlanJobGetRescoreResponse {
  export interface Data {
    /**
     * When the grading finished. Null while it runs.
     */
    completedAt: string | null;

    /**
     * When the re-score was requested
     */
    createdAt: string;

    /**
     * When the run's debrief was queued for a rewrite after this re-score. Null until
     * then, and for a run without a debrief.
     */
    debriefRequestedAt: string | null;

    /**
     * Why the re-score failed to start, when it did
     */
    errorMessage: string | null;

    /**
     * The simulation run plan job that was re-scored
     */
    jobId: string;

    /**
     * The metrics this re-score grades, one per metric and scope: the run plan's
     * metrics when it was requested. They become the run's metric set.
     */
    metrics: Array<Data.Metric>;

    /**
     * Re-score ID
     */
    rescoreId: string;

    /**
     * Conversations whose grading has finished
     */
    scoredConversations: number;

    /**
     * RUNNING while the calls are graded again, then COMPLETED. FAILED when the
     * re-score could not start or its grading failed.
     */
    status: 'RUNNING' | 'COMPLETED' | 'FAILED';

    /**
     * Conversations this re-score grades
     */
    totalConversations: number;
  }

  export namespace Data {
    export interface Metric {
      /**
       * The flow whose simulations it grades. Null when it grades every simulation of
       * the run.
       */
      customerFlowId: string | null;

      /**
       * The flow's title. Null for a run-wide metric.
       */
      customerFlowName: string | null;

      /**
       * The metric graded
       */
      metricDefinitionId: string;
    }
  }
}

export interface SimulationRunPlanJobGetResultsResponse {
  /**
   * Everything the run report shows, in one response.
   */
  data: SimulationRunPlanJobGetResultsResponse.Data;
}

export namespace SimulationRunPlanJobGetResultsResponse {
  /**
   * Everything the run report shows, in one response.
   */
  export interface Data {
    /**
     * The run’s simulations against its test cases. Differs from a plain job count
     * only when the run retried invalidated simulations.
     */
    attemptSummary: Data.AttemptSummary;

    breakdowns: Data.Breakdowns;

    calls: Array<Data.Call>;

    /**
     * Null when there is no earlier run of the plan to compare against.
     */
    comparison: Data.Comparison | null;

    /**
     * The run’s written debrief: executive summary, failure themes and
     * recommendations. Generated automatically when a run with graded calls settles.
     */
    debrief: Data.Debrief | null;

    /**
     * One entry per customer going through a flow sequence in this run, with how each
     * check went over its steps. Empty for a run without sequences.
     */
    flowSequenceRuns: Array<Data.FlowSequenceRun>;

    /**
     * The run's flow sequence runs by status. `stopped` above zero means steps were
     * skipped, which the `verdict` reports only when the plan has checks.
     */
    flowSequenceSummary: Data.FlowSequenceSummary;

    /**
     * Checks first, then other metrics.
     */
    metrics: Array<Data.Metric>;

    run: Data.Run;

    summary: Data.Summary;

    /**
     * For a run that swept a property (accent, background noise, speech pace and so
     * on): which check failures the property caused.
     *
     * Each value is compared with every other value combined using a one-sided Fisher
     * exact test, and every comparison in the run is corrected together with
     * Benjamini-Hochberg. A value is only called worse when the difference is
     * statistically significant, so a value that happened to fail a few more
     * simulations by chance is not reported as a problem. Invalidated simulations and
     * simulations that failed on the Roark platform are left out.
     */
    sweepAttribution: Data.SweepAttribution | null;

    /**
     * Pass/fail verdict for the run, judged against the success criteria pinned on the
     * run plan when the run started.
     */
    verdict: Data.Verdict | null;
  }

  export namespace Data {
    /**
     * The run’s simulations against its test cases. Differs from a plain job count
     * only when the run retried invalidated simulations.
     */
    export interface AttemptSummary {
      /**
       * Every simulation placed, retries included. Each is a separate, billed call.
       */
      attemptCount: number;

      /**
       * Simulations placed as a retry of an earlier attempt that was invalidated.
       */
      retryCount: number;

      /**
       * Simulations your agent never spoke on, including the ones a retry replaced.
       * Leaves out the ones nobody spoke on with an agent built on Roark that waits for
       * the caller to speak first.
       */
      silentAttemptCount: number;

      /**
       * Test cases whose final attempt your agent still never spoke on. This is what the
       * `AGENT_NEVER_SPOKE` verdict failure counts.
       */
      stillSilentTestCaseCount: number;

      /**
       * Test cases in the run. Each one has a single final attempt that its result is
       * read from.
       */
      testCaseCount: number;
    }

    export interface Breakdowns {
      byAgent: Array<Breakdowns.ByAgent>;

      byPersona: Array<Breakdowns.ByPersona>;
    }

    export namespace Breakdowns {
      export interface ByAgent {
        /**
         * 0-100. Null when nothing was evaluated.
         */
        callPassRate: number | null;

        /**
         * Counted simulations in the group.
         */
        calls: number;

        evaluatedCalls: number;

        /**
         * The agent or persona ID.
         */
        key: string;

        label: string;

        passedCalls: number;

        /**
         * The group’s own score. 0-100. Null when nothing was evaluated.
         */
        score: number | null;
      }

      export interface ByPersona {
        /**
         * 0-100. Null when nothing was evaluated.
         */
        callPassRate: number | null;

        /**
         * Counted simulations in the group.
         */
        calls: number;

        evaluatedCalls: number;

        /**
         * The agent or persona ID.
         */
        key: string;

        label: string;

        passedCalls: number;

        /**
         * The group’s own score. 0-100. Null when nothing was evaluated.
         */
        score: number | null;
      }
    }

    export interface Call {
      agentName: string | null;

      attemptNumber: number;

      /**
       * Use with GET /v1/call/{callId} for the transcript, recording and every metric
       * value.
       */
      callId: string | null;

      checks: Array<Call.Check>;

      /**
       * False for an invalidated simulation: listed, never scored.
       */
      counted: boolean;

      durationMs: number | null;

      /**
       * Passed every check that graded it. Null when no check graded it, or it does not
       * count.
       */
      passed: boolean | null;

      personaName: string | null;

      retryOfSimulationJobId: string | null;

      simulationJobId: string;

      /**
       * QUEUED, CONNECTING, IN_CALL and PROCESSING while the simulation runs. Once
       * settled: COMPLETED, TIMED_OUT (ran to the maximum duration, still graded), ERROR
       * (failed on the agent’s side), NOT_RUN (failed on Roark’s side, or was refused,
       * before producing a result), CANCELLED, or INVALIDATED (ran, but was invalidated,
       * so its result does not count).
       */
      status:
        | 'QUEUED'
        | 'CONNECTING'
        | 'IN_CALL'
        | 'PROCESSING'
        | 'COMPLETED'
        | 'ERROR'
        | 'TIMED_OUT'
        | 'CANCELLED'
        | 'INVALIDATED'
        | 'NOT_RUN';

      /**
       * Call-level values of the run’s other metrics. Empty without the `metric:read`
       * permission. Per-turn values are on GET /v1/call/{callId}/metrics.
       */
      values: Array<Call.Value>;
    }

    export namespace Call {
      export interface Check {
        metricDefinitionId: string;

        metricName: string;

        passed: boolean;
      }

      export interface Value {
        metricDefinitionId: string;

        metricName: string;

        outputType: 'COUNT' | 'NUMERIC' | 'BOOLEAN' | 'SCALE' | 'TEXT' | 'CLASSIFICATION' | 'OFFSET';

        participantRole: 'AGENT' | 'CUSTOMER' | 'SIMULATED_CUSTOMER' | 'BACKGROUND_SPEAKER' | null;

        reasoning: string | null;

        value: number | boolean | string | null;
      }
    }

    /**
     * Null when there is no earlier run of the plan to compare against.
     */
    export interface Comparison {
      baselineCallPassRate: number | null;

      baselineRun: Comparison.BaselineRun;

      baselineScore: number | null;

      /**
       * REQUESTED when `compareToJobId` picked the baseline, PREVIOUS_RUN otherwise.
       */
      baselineSource: 'PREVIOUS_RUN' | 'REQUESTED';

      callPassRateDelta: number | null;

      /**
       * Every check either run was graded on. A side that did not grade it reads null.
       */
      checks: Array<Comparison.Check>;

      currentCallPassRate: number | null;

      currentScore: number | null;

      /**
       * Current minus baseline, in points.
       */
      scoreDelta: number | null;
    }

    export namespace Comparison {
      export interface BaselineRun {
        endedAt: string | null;

        runNumber: number | null;

        simulationRunPlanJobId: string;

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

      export interface Check {
        baselinePassRate: number | null;

        currentPassRate: number | null;

        delta: number | null;

        metricDefinitionId: string;

        metricName: string;
      }
    }

    /**
     * The run’s written debrief: executive summary, failure themes and
     * recommendations. Generated automatically when a run with graded calls settles.
     */
    export interface Debrief {
      completedAt: string | null;

      createdAt: string;

      debriefId: string;

      errorMessage: string | null;

      /**
       * Present once READY.
       */
      report: Debrief.Report | null;

      /**
       * PENDING and GENERATING while it is written (usually a few minutes), then READY
       * or FAILED.
       */
      status: 'PENDING' | 'GENERATING' | 'READY' | 'FAILED';
    }

    export namespace Debrief {
      /**
       * Present once READY.
       */
      export interface Report {
        /**
         * Themes whose issue was already acknowledged, or marked as not an issue, when the
         * report was written. Kept out of `themes`: the report does not raise them again.
         */
        acknowledgedThemes: Array<Report.AcknowledgedTheme>;

        executiveSummary: Report.ExecutiveSummary;

        generatedAt: string;

        keyFindings: Array<Report.KeyFinding>;

        /**
         * Behaviour the blindspot review saw that may be intended. Each is a question for
         * the agent owner, with the calls it was seen on.
         */
        questions: Array<Report.Question>;

        recommendations: Array<Report.Recommendation>;

        /**
         * Failure themes, clustered across the run’s failing calls.
         */
        themes: Array<Report.Theme>;

        /**
         * The checks against the previous run, as of generation.
         */
        trend: Report.Trend | null;

        verdict: 'PASSED' | 'THRESHOLD_FAILED';

        /**
         * One-paragraph verdict, e.g. "Not ready to promote. ..."
         */
        verdictSummary: string;

        wentWell: Array<Report.WentWell>;
      }

      export namespace Report {
        export interface AcknowledgedTheme {
          affectedCallCount: number;

          analysis: string;

          callIds: Array<string>;

          checkNames: Array<string>;

          impact: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | null;

          /**
           * The project issue the theme was recorded on, with the issue's status now. Null
           * on reports written before themes were recorded as issues, and on a theme that
           * was set aside.
           */
          issue: AcknowledgedTheme.Issue | null;

          lifecycle: 'NEW' | 'PERSISTENT' | 'IMPROVING' | 'FIXED' | null;

          /**
           * On a REVIEW theme: the measured metrics that judge this behaviour and did not
           * flag these calls. Empty when none covers it.
           */
          missedByMetrics: Array<string>;

          prevalence: 'WIDESPREAD' | 'RECURRING' | 'ISOLATED' | null;

          rootCauseChannel:
            | 'PROMPT'
            | 'VOICE_CONFIG'
            | 'STT'
            | 'SPEECH_MODEL'
            | 'LLM_MODEL'
            | 'INFRA'
            | 'EXTERNAL'
            | null;

          severity: 'HIGH' | 'MEDIUM' | 'LOW';

          slug: string;

          /**
           * CHECK when a check on the run failed. REVIEW when the blindspot review found it
           * and no measured metric did.
           */
          source: 'CHECK' | 'REVIEW';

          /**
           * On a REVIEW theme: a metric that would measure this on later runs. Null when
           * none is suggested, and for a short while after the report is ready, while
           * suggestions are worked out.
           */
          suggestedMetric: AcknowledgedTheme.SuggestedMetric | null;

          title: string;

          totalCallCount: number;
        }

        export namespace AcknowledgedTheme {
          /**
           * The project issue the theme was recorded on, with the issue's status now. Null
           * on reports written before themes were recorded as issues, and on a theme that
           * was set aside.
           */
          export interface Issue {
            id: string;

            /**
             * Lifecycle state
             */
            status: 'OPEN' | 'ACKED' | 'RESOLVED';
          }

          /**
           * On a REVIEW theme: a metric that would measure this on later runs. Null when
           * none is suggested, and for a short while after the report is ready, while
           * suggestions are worked out.
           */
          export interface SuggestedMetric {
            /**
             * What the metric measures. For CREATE_METRIC this is the rule the agent is held
             * to: use it as the instructions of a new custom metric.
             */
            description: string;

            /**
             * ADD_METRIC: a metric the project already has measures this and was not on the
             * run. CREATE_METRIC: a yes/no metric drafted for it.
             */
            kind: 'ADD_METRIC' | 'CREATE_METRIC';

            /**
             * The metric to add to the run plan: the existing one for ADD_METRIC, and the
             * created one once a CREATE_METRIC suggestion is APPLIED. Null for a drafted
             * metric that has not been created.
             */
            metricDefinitionId: string | null;

            /**
             * The suggested share of calls that must pass, 0 to 100. Null when the metric is
             * measured without counting towards the result.
             */
            minPassRate: number | null;

            name: string;

            /**
             * PROPOSED until it is added to the run plan, then APPLIED.
             */
            status: 'PROPOSED' | 'APPLIED' | 'DISMISSED';

            /**
             * For CREATE_METRIC: how the drafted metric did on this run's calls. It was tried
             * on the calls the theme rests on and on other calls of the run.
             */
            trial: SuggestedMetric.Trial | null;
          }

          export namespace SuggestedMetric {
            /**
             * For CREATE_METRIC: how the drafted metric did on this run's calls. It was tried
             * on the calls the theme rests on and on other calls of the run.
             */
            export interface Trial {
              findingCallsFailed: number;

              findingCallsTried: number;

              otherCallsFailed: number;

              otherCallsTried: number;
            }
          }
        }

        export interface ExecutiveSummary {
          paragraphs: Array<string>;

          sections: Array<ExecutiveSummary.Section>;
        }

        export namespace ExecutiveSummary {
          export interface Section {
            body: string;

            heading: string | null;

            /**
             * Ids of the checks this text names. Empty when it names none, and on reports
             * generated before references were recorded.
             */
            metricDefinitionIds: Array<string>;

            /**
             * Slugs of the failure themes this text is about. Each matches a `slug` in
             * `themes`, which lists the calls. Empty when it is about none, and on reports
             * generated before references were recorded.
             */
            themeSlugs: Array<string>;
          }
        }

        export interface KeyFinding {
          body: string;

          /**
           * The calls the finding is about.
           */
          callIds: Array<string>;

          /**
           * Ids of the checks this text names. Empty when it names none, and on reports
           * generated before references were recorded.
           */
          metricDefinitionIds: Array<string>;

          /**
           * Slugs of the failure themes this text is about. Each matches a `slug` in
           * `themes`, which lists the calls. Empty when it is about none, and on reports
           * generated before references were recorded.
           */
          themeSlugs: Array<string>;

          title: string;
        }

        export interface Question {
          affectedCallCount: number;

          analysis: string;

          callIds: Array<string>;

          impact: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

          question: string;

          slug: string;

          title: string;

          totalCallCount: number;
        }

        export interface Recommendation {
          body: string;

          channel:
            | 'PROMPT'
            | 'VOICE_CONFIG'
            | 'STT'
            | 'SPEECH_MODEL'
            | 'LLM_MODEL'
            | 'INFRA'
            | 'EXTERNAL'
            | null;

          /**
           * For a prompt fix: the text to replace.
           */
          currentText: string | null;

          order: number;

          severity: 'HIGH' | 'MEDIUM' | 'LOW' | null;

          /**
           * For a prompt fix: the replacement.
           */
          suggestedText: string | null;

          themeSlugs: Array<string>;

          title: string;
        }

        export interface Theme {
          affectedCallCount: number;

          analysis: string;

          callIds: Array<string>;

          checkNames: Array<string>;

          impact: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | null;

          /**
           * The project issue the theme was recorded on, with the issue's status now. Null
           * on reports written before themes were recorded as issues, and on a theme that
           * was set aside.
           */
          issue: Theme.Issue | null;

          lifecycle: 'NEW' | 'PERSISTENT' | 'IMPROVING' | 'FIXED' | null;

          /**
           * On a REVIEW theme: the measured metrics that judge this behaviour and did not
           * flag these calls. Empty when none covers it.
           */
          missedByMetrics: Array<string>;

          prevalence: 'WIDESPREAD' | 'RECURRING' | 'ISOLATED' | null;

          rootCauseChannel:
            | 'PROMPT'
            | 'VOICE_CONFIG'
            | 'STT'
            | 'SPEECH_MODEL'
            | 'LLM_MODEL'
            | 'INFRA'
            | 'EXTERNAL'
            | null;

          severity: 'HIGH' | 'MEDIUM' | 'LOW';

          slug: string;

          /**
           * CHECK when a check on the run failed. REVIEW when the blindspot review found it
           * and no measured metric did.
           */
          source: 'CHECK' | 'REVIEW';

          /**
           * On a REVIEW theme: a metric that would measure this on later runs. Null when
           * none is suggested, and for a short while after the report is ready, while
           * suggestions are worked out.
           */
          suggestedMetric: Theme.SuggestedMetric | null;

          title: string;

          totalCallCount: number;
        }

        export namespace Theme {
          /**
           * The project issue the theme was recorded on, with the issue's status now. Null
           * on reports written before themes were recorded as issues, and on a theme that
           * was set aside.
           */
          export interface Issue {
            id: string;

            /**
             * Lifecycle state
             */
            status: 'OPEN' | 'ACKED' | 'RESOLVED';
          }

          /**
           * On a REVIEW theme: a metric that would measure this on later runs. Null when
           * none is suggested, and for a short while after the report is ready, while
           * suggestions are worked out.
           */
          export interface SuggestedMetric {
            /**
             * What the metric measures. For CREATE_METRIC this is the rule the agent is held
             * to: use it as the instructions of a new custom metric.
             */
            description: string;

            /**
             * ADD_METRIC: a metric the project already has measures this and was not on the
             * run. CREATE_METRIC: a yes/no metric drafted for it.
             */
            kind: 'ADD_METRIC' | 'CREATE_METRIC';

            /**
             * The metric to add to the run plan: the existing one for ADD_METRIC, and the
             * created one once a CREATE_METRIC suggestion is APPLIED. Null for a drafted
             * metric that has not been created.
             */
            metricDefinitionId: string | null;

            /**
             * The suggested share of calls that must pass, 0 to 100. Null when the metric is
             * measured without counting towards the result.
             */
            minPassRate: number | null;

            name: string;

            /**
             * PROPOSED until it is added to the run plan, then APPLIED.
             */
            status: 'PROPOSED' | 'APPLIED' | 'DISMISSED';

            /**
             * For CREATE_METRIC: how the drafted metric did on this run's calls. It was tried
             * on the calls the theme rests on and on other calls of the run.
             */
            trial: SuggestedMetric.Trial | null;
          }

          export namespace SuggestedMetric {
            /**
             * For CREATE_METRIC: how the drafted metric did on this run's calls. It was tried
             * on the calls the theme rests on and on other calls of the run.
             */
            export interface Trial {
              findingCallsFailed: number;

              findingCallsTried: number;

              otherCallsFailed: number;

              otherCallsTried: number;
            }
          }
        }

        /**
         * The checks against the previous run, as of generation.
         */
        export interface Trend {
          baselineRunNumber: number | null;

          baselineRunPlanJobId: string;

          rows: Array<Trend.Row>;
        }

        export namespace Trend {
          export interface Row {
            checkName: string;

            currentPassRate: number | null;

            lifecycle: 'NEW' | 'PERSISTENT' | 'IMPROVING' | 'FIXED' | null;

            previousPassRate: number | null;
          }
        }

        export interface WentWell {
          body: string;

          /**
           * The calls the finding is about.
           */
          callIds: Array<string>;

          /**
           * Ids of the checks this text names. Empty when it names none, and on reports
           * generated before references were recorded.
           */
          metricDefinitionIds: Array<string>;

          /**
           * Slugs of the failure themes this text is about. Each matches a `slug` in
           * `themes`, which lists the calls. Empty when it is about none, and on reports
           * generated before references were recorded.
           */
          themeSlugs: Array<string>;

          title: string;
        }
      }
    }

    /**
     * One customer going through one flow sequence, with how each check went over its
     * steps.
     */
    export interface FlowSequenceRun {
      id: string;

      /**
       * Every check of the run, over this sequence run's steps: each step read off its
       * latest attempt, a step that does not count left out.
       */
      checks: Array<FlowSequenceRun.Check>;

      /**
       * Who went through it. All null for a sequence with no customers listed.
       */
      customer: FlowSequenceRun.Customer;

      endedAt: string | null;

      /**
       * The plan's sequence this run came from.
       */
      flowSequenceId: string;

      /**
       * This customer's run of the sequence, from 1.
       */
      iteration: number;

      name: string;

      /**
       * While running: the earliest the next step dials (the previous call end plus the
       * wait).
       */
      nextStepNotBefore: string | null;

      /**
       * When its first step started. Null while pending.
       */
      startedAt: string | null;

      /**
       * `PENDING` until its first step dials, `RUNNING`, `COMPLETED` when every step
       * ran, `STOPPED` when a step did not complete and the rest were skipped,
       * `CANCELLED` with the run.
       */
      status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'STOPPED' | 'CANCELLED';

      /**
       * Steps in the sequence, skipped ones included.
       */
      stepCount: number;

      steps: Array<FlowSequenceRun.Step>;

      stopReason: string | null;

      /**
       * The step that did not complete, from 1.
       */
      stoppedAtStep: number | null;
    }

    export namespace FlowSequenceRun {
      /**
       * How one check of the run went over one sequence run.
       */
      export interface Check {
        /**
         * The steps the check graded and failed, from 1.
         */
        failedSteps: Array<number>;

        metricDefinitionId: string;

        /**
         * The check’s slug.
         */
        metricId: string;

        name: string;

        /**
         * True when every step the check graded passed it, false when any failed. Null
         * when it graded no step, e.g. Memory Accuracy, which does not grade a first step.
         */
        passed: boolean | null;
      }

      /**
       * Who went through it. All null for a sequence with no customers listed.
       */
      export interface Customer {
        label: string | null;

        personaId: string | null;

        /**
         * The customer's place in the sequence's customer list, from 1. Tells apart two
         * customers with the same persona.
         */
        position: number | null;
      }

      export interface Step {
        /**
         * `WAITING` for its turn, `IN_PROGRESS`, `COMPLETED` when its conversation
         * happened (whatever its checks scored), `DID_NOT_COMPLETE` (no answer, busy, the
         * agent never spoke, the maximum duration, an invalidation, a timeout or a
         * cancel), `SKIPPED` after an earlier step did not complete under `STOP`.
         */
        outcome: 'WAITING' | 'IN_PROGRESS' | 'COMPLETED' | 'DID_NOT_COMPLETE' | 'SKIPPED';

        /**
         * The step's latest attempt.
         */
        simulationJobId: string;

        /**
         * Position in the sequence, from 1.
         */
        step: number;
      }
    }

    /**
     * The run's flow sequence runs by status. `stopped` above zero means steps were
     * skipped, which the `verdict` reports only when the plan has checks.
     */
    export interface FlowSequenceSummary {
      cancelled: number;

      /**
       * Sequence runs whose every step ran.
       */
      completed: number;

      pending: number;

      running: number;

      /**
       * Steps skipped because an earlier step did not complete.
       */
      skippedSteps: number;

      /**
       * Sequence runs that stopped because a step did not complete. Not zero means part
       * of the run was skipped, whether or not the plan has checks.
       */
      stopped: number;

      /**
       * Sequence runs: one per customer, iteration and agent endpoint.
       */
      total: number;
    }

    export interface Metric {
      /**
       * The check’s tally. Null for a metric that is not a check.
       */
      check: Metric.Check | null;

      /**
       * The flows the metric is attached to: it is collected only on simulations of
       * these flows. Null when it is run-wide, collected on every simulation.
       */
      customerFlows: Array<Metric.CustomerFlow> | null;

      /**
       * How many values took each reading, for BOOLEAN, SCALE and CLASSIFICATION
       * metrics. Null without the `metric:read` permission.
       */
      distribution: Array<Metric.Distribution> | null;

      /**
       * Counted simulations with at least one value.
       */
      evaluatedCalls: number;

      /**
       * Counted simulations the metric applies to: all of them for a run-wide metric,
       * those of `customerFlows` otherwise.
       */
      inScopeCalls: number;

      /**
       * A threshold: one of the checks the run is judged on.
       */
      isCheck: boolean;

      metricDefinitionId: string;

      /**
       * The metric’s slug.
       */
      metricId: string;

      name: string;

      /**
       * For NUMERIC, SCALE, COUNT and OFFSET metrics. Null when nothing was captured, or
       * without the `metric:read` permission.
       */
      numeric: Metric.Numeric | null;

      outputType: 'COUNT' | 'NUMERIC' | 'BOOLEAN' | 'SCALE' | 'TEXT' | 'CLASSIFICATION' | 'OFFSET';

      /**
       * Values across those simulations. A per-turn metric has several per call.
       */
      sampleSize: number;

      /**
       * Unit of `numeric`, e.g. `ms`.
       */
      unitSymbol: string | null;
    }

    export namespace Metric {
      /**
       * The check’s tally. Null for a metric that is not a check.
       */
      export interface Check {
        evaluatedCalls: number;

        failedCalls: number;

        /**
         * 0-100. Null when nothing was evaluated.
         */
        passRate: number | null;

        passedCalls: number;
      }

      /**
       * A flow one of the run's metrics is attached to.
       */
      export interface CustomerFlow {
        /**
         * The flow.
         */
        id: string;

        /**
         * The flow as the run ran it. Null when no simulation of the run ran the flow.
         */
        name: string | null;
      }

      export interface Distribution {
        count: number;

        value: string;
      }

      /**
       * For NUMERIC, SCALE, COUNT and OFFSET metrics. Null when nothing was captured, or
       * without the `metric:read` permission.
       */
      export interface Numeric {
        average: number;

        max: number;

        median: number;

        min: number;

        p95: number;
      }
    }

    export interface Run {
      createdAt: string;

      /**
       * Wall-clock run time. Null until the run ends.
       */
      durationMs: number | null;

      endedAt: string | null;

      /**
       * Per-project run number, shown as SR-42 in the app.
       */
      runNumber: number | null;

      simulationRunPlanId: string;

      simulationRunPlanJobId: string;

      /**
       * The run plan’s name. Null when the plan has since been deleted.
       */
      simulationRunPlanName: string | null;

      startedAt: string | null;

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

      triggeredBy: 'SCHEDULED' | 'USER_TRIGGERED_FROM_UI' | 'RE_RUN' | 'TRIGGERED_FROM_API' | 'SYSTEM';
    }

    export interface Summary {
      /**
       * passedCalls / evaluatedCalls, 0-100. Null when nothing was evaluated.
       */
      callPassRate: number | null;

      /**
       * Every (check, simulation) verdict pooled. 0-100. Null when nothing was
       * evaluated.
       */
      checkPassRate: number | null;

      /**
       * Counted simulations that connected and produced a conversation.
       */
      completedCalls: number;

      /**
       * Simulations whose results count: all but the invalidated ones.
       */
      countedCalls: number;

      /**
       * Counted simulations at least one check graded.
       */
      evaluatedCalls: number;

      /**
       * Evaluated simulations that failed at least one check.
       */
      failedCalls: number;

      /**
       * Evaluated simulations that passed every check.
       */
      passedCalls: number;

      /**
       * The run’s score: the mean of each check’s pass rate, the same number as
       * `verdict.score`. 0-100. Null when nothing was evaluated.
       */
      score: number | null;

      /**
       * Every simulation of the run, retries included.
       */
      totalCalls: number;
    }

    /**
     * For a run that swept a property (accent, background noise, speech pace and so
     * on): which check failures the property caused.
     *
     * Each value is compared with every other value combined using a one-sided Fisher
     * exact test, and every comparison in the run is corrected together with
     * Benjamini-Hochberg. A value is only called worse when the difference is
     * statistically significant, so a value that happened to fail a few more
     * simulations by chance is not reported as a problem. Invalidated simulations and
     * simulations that failed on the Roark platform are left out.
     */
    export interface SweepAttribution {
      /**
       * Plain sentences on what this run could not see, ready to show to a reader.
       */
      caveats: Array<string>;

      /**
       * Every check the run was graded on: `PROPERTY_ATTRIBUTABLE` first, then
       * `FOUND_UNATTRIBUTED`, then `WITHIN_NOISE`.
       */
      checks: Array<SweepAttribution.Check>;

      /**
       * The Benjamini-Hochberg false discovery rate the comparisons are held to.
       */
      falseDiscoveryRate: number;

      /**
       * The overall failure rate, 0-100, at which a check with no standout value is
       * reported as `FOUND_UNATTRIBUTED`.
       */
      foundUnattributedFailureRate: number;

      /**
       * Counted simulations a value needs before it is compared.
       */
      minArmCalls: number;

      /**
       * Roughly how many percentage points more often a value would need to fail than
       * the rest of the run to be flagged at this sample size. Optimistic: it uses
       * simulation counts rather than the verdicts on each check and ignores the
       * correction, so checks graded on fewer simulations need larger gaps. Large when
       * few simulations ran per value: finding no significant difference then means the
       * run could not see one, not that none exists.
       */
      minimumDetectableGap: number | null;

      /**
       * The values your agent never spoke on significantly more often than the rest of
       * the run, most significant first, tested the same way as `worseValues`. Empty on
       * a run with no silent simulations.
       */
      neverSpokeValues: Array<SweepAttribution.NeverSpokeValue>;

      /**
       * How many values had enough counted simulations to be compared.
       */
      testableValueCount: number;

      /**
       * How many value and check pairs were actually tested. A value can have enough
       * simulations and still go untested (no other value graded that check, or too few
       * verdicts on it). When this is 0 no comparison ran, so an empty `worseValues`
       * everywhere means nothing was tested, not that no value did worse.
       */
      testedComparisonCount: number;

      /**
       * Every value of the swept property, baseline first.
       */
      values: Array<SweepAttribution.Value>;
    }

    export namespace SweepAttribution {
      /**
       * How one check's failures relate to the swept property.
       */
      export interface Check {
        /**
         * How this check relates to the swept property:
         *
         * - `PROPERTY_ATTRIBUTABLE`: at least one value failed it significantly more often
         *   than every other value combined. `worseValues` names them. This is the only
         *   case in which a value is called worse.
         * - `FOUND_UNATTRIBUTED`: no value stands out, but the check failed on at least
         *   `foundUnattributedFailureRate`% of counted simulations overall. A real issue
         *   with the agent on which no value stood out, so the run cannot tie it to the
         *   property. It does not show the property had no effect: a small run may be
         *   unable to see one.
         * - `WITHIN_NOISE`: neither. Any differences between values are within what chance
         *   produces.
         */
        attribution: 'PROPERTY_ATTRIBUTABLE' | 'FOUND_UNATTRIBUTED' | 'WITHIN_NOISE';

        evaluated: number;

        failed: number;

        /**
         * Share of counted simulations across every value that failed the check, 0-100.
         */
        failureRate: number | null;

        metricDefinitionId: string;

        metricName: string;

        /**
         * The values significantly worse than the rest, most significant first. Empty
         * unless `attribution` is `PROPERTY_ATTRIBUTABLE`.
         */
        worseValues: Array<Check.WorseValue>;
      }

      export namespace Check {
        /**
         * A value that failed a check significantly more often than the rest of the run.
         */
        export interface WorseValue {
          /**
           * How likely a difference at least this large would be by chance alone, after
           * correcting for every comparison in the run (Benjamini-Hochberg). The value is
           * called worse only when this is at most `falseDiscoveryRate`.
           */
          adjustedPValue: number;

          evaluated: number;

          failed: number;

          /**
           * Share of the counted simulations at this value that failed the check, 0-100.
           */
          failureRate: number | null;

          /**
           * The arm's identity: the override signature its calls ran with, e.g.
           * `BACKGROUND_NOISE=DRIVING;BACKGROUND_NOISE_VOLUME=0.7`. Join on this rather than
           * on `value`: a sweep can run one value as several arms (Driving at 70% and at
           * 100%), and those share a value.
           */
          key: string;

          label: string;

          /**
           * The same share across every other value combined, 0-100. This is what the value
           * is compared with.
           */
          restFailureRate: number | null;

          value: string;
        }
      }

      /**
       * A value your agent never spoke on significantly more often than the rest of the
       * run.
       */
      export interface NeverSpokeValue {
        /**
         * How likely a difference at least this large would be by chance alone, after
         * correcting across the values (Benjamini-Hochberg).
         */
        adjustedPValue: number;

        /**
         * Simulations run at this value.
         */
        attempted: number;

        /**
         * The arm's identity: the override signature its calls ran with, e.g.
         * `BACKGROUND_NOISE=DRIVING;BACKGROUND_NOISE_VOLUME=0.7`. Join on this rather than
         * on `value`: a sweep can run one value as several arms (Driving at 70% and at
         * 100%), and those share a value.
         */
        key: string;

        label: string;

        /**
         * Simulations run across every other value combined.
         */
        restAttempted: number;

        /**
         * Simulations your agent never spoke on across every other value combined.
         */
        restSilentAttempts: number;

        /**
         * Retries placed at this value because your agent never spoke.
         */
        retries: number;

        /**
         * Simulations at this value your agent never spoke on, retried or not.
         */
        silentAttempts: number;

        value: string;
      }

      /**
       * One value of the swept property.
       */
      export interface Value {
        /**
         * Simulations run at this value. Simulations that failed on the Roark platform are
         * left out, since they say nothing about your agent.
         */
        attempted: number;

        /**
         * Simulations that actually tested the property: not invalidated, and graded by at
         * least one check. Only these are used in the comparison.
         */
        counted: number;

        /**
         * Whether this is the baseline the plan named.
         */
        isBaseline: boolean;

        /**
         * The arm's identity: the override signature its calls ran with, e.g.
         * `BACKGROUND_NOISE=DRIVING;BACKGROUND_NOISE_VOLUME=0.7`. Join on this rather than
         * on `value`: a sweep can run one value as several arms (Driving at 70% and at
         * 100%), and those share a value.
         */
        key: string;

        /**
         * The value in words, with what else the arm pinned, e.g. `American` or
         * `Driving (70% noise)`.
         */
        label: string;

        /**
         * Of `attempted`, the retries of simulations your agent never spoke on. Zero
         * unless the plan retries silent simulations.
         */
        retries: number;

        /**
         * The mean of each check's pass rate at this value, 0-100, the same rule as the
         * run's `score`. Descriptive only: a lower score alone never makes a value worse.
         * Null when nothing counted.
         */
        score: number | null;

        /**
         * Of `attempted`, the simulations your agent never spoke on, whether or not a
         * retry followed. They are invalidated, so they are never in `counted`.
         */
        silentAttempts: number;

        /**
         * Whether this value had at least `minArmCalls` counted simulations. A value below
         * that is "insufficient data": it is reported with its numbers but never compared
         * or ranked, because a rate from one or two calls cannot be told apart from luck.
         */
        testable: boolean;

        /**
         * The stored value of the swept property, e.g. `US`.
         */
        value: string;
      }
    }

    /**
     * Pass/fail verdict for the run, judged against the success criteria pinned on the
     * run plan when the run started.
     */
    export interface Verdict {
      /**
       * Every check the run was judged on, with its rate and the minimum it had to
       * reach.
       *
       * Thresholds and authored yes/no metrics only. See `SimulationRunPlanJobCheck` for
       * why a provider reading is not one.
       */
      checks: Array<Verdict.Check>;

      /**
       * Every simulation of the run that counts: the most any check can have in scope.
       * Compare a check's `inScopeSims` against it to see how much of the run the check
       * covers.
       */
      countedSims: number;

      /**
       * Every criterion the run missed. Empty when it passed.
       */
      failures: Array<
        | Verdict.UnionMember0
        | Verdict.UnionMember1
        | Verdict.UnionMember2
        | Verdict.UnionMember3
        | Verdict.UnionMember4
      >;

      /**
       * Whether every check cleared its own `minPassRate` (and the run completed with
       * full coverage). Use this as the CI exit status.
       *
       * Never derived from `score`: a run can score 95 and still fail, or score 40 and
       * still pass.
       */
      passed: boolean;

      /**
       * The run's headline quality number, 0-100: the mean of each check's own pass
       * rate.
       *
       * Every check weighs the same, however many simulations it evaluated, which is the
       * same way `passed` treats them. It is the number the Roark dashboard shows for
       * this run.
       *
       * REPORTING ONLY, for dashboards and trend lines. Nothing is judged against it.
       * Null when nothing was evaluated.
       */
      score: number | null;
    }

    export namespace Verdict {
      /**
       * How one check did. Present for every check the run was judged on, passing or
       * not.
       *
       * A check is a metric that yields a pass/fail: a threshold
       * (`Silence Duration <= 2s`) or a yes/no metric you authored. Provider readings
       * such as `Comprehension Failure` are observations, not checks: their `true` is
       * whatever the underlying field happens to mean, so they carry no passing side and
       * never appear here. Put a threshold on one to judge it.
       */
      export interface Check {
        /**
         * The flows this check is attached to. It is evaluated only on simulations of
         * these flows, and the rest of the run is out of its scope. Null when the check is
         * run-wide: attached to the run plan, so every simulation is in scope.
         */
        customerFlows: Array<Check.CustomerFlow> | null;

        evaluatedSims: number;

        /**
         * Simulations the check applies to: every counted simulation for a run-wide check,
         * those of `customerFlows` otherwise. `evaluatedSims` can be lower: a check
         * returns no verdict on a simulation with nothing for it to grade, and that
         * simulation is left out of `passRate`.
         */
        inScopeSims: number;

        /**
         * Whether `minPassRate` is the 80% default (`true`) or a minimum this metric set
         * for itself.
         */
        inherited: boolean;

        metricDefinitionId: string;

        /**
         * THE BAR it was judged against: the share of the run's simulations it had to
         * pass.
         */
        minPassRate: number;

        /**
         * This check's own pass rate, 0-100: the share of sims it evaluated that passed
         * it. Null when it evaluated nothing.
         */
        passRate: number | null;

        /**
         * `passRate >= minPassRate`. True for a check that was not applicable to any call.
         */
        passed: boolean;

        passedSims: number;

        metricName?: string | null;

        /**
         * Present and `true` when every call the check graded was not applicable to it
         * (each value has `captureStatus: NOT_APPLICABLE`). It neither passes nor fails
         * the run, and `passRate` is null.
         */
        notApplicable?: boolean;
      }

      export namespace Check {
        /**
         * A flow one of the run's metrics is attached to.
         */
        export interface CustomerFlow {
          /**
           * The flow.
           */
          id: string;

          /**
           * The flow as the run ran it. Null when no simulation of the run ran the flow.
           */
          name: string | null;
        }
      }

      export interface UnionMember0 {
        /**
         * The status the run actually ended in.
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

        type: 'RUN_NOT_COMPLETED';
      }

      export interface UnionMember1 {
        evaluatedCalls: number;

        expectedCalls: number;

        type: 'INCOMPLETE_COVERAGE';
      }

      /**
       * Your agent never spoke on more than `maxShare` percent of the run. Those
       * simulations are left out of every check, so the run fails on them whatever the
       * checks say.
       */
      export interface UnionMember2 {
        /**
         * The largest share of simulations, 0-100, your agent may never speak on while the
         * run can pass.
         */
        maxShare: number;

        /**
         * Test cases your agent never spoke on, judged on each test case’s last attempt: a
         * silent simulation a retry later reached your agent on does not count here.
         * Neither does one nobody spoke on with an agent built on Roark that waits for the
         * caller to speak first.
         */
        neverSpokeCalls: number;

        /**
         * Every test case of the run whose last attempt reached your agent, except the
         * ones it was waiting for the caller on.
         */
        totalCalls: number;

        type: 'AGENT_NEVER_SPOKE';

        /**
         * The agent as the run tested it. Null when the simulations tested more than one
         * agent.
         */
        agentName?: string | null;

        /**
         * Of `neverSpokeCalls`, the test cases on which the simulated caller was waiting
         * for your agent to speak first, so nobody spoke.
         */
        bothWaitedCalls?: number;

        /**
         * Every simulation your agent never spoke on, including the ones a retry replaced.
         * Above `neverSpokeCalls` only when the plan retries invalidated simulations
         * (`maxInvalidatedRetries`).
         */
        silentAttempts?: number;
      }

      export interface UnionMember3 {
        metricDefinitionId: string;

        type: 'METRIC_NOT_EVALUATED';

        /**
         * The check’s name, for rendering the failure.
         */
        metricName?: string | null;
      }

      export interface UnionMember4 {
        /**
         * Whether the missed minimum was the 80% default (`true`) or this metric's own.
         */
        inherited: boolean;

        metricDefinitionId: string;

        minPassRate: number;

        passRate: number;

        type: 'METRIC_BELOW_MIN_PASS_RATE';

        /**
         * The check’s name, for rendering the failure.
         */
        metricName?: string | null;
      }
    }
  }
}

export interface SimulationRunPlanJobRescoreResponse {
  data: SimulationRunPlanJobRescoreResponse.Data;
}

export namespace SimulationRunPlanJobRescoreResponse {
  export interface Data {
    /**
     * When the grading finished. Null while it runs.
     */
    completedAt: string | null;

    /**
     * When the re-score was requested
     */
    createdAt: string;

    /**
     * When the run's debrief was queued for a rewrite after this re-score. Null until
     * then, and for a run without a debrief.
     */
    debriefRequestedAt: string | null;

    /**
     * Why the re-score failed to start, when it did
     */
    errorMessage: string | null;

    /**
     * The simulation run plan job that was re-scored
     */
    jobId: string;

    /**
     * The metrics this re-score grades, one per metric and scope: the run plan's
     * metrics when it was requested. They become the run's metric set.
     */
    metrics: Array<Data.Metric>;

    /**
     * Re-score ID
     */
    rescoreId: string;

    /**
     * Conversations whose grading has finished
     */
    scoredConversations: number;

    /**
     * RUNNING while the calls are graded again, then COMPLETED. FAILED when the
     * re-score could not start or its grading failed.
     */
    status: 'RUNNING' | 'COMPLETED' | 'FAILED';

    /**
     * Conversations this re-score grades
     */
    totalConversations: number;
  }

  export namespace Data {
    export interface Metric {
      /**
       * The flow whose simulations it grades. Null when it grades every simulation of
       * the run.
       */
      customerFlowId: string | null;

      /**
       * The flow's title. Null for a run-wide metric.
       */
      customerFlowName: string | null;

      /**
       * The metric graded
       */
      metricDefinitionId: string;
    }
  }
}

export interface SimulationRunPlanJobStartResponse {
  /**
   * Response when triggering a simulation run plan
   */
  data: SimulationRunPlanJobStartResponse.Data;
}

export namespace SimulationRunPlanJobStartResponse {
  /**
   * Response when triggering a simulation run plan
   */
  export interface Data {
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

export interface SimulationRunPlanJobListParams {
  /**
   * Cursor for pagination - use the nextCursor value from a previous response
   */
  after?: string;

  /**
   * Filter by label ID attached to the plan job. Use this if you know the label ID.
   */
  labelId?: string;

  /**
   * Filter by label name attached to the plan job. More user-friendly alternative to
   * labelId. Case-insensitive.
   */
  labelName?: string;

  /**
   * Maximum number of plan jobs to return (default: 20, max: 50)
   */
  limit?: number;

  /**
   * Filter by simulation run plan ID
   */
  simulationRunPlanId?: string;

  /**
   * Filter by plan job status (PENDING, QUEUED, CREATING_SNAPSHOTS,
   * CREATING_SIMULATIONS, PREPARING_CAPACITY, RUNNING_SIMULATIONS, COMPLETED,
   * FAILED, TIMED_OUT, CANCELLED, CANCELLING, ENDING_SIMULATIONS)
   */
  status?:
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

export interface SimulationRunPlanJobCreateDebriefParams {
  /**
   * Generate a new debrief even when a ready one exists. Without it, an existing
   * ready or in-progress debrief is returned as-is.
   */
  regenerate?: boolean;
}

export interface SimulationRunPlanJobGetResultsParams {
  /**
   * Simulation run plan job to compare this run against, e.g. the last run on your
   * main branch. Defaults to the plan's previous settled run. Any run in the project
   * works, including another plan's: checks are matched by metric, and a check only
   * one run graded reads null on the other side.
   */
  compareToJobId?: string;
}

export interface SimulationRunPlanJobStartParams {
  /**
   * Values for the {{variables}} the run resolves, overriding whatever the plan has
   * pinned.
   *
   * An object applies them to the whole run:
   *
   * { "orderNumber": "12345", "tier": "gold" }
   *
   * An array applies them per flow, or to just its happy path or one of its edge
   * cases, when a single set will not do. Each entry carries what it applies to:
   *
   * [ { "flowId": "550e8400-...", "variables": { "orderNumber": "12345" } }, {
   * "flowId": "550e8400-...", "happyPath": true, "variables": { "orderNumber":
   * "55555" } }, { "flowId": "550e8400-...", "edgeCaseId": "7a3d2e1f-...",
   * "variables": { "orderNumber": "67890" } } ]
   *
   * An entry that narrows to neither covers everything that flow resolves. A flow
   * this plan does not attach, or an edge case that does not belong to the flow, is
   * rejected rather than ignored.
   *
   * A plan built on scenarios rather than customer flows targets them the same way,
   * with `scenarioId` in place of `flowId`. That form is deprecated alongside
   * scenarios themselves, and still accepted so runs against those plans keep
   * working.
   */
  variables?:
    | { [key: string]: string }
    | Array<SimulationRunPlanJobStartParams.UnionMember1>
    | Array<SimulationRunPlanJobStartParams.UnionMember2>;
}

export namespace SimulationRunPlanJobStartParams {
  export interface UnionMember1 {
    /**
     * A customer flow this plan runs.
     */
    flowId: string;

    /**
     * The values to apply.
     */
    variables: { [key: string]: string };

    /**
     * Narrow to one edge case of that flow.
     */
    edgeCaseId?: string;

    /**
     * Narrow to the flow's happy path.
     */
    happyPath?: true;
  }

  export interface UnionMember2 {
    /**
     * ID of the scenario to apply variables to
     */
    scenarioId: string;

    /**
     * Key-value pairs for this scenario
     */
    variables: { [key: string]: string };
  }
}

export declare namespace SimulationRunPlanJob {
  export {
    type SimulationRunPlanJobListResponse as SimulationRunPlanJobListResponse,
    type SimulationRunPlanJobDeleteResponse as SimulationRunPlanJobDeleteResponse,
    type SimulationRunPlanJobCancelResponse as SimulationRunPlanJobCancelResponse,
    type SimulationRunPlanJobCreateDebriefResponse as SimulationRunPlanJobCreateDebriefResponse,
    type SimulationRunPlanJobGetByIDResponse as SimulationRunPlanJobGetByIDResponse,
    type SimulationRunPlanJobGetCostResponse as SimulationRunPlanJobGetCostResponse,
    type SimulationRunPlanJobGetRescoreResponse as SimulationRunPlanJobGetRescoreResponse,
    type SimulationRunPlanJobGetResultsResponse as SimulationRunPlanJobGetResultsResponse,
    type SimulationRunPlanJobRescoreResponse as SimulationRunPlanJobRescoreResponse,
    type SimulationRunPlanJobStartResponse as SimulationRunPlanJobStartResponse,
    type SimulationRunPlanJobListParams as SimulationRunPlanJobListParams,
    type SimulationRunPlanJobCreateDebriefParams as SimulationRunPlanJobCreateDebriefParams,
    type SimulationRunPlanJobGetResultsParams as SimulationRunPlanJobGetResultsParams,
    type SimulationRunPlanJobStartParams as SimulationRunPlanJobStartParams,
  };
}
