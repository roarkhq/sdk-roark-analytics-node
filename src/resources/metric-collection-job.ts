// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class MetricCollectionJob extends APIResource {
  /**
   * Creates a metric collection job for the specified calls or chats and metrics,
   * then triggers processing. Provide exactly one of callIds or chatIds. Pass
   * policyId to score with a metric policy’s settings (for example to re-score past
   * calls after changing which properties Property Verification checks); metrics
   * then defaults to every metric that policy collects.
   *
   * @example
   * ```ts
   * const metricCollectionJob =
   *   await client.metricCollectionJob.create();
   * ```
   */
  create(
    body: MetricCollectionJobCreateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MetricCollectionJobCreateResponse> {
    return this._client.post('/v1/metric/collection-jobs', { body, ...options });
  }

  /**
   * Returns a paginated list of metric collection jobs for the project.
   *
   * @example
   * ```ts
   * const metricCollectionJobs =
   *   await client.metricCollectionJob.list();
   * ```
   */
  list(
    query: MetricCollectionJobListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MetricCollectionJobListResponse> {
    return this._client.get('/v1/metric/collection-jobs', { query, ...options });
  }

  /**
   * Stops a metric collection job that has not finished. No further conversations
   * are processed and the job ends in CANCELED.
   *
   * Items the job had not reached are marked SKIPPED. Metric values already produced
   * are kept, and items that were mid-computation when the cancel arrived may still
   * complete. Only the items that completed are billed.
   *
   * Safe to call more than once: a job that has already finished (COMPLETED, FAILED,
   * or CANCELED) is returned unchanged.
   *
   * @example
   * ```ts
   * const response = await client.metricCollectionJob.cancel(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  cancel(jobID: string, options?: RequestOptions): APIPromise<MetricCollectionJobCancelResponse> {
    return this._client.post(path`/v1/metric/collection-jobs/${jobID}/cancel`, options);
  }

  /**
   * Works out what POST /v1/metric/collection-jobs would grade and cost for the same
   * input, without creating a job or holding credit. The cost is the figure the job
   * would hold credit for. Comparing stored figures (`sourceValues: STORED`) on
   * thresholds costs nothing.
   *
   * @example
   * ```ts
   * const response =
   *   await client.metricCollectionJob.estimate();
   * ```
   */
  estimate(
    body: MetricCollectionJobEstimateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MetricCollectionJobEstimateResponse> {
    return this._client.post('/v1/metric/collection-jobs/estimate', { body, ...options });
  }

  /**
   * Returns a specific metric collection job with progress information.
   *
   * @example
   * ```ts
   * const response = await client.metricCollectionJob.getByID(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  getByID(jobID: string, options?: RequestOptions): APIPromise<MetricCollectionJobGetByIDResponse> {
    return this._client.get(path`/v1/metric/collection-jobs/${jobID}`, options);
  }
}

export interface MetricCollectionJobCreateResponse {
  /**
   * A metric collection job that processes metrics for calls or chats
   */
  data: MetricCollectionJobCreateResponse.Data;
}

export namespace MetricCollectionJobCreateResponse {
  /**
   * A metric collection job that processes metrics for calls or chats
   */
  export interface Data {
    /**
     * Unique identifier of the metric collection job
     */
    id: string;

    /**
     * When the job completed
     */
    completedAt: string | null;

    /**
     * Number of items that finished without failing: a value was written, or the
     * metric did not apply to the conversation
     */
    completedItems: number;

    /**
     * When the job was created
     */
    createdAt: string;

    /**
     * Why the job failed or, on a COMPLETED job with failedItems above 0, why those
     * items failed
     */
    errorMessage: string | null;

    /**
     * Number of items that could not be computed, for example because an artifact the
     * metric reads (such as diarization) failed to generate
     */
    failedItems: number;

    /**
     * IDs of the metric policies that triggered this job
     */
    policyIds: Array<string>;

    /**
     * When the job started processing
     */
    startedAt: string | null;

    /**
     * Current status of the job
     */
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELED';

    /**
     * Total number of call-metric pairs to process
     */
    totalItems: number;

    /**
     * What triggered this job
     */
    triggeredBy: 'USER_MANUAL' | 'USER_API' | 'METRIC_POLICY' | 'SIMULATION';

    /**
     * When the job was last updated
     */
    updatedAt: string;
  }
}

/**
 * Paginated list of metric collection jobs
 */
export interface MetricCollectionJobListResponse {
  data: Array<MetricCollectionJobListResponse.Data>;

  pagination: MetricCollectionJobListResponse.Pagination;
}

export namespace MetricCollectionJobListResponse {
  /**
   * A metric collection job that processes metrics for calls or chats
   */
  export interface Data {
    /**
     * Unique identifier of the metric collection job
     */
    id: string;

    /**
     * When the job completed
     */
    completedAt: string | null;

    /**
     * Number of items that finished without failing: a value was written, or the
     * metric did not apply to the conversation
     */
    completedItems: number;

    /**
     * When the job was created
     */
    createdAt: string;

    /**
     * Why the job failed or, on a COMPLETED job with failedItems above 0, why those
     * items failed
     */
    errorMessage: string | null;

    /**
     * Number of items that could not be computed, for example because an artifact the
     * metric reads (such as diarization) failed to generate
     */
    failedItems: number;

    /**
     * IDs of the metric policies that triggered this job
     */
    policyIds: Array<string>;

    /**
     * When the job started processing
     */
    startedAt: string | null;

    /**
     * Current status of the job
     */
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELED';

    /**
     * Total number of call-metric pairs to process
     */
    totalItems: number;

    /**
     * What triggered this job
     */
    triggeredBy: 'USER_MANUAL' | 'USER_API' | 'METRIC_POLICY' | 'SIMULATION';

    /**
     * When the job was last updated
     */
    updatedAt: string;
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

export interface MetricCollectionJobCancelResponse {
  /**
   * A metric collection job that processes metrics for calls or chats
   */
  data: MetricCollectionJobCancelResponse.Data;
}

export namespace MetricCollectionJobCancelResponse {
  /**
   * A metric collection job that processes metrics for calls or chats
   */
  export interface Data {
    /**
     * Unique identifier of the metric collection job
     */
    id: string;

    /**
     * When the job completed
     */
    completedAt: string | null;

    /**
     * Number of items that finished without failing: a value was written, or the
     * metric did not apply to the conversation
     */
    completedItems: number;

    /**
     * When the job was created
     */
    createdAt: string;

    /**
     * Why the job failed or, on a COMPLETED job with failedItems above 0, why those
     * items failed
     */
    errorMessage: string | null;

    /**
     * Number of items that could not be computed, for example because an artifact the
     * metric reads (such as diarization) failed to generate
     */
    failedItems: number;

    /**
     * IDs of the metric policies that triggered this job
     */
    policyIds: Array<string>;

    /**
     * When the job started processing
     */
    startedAt: string | null;

    /**
     * Current status of the job
     */
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELED';

    /**
     * Total number of call-metric pairs to process
     */
    totalItems: number;

    /**
     * What triggered this job
     */
    triggeredBy: 'USER_MANUAL' | 'USER_API' | 'METRIC_POLICY' | 'SIMULATION';

    /**
     * When the job was last updated
     */
    updatedAt: string;
  }
}

export interface MetricCollectionJobEstimateResponse {
  /**
   * What a metric collection job would grade and cost, worked out without creating
   * it
   */
  data: MetricCollectionJobEstimateResponse.Data;
}

export namespace MetricCollectionJobEstimateResponse {
  /**
   * What a metric collection job would grade and cost, worked out without creating
   * it
   */
  export interface Data {
    /**
     * How many of them are billed. Thresholds and free metrics are not.
     */
    billedMetricCount: number;

    /**
     * Calls or chats the job would grade
     */
    conversationCount: number;

    /**
     * Their total length in minutes, as metrics are priced per minute
     */
    conversationMinutes: number;

    /**
     * What the job would cost, in millionths of a US dollar: the same figure its
     * credit hold uses. 0 when nothing in it is billed.
     */
    estimatedCostMicros: number;

    /**
     * Metrics the job would run, including the source metrics of thresholds it
     * measures again
     */
    metricCount: number;
  }
}

export interface MetricCollectionJobGetByIDResponse {
  /**
   * A metric collection job that processes metrics for calls or chats
   */
  data: MetricCollectionJobGetByIDResponse.Data;
}

export namespace MetricCollectionJobGetByIDResponse {
  /**
   * A metric collection job that processes metrics for calls or chats
   */
  export interface Data {
    /**
     * Unique identifier of the metric collection job
     */
    id: string;

    /**
     * When the job completed
     */
    completedAt: string | null;

    /**
     * Number of items that finished without failing: a value was written, or the
     * metric did not apply to the conversation
     */
    completedItems: number;

    /**
     * When the job was created
     */
    createdAt: string;

    /**
     * Why the job failed or, on a COMPLETED job with failedItems above 0, why those
     * items failed
     */
    errorMessage: string | null;

    /**
     * Number of items that could not be computed, for example because an artifact the
     * metric reads (such as diarization) failed to generate
     */
    failedItems: number;

    /**
     * IDs of the metric policies that triggered this job
     */
    policyIds: Array<string>;

    /**
     * When the job started processing
     */
    startedAt: string | null;

    /**
     * Current status of the job
     */
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELED';

    /**
     * Total number of call-metric pairs to process
     */
    totalItems: number;

    /**
     * What triggered this job
     */
    triggeredBy: 'USER_MANUAL' | 'USER_API' | 'METRIC_POLICY' | 'SIMULATION';

    /**
     * When the job was last updated
     */
    updatedAt: string;
  }
}

export interface MetricCollectionJobCreateParams {
  /**
   * Call IDs to collect metrics for. Mutually exclusive with chatIds. Max 500 per
   * request.
   */
  callIds?: Array<string>;

  /**
   * Chat IDs to collect metrics for. Mutually exclusive with callIds. Max 500 per
   * request.
   */
  chatIds?: Array<string>;

  /**
   * Metric definitions to collect. Max 20 per request. Required unless policyId is
   * given; with policyId, defaults to every metric that policy collects, and each
   * one listed must be in it.
   */
  metrics?: Array<MetricCollectionJobCreateParams.Metric>;

  /**
   * Optional. A metric policy (collector) whose settings to score with: each metric
   * runs at the version that policy runs it at, with its per-collector setting (such
   * as the properties Property Verification checks), instead of the metric's
   * default. A metric the policy runs at its default runs at its default here too.
   * The policy's conditions are not applied: the listed conversations are scored as
   * given. Use it to re-score past conversations after changing a policy's settings.
   */
  policyId?: string;

  /**
   * Where thresholds get the figures they compare. `MEASURE` (default) measures
   * their source metrics again in the job. `STORED` compares the figures already
   * stored for each conversation with the threshold's current limit and measures
   * nothing, so it costs nothing: use it after changing a limit. `STORED` takes
   * thresholds (and other metrics derived from another metric) only; a conversation
   * with no stored figure is skipped.
   */
  sourceValues?: 'STORED' | 'MEASURE';
}

export namespace MetricCollectionJobCreateParams {
  export interface Metric {
    id: string;
  }
}

export interface MetricCollectionJobListParams {
  /**
   * Cursor for pagination - use the nextCursor value from a previous response
   */
  after?: string;

  /**
   * Maximum number of jobs to return (default: 20, max: 50)
   */
  limit?: number;

  /**
   * Filter by job status
   */
  status?: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELED';
}

export interface MetricCollectionJobEstimateParams {
  /**
   * Call IDs to collect metrics for. Mutually exclusive with chatIds. Max 500 per
   * request.
   */
  callIds?: Array<string>;

  /**
   * Chat IDs to collect metrics for. Mutually exclusive with callIds. Max 500 per
   * request.
   */
  chatIds?: Array<string>;

  /**
   * Metric definitions to collect. Max 20 per request. Required unless policyId is
   * given; with policyId, defaults to every metric that policy collects, and each
   * one listed must be in it.
   */
  metrics?: Array<MetricCollectionJobEstimateParams.Metric>;

  /**
   * Optional. A metric policy (collector) whose settings to score with: each metric
   * runs at the version that policy runs it at, with its per-collector setting (such
   * as the properties Property Verification checks), instead of the metric's
   * default. A metric the policy runs at its default runs at its default here too.
   * The policy's conditions are not applied: the listed conversations are scored as
   * given. Use it to re-score past conversations after changing a policy's settings.
   */
  policyId?: string;

  /**
   * Where thresholds get the figures they compare. `MEASURE` (default) measures
   * their source metrics again in the job. `STORED` compares the figures already
   * stored for each conversation with the threshold's current limit and measures
   * nothing, so it costs nothing: use it after changing a limit. `STORED` takes
   * thresholds (and other metrics derived from another metric) only; a conversation
   * with no stored figure is skipped.
   */
  sourceValues?: 'STORED' | 'MEASURE';
}

export namespace MetricCollectionJobEstimateParams {
  export interface Metric {
    id: string;
  }
}

export declare namespace MetricCollectionJob {
  export {
    type MetricCollectionJobCreateResponse as MetricCollectionJobCreateResponse,
    type MetricCollectionJobListResponse as MetricCollectionJobListResponse,
    type MetricCollectionJobCancelResponse as MetricCollectionJobCancelResponse,
    type MetricCollectionJobEstimateResponse as MetricCollectionJobEstimateResponse,
    type MetricCollectionJobGetByIDResponse as MetricCollectionJobGetByIDResponse,
    type MetricCollectionJobCreateParams as MetricCollectionJobCreateParams,
    type MetricCollectionJobListParams as MetricCollectionJobListParams,
    type MetricCollectionJobEstimateParams as MetricCollectionJobEstimateParams,
  };
}
