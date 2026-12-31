// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as AutoimproveJobAPI from './autoimprove-job';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class AutoimproveJob extends APIResource {
  /**
   * Commission Roark on an objective. It sets up a staging copy (a shadow clone of
   * the agent, your designated staging agent, or a copy of the settings for an agent
   * hosted on Roark), authors a validation suite of simulated callers, measures a
   * baseline, changes the staging configuration, and re-tests until the objective
   * metric passes its target. Production is never touched by the loop; verified
   * changes wait for promotion.
   *
   * An agent on a provider (Vapi, Retell, or ElevenLabs) requires an active
   * integration with agent config writes enabled. An agent hosted on Roark requires
   * nothing else. One live job per agent: starting a second returns a conflict.
   *
   * Pass issueId to fix an issue. The issue must be in this project and its
   * conversations with the agent; the job is then the issue's fix, and Roark starts
   * no automatic fix for it. With issueId and no objectiveMetricDefinitionId, the
   * job starts with the defaults of a one-click issue fix: the issue's check (or one
   * Roark writes from it), a 90% pass rate and at most 50 simulated calls. It is
   * refused with 409 when the agent cannot take a fix now (code
   * improvement_cannot_start) or a job is live for it (code
   * improvement_fix_already_running), with the reason in the message.
   *
   * The job runs asynchronously; poll GET /v1/autoimprove/job/{jobId} or watch it in
   * the dashboard. When its status is NEEDS_INPUT, answer via the answer endpoint;
   * when AWAITING_PROMOTE, promote or dismiss.
   *
   * @example
   * ```ts
   * const autoimproveJob = await client.autoimproveJob.create({
   *   agentId: 'b3b0c8e2-4c1d-4f6a-9e2b-1a2b3c4d5e6f',
   * });
   * ```
   */
  create(
    body: AutoimproveJobCreateParams,
    options?: RequestOptions,
  ): APIPromise<AutoimproveJobCreateResponse> {
    return this._client.post('/v1/autoimprove/job', { body, ...options });
  }

  /**
   * List the Autoimprove jobs in this project, most recent first, capped at 100.
   *
   * A job is one autonomous engagement: Roark improving one agent toward one
   * objective metric on a staging copy, with a human-gated promote to production at
   * the end.
   *
   * @example
   * ```ts
   * const autoimproveJobs = await client.autoimproveJob.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<AutoimproveJobListResponse> {
    return this._client.get('/v1/autoimprove/job', options);
  }

  /**
   * Answer the question a job is blocked on. Only meaningful while the job status is
   * NEEDS_INPUT (the open QUESTION entry carries the offered options; free text is
   * also accepted). Otherwise returns a conflict.
   *
   * @example
   * ```ts
   * const response = await client.autoimproveJob.answerQuestion(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   {
   *     text: 'Keep the current voice; focus on the closing confirmation.',
   *   },
   * );
   * ```
   */
  answerQuestion(
    jobID: string,
    body: AutoimproveJobAnswerQuestionParams,
    options?: RequestOptions,
  ): APIPromise<AutoimproveJobAnswerQuestionResponse> {
    return this._client.post(path`/v1/autoimprove/job/${jobID}/answer`, { body, ...options });
  }

  /**
   * Stop a live job. Production is never changed by a cancel; everything the job set
   * up (the shadow agent, its phone number, authored test flows and run plan) is
   * cleaned up automatically.
   *
   * @example
   * ```ts
   * const response = await client.autoimproveJob.cancel(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  cancel(jobID: string, options?: RequestOptions): APIPromise<AutoimproveJobCancelResponse> {
    return this._client.post(path`/v1/autoimprove/job/${jobID}/cancel`, options);
  }

  /**
   * Ask Roark for a GitHub pull request on the repository the agent is applied from.
   * The agent has to be managed by config as code, and GitHub connected to the
   * organization.
   *
   * For a fix that is ready after GitHub was connected, Roark opens it by itself the
   * first time. Ask for the fixes that waited before that, and to try one again
   * after what stood in its way is gone.
   *
   * Roark opens it in the background. Read `pullRequest` of the job for its number
   * and link, or for `reasonText` when there is none. One that Roark is already
   * opening keeps its place, and asking again does not speed it up. Roark never
   * merges a pull request.
   *
   * @example
   * ```ts
   * const response =
   *   await client.autoimproveJob.createPullRequest(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  createPullRequest(
    jobID: string,
    options?: RequestOptions,
  ): APIPromise<AutoimproveJobCreatePullRequestResponse> {
    return this._client.post(path`/v1/autoimprove/job/${jobID}/pull-request`, options);
  }

  /**
   * Discard a verified job without promoting: production stays untouched and the
   * staging resources are cleaned up. Only a job in AWAITING_PROMOTE can be
   * dismissed.
   *
   * Roark closes the open pull request of the job, but a change that is already
   * merged stays in your repository and goes live with your next config apply,
   * unless you revert it on GitHub first.
   *
   * The job ends as DISMISSED, with who dismissed it and when. The body is optional:
   * send a reason, a note, both or neither.
   *
   * @example
   * ```ts
   * const response = await client.autoimproveJob.dismiss(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  dismiss(
    jobID: string,
    body: AutoimproveJobDismissParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AutoimproveJobDismissResponse> {
    return this._client.post(path`/v1/autoimprove/job/${jobID}/dismiss`, { body, ...options });
  }

  /**
   * Fetch one job with its full worklog: every step Roark took, the validation
   * batches with their pass-rate movement, any question it is waiting on, and its
   * final report once concluded. For an agent managed by config as code it also has
   * the lines to put in the config, in `configChange`: Roark marks the job live when
   * an apply of the config has them. `pullRequest` says where the GitHub pull
   * request with those lines stands.
   *
   * @example
   * ```ts
   * const response = await client.autoimproveJob.getByID(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  getByID(jobID: string, options?: RequestOptions): APIPromise<AutoimproveJobGetByIDResponse> {
    return this._client.get(path`/v1/autoimprove/job/${jobID}`, options);
  }

  /**
   * Apply the verified staging changes to the PRODUCTION agent. Only a job in
   * AWAITING_PROMOTE can be promoted.
   *
   * For an agent hosted on Roark, promoting publishes the changes as a new version,
   * which you can undo with the rollback endpoint. It returns a conflict while the
   * agent has an open draft, or once another version went live after the job
   * started.
   *
   * For any other agent, a snapshot of the production configuration is taken
   * immediately before the write, so the promote is fully rollbackable. After the
   * promote the staging shadow and its phone number are cleaned up.
   *
   * A job on an agent managed by config as code is not promoted here: it returns a
   * conflict with the code `agent_config_managed`. For an agent hosted on Roark, put
   * the lines of `configChange` of the job in your config and apply, and Roark marks
   * the job live. For any other agent, make the changes where the agent is built,
   * then dismiss the job.
   *
   * @example
   * ```ts
   * const response = await client.autoimproveJob.promote(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  promote(jobID: string, options?: RequestOptions): APIPromise<AutoimproveJobPromoteResponse> {
    return this._client.post(path`/v1/autoimprove/job/${jobID}/promote`, options);
  }

  /**
   * Undo a promoted job on an agent hosted on Roark: the version that was live
   * before the job goes live again, published as a new version.
   *
   * Only the latest change can be undone this way. Once a version with other changes
   * is live, roll back to the version you want through the agent version endpoints
   * instead.
   *
   * A job that went live through an apply of a config as code (`configOutcome` is
   * LIVE_AS_TESTED or LIVE_WITH_CHANGES) is not rolled back here: it returns a
   * conflict with the code `agent_config_managed`. Take its change out of the config
   * and apply again, and Roark marks the job rolled back. `configChange` of the job
   * has the lines to take out.
   *
   * The body is optional. Send `reopenIssue: true` to reopen the issue the job
   * resolved at the same time (issueReopenedAt says when it did). Roark does not
   * start another job for that issue by itself, so it waits for you. Without it, the
   * issue stays resolved.
   *
   * @example
   * ```ts
   * const response = await client.autoimproveJob.rollback(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  rollback(
    jobID: string,
    body: AutoimproveJobRollbackParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AutoimproveJobRollbackResponse> {
    return this._client.post(path`/v1/autoimprove/job/${jobID}/rollback`, { body, ...options });
  }

  /**
   * Steer Roark mid-job. The message is folded into its next decision and is
   * binding. Accepted while the job is live (RUNNING, NEEDS_INPUT, or PAUSED); a
   * concluded job returns a conflict.
   *
   * @example
   * ```ts
   * const response = await client.autoimproveJob.sendGuidance(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   {
   *     text: 'Keep the current voice; focus on the closing confirmation.',
   *   },
   * );
   * ```
   */
  sendGuidance(
    jobID: string,
    body: AutoimproveJobSendGuidanceParams,
    options?: RequestOptions,
  ): APIPromise<AutoimproveJobSendGuidanceResponse> {
    return this._client.post(path`/v1/autoimprove/job/${jobID}/guidance`, { body, ...options });
  }
}

/**
 * One entry in the job's worklog: what Roark did or observed at that step.
 * VALIDATION entries carry the batch's trial count and pass-rate movement;
 * QUESTION entries carry the quick-reply options Roark is waiting on, and
 * questionKind FACT when Roark asks for a fact about the business that no source
 * states (answer it in your own words: the answer goes into the agent's prompt
 * through the job's next change) or TOOL_TEST_MODE when it asks whether tests mock
 * tools that change data or really call them (the answer is saved as the `inTests`
 * of those tools); CHANGE entries carry the facts they wrote.
 */
export interface AutoimproveLogEntry {
  id: string;

  configPushId: string | null;

  /**
   * When the entry was written (ISO 8601).
   */
  createdAt: string;

  /**
   * CHANGE entries: every business fact the change wrote, each with where it came
   * from. Empty for a change that only tells the agent how to act, for other kinds,
   * and for changes made before facts were recorded.
   */
  facts: Array<AutoimproveLogEntry.Fact>;

  kind:
    | 'STARTED'
    | 'REASONING'
    | 'CHANGE'
    | 'VALIDATION'
    | 'VERDICT'
    | 'SLEEP'
    | 'QUESTION'
    | 'GUIDANCE'
    | 'STATUS'
    | 'SETUP'
    | 'SUITE';

  orderIndex: number;

  passRateAfter: number | null;

  passRateBefore: number | null;

  /**
   * QUESTION entries: when the job goes ahead with its default if nobody has
   * answered (ISO 8601).
   */
  questionAnswerBy: string | null;

  /**
   * QUESTION entries: the option the job goes ahead with if nobody answers.
   */
  questionDefault: string | null;

  questionKind: 'FACT' | 'TOOL_TEST_MODE' | null;

  questionOptions: Array<string> | null;

  sentById: string | null;

  sentVia: 'PLATFORM' | 'ROARKY' | 'API' | null;

  simulationRunPlanJobId: string | null;

  text: string;

  trialCount: number | null;
}

export namespace AutoimproveLogEntry {
  /**
   * A business fact a change wrote into the agent, with the source it rests on.
   */
  export interface Fact {
    /**
     * The words of the source that state it.
     */
    quote: string;

    source: Fact.Source;

    /**
     * The fact as the change wrote it.
     */
    statement: string;
  }

  export namespace Fact {
    export interface Source {
      /**
       * The worklog entry holding the customer's answer, for a fact they gave. Null
       * otherwise.
       */
      answerLogEntryId: string | null;

      /**
       * When the customer gave the answer (ISO 8601), for a fact they gave. Null
       * otherwise.
       */
      answeredAt: string | null;

      /**
       * Where the fact came from: the agent's own prompt, a knowledge base document, a
       * page of the business website, or the customer's answer to the job's question.
       */
      kind: 'AGENT_PROMPT' | 'KNOWLEDGE_BASE' | 'WEBSITE' | 'CUSTOMER_ANSWER';

      /**
       * The knowledge base document, for a fact read from one. Null otherwise.
       */
      knowledgeBaseDocumentId: string | null;

      /**
       * The page title, the knowledge base document name, or the question the customer
       * answered.
       */
      label: string;

      /**
       * The website page, for a fact read from the website. Null otherwise.
       */
      url: string | null;
    }
  }
}

/**
 * What a promoted job's fix did on the agent's live calls and chats since it went
 * live.
 */
export interface AutoimproveJobEffect {
  /**
   * Live calls and chats with the issue in the 30 days before the fix. Null when
   * they cannot be read.
   */
  beforeFailed: number | null;

  /**
   * Live calls and chats checked in the same 30 days. Null when they cannot be read.
   */
  beforeGraded: number | null;

  /**
   * When Roark last checked (ISO 8601).
   */
  checkedAt: string | null;

  /**
   * When the fix resolved its issue on going live (ISO 8601). Null when it did not:
   * no issue, the issue was already resolved, or a newer fix speaks for it.
   */
  issueClosedAt: string | null;

  /**
   * When the watch reached HELD, HELD_FEW_CALLS or CAME_BACK (ISO 8601).
   */
  settledAt: string | null;

  /**
   * Live calls and chats with the issue since the fix.
   */
  sinceFailed: number;

  /**
   * Live calls and chats checked since the fix.
   */
  sinceGraded: number;

  /**
   * When the watch started: when the fix went live (ISO 8601).
   */
  startedAt: string;

  /**
   * The issue is resolved when the fix goes live (FIX_APPLIED). WATCHING: still
   * checking live calls and chats. HELD: the issue stopped where at least 5 repeats
   * were expected, or fell by 90 percent, after at least 24 hours live; the fix is
   * confirmed on the issue (FIX_HELD). HELD_FEW_CALLS: too few conversations to tell
   * after 30 days, but nothing repeated and the saved test passes; the fix is
   * confirmed on the issue (FIX_HELD). CAME_BACK: the issue repeated or reopened
   * within 30 days; the issue was reopened as a regression. When the fix is rolled
   * back, or a version without it goes live, the watch stops where it was and the
   * issue the fix resolved stays resolved, unless the rollback asked to reopen it; a
   * resolved issue reopens as a regression if the problem comes back.
   */
  state: 'WATCHING' | 'HELD' | 'HELD_FEW_CALLS' | 'CAME_BACK';
}

export interface AutoimproveJobPullRequest {
  baseBranch: string | null;

  /**
   * Whether asking for it again makes sense: there is none now, and what stood in
   * the way can have passed. When false, asking is refused.
   */
  canTryAgain: boolean;

  /**
   * In ISO 8601 format.
   */
  closedAt: string | null;

  headBranch: string | null;

  /**
   * In ISO 8601 format.
   */
  mergedAt: string | null;

  number: number | null;

  /**
   * In ISO 8601 format.
   */
  openedAt: string | null;

  /**
   * A code for why there is no pull request, or why Roark closed it.
   * `configSource.pullRequests` of the agent uses the same codes. May get new
   * values: for one you do not know, go by `reasonText`. Null while there is nothing
   * to say.
   */
  reason: string | null;

  /**
   * The file, the branch or the limit the reason is about. Null when it is about
   * none.
   */
  reasonDetail: string | null;

  /**
   * The reason in words, to stand after "No pull request for this fix: ". Null
   * without a reason.
   */
  reasonText: string | null;

  repository: string | null;

  /**
   * QUEUED: Roark is about to open it, or tries again by itself. WAITING: something
   * has to change first, see `reasonText`. REFUSED: there is none, see `reasonText`.
   * OPEN and MERGED: as on GitHub. A merged one takes effect with the next apply of
   * the config. With the reason `MERGED_NOT_LIVE`, an apply came after it and left
   * the fix out. CLOSED: closed on GitHub without merging, and not by Roark. When a
   * person closed it the fix is rejected. WITHDRAWN: Roark closed it. LOST: Roark
   * lost access to the repository, so it may still be open on GitHub.
   */
  status: 'QUEUED' | 'WAITING' | 'REFUSED' | 'OPEN' | 'MERGED' | 'CLOSED' | 'WITHDRAWN' | 'LOST';

  url: string | null;
}

export interface AutoimproveJobCreateResponse {
  /**
   * One Autoimprove job: Roark autonomously improving one agent toward one objective
   * metric. Roark only ever changes a staging copy: a shadow clone by default, or a
   * copy of the agent's own settings for an agent hosted on Roark. Production
   * changes only when verified changes are promoted, or when you roll that promotion
   * back.
   */
  data: AutoimproveJobCreateResponse.Data;
}

export namespace AutoimproveJobCreateResponse {
  /**
   * One Autoimprove job: Roark autonomously improving one agent toward one objective
   * metric. Roark only ever changes a staging copy: a shadow clone by default, or a
   * copy of the agent's own settings for an agent hosted on Roark. Production
   * changes only when verified changes are promoted, or when you roll that promotion
   * back.
   */
  export interface Data {
    id: string;

    agentId: string;

    baselineValue: number | null;

    /**
     * When the job reached a terminal status (ISO 8601).
     */
    concludedAt: string | null;

    /**
     * For an agent managed by config as code: what an apply of the config did with the
     * job. LIVE_AS_TESTED: the config has the job's changes as they were tested.
     * LIVE_WITH_CHANGES: it has all of them, with other edits in the same settings.
     * UNDONE: the changes were live and a later apply took them out. OUT_OF_DATE: the
     * job waited, and an apply changed the same settings to something else, so it
     * ended. Null when no apply decided it.
     */
    configOutcome: 'LIVE_AS_TESTED' | 'LIVE_WITH_CHANGES' | 'UNDONE' | 'OUT_OF_DATE' | null;

    /**
     * The version of the agent made by the apply that `configOutcome` is about. Null
     * with it.
     */
    configVersionId: string | null;

    /**
     * When the job was created (ISO 8601).
     */
    createdAt: string;

    currentValue: number | null;

    customerIntegrationId: string | null;

    /**
     * What the person who dismissed the job wrote about why. Null when they wrote
     * nothing.
     */
    dismissNote: string | null;

    /**
     * Why the job was dismissed: NOT_A_REAL_PROBLEM, FIX_IS_WRONG, WANTED_BEHAVIOUR
     * (the agent should keep doing this), OTHER, or PULL_REQUEST_CLOSED (its pull
     * request on GitHub was closed without merging). Null unless it was dismissed with
     * a reason.
     */
    dismissReason:
      | 'NOT_A_REAL_PROBLEM'
      | 'FIX_IS_WRONG'
      | 'WANTED_BEHAVIOUR'
      | 'OTHER'
      | 'PULL_REQUEST_CLOSED'
      | null;

    /**
     * When a person dismissed the job (ISO 8601). Null unless it was.
     */
    dismissedAt: string | null;

    /**
     * Who dismissed the job. Null unless a person did.
     */
    dismissedByUserId: string | null;

    /**
     * What a promoted job's fix did on the agent's live calls and chats since it went
     * live.
     */
    effect: AutoimproveJobAPI.AutoimproveJobEffect | null;

    finalReport: string | null;

    initiatedByUserId: string | null;

    issueId: string | null;

    /**
     * When rolling the job back also reopened the issue it had resolved (ISO 8601).
     * Null when the issue stayed as it was. Roark does not start another job for a
     * reopened issue by itself.
     */
    issueReopenedAt: string | null;

    iterationCount: number;

    maxIterations: number;

    maxSimCalls: number;

    objectiveId: string | null;

    objectiveLabel: string;

    /**
     * The metric the job moves. Null while the job has yet to create one, for an
     * objective no metric measures.
     */
    objectiveMetricDefinitionId: string | null;

    organizationId: string;

    projectId: string;

    /**
     * When the job was promoted (ISO 8601). Null until it is.
     */
    promotedAt: string | null;

    /**
     * Who promoted the job. Null when it is not promoted, or when Roark promoted it on
     * its own.
     */
    promotedByUserId: string | null;

    /**
     * For an agent hosted on Roark: the version that promoting the job published. Null
     * until then.
     */
    promotedVersionId: string | null;

    /**
     * When the promoted changes were rolled back (ISO 8601). Null otherwise.
     */
    rolledBackAt: string | null;

    /**
     * Who rolled the promoted version back. Null until a person does.
     */
    rolledBackByUserId: string | null;

    /**
     * How many of the Autoimprove suite's cases ran on the changes. Fewer than
     * savedTestsCasesTotal when the month's suite test calls paid for only some. Null
     * until the suite ran on the changes.
     */
    savedTestsCasesChecked: number | null;

    /**
     * How many cases the Autoimprove suite held when it ran on the changes. Null until
     * it ran.
     */
    savedTestsCasesTotal: number | null;

    /**
     * When the agent's Autoimprove suite was last run on the job's changes (ISO 8601).
     * Null until it was.
     */
    savedTestsCheckedAt: string | null;

    /**
     * The run of the agent's Autoimprove suite on the job's changes. Null when none
     * ran.
     */
    savedTestsCopyRunPlanJobId: string | null;

    /**
     * The run of the Autoimprove suite on the live agent that the changes were
     * compared with. Null when none ran.
     */
    savedTestsLiveRunPlanJobId: string | null;

    /**
     * The suite checks that passed on the live agent and failed on the changes. Null
     * unless REGRESSED.
     */
    savedTestsRegressedMetricDefinitionIds: Array<string> | null;

    /**
     * How the agent's Autoimprove suite did on the job's changes before it was
     * offered: PASSED, REGRESSED (a suite check that passes on the live agent failed
     * on the changes, so the job was not offered), NO_SAVED_TESTS (the agent has no
     * suite yet), BUDGET_USED (the suite's share of the month's automatic-fix budget
     * could not pay for the run) or NO_VERDICT (the run graded nothing). Null until a
     * job reaches that step.
     */
    savedTestsResult: 'PASSED' | 'REGRESSED' | 'NO_SAVED_TESTS' | 'BUDGET_USED' | 'NO_VERDICT' | null;

    /**
     * The second try of the suite cases that failed on the changes and passed on the
     * live agent. Null when no case needed one.
     */
    savedTestsRetryRunPlanJobId: string | null;

    simCallsUsed: number;

    stagingAgentId: string;

    /**
     * For an agent hosted on Roark: the version that was live when the job copied its
     * settings. Rolling back returns to it. Null for every other agent.
     */
    stagingBaseVersionId: string | null;

    stagingKind: 'DESIGNATED' | 'SHADOW' | 'CHANNEL' | 'VERSION';

    status:
      | 'RUNNING'
      | 'NEEDS_INPUT'
      | 'PAUSED'
      | 'AWAITING_PROMOTE'
      | 'PROMOTED'
      | 'NO_FIX'
      | 'CANCELLED'
      | 'FAILED'
      | 'DISMISSED'
      | 'NOT_REPRODUCED';

    targetValue: number;

    trigger: 'ISSUE' | 'RUN_THRESHOLD_FAILED' | 'USER' | 'DEGRADATION';

    /**
     * When the job last changed (ISO 8601).
     */
    updatedAt: string;

    validationRunPlanId: string | null;

    workingMemory: string | null;
  }
}

export interface AutoimproveJobListResponse {
  data: Array<AutoimproveJobListResponse.Data>;
}

export namespace AutoimproveJobListResponse {
  /**
   * One Autoimprove job: Roark autonomously improving one agent toward one objective
   * metric. Roark only ever changes a staging copy: a shadow clone by default, or a
   * copy of the agent's own settings for an agent hosted on Roark. Production
   * changes only when verified changes are promoted, or when you roll that promotion
   * back.
   */
  export interface Data {
    id: string;

    agentId: string;

    baselineValue: number | null;

    /**
     * When the job reached a terminal status (ISO 8601).
     */
    concludedAt: string | null;

    /**
     * For an agent managed by config as code: what an apply of the config did with the
     * job. LIVE_AS_TESTED: the config has the job's changes as they were tested.
     * LIVE_WITH_CHANGES: it has all of them, with other edits in the same settings.
     * UNDONE: the changes were live and a later apply took them out. OUT_OF_DATE: the
     * job waited, and an apply changed the same settings to something else, so it
     * ended. Null when no apply decided it.
     */
    configOutcome: 'LIVE_AS_TESTED' | 'LIVE_WITH_CHANGES' | 'UNDONE' | 'OUT_OF_DATE' | null;

    /**
     * The version of the agent made by the apply that `configOutcome` is about. Null
     * with it.
     */
    configVersionId: string | null;

    /**
     * When the job was created (ISO 8601).
     */
    createdAt: string;

    currentValue: number | null;

    customerIntegrationId: string | null;

    /**
     * What the person who dismissed the job wrote about why. Null when they wrote
     * nothing.
     */
    dismissNote: string | null;

    /**
     * Why the job was dismissed: NOT_A_REAL_PROBLEM, FIX_IS_WRONG, WANTED_BEHAVIOUR
     * (the agent should keep doing this), OTHER, or PULL_REQUEST_CLOSED (its pull
     * request on GitHub was closed without merging). Null unless it was dismissed with
     * a reason.
     */
    dismissReason:
      | 'NOT_A_REAL_PROBLEM'
      | 'FIX_IS_WRONG'
      | 'WANTED_BEHAVIOUR'
      | 'OTHER'
      | 'PULL_REQUEST_CLOSED'
      | null;

    /**
     * When a person dismissed the job (ISO 8601). Null unless it was.
     */
    dismissedAt: string | null;

    /**
     * Who dismissed the job. Null unless a person did.
     */
    dismissedByUserId: string | null;

    /**
     * What a promoted job's fix did on the agent's live calls and chats since it went
     * live.
     */
    effect: AutoimproveJobAPI.AutoimproveJobEffect | null;

    finalReport: string | null;

    initiatedByUserId: string | null;

    issueId: string | null;

    /**
     * When rolling the job back also reopened the issue it had resolved (ISO 8601).
     * Null when the issue stayed as it was. Roark does not start another job for a
     * reopened issue by itself.
     */
    issueReopenedAt: string | null;

    iterationCount: number;

    maxIterations: number;

    maxSimCalls: number;

    objectiveId: string | null;

    objectiveLabel: string;

    /**
     * The metric the job moves. Null while the job has yet to create one, for an
     * objective no metric measures.
     */
    objectiveMetricDefinitionId: string | null;

    organizationId: string;

    projectId: string;

    /**
     * When the job was promoted (ISO 8601). Null until it is.
     */
    promotedAt: string | null;

    /**
     * Who promoted the job. Null when it is not promoted, or when Roark promoted it on
     * its own.
     */
    promotedByUserId: string | null;

    /**
     * For an agent hosted on Roark: the version that promoting the job published. Null
     * until then.
     */
    promotedVersionId: string | null;

    /**
     * When the promoted changes were rolled back (ISO 8601). Null otherwise.
     */
    rolledBackAt: string | null;

    /**
     * Who rolled the promoted version back. Null until a person does.
     */
    rolledBackByUserId: string | null;

    /**
     * How many of the Autoimprove suite's cases ran on the changes. Fewer than
     * savedTestsCasesTotal when the month's suite test calls paid for only some. Null
     * until the suite ran on the changes.
     */
    savedTestsCasesChecked: number | null;

    /**
     * How many cases the Autoimprove suite held when it ran on the changes. Null until
     * it ran.
     */
    savedTestsCasesTotal: number | null;

    /**
     * When the agent's Autoimprove suite was last run on the job's changes (ISO 8601).
     * Null until it was.
     */
    savedTestsCheckedAt: string | null;

    /**
     * The run of the agent's Autoimprove suite on the job's changes. Null when none
     * ran.
     */
    savedTestsCopyRunPlanJobId: string | null;

    /**
     * The run of the Autoimprove suite on the live agent that the changes were
     * compared with. Null when none ran.
     */
    savedTestsLiveRunPlanJobId: string | null;

    /**
     * The suite checks that passed on the live agent and failed on the changes. Null
     * unless REGRESSED.
     */
    savedTestsRegressedMetricDefinitionIds: Array<string> | null;

    /**
     * How the agent's Autoimprove suite did on the job's changes before it was
     * offered: PASSED, REGRESSED (a suite check that passes on the live agent failed
     * on the changes, so the job was not offered), NO_SAVED_TESTS (the agent has no
     * suite yet), BUDGET_USED (the suite's share of the month's automatic-fix budget
     * could not pay for the run) or NO_VERDICT (the run graded nothing). Null until a
     * job reaches that step.
     */
    savedTestsResult: 'PASSED' | 'REGRESSED' | 'NO_SAVED_TESTS' | 'BUDGET_USED' | 'NO_VERDICT' | null;

    /**
     * The second try of the suite cases that failed on the changes and passed on the
     * live agent. Null when no case needed one.
     */
    savedTestsRetryRunPlanJobId: string | null;

    simCallsUsed: number;

    stagingAgentId: string;

    /**
     * For an agent hosted on Roark: the version that was live when the job copied its
     * settings. Rolling back returns to it. Null for every other agent.
     */
    stagingBaseVersionId: string | null;

    stagingKind: 'DESIGNATED' | 'SHADOW' | 'CHANNEL' | 'VERSION';

    status:
      | 'RUNNING'
      | 'NEEDS_INPUT'
      | 'PAUSED'
      | 'AWAITING_PROMOTE'
      | 'PROMOTED'
      | 'NO_FIX'
      | 'CANCELLED'
      | 'FAILED'
      | 'DISMISSED'
      | 'NOT_REPRODUCED';

    targetValue: number;

    trigger: 'ISSUE' | 'RUN_THRESHOLD_FAILED' | 'USER' | 'DEGRADATION';

    /**
     * When the job last changed (ISO 8601).
     */
    updatedAt: string;

    validationRunPlanId: string | null;

    workingMemory: string | null;
  }
}

export interface AutoimproveJobAnswerQuestionResponse {
  data: AutoimproveJobAnswerQuestionResponse.Data;
}

export namespace AutoimproveJobAnswerQuestionResponse {
  export interface Data {
    accepted: true;
  }
}

export interface AutoimproveJobCancelResponse {
  data: AutoimproveJobCancelResponse.Data;
}

export namespace AutoimproveJobCancelResponse {
  export interface Data {
    accepted: true;
  }
}

export interface AutoimproveJobCreatePullRequestResponse {
  data: AutoimproveJobAPI.AutoimproveJobPullRequest;
}

export interface AutoimproveJobDismissResponse {
  /**
   * One Autoimprove job: Roark autonomously improving one agent toward one objective
   * metric. Roark only ever changes a staging copy: a shadow clone by default, or a
   * copy of the agent's own settings for an agent hosted on Roark. Production
   * changes only when verified changes are promoted, or when you roll that promotion
   * back.
   */
  data: AutoimproveJobDismissResponse.Data;
}

export namespace AutoimproveJobDismissResponse {
  /**
   * One Autoimprove job: Roark autonomously improving one agent toward one objective
   * metric. Roark only ever changes a staging copy: a shadow clone by default, or a
   * copy of the agent's own settings for an agent hosted on Roark. Production
   * changes only when verified changes are promoted, or when you roll that promotion
   * back.
   */
  export interface Data {
    id: string;

    agentId: string;

    baselineValue: number | null;

    /**
     * When the job reached a terminal status (ISO 8601).
     */
    concludedAt: string | null;

    /**
     * For an agent managed by config as code: what an apply of the config did with the
     * job. LIVE_AS_TESTED: the config has the job's changes as they were tested.
     * LIVE_WITH_CHANGES: it has all of them, with other edits in the same settings.
     * UNDONE: the changes were live and a later apply took them out. OUT_OF_DATE: the
     * job waited, and an apply changed the same settings to something else, so it
     * ended. Null when no apply decided it.
     */
    configOutcome: 'LIVE_AS_TESTED' | 'LIVE_WITH_CHANGES' | 'UNDONE' | 'OUT_OF_DATE' | null;

    /**
     * The version of the agent made by the apply that `configOutcome` is about. Null
     * with it.
     */
    configVersionId: string | null;

    /**
     * When the job was created (ISO 8601).
     */
    createdAt: string;

    currentValue: number | null;

    customerIntegrationId: string | null;

    /**
     * What the person who dismissed the job wrote about why. Null when they wrote
     * nothing.
     */
    dismissNote: string | null;

    /**
     * Why the job was dismissed: NOT_A_REAL_PROBLEM, FIX_IS_WRONG, WANTED_BEHAVIOUR
     * (the agent should keep doing this), OTHER, or PULL_REQUEST_CLOSED (its pull
     * request on GitHub was closed without merging). Null unless it was dismissed with
     * a reason.
     */
    dismissReason:
      | 'NOT_A_REAL_PROBLEM'
      | 'FIX_IS_WRONG'
      | 'WANTED_BEHAVIOUR'
      | 'OTHER'
      | 'PULL_REQUEST_CLOSED'
      | null;

    /**
     * When a person dismissed the job (ISO 8601). Null unless it was.
     */
    dismissedAt: string | null;

    /**
     * Who dismissed the job. Null unless a person did.
     */
    dismissedByUserId: string | null;

    /**
     * What a promoted job's fix did on the agent's live calls and chats since it went
     * live.
     */
    effect: AutoimproveJobAPI.AutoimproveJobEffect | null;

    finalReport: string | null;

    initiatedByUserId: string | null;

    issueId: string | null;

    /**
     * When rolling the job back also reopened the issue it had resolved (ISO 8601).
     * Null when the issue stayed as it was. Roark does not start another job for a
     * reopened issue by itself.
     */
    issueReopenedAt: string | null;

    iterationCount: number;

    maxIterations: number;

    maxSimCalls: number;

    objectiveId: string | null;

    objectiveLabel: string;

    /**
     * The metric the job moves. Null while the job has yet to create one, for an
     * objective no metric measures.
     */
    objectiveMetricDefinitionId: string | null;

    organizationId: string;

    projectId: string;

    /**
     * When the job was promoted (ISO 8601). Null until it is.
     */
    promotedAt: string | null;

    /**
     * Who promoted the job. Null when it is not promoted, or when Roark promoted it on
     * its own.
     */
    promotedByUserId: string | null;

    /**
     * For an agent hosted on Roark: the version that promoting the job published. Null
     * until then.
     */
    promotedVersionId: string | null;

    /**
     * When the promoted changes were rolled back (ISO 8601). Null otherwise.
     */
    rolledBackAt: string | null;

    /**
     * Who rolled the promoted version back. Null until a person does.
     */
    rolledBackByUserId: string | null;

    /**
     * How many of the Autoimprove suite's cases ran on the changes. Fewer than
     * savedTestsCasesTotal when the month's suite test calls paid for only some. Null
     * until the suite ran on the changes.
     */
    savedTestsCasesChecked: number | null;

    /**
     * How many cases the Autoimprove suite held when it ran on the changes. Null until
     * it ran.
     */
    savedTestsCasesTotal: number | null;

    /**
     * When the agent's Autoimprove suite was last run on the job's changes (ISO 8601).
     * Null until it was.
     */
    savedTestsCheckedAt: string | null;

    /**
     * The run of the agent's Autoimprove suite on the job's changes. Null when none
     * ran.
     */
    savedTestsCopyRunPlanJobId: string | null;

    /**
     * The run of the Autoimprove suite on the live agent that the changes were
     * compared with. Null when none ran.
     */
    savedTestsLiveRunPlanJobId: string | null;

    /**
     * The suite checks that passed on the live agent and failed on the changes. Null
     * unless REGRESSED.
     */
    savedTestsRegressedMetricDefinitionIds: Array<string> | null;

    /**
     * How the agent's Autoimprove suite did on the job's changes before it was
     * offered: PASSED, REGRESSED (a suite check that passes on the live agent failed
     * on the changes, so the job was not offered), NO_SAVED_TESTS (the agent has no
     * suite yet), BUDGET_USED (the suite's share of the month's automatic-fix budget
     * could not pay for the run) or NO_VERDICT (the run graded nothing). Null until a
     * job reaches that step.
     */
    savedTestsResult: 'PASSED' | 'REGRESSED' | 'NO_SAVED_TESTS' | 'BUDGET_USED' | 'NO_VERDICT' | null;

    /**
     * The second try of the suite cases that failed on the changes and passed on the
     * live agent. Null when no case needed one.
     */
    savedTestsRetryRunPlanJobId: string | null;

    simCallsUsed: number;

    stagingAgentId: string;

    /**
     * For an agent hosted on Roark: the version that was live when the job copied its
     * settings. Rolling back returns to it. Null for every other agent.
     */
    stagingBaseVersionId: string | null;

    stagingKind: 'DESIGNATED' | 'SHADOW' | 'CHANNEL' | 'VERSION';

    status:
      | 'RUNNING'
      | 'NEEDS_INPUT'
      | 'PAUSED'
      | 'AWAITING_PROMOTE'
      | 'PROMOTED'
      | 'NO_FIX'
      | 'CANCELLED'
      | 'FAILED'
      | 'DISMISSED'
      | 'NOT_REPRODUCED';

    targetValue: number;

    trigger: 'ISSUE' | 'RUN_THRESHOLD_FAILED' | 'USER' | 'DEGRADATION';

    /**
     * When the job last changed (ISO 8601).
     */
    updatedAt: string;

    validationRunPlanId: string | null;

    workingMemory: string | null;
  }
}

export interface AutoimproveJobGetByIDResponse {
  data: AutoimproveJobGetByIDResponse.Data;
}

export namespace AutoimproveJobGetByIDResponse {
  /**
   * One Autoimprove job: Roark autonomously improving one agent toward one objective
   * metric. Roark only ever changes a staging copy: a shadow clone by default, or a
   * copy of the agent's own settings for an agent hosted on Roark. Production
   * changes only when verified changes are promoted, or when you roll that promotion
   * back.
   */
  export interface Data {
    id: string;

    agentId: string;

    baselineValue: number | null;

    /**
     * When the job reached a terminal status (ISO 8601).
     */
    concludedAt: string | null;

    /**
     * For an agent managed by config as code: what to change in its config. While the
     * job is in AWAITING_PROMOTE, the change that makes it live; once it is live
     * through the config, the change that undoes it. Worked out from the agent's live
     * settings on each read. Null for any other job, and when it cannot be worked out.
     */
    configChange: Data.ConfigChange | null;

    /**
     * For an agent managed by config as code: what an apply of the config did with the
     * job. LIVE_AS_TESTED: the config has the job's changes as they were tested.
     * LIVE_WITH_CHANGES: it has all of them, with other edits in the same settings.
     * UNDONE: the changes were live and a later apply took them out. OUT_OF_DATE: the
     * job waited, and an apply changed the same settings to something else, so it
     * ended. Null when no apply decided it.
     */
    configOutcome: 'LIVE_AS_TESTED' | 'LIVE_WITH_CHANGES' | 'UNDONE' | 'OUT_OF_DATE' | null;

    /**
     * The version of the agent made by the apply that `configOutcome` is about. Null
     * with it.
     */
    configVersionId: string | null;

    /**
     * When the job was created (ISO 8601).
     */
    createdAt: string;

    currentValue: number | null;

    customerIntegrationId: string | null;

    /**
     * What the person who dismissed the job wrote about why. Null when they wrote
     * nothing.
     */
    dismissNote: string | null;

    /**
     * Why the job was dismissed: NOT_A_REAL_PROBLEM, FIX_IS_WRONG, WANTED_BEHAVIOUR
     * (the agent should keep doing this), OTHER, or PULL_REQUEST_CLOSED (its pull
     * request on GitHub was closed without merging). Null unless it was dismissed with
     * a reason.
     */
    dismissReason:
      | 'NOT_A_REAL_PROBLEM'
      | 'FIX_IS_WRONG'
      | 'WANTED_BEHAVIOUR'
      | 'OTHER'
      | 'PULL_REQUEST_CLOSED'
      | null;

    /**
     * When a person dismissed the job (ISO 8601). Null unless it was.
     */
    dismissedAt: string | null;

    /**
     * Who dismissed the job. Null unless a person did.
     */
    dismissedByUserId: string | null;

    /**
     * What a promoted job's fix did on the agent's live calls and chats since it went
     * live.
     */
    effect: AutoimproveJobAPI.AutoimproveJobEffect | null;

    finalReport: string | null;

    initiatedByUserId: string | null;

    issueId: string | null;

    /**
     * When rolling the job back also reopened the issue it had resolved (ISO 8601).
     * Null when the issue stayed as it was. Roark does not start another job for a
     * reopened issue by itself.
     */
    issueReopenedAt: string | null;

    iterationCount: number;

    /**
     * The full worklog, oldest first.
     */
    logEntries: Array<AutoimproveJobAPI.AutoimproveLogEntry>;

    maxIterations: number;

    maxSimCalls: number;

    objectiveId: string | null;

    objectiveLabel: string;

    /**
     * The metric the job moves. Null while the job has yet to create one, for an
     * objective no metric measures.
     */
    objectiveMetricDefinitionId: string | null;

    organizationId: string;

    projectId: string;

    /**
     * When the job was promoted (ISO 8601). Null until it is.
     */
    promotedAt: string | null;

    /**
     * Who promoted the job. Null when it is not promoted, or when Roark promoted it on
     * its own.
     */
    promotedByUserId: string | null;

    /**
     * For an agent hosted on Roark: the version that promoting the job published. Null
     * until then.
     */
    promotedVersionId: string | null;

    /**
     * The GitHub pull request that makes the fix live, for an agent managed by config
     * as code whose repository is connected. Null when there is none.
     */
    pullRequest: AutoimproveJobAPI.AutoimproveJobPullRequest | null;

    /**
     * When the promoted changes were rolled back (ISO 8601). Null otherwise.
     */
    rolledBackAt: string | null;

    /**
     * Who rolled the promoted version back. Null until a person does.
     */
    rolledBackByUserId: string | null;

    /**
     * How many of the Autoimprove suite's cases ran on the changes. Fewer than
     * savedTestsCasesTotal when the month's suite test calls paid for only some. Null
     * until the suite ran on the changes.
     */
    savedTestsCasesChecked: number | null;

    /**
     * How many cases the Autoimprove suite held when it ran on the changes. Null until
     * it ran.
     */
    savedTestsCasesTotal: number | null;

    /**
     * When the agent's Autoimprove suite was last run on the job's changes (ISO 8601).
     * Null until it was.
     */
    savedTestsCheckedAt: string | null;

    /**
     * The run of the agent's Autoimprove suite on the job's changes. Null when none
     * ran.
     */
    savedTestsCopyRunPlanJobId: string | null;

    /**
     * The run of the Autoimprove suite on the live agent that the changes were
     * compared with. Null when none ran.
     */
    savedTestsLiveRunPlanJobId: string | null;

    /**
     * The suite checks that passed on the live agent and failed on the changes. Null
     * unless REGRESSED.
     */
    savedTestsRegressedMetricDefinitionIds: Array<string> | null;

    /**
     * How the agent's Autoimprove suite did on the job's changes before it was
     * offered: PASSED, REGRESSED (a suite check that passes on the live agent failed
     * on the changes, so the job was not offered), NO_SAVED_TESTS (the agent has no
     * suite yet), BUDGET_USED (the suite's share of the month's automatic-fix budget
     * could not pay for the run) or NO_VERDICT (the run graded nothing). Null until a
     * job reaches that step.
     */
    savedTestsResult: 'PASSED' | 'REGRESSED' | 'NO_SAVED_TESTS' | 'BUDGET_USED' | 'NO_VERDICT' | null;

    /**
     * The second try of the suite cases that failed on the changes and passed on the
     * live agent. Null when no case needed one.
     */
    savedTestsRetryRunPlanJobId: string | null;

    simCallsUsed: number;

    stagingAgentId: string;

    /**
     * For an agent hosted on Roark: the version that was live when the job copied its
     * settings. Rolling back returns to it. Null for every other agent.
     */
    stagingBaseVersionId: string | null;

    stagingKind: 'DESIGNATED' | 'SHADOW' | 'CHANNEL' | 'VERSION';

    status:
      | 'RUNNING'
      | 'NEEDS_INPUT'
      | 'PAUSED'
      | 'AWAITING_PROMOTE'
      | 'PROMOTED'
      | 'NO_FIX'
      | 'CANCELLED'
      | 'FAILED'
      | 'DISMISSED'
      | 'NOT_REPRODUCED';

    targetValue: number;

    trigger: 'ISSUE' | 'RUN_THRESHOLD_FAILED' | 'USER' | 'DEGRADATION';

    /**
     * When the job last changed (ISO 8601).
     */
    updatedAt: string;

    validationRunPlanId: string | null;

    workingMemory: string | null;
  }

  export namespace Data {
    /**
     * For an agent managed by config as code: what to change in its config. While the
     * job is in AWAITING_PROMOTE, the change that makes it live; once it is live
     * through the config, the change that undoes it. Worked out from the agent's live
     * settings on each read. Null for any other job, and when it cannot be worked out.
     */
    export interface ConfigChange {
      commitSha: string | null;

      files: Array<ConfigChange.File>;

      leftOut: Array<ConfigChange.LeftOut>;

      note: string | null;

      purpose: 'APPLY' | 'UNDO';

      text: string;

      title: string;
    }

    export namespace ConfigChange {
      export interface File {
        action: 'SET' | 'INSERT' | 'REMOVE' | 'REPLACE';

        afterLine: string | null;

        file: string | null;

        hint: string | null;

        instruction: string;

        lines: string;

        promptText: string | null;

        settings: Array<string>;

        takeOut: Array<string>;
      }

      export interface LeftOut {
        reason: string;

        settings: Array<string>;
      }
    }
  }
}

export interface AutoimproveJobPromoteResponse {
  /**
   * One Autoimprove job: Roark autonomously improving one agent toward one objective
   * metric. Roark only ever changes a staging copy: a shadow clone by default, or a
   * copy of the agent's own settings for an agent hosted on Roark. Production
   * changes only when verified changes are promoted, or when you roll that promotion
   * back.
   */
  data: AutoimproveJobPromoteResponse.Data;
}

export namespace AutoimproveJobPromoteResponse {
  /**
   * One Autoimprove job: Roark autonomously improving one agent toward one objective
   * metric. Roark only ever changes a staging copy: a shadow clone by default, or a
   * copy of the agent's own settings for an agent hosted on Roark. Production
   * changes only when verified changes are promoted, or when you roll that promotion
   * back.
   */
  export interface Data {
    id: string;

    agentId: string;

    baselineValue: number | null;

    /**
     * When the job reached a terminal status (ISO 8601).
     */
    concludedAt: string | null;

    /**
     * For an agent managed by config as code: what an apply of the config did with the
     * job. LIVE_AS_TESTED: the config has the job's changes as they were tested.
     * LIVE_WITH_CHANGES: it has all of them, with other edits in the same settings.
     * UNDONE: the changes were live and a later apply took them out. OUT_OF_DATE: the
     * job waited, and an apply changed the same settings to something else, so it
     * ended. Null when no apply decided it.
     */
    configOutcome: 'LIVE_AS_TESTED' | 'LIVE_WITH_CHANGES' | 'UNDONE' | 'OUT_OF_DATE' | null;

    /**
     * The version of the agent made by the apply that `configOutcome` is about. Null
     * with it.
     */
    configVersionId: string | null;

    /**
     * When the job was created (ISO 8601).
     */
    createdAt: string;

    currentValue: number | null;

    customerIntegrationId: string | null;

    /**
     * What the person who dismissed the job wrote about why. Null when they wrote
     * nothing.
     */
    dismissNote: string | null;

    /**
     * Why the job was dismissed: NOT_A_REAL_PROBLEM, FIX_IS_WRONG, WANTED_BEHAVIOUR
     * (the agent should keep doing this), OTHER, or PULL_REQUEST_CLOSED (its pull
     * request on GitHub was closed without merging). Null unless it was dismissed with
     * a reason.
     */
    dismissReason:
      | 'NOT_A_REAL_PROBLEM'
      | 'FIX_IS_WRONG'
      | 'WANTED_BEHAVIOUR'
      | 'OTHER'
      | 'PULL_REQUEST_CLOSED'
      | null;

    /**
     * When a person dismissed the job (ISO 8601). Null unless it was.
     */
    dismissedAt: string | null;

    /**
     * Who dismissed the job. Null unless a person did.
     */
    dismissedByUserId: string | null;

    /**
     * What a promoted job's fix did on the agent's live calls and chats since it went
     * live.
     */
    effect: AutoimproveJobAPI.AutoimproveJobEffect | null;

    finalReport: string | null;

    initiatedByUserId: string | null;

    issueId: string | null;

    /**
     * When rolling the job back also reopened the issue it had resolved (ISO 8601).
     * Null when the issue stayed as it was. Roark does not start another job for a
     * reopened issue by itself.
     */
    issueReopenedAt: string | null;

    iterationCount: number;

    maxIterations: number;

    maxSimCalls: number;

    objectiveId: string | null;

    objectiveLabel: string;

    /**
     * The metric the job moves. Null while the job has yet to create one, for an
     * objective no metric measures.
     */
    objectiveMetricDefinitionId: string | null;

    organizationId: string;

    projectId: string;

    /**
     * When the job was promoted (ISO 8601). Null until it is.
     */
    promotedAt: string | null;

    /**
     * Who promoted the job. Null when it is not promoted, or when Roark promoted it on
     * its own.
     */
    promotedByUserId: string | null;

    /**
     * For an agent hosted on Roark: the version that promoting the job published. Null
     * until then.
     */
    promotedVersionId: string | null;

    /**
     * When the promoted changes were rolled back (ISO 8601). Null otherwise.
     */
    rolledBackAt: string | null;

    /**
     * Who rolled the promoted version back. Null until a person does.
     */
    rolledBackByUserId: string | null;

    /**
     * How many of the Autoimprove suite's cases ran on the changes. Fewer than
     * savedTestsCasesTotal when the month's suite test calls paid for only some. Null
     * until the suite ran on the changes.
     */
    savedTestsCasesChecked: number | null;

    /**
     * How many cases the Autoimprove suite held when it ran on the changes. Null until
     * it ran.
     */
    savedTestsCasesTotal: number | null;

    /**
     * When the agent's Autoimprove suite was last run on the job's changes (ISO 8601).
     * Null until it was.
     */
    savedTestsCheckedAt: string | null;

    /**
     * The run of the agent's Autoimprove suite on the job's changes. Null when none
     * ran.
     */
    savedTestsCopyRunPlanJobId: string | null;

    /**
     * The run of the Autoimprove suite on the live agent that the changes were
     * compared with. Null when none ran.
     */
    savedTestsLiveRunPlanJobId: string | null;

    /**
     * The suite checks that passed on the live agent and failed on the changes. Null
     * unless REGRESSED.
     */
    savedTestsRegressedMetricDefinitionIds: Array<string> | null;

    /**
     * How the agent's Autoimprove suite did on the job's changes before it was
     * offered: PASSED, REGRESSED (a suite check that passes on the live agent failed
     * on the changes, so the job was not offered), NO_SAVED_TESTS (the agent has no
     * suite yet), BUDGET_USED (the suite's share of the month's automatic-fix budget
     * could not pay for the run) or NO_VERDICT (the run graded nothing). Null until a
     * job reaches that step.
     */
    savedTestsResult: 'PASSED' | 'REGRESSED' | 'NO_SAVED_TESTS' | 'BUDGET_USED' | 'NO_VERDICT' | null;

    /**
     * The second try of the suite cases that failed on the changes and passed on the
     * live agent. Null when no case needed one.
     */
    savedTestsRetryRunPlanJobId: string | null;

    simCallsUsed: number;

    stagingAgentId: string;

    /**
     * For an agent hosted on Roark: the version that was live when the job copied its
     * settings. Rolling back returns to it. Null for every other agent.
     */
    stagingBaseVersionId: string | null;

    stagingKind: 'DESIGNATED' | 'SHADOW' | 'CHANNEL' | 'VERSION';

    status:
      | 'RUNNING'
      | 'NEEDS_INPUT'
      | 'PAUSED'
      | 'AWAITING_PROMOTE'
      | 'PROMOTED'
      | 'NO_FIX'
      | 'CANCELLED'
      | 'FAILED'
      | 'DISMISSED'
      | 'NOT_REPRODUCED';

    targetValue: number;

    trigger: 'ISSUE' | 'RUN_THRESHOLD_FAILED' | 'USER' | 'DEGRADATION';

    /**
     * When the job last changed (ISO 8601).
     */
    updatedAt: string;

    validationRunPlanId: string | null;

    workingMemory: string | null;
  }
}

export interface AutoimproveJobRollbackResponse {
  /**
   * One Autoimprove job: Roark autonomously improving one agent toward one objective
   * metric. Roark only ever changes a staging copy: a shadow clone by default, or a
   * copy of the agent's own settings for an agent hosted on Roark. Production
   * changes only when verified changes are promoted, or when you roll that promotion
   * back.
   */
  data: AutoimproveJobRollbackResponse.Data;
}

export namespace AutoimproveJobRollbackResponse {
  /**
   * One Autoimprove job: Roark autonomously improving one agent toward one objective
   * metric. Roark only ever changes a staging copy: a shadow clone by default, or a
   * copy of the agent's own settings for an agent hosted on Roark. Production
   * changes only when verified changes are promoted, or when you roll that promotion
   * back.
   */
  export interface Data {
    id: string;

    agentId: string;

    baselineValue: number | null;

    /**
     * When the job reached a terminal status (ISO 8601).
     */
    concludedAt: string | null;

    /**
     * For an agent managed by config as code: what an apply of the config did with the
     * job. LIVE_AS_TESTED: the config has the job's changes as they were tested.
     * LIVE_WITH_CHANGES: it has all of them, with other edits in the same settings.
     * UNDONE: the changes were live and a later apply took them out. OUT_OF_DATE: the
     * job waited, and an apply changed the same settings to something else, so it
     * ended. Null when no apply decided it.
     */
    configOutcome: 'LIVE_AS_TESTED' | 'LIVE_WITH_CHANGES' | 'UNDONE' | 'OUT_OF_DATE' | null;

    /**
     * The version of the agent made by the apply that `configOutcome` is about. Null
     * with it.
     */
    configVersionId: string | null;

    /**
     * When the job was created (ISO 8601).
     */
    createdAt: string;

    currentValue: number | null;

    customerIntegrationId: string | null;

    /**
     * What the person who dismissed the job wrote about why. Null when they wrote
     * nothing.
     */
    dismissNote: string | null;

    /**
     * Why the job was dismissed: NOT_A_REAL_PROBLEM, FIX_IS_WRONG, WANTED_BEHAVIOUR
     * (the agent should keep doing this), OTHER, or PULL_REQUEST_CLOSED (its pull
     * request on GitHub was closed without merging). Null unless it was dismissed with
     * a reason.
     */
    dismissReason:
      | 'NOT_A_REAL_PROBLEM'
      | 'FIX_IS_WRONG'
      | 'WANTED_BEHAVIOUR'
      | 'OTHER'
      | 'PULL_REQUEST_CLOSED'
      | null;

    /**
     * When a person dismissed the job (ISO 8601). Null unless it was.
     */
    dismissedAt: string | null;

    /**
     * Who dismissed the job. Null unless a person did.
     */
    dismissedByUserId: string | null;

    /**
     * What a promoted job's fix did on the agent's live calls and chats since it went
     * live.
     */
    effect: AutoimproveJobAPI.AutoimproveJobEffect | null;

    finalReport: string | null;

    initiatedByUserId: string | null;

    issueId: string | null;

    /**
     * When rolling the job back also reopened the issue it had resolved (ISO 8601).
     * Null when the issue stayed as it was. Roark does not start another job for a
     * reopened issue by itself.
     */
    issueReopenedAt: string | null;

    iterationCount: number;

    maxIterations: number;

    maxSimCalls: number;

    objectiveId: string | null;

    objectiveLabel: string;

    /**
     * The metric the job moves. Null while the job has yet to create one, for an
     * objective no metric measures.
     */
    objectiveMetricDefinitionId: string | null;

    organizationId: string;

    projectId: string;

    /**
     * When the job was promoted (ISO 8601). Null until it is.
     */
    promotedAt: string | null;

    /**
     * Who promoted the job. Null when it is not promoted, or when Roark promoted it on
     * its own.
     */
    promotedByUserId: string | null;

    /**
     * For an agent hosted on Roark: the version that promoting the job published. Null
     * until then.
     */
    promotedVersionId: string | null;

    /**
     * When the promoted changes were rolled back (ISO 8601). Null otherwise.
     */
    rolledBackAt: string | null;

    /**
     * Who rolled the promoted version back. Null until a person does.
     */
    rolledBackByUserId: string | null;

    /**
     * How many of the Autoimprove suite's cases ran on the changes. Fewer than
     * savedTestsCasesTotal when the month's suite test calls paid for only some. Null
     * until the suite ran on the changes.
     */
    savedTestsCasesChecked: number | null;

    /**
     * How many cases the Autoimprove suite held when it ran on the changes. Null until
     * it ran.
     */
    savedTestsCasesTotal: number | null;

    /**
     * When the agent's Autoimprove suite was last run on the job's changes (ISO 8601).
     * Null until it was.
     */
    savedTestsCheckedAt: string | null;

    /**
     * The run of the agent's Autoimprove suite on the job's changes. Null when none
     * ran.
     */
    savedTestsCopyRunPlanJobId: string | null;

    /**
     * The run of the Autoimprove suite on the live agent that the changes were
     * compared with. Null when none ran.
     */
    savedTestsLiveRunPlanJobId: string | null;

    /**
     * The suite checks that passed on the live agent and failed on the changes. Null
     * unless REGRESSED.
     */
    savedTestsRegressedMetricDefinitionIds: Array<string> | null;

    /**
     * How the agent's Autoimprove suite did on the job's changes before it was
     * offered: PASSED, REGRESSED (a suite check that passes on the live agent failed
     * on the changes, so the job was not offered), NO_SAVED_TESTS (the agent has no
     * suite yet), BUDGET_USED (the suite's share of the month's automatic-fix budget
     * could not pay for the run) or NO_VERDICT (the run graded nothing). Null until a
     * job reaches that step.
     */
    savedTestsResult: 'PASSED' | 'REGRESSED' | 'NO_SAVED_TESTS' | 'BUDGET_USED' | 'NO_VERDICT' | null;

    /**
     * The second try of the suite cases that failed on the changes and passed on the
     * live agent. Null when no case needed one.
     */
    savedTestsRetryRunPlanJobId: string | null;

    simCallsUsed: number;

    stagingAgentId: string;

    /**
     * For an agent hosted on Roark: the version that was live when the job copied its
     * settings. Rolling back returns to it. Null for every other agent.
     */
    stagingBaseVersionId: string | null;

    stagingKind: 'DESIGNATED' | 'SHADOW' | 'CHANNEL' | 'VERSION';

    status:
      | 'RUNNING'
      | 'NEEDS_INPUT'
      | 'PAUSED'
      | 'AWAITING_PROMOTE'
      | 'PROMOTED'
      | 'NO_FIX'
      | 'CANCELLED'
      | 'FAILED'
      | 'DISMISSED'
      | 'NOT_REPRODUCED';

    targetValue: number;

    trigger: 'ISSUE' | 'RUN_THRESHOLD_FAILED' | 'USER' | 'DEGRADATION';

    /**
     * When the job last changed (ISO 8601).
     */
    updatedAt: string;

    validationRunPlanId: string | null;

    workingMemory: string | null;
  }
}

export interface AutoimproveJobSendGuidanceResponse {
  data: AutoimproveJobSendGuidanceResponse.Data;
}

export namespace AutoimproveJobSendGuidanceResponse {
  export interface Data {
    accepted: true;
  }
}

export interface AutoimproveJobCreateParams {
  /**
   * The production agent to improve. It is never modified until you promote.
   */
  agentId: string;

  /**
   * The provider integration whose credentials Roark uses. Omit to use the project's
   * active integration for the agent's provider. The integration must have agent
   * config writes enabled. Not needed for an agent hosted on Roark.
   */
  customerIntegrationId?: string;

  /**
   * The issue this job fixes. It must be in this project, and its conversations must
   * be with agentId. The job then counts as the issue's fix: Roark starts no
   * automatic fix for it, and the issue links to the job.
   */
  issueId?: string;

  /**
   * Cap on decision turns. Defaults to 50.
   */
  maxIterations?: number;

  /**
   * Cap on simulated calls dialed. Defaults to 200.
   */
  maxSimCalls?: number;

  /**
   * Human-readable label for the objective, shown everywhere the job appears.
   * Required with objectiveMetricDefinitionId.
   */
  objectiveLabel?: string;

  /**
   * The metric that defines success: a pass/fail metric, or a threshold variant of a
   * scale metric (for example "PII Handling >= 4"). Roark measures the pass rate of
   * this metric across simulated calls. Required unless issueId is set; with issueId
   * and no metric, the job is started with the defaults of a one-click issue fix
   * (the issue's check or one Roark writes from it, 90%, at most 50 simulated
   * calls).
   */
  objectiveMetricDefinitionId?: string;

  /**
   * An existing agent to stage changes on instead of the default shadow clone. Must
   * be a different agent from agentId, on the same provider. Does not apply to an
   * agent hosted on Roark.
   */
  stagingAgentId?: string;

  /**
   * The pass-rate percentage that counts as fixed. Defaults to 90, the only value an
   * issue fix without objectiveMetricDefinitionId takes.
   */
  targetValue?: number;

  /**
   * An existing simulation run plan to validate with. Omit to let Roark author its
   * own suite.
   */
  validationRunPlanId?: string;
}

export interface AutoimproveJobAnswerQuestionParams {
  /**
   * The message for Roark.
   */
  text: string;
}

export interface AutoimproveJobDismissParams {
  /**
   * Why, in your own words. Up to 2000 characters.
   */
  note?: string | null;

  /**
   * Why you are turning the job down: NOT_A_REAL_PROBLEM, FIX_IS_WRONG,
   * WANTED_BEHAVIOUR (the agent should keep doing this) or OTHER.
   */
  reason?: 'NOT_A_REAL_PROBLEM' | 'FIX_IS_WRONG' | 'WANTED_BEHAVIOUR' | 'OTHER' | null;
}

export interface AutoimproveJobRollbackParams {
  /**
   * Also reopen the issue the job resolved, in the same step. The issue is reopened,
   * not counted as a regression, and Roark does not start another job for it by
   * itself: start the next one yourself. Ignored when the job's issue is not
   * resolved by this job (already open, resolved another way, or none). Defaults to
   * false.
   */
  reopenIssue?: boolean;
}

export interface AutoimproveJobSendGuidanceParams {
  /**
   * The message for Roark.
   */
  text: string;
}

export declare namespace AutoimproveJob {
  export {
    type AutoimproveLogEntry as AutoimproveLogEntry,
    type AutoimproveJobEffect as AutoimproveJobEffect,
    type AutoimproveJobPullRequest as AutoimproveJobPullRequest,
    type AutoimproveJobCreateResponse as AutoimproveJobCreateResponse,
    type AutoimproveJobListResponse as AutoimproveJobListResponse,
    type AutoimproveJobAnswerQuestionResponse as AutoimproveJobAnswerQuestionResponse,
    type AutoimproveJobCancelResponse as AutoimproveJobCancelResponse,
    type AutoimproveJobCreatePullRequestResponse as AutoimproveJobCreatePullRequestResponse,
    type AutoimproveJobDismissResponse as AutoimproveJobDismissResponse,
    type AutoimproveJobGetByIDResponse as AutoimproveJobGetByIDResponse,
    type AutoimproveJobPromoteResponse as AutoimproveJobPromoteResponse,
    type AutoimproveJobRollbackResponse as AutoimproveJobRollbackResponse,
    type AutoimproveJobSendGuidanceResponse as AutoimproveJobSendGuidanceResponse,
    type AutoimproveJobCreateParams as AutoimproveJobCreateParams,
    type AutoimproveJobAnswerQuestionParams as AutoimproveJobAnswerQuestionParams,
    type AutoimproveJobDismissParams as AutoimproveJobDismissParams,
    type AutoimproveJobRollbackParams as AutoimproveJobRollbackParams,
    type AutoimproveJobSendGuidanceParams as AutoimproveJobSendGuidanceParams,
  };
}
