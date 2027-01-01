// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Call extends APIResource {
  /**
   * Create a new call with recording, transcript, agents, and customers
   *
   * @example
   * ```ts
   * const call = await client.call.create({
   *   callDirection: 'INBOUND',
   *   interfaceType: 'PHONE',
   *   recordingUrl: 'https://example.com',
   *   startedAt: 'startedAt',
   * });
   * ```
   */
  create(body: CallCreateParams, options?: RequestOptions): APIPromise<CallCreateResponse> {
    return this._client.post('/v1/call', { body, ...options });
  }

  /**
   * Returns a paginated list of calls for the authenticated project. Pass agentId to
   * keep calls for specific agents, or properties[agent_name][eq] when you only have
   * the agent name. sortBy and sortDirection apply together with those filters.
   *
   * @example
   * ```ts
   * const calls = await client.call.list();
   * ```
   */
  list(
    query: CallListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CallListResponse> {
    return this._client.get('/v1/call', { query, ...options });
  }

  /**
   * Deletes a call by its ID. The call, its metrics and its analysis are hidden from
   * every read, and any analysis still running on it is cancelled. Returns 404 when
   * the call does not exist in this project or was already deleted.
   *
   * @example
   * ```ts
   * const call = await client.call.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  delete(callID: string, options?: RequestOptions): APIPromise<CallDeleteResponse> {
    return this._client.delete(path`/v1/call/${callID}`, options);
  }

  /**
   * Attach tool invocations that fired during a call to an already-existing call,
   * asynchronously after the call was created. Use this when the tool-call data
   * becomes available later than the call itself (e.g. a Roark simulation, or a call
   * submitted via POST /v1/call before its tools were ready). Writes are idempotent:
   * re-sending an invocation already present on the call (same tool name and timing)
   * is skipped, so retries converge instead of double-counting. Optionally pass
   * `metrics` to (re)score metrics over the newly attached tools, which triggers a
   * billed metric collection job and requires the `metric:create` permission.
   *
   * @example
   * ```ts
   * const response = await client.call.appendToolInvocations(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   {
   *     toolInvocations: [
   *       {
   *         name: 'name',
   *         parameters: { foo: 'string' },
   *         result: 'string',
   *         startOffsetMs: 0,
   *       },
   *     ],
   *   },
   * );
   * ```
   */
  appendToolInvocations(
    callID: string,
    body: CallAppendToolInvocationsParams,
    options?: RequestOptions,
  ): APIPromise<CallAppendToolInvocationsResponse> {
    return this._client.post(path`/v1/call/${callID}/tool-invocations`, { body, ...options });
  }

  /**
   * Deletes up to 100 calls by ID in one request. Each deleted call, its metrics and
   * its analysis are hidden from every read, and any analysis still running on it is
   * cancelled. IDs that do not exist in this project, or were already deleted, are
   * returned in notFoundCallIds and left untouched. The request succeeds even when
   * none of the calls are found. IDs are returned lowercase, each once.
   *
   * @example
   * ```ts
   * const response = await client.call.batchDelete({
   *   callIds: [
   *     '550e8400-e29b-41d4-a716-446655440000',
   *     '660e8400-e29b-41d4-a716-446655440001',
   *   ],
   * });
   * ```
   */
  batchDelete(body: CallBatchDeleteParams, options?: RequestOptions): APIPromise<CallBatchDeleteResponse> {
    return this._client.post('/v1/call/batch-delete', { body, ...options });
  }

  /**
   * Retrieve an existing call by its unique identifier
   *
   * @example
   * ```ts
   * const response = await client.call.getByID(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  getByID(callID: string, options?: RequestOptions): APIPromise<CallGetByIDResponse> {
    return this._client.get(path`/v1/call/${callID}`, options);
  }

  /**
   * The billable spend attributed to one call, split by cost type, with every cost
   * line behind it. Simulated calls include the costs their simulation incurred
   * before the call connected. Amounts are billable spend only, in exact
   * micro-dollars (`\*UsdMicros`) and dollars (`\*Usd`, for display). A simulated
   * call invalidated because nobody spoke on it, or by an issue on Roark's side, is
   * not charged: its total is 0 and it has no lines. Requires an API key with the
   * `billing:read` permission.
   *
   * @example
   * ```ts
   * const response = await client.call.getCost(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  getCost(callID: string, options?: RequestOptions): APIPromise<CallGetCostResponse> {
    return this._client.get(path`/v1/call/${callID}/cost`, options);
  }

  /**
   * Fetch the full transcript for a specific call. Optionally specify a
   * transcription source; otherwise the best available source is used automatically.
   *
   * @example
   * ```ts
   * const response = await client.call.getTranscript('callId');
   * ```
   */
  getTranscript(
    callID: string,
    query: CallGetTranscriptParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CallGetTranscriptResponse> {
    return this._client.get(path`/v1/call/${callID}/transcript`, { query, ...options });
  }

  /**
   * Fetch all call-level metrics for a specific call, including both
   * system-generated and custom metrics. Only returns rows from the **latest**
   * metric-collection job per metric — if the same metric has been recomputed, prior
   * runs are excluded and remain in the metric history. By default returns only
   * successfully computed metrics; pass `?status=all` to also include rows that
   * resolved as NOT_APPLICABLE / DATA_MISSING / ERROR (the `value` field is omitted
   * on those entries — check `captureStatus`).
   *
   * @example
   * ```ts
   * const response = await client.call.listMetrics('callId');
   * ```
   */
  listMetrics(
    callID: string,
    query: CallListMetricsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CallListMetricsResponse> {
    return this._client.get(path`/v1/call/${callID}/metrics`, { query, ...options });
  }

  /**
   * Fetch detailed sentiment analysis results for a specific call, including
   * emotional tone, key phrases, and sentiment scores.
   *
   * @example
   * ```ts
   * const response = await client.call.listSentimentRuns(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  listSentimentRuns(callID: string, options?: RequestOptions): APIPromise<CallListSentimentRunsResponse> {
    return this._client.get(path`/v1/call/${callID}/sentiment-run`, options);
  }

  /**
   * Add, overwrite or remove custom properties on an already-existing call. Use this
   * for data that becomes available after the call was created, e.g. an outcome your
   * system validates a few minutes later. Merge semantics: a value adds or
   * overwrites the property, null removes it, and properties left out are untouched.
   * The patch is applied whole or not at all: a property Roark sets itself, or a
   * value whose type differs from the type the project already stores that property
   * as, rejects the request with a 400 and nothing is written. A 409 means another
   * request created one of the properties with a different value type at the same
   * moment; nothing was written. Optionally pass `metrics` to (re)score metrics over
   * the updated properties, which triggers a billed metric collection job and
   * requires the `metric:create` permission.
   *
   * @example
   * ```ts
   * const response = await client.call.updateProperties(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   {
   *     properties: {
   *       partner_outcome: 'apr_returned',
   *       delivered_apr: '21.99',
   *     },
   *   },
   * );
   * ```
   */
  updateProperties(
    callID: string,
    body: CallUpdatePropertiesParams,
    options?: RequestOptions,
  ): APIPromise<CallUpdatePropertiesResponse> {
    return this._client.patch(path`/v1/call/${callID}/properties`, { body, ...options });
  }
}

export interface CallCreateResponse {
  /**
   * Response after creating a call
   */
  data: CallCreateResponse.Data;
}

export namespace CallCreateResponse {
  /**
   * Response after creating a call
   */
  export interface Data {
    /**
     * Unique identifier for the call
     */
    id: string;

    agents: Array<Data.Agent> | null;

    /**
     * Direction of the call (inbound or outbound)
     */
    callDirection: 'INBOUND' | 'OUTBOUND';

    createdAt: string | null;

    customers: Array<Data.Customer> | null;

    externalId: string | null;

    /**
     * ID of the project this call belongs to
     */
    projectId: string;

    /**
     * Timestamp when the call started
     */
    startedAt: string;

    status: 'RINGING' | 'IN_PROGRESS' | 'ENDED' | null;
  }

  export namespace Data {
    export interface Agent {
      id: string;

      /**
       * For an agent hosted on Roark, the version of it that handled the conversation
       */
      agentVersionId?: string | null;

      /**
       * Present and true when the agent has been deleted since. Its id then no longer
       * reads at `/v1/agent/{agentId}`.
       */
      deleted?: boolean;

      endpoint?: Agent.Endpoint | null;

      /**
       * The models the agent ran on, in order of first use where that is known, the rest
       * by kind: `LLM`, `STT`, `TTS`, `SPEECH_TO_SPEECH`. Empty when `modelsSource` is
       * null.
       */
      models?: Array<Agent.Model>;

      /**
       * Where `models` comes from. `REPORTED`: the models the conversation ran on.
       * `VERSION`: nothing was reported, so these are the models the agent version is
       * configured with, which a failover or a test of unsaved changes can differ from.
       * Null when neither is known.
       */
      modelsSource?: 'REPORTED' | 'VERSION' | null;

      /**
       * For an agent hosted on Roark, what voice isolation did on the call. The
       * recording keeps the call as it came in either way. Null on a chat, while the
       * call is in progress, and on a call nothing was reported for.
       */
      voiceIsolation?: Agent.VoiceIsolation | null;
    }

    export namespace Agent {
      export interface Endpoint {
        id: string;

        environment: string;

        phoneNumberE164?: string | null;
      }

      export interface Model {
        /**
         * What the model does: `LLM` writes the replies, `STT` transcribes the caller,
         * `TTS` speaks, and `SPEECH_TO_SPEECH` does all three.
         */
        kind: 'LLM' | 'STT' | 'TTS' | 'SPEECH_TO_SPEECH';

        /**
         * The model id, as reported
         */
        model: string;

        /**
         * Who serves the model, in upper case with underscores. Always set.
         */
        provider: string;

        /**
         * Present and true when this model is a backup that took over after another of its
         * kind failed
         */
        failover?: boolean;

        /**
         * The voice of a `TTS` or `SPEECH_TO_SPEECH` model
         */
        voiceId?: string;
      }

      /**
       * For an agent hosted on Roark, what voice isolation did on the call. The
       * recording keeps the call as it came in either way. Null on a chat, while the
       * call is in progress, and on a call nothing was reported for.
       */
      export interface VoiceIsolation {
        /**
         * The provider that isolated the voice. Null when none did.
         */
        provider: string | null;

        /**
         * How much speech in the call as it came in had nothing left of it once isolated,
         * in milliseconds. It counts background voices, and the caller if they were lost.
         * Null when it was not measured, which is not the same as 0.
         */
        removedSpeechMs: number | null;

        /**
         * `ON`: the agent listened to the isolated voice for the whole call.
         * `STEPPED_ASIDE`: it started so, then heard the rest of the call as it came in.
         * `OFF`: not used. A model's own noise filter is not reported here.
         */
        status: 'OFF' | 'ON' | 'STEPPED_ASIDE';

        /**
         * With `STEPPED_ASIDE`, where in the recording the agent started to hear the call
         * as it came in, in milliseconds. Null otherwise.
         */
        steppedAsideAtMs: number | null;

        /**
         * With `STEPPED_ASIDE`, why: `ERROR` when isolating failed, `TOO_SLOW` when it
         * fell behind the call. Others may be added. Null otherwise.
         */
        steppedAsideReason: string | null;
      }
    }

    export interface Customer {
      customerProfileId?: string | null;

      label?: string | null;

      phoneNumberE164?: string | null;
    }
  }
}

export interface CallListResponse {
  data: Array<CallListResponse.Data>;

  pagination: CallListResponse.Pagination;
}

export namespace CallListResponse {
  /**
   * Response containing call information
   */
  export interface Data {
    /**
     * Unique identifier for the call
     */
    id: string;

    /**
     * Direction of the call (inbound or outbound)
     */
    callDirection: 'INBOUND' | 'OUTBOUND';

    /**
     * What the call came through: PHONE for a phone line, WEB for a browser, DEVICE
     * for a device that started it with POST /v1/agent/{agentId}/conversations and
     * channel "device"
     */
    interfaceType: 'PHONE' | 'WEB' | 'DEVICE';

    /**
     * ID of the project this call belongs to
     */
    projectId: string;

    /**
     * Indicates the status of `recordingUrl`. `AVAILABLE`: signed URL returned.
     * `NOT_AVAILABLE`: no recording on file yet (e.g. still processing). `RESTRICTED`:
     * the calling API key does not have the `recording:read` permission and the URL
     * has been withheld.
     */
    recordingUrlAccess: 'AVAILABLE' | 'NOT_AVAILABLE' | 'RESTRICTED';

    /**
     * Timestamp when the call started
     */
    startedAt: string;

    /**
     * Agent information
     */
    agents?: Array<Data.Agent> | null;

    /**
     * Timestamp when the call record was created
     */
    createdAt?: string | null;

    /**
     * Customer information
     */
    customers?: Array<Data.Customer> | null;

    /**
     * Duration of the call in milliseconds
     */
    durationMs?: number | null;

    /**
     * Timestamp when the call ended
     */
    endedAt?: string | null;

    /**
     * Status indicating how the call ended
     */
    endedStatus?:
      | 'PARTICIPANTS_DID_NOT_SPEAK'
      | 'AGENT_DID_NOT_ANSWER'
      | 'AGENT_DID_NOT_SPEAK'
      | 'AGENT_STOPPED_SPEAKING'
      | 'AGENT_ENDED_CALL'
      | 'AGENT_SAID_END_CALL_PHRASE'
      | 'AGENT_TRANSFERRED_CALL'
      | 'AGENT_BUSY'
      | 'AGENT_ERROR'
      | 'CUSTOMER_ENDED_CALL'
      | 'VOICE_MAIL_REACHED'
      | 'SILENCE_TIME_OUT'
      | 'PHONE_CALL_PROVIDER_CONNECTION_ERROR'
      | 'CUSTOMER_DID_NOT_ANSWER'
      | 'CUSTOMER_DID_NOT_SPEAK'
      | 'CUSTOMER_STOPPED_SPEAKING'
      | 'CUSTOMER_BUSY'
      | 'DIAL_ERROR'
      | 'MAX_DURATION_REACHED'
      | 'UNKNOWN'
      | null;

    /**
     * Caller-supplied correlation ID echoed back from the create request, if any was
     * provided
     */
    externalId?: string | null;

    /**
     * IDs of metric policies that have been applied to this call
     */
    policyIds?: Array<string> | null;

    /**
     * Custom properties associated with the call
     */
    properties?: { [key: string]: unknown } | null;

    /**
     * Pre-signed URL to the call recording (expires in 1 hour)
     */
    recordingUrl?: string | null;

    /**
     * ID of the simulation job if this call was generated by a simulation
     */
    simulationJobId?: string | null;

    /**
     * Current status of the call
     */
    status?: 'RINGING' | 'IN_PROGRESS' | 'ENDED' | null;

    /**
     * Auto-generated summary of the call conversation
     */
    summary?: string | null;

    /**
     * ID of the call that superseded this one (if applicable)
     */
    supersededByCallId?: string | null;

    /**
     * Auto-generated title for the call based on content
     */
    title?: string | null;

    /**
     * Timestamp when the call record was last updated
     */
    updatedAt?: string | null;
  }

  export namespace Data {
    export interface Agent {
      id: string;

      /**
       * For an agent hosted on Roark, the version of it that handled the conversation
       */
      agentVersionId?: string | null;

      /**
       * Present and true when the agent has been deleted since. Its id then no longer
       * reads at `/v1/agent/{agentId}`.
       */
      deleted?: boolean;

      endpoint?: Agent.Endpoint | null;

      /**
       * The models the agent ran on, in order of first use where that is known, the rest
       * by kind: `LLM`, `STT`, `TTS`, `SPEECH_TO_SPEECH`. Empty when `modelsSource` is
       * null.
       */
      models?: Array<Agent.Model>;

      /**
       * Where `models` comes from. `REPORTED`: the models the conversation ran on.
       * `VERSION`: nothing was reported, so these are the models the agent version is
       * configured with, which a failover or a test of unsaved changes can differ from.
       * Null when neither is known.
       */
      modelsSource?: 'REPORTED' | 'VERSION' | null;

      /**
       * For an agent hosted on Roark, what voice isolation did on the call. The
       * recording keeps the call as it came in either way. Null on a chat, while the
       * call is in progress, and on a call nothing was reported for.
       */
      voiceIsolation?: Agent.VoiceIsolation | null;
    }

    export namespace Agent {
      export interface Endpoint {
        id: string;

        environment: string;

        phoneNumberE164?: string | null;
      }

      export interface Model {
        /**
         * What the model does: `LLM` writes the replies, `STT` transcribes the caller,
         * `TTS` speaks, and `SPEECH_TO_SPEECH` does all three.
         */
        kind: 'LLM' | 'STT' | 'TTS' | 'SPEECH_TO_SPEECH';

        /**
         * The model id, as reported
         */
        model: string;

        /**
         * Who serves the model, in upper case with underscores. Always set.
         */
        provider: string;

        /**
         * Present and true when this model is a backup that took over after another of its
         * kind failed
         */
        failover?: boolean;

        /**
         * The voice of a `TTS` or `SPEECH_TO_SPEECH` model
         */
        voiceId?: string;
      }

      /**
       * For an agent hosted on Roark, what voice isolation did on the call. The
       * recording keeps the call as it came in either way. Null on a chat, while the
       * call is in progress, and on a call nothing was reported for.
       */
      export interface VoiceIsolation {
        /**
         * The provider that isolated the voice. Null when none did.
         */
        provider: string | null;

        /**
         * How much speech in the call as it came in had nothing left of it once isolated,
         * in milliseconds. It counts background voices, and the caller if they were lost.
         * Null when it was not measured, which is not the same as 0.
         */
        removedSpeechMs: number | null;

        /**
         * `ON`: the agent listened to the isolated voice for the whole call.
         * `STEPPED_ASIDE`: it started so, then heard the rest of the call as it came in.
         * `OFF`: not used. A model's own noise filter is not reported here.
         */
        status: 'OFF' | 'ON' | 'STEPPED_ASIDE';

        /**
         * With `STEPPED_ASIDE`, where in the recording the agent started to hear the call
         * as it came in, in milliseconds. Null otherwise.
         */
        steppedAsideAtMs: number | null;

        /**
         * With `STEPPED_ASIDE`, why: `ERROR` when isolating failed, `TOO_SLOW` when it
         * fell behind the call. Others may be added. Null otherwise.
         */
        steppedAsideReason: string | null;
      }
    }

    export interface Customer {
      customerProfileId?: string | null;

      label?: string | null;

      phoneNumberE164?: string | null;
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

export interface CallDeleteResponse {
  data: CallDeleteResponse.Data;
}

export namespace CallDeleteResponse {
  export interface Data {
    /**
     * ID of the deleted call
     */
    id: string;

    /**
     * Always true when the call was deleted
     */
    deleted: true;
  }
}

export interface CallAppendToolInvocationsResponse {
  /**
   * Result of appending tool invocations to a call.
   */
  data: CallAppendToolInvocationsResponse.Data;
}

export namespace CallAppendToolInvocationsResponse {
  /**
   * Result of appending tool invocations to a call.
   */
  export interface Data {
    /**
     * Number of tool invocations newly written
     */
    added: number;

    /**
     * The call the tool invocations were attached to
     */
    callId: string;

    /**
     * Present (non-null) only when `metrics` were requested but the collection job
     * could not be started (e.g. insufficient credits, or an unknown metric id). The
     * tool invocations were still attached — retry scoring via POST
     * /v1/metric/collection-jobs, or re-send this request (attaching is idempotent).
     * Null on success or when no metrics were requested.
     */
    metricCollectionError: string | null;

    /**
     * A metric collection job that processes metrics for calls or chats
     */
    metricCollectionJob: Data.MetricCollectionJob | null;

    /**
     * Number of tool invocations skipped because an identical one (same tool and
     * timing) already existed on the call
     */
    skipped: number;
  }

  export namespace Data {
    /**
     * A metric collection job that processes metrics for calls or chats
     */
    export interface MetricCollectionJob {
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
}

export interface CallBatchDeleteResponse {
  data: CallBatchDeleteResponse.Data;
}

export namespace CallBatchDeleteResponse {
  export interface Data {
    /**
     * Calls this request deleted
     */
    deletedCallIds: Array<string>;

    /**
     * Requested calls that were not deleted because they do not exist in this project
     * or were already deleted
     */
    notFoundCallIds: Array<string>;
  }
}

export interface CallGetByIDResponse {
  /**
   * Response containing call information
   */
  data: CallGetByIDResponse.Data;
}

export namespace CallGetByIDResponse {
  /**
   * Response containing call information
   */
  export interface Data {
    /**
     * Unique identifier for the call
     */
    id: string;

    /**
     * Direction of the call (inbound or outbound)
     */
    callDirection: 'INBOUND' | 'OUTBOUND';

    /**
     * What the call came through: PHONE for a phone line, WEB for a browser, DEVICE
     * for a device that started it with POST /v1/agent/{agentId}/conversations and
     * channel "device"
     */
    interfaceType: 'PHONE' | 'WEB' | 'DEVICE';

    /**
     * ID of the project this call belongs to
     */
    projectId: string;

    /**
     * Indicates the status of `recordingUrl`. `AVAILABLE`: signed URL returned.
     * `NOT_AVAILABLE`: no recording on file yet (e.g. still processing). `RESTRICTED`:
     * the calling API key does not have the `recording:read` permission and the URL
     * has been withheld.
     */
    recordingUrlAccess: 'AVAILABLE' | 'NOT_AVAILABLE' | 'RESTRICTED';

    /**
     * Timestamp when the call started
     */
    startedAt: string;

    /**
     * Agent information
     */
    agents?: Array<Data.Agent> | null;

    /**
     * Timestamp when the call record was created
     */
    createdAt?: string | null;

    /**
     * Customer information
     */
    customers?: Array<Data.Customer> | null;

    /**
     * Duration of the call in milliseconds
     */
    durationMs?: number | null;

    /**
     * Timestamp when the call ended
     */
    endedAt?: string | null;

    /**
     * Status indicating how the call ended
     */
    endedStatus?:
      | 'PARTICIPANTS_DID_NOT_SPEAK'
      | 'AGENT_DID_NOT_ANSWER'
      | 'AGENT_DID_NOT_SPEAK'
      | 'AGENT_STOPPED_SPEAKING'
      | 'AGENT_ENDED_CALL'
      | 'AGENT_SAID_END_CALL_PHRASE'
      | 'AGENT_TRANSFERRED_CALL'
      | 'AGENT_BUSY'
      | 'AGENT_ERROR'
      | 'CUSTOMER_ENDED_CALL'
      | 'VOICE_MAIL_REACHED'
      | 'SILENCE_TIME_OUT'
      | 'PHONE_CALL_PROVIDER_CONNECTION_ERROR'
      | 'CUSTOMER_DID_NOT_ANSWER'
      | 'CUSTOMER_DID_NOT_SPEAK'
      | 'CUSTOMER_STOPPED_SPEAKING'
      | 'CUSTOMER_BUSY'
      | 'DIAL_ERROR'
      | 'MAX_DURATION_REACHED'
      | 'UNKNOWN'
      | null;

    /**
     * Caller-supplied correlation ID echoed back from the create request, if any was
     * provided
     */
    externalId?: string | null;

    /**
     * IDs of metric policies that have been applied to this call
     */
    policyIds?: Array<string> | null;

    /**
     * Custom properties associated with the call
     */
    properties?: { [key: string]: unknown } | null;

    /**
     * Pre-signed URL to the call recording (expires in 1 hour)
     */
    recordingUrl?: string | null;

    /**
     * ID of the simulation job if this call was generated by a simulation
     */
    simulationJobId?: string | null;

    /**
     * Current status of the call
     */
    status?: 'RINGING' | 'IN_PROGRESS' | 'ENDED' | null;

    /**
     * Auto-generated summary of the call conversation
     */
    summary?: string | null;

    /**
     * ID of the call that superseded this one (if applicable)
     */
    supersededByCallId?: string | null;

    /**
     * Auto-generated title for the call based on content
     */
    title?: string | null;

    /**
     * Timestamp when the call record was last updated
     */
    updatedAt?: string | null;
  }

  export namespace Data {
    export interface Agent {
      id: string;

      /**
       * For an agent hosted on Roark, the version of it that handled the conversation
       */
      agentVersionId?: string | null;

      /**
       * Present and true when the agent has been deleted since. Its id then no longer
       * reads at `/v1/agent/{agentId}`.
       */
      deleted?: boolean;

      endpoint?: Agent.Endpoint | null;

      /**
       * The models the agent ran on, in order of first use where that is known, the rest
       * by kind: `LLM`, `STT`, `TTS`, `SPEECH_TO_SPEECH`. Empty when `modelsSource` is
       * null.
       */
      models?: Array<Agent.Model>;

      /**
       * Where `models` comes from. `REPORTED`: the models the conversation ran on.
       * `VERSION`: nothing was reported, so these are the models the agent version is
       * configured with, which a failover or a test of unsaved changes can differ from.
       * Null when neither is known.
       */
      modelsSource?: 'REPORTED' | 'VERSION' | null;

      /**
       * For an agent hosted on Roark, what voice isolation did on the call. The
       * recording keeps the call as it came in either way. Null on a chat, while the
       * call is in progress, and on a call nothing was reported for.
       */
      voiceIsolation?: Agent.VoiceIsolation | null;
    }

    export namespace Agent {
      export interface Endpoint {
        id: string;

        environment: string;

        phoneNumberE164?: string | null;
      }

      export interface Model {
        /**
         * What the model does: `LLM` writes the replies, `STT` transcribes the caller,
         * `TTS` speaks, and `SPEECH_TO_SPEECH` does all three.
         */
        kind: 'LLM' | 'STT' | 'TTS' | 'SPEECH_TO_SPEECH';

        /**
         * The model id, as reported
         */
        model: string;

        /**
         * Who serves the model, in upper case with underscores. Always set.
         */
        provider: string;

        /**
         * Present and true when this model is a backup that took over after another of its
         * kind failed
         */
        failover?: boolean;

        /**
         * The voice of a `TTS` or `SPEECH_TO_SPEECH` model
         */
        voiceId?: string;
      }

      /**
       * For an agent hosted on Roark, what voice isolation did on the call. The
       * recording keeps the call as it came in either way. Null on a chat, while the
       * call is in progress, and on a call nothing was reported for.
       */
      export interface VoiceIsolation {
        /**
         * The provider that isolated the voice. Null when none did.
         */
        provider: string | null;

        /**
         * How much speech in the call as it came in had nothing left of it once isolated,
         * in milliseconds. It counts background voices, and the caller if they were lost.
         * Null when it was not measured, which is not the same as 0.
         */
        removedSpeechMs: number | null;

        /**
         * `ON`: the agent listened to the isolated voice for the whole call.
         * `STEPPED_ASIDE`: it started so, then heard the rest of the call as it came in.
         * `OFF`: not used. A model's own noise filter is not reported here.
         */
        status: 'OFF' | 'ON' | 'STEPPED_ASIDE';

        /**
         * With `STEPPED_ASIDE`, where in the recording the agent started to hear the call
         * as it came in, in milliseconds. Null otherwise.
         */
        steppedAsideAtMs: number | null;

        /**
         * With `STEPPED_ASIDE`, why: `ERROR` when isolating failed, `TOO_SLOW` when it
         * fell behind the call. Others may be added. Null otherwise.
         */
        steppedAsideReason: string | null;
      }
    }

    export interface Customer {
      customerProfileId?: string | null;

      label?: string | null;

      phoneNumberE164?: string | null;
    }
  }
}

export interface CallGetCostResponse {
  data: CallGetCostResponse.Data;
}

export namespace CallGetCostResponse {
  export interface Data {
    /**
     * Spend by cost type. Sums to totalUsdMicros.
     */
    breakdown: Array<Data.Breakdown>;

    callId: string;

    currency: 'usd';

    /**
     * Every billable cost line attributed to the call.
     */
    items: Array<Data.Item>;

    totalUsd: number;

    /**
     * Total billable spend for this call, in micro-dollars.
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

    export interface Item {
      amountUsd: number;

      amountUsdMicros: number;

      /**
       * Stable id of the cost event. Use it to deduplicate.
       */
      eventId: string;

      /**
       * The grading pass a METRIC line paid for. A call graded twice carries one line
       * per pass.
       */
      metricCollectionJobId: string | null;

      /**
       * The metric a METRIC line was charged for.
       */
      metricDefinitionId: string | null;

      model: string | null;

      /**
       * When the cost was incurred, ISO 8601.
       */
      occurredAt: string;

      provider: string | null;

      quantity: number;

      quantityUnit: 'MINUTES' | 'INPUT_TOKENS' | 'OUTPUT_TOKENS' | 'CHARACTERS' | 'AUDIO_SECONDS' | 'UNITS';

      simulationJobId: string | null;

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

      surface: 'SIMULATION' | 'POST_CALL';
    }
  }
}

export interface CallGetTranscriptResponse {
  /**
   * Call transcript response
   */
  data: CallGetTranscriptResponse.Data;
}

export namespace CallGetTranscriptResponse {
  /**
   * Call transcript response
   */
  export interface Data {
    /**
     * Ordered list of transcript entries from the call
     */
    entries: Array<Data.Entry>;

    /**
     * All participants in this transcript, referenced by participantId on each entry
     */
    participants: Array<Data.UnionMember0 | Data.UnionMember1 | Data.UnionMember2 | Data.UnionMember3>;

    /**
     * The transcription source used for this transcript. Null if no transcript is
     * available.
     */
    transcriptionSource: 'ROARK_POST_CALL' | 'SIMULATION_AGENT_REALTIME' | 'CUSTOMER_AGENT_REALTIME' | null;
  }

  export namespace Data {
    /**
     * A single transcript entry
     */
    export interface Entry {
      /**
       * End time offset in milliseconds from the start of the conversation
       */
      endOffsetMs: number;

      /**
       * ID of the conversation participant who produced this entry. References
       * participants[].id.
       */
      participantId: string | null;

      /**
       * Convenience role derived from participant type
       */
      role: 'AGENT' | 'CUSTOMER' | null;

      /**
       * Start time offset in milliseconds from the start of the conversation
       */
      startOffsetMs: number;

      /**
       * Transcript text for this entry
       */
      text: string;

      /**
       * Only used for simulations: present only on entries of a simulation call that
       * followed a strict scripted flow, never on production calls or chats. Set on the
       * agent entry where your agent went off script (`part: ATTEMPT`) and on the
       * simulated caller’s reaction to it (`part: REACTION`). A moment with no speech
       * (the agent silent, keys pressed without a transcript line, the caller staying
       * silent) gets its own entry with empty `text` and `startOffsetMs` equal to
       * `endOffsetMs`. Absent on every other entry.
       */
      offScript?: Entry.OffScript;
    }

    export namespace Entry {
      /**
       * Only used for simulations: present only on entries of a simulation call that
       * followed a strict scripted flow, never on production calls or chats. Set on the
       * agent entry where your agent went off script (`part: ATTEMPT`) and on the
       * simulated caller’s reaction to it (`part: REACTION`). A moment with no speech
       * (the agent silent, keys pressed without a transcript line, the caller staying
       * silent) gets its own entry with empty `text` and `startOffsetMs` equal to
       * `endOffsetMs`. Absent on every other entry.
       */
      export interface OffScript {
        /**
         * On the attempt that used up the policy: `HANG_UP` ended the call,
         * `HANG_UP_INVALIDATE` ended it and invalidated the call, `MOVE_ON` went on to the
         * next step, `ADAPT` let the caller improvise from there. Null otherwise, and
         * always null on a `REACTION`.
         */
        action: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE' | null;

        /**
         * Which attempt at the step this was, from 1. Null for silence and on a keypad
         * step that does not repeat.
         */
        attempt: number | null;

        /**
         * On an `ATTEMPT`: `AGENT_SAID` the agent said something else, `AGENT_PRESSED` it
         * pressed other keys, `SILENCE` it said nothing. Null on a `REACTION`.
         */
        cause: 'AGENT_SAID' | 'AGENT_PRESSED' | 'SILENCE' | null;

        /**
         * How many attempts the off-script policy allows at this step before its action
         * runs
         */
        maxAttempts: number | null;

        /**
         * When the attempt was judged off script. On a `REACTION`, that of the attempt it
         * answers.
         */
        occurredAt: string;

        /**
         * `ATTEMPT` on an agent entry: the agent said or pressed something other than what
         * the step expects, or stayed silent where the step expects a line. `REACTION` on
         * a caller entry: the simulated caller reacting to that attempt instead of
         * following the script.
         */
        part: 'ATTEMPT' | 'REACTION';

        /**
         * How the simulated caller reacted: `REPEAT` said its last scripted line again,
         * `RESPOND` answered in character, `SAY` spoke the policy’s fixed line,
         * `STAY_SILENT` waited for the agent to try again. On an `ATTEMPT`, null when the
         * attempt ended the step instead (see `action`).
         */
        reaction: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY' | null;

        /**
         * The flow step the attempt happened at. Null when the run’s flow cannot be read.
         */
        step: OffScript.Step | null;
      }

      export namespace OffScript {
        /**
         * The flow step the attempt happened at. Null when the run’s flow cannot be read.
         */
        export interface Step {
          /**
           * The step’s ID in the customer flow
           */
          nodeId: string;

          /**
           * What the step expected the agent to say or press
           */
          text: string | null;
        }
      }
    }

    /**
     * An agent participant
     */
    export interface UnionMember0 {
      /**
       * Conversation participant ID
       */
      id: string;

      /**
       * ID of the agent entity
       */
      agentId: string | null;

      type: 'AGENT';
    }

    /**
     * A customer participant
     */
    export interface UnionMember1 {
      /**
       * Conversation participant ID
       */
      id: string;

      /**
       * ID of the conversation customer record
       */
      customerId: string | null;

      type: 'CUSTOMER';
    }

    /**
     * A simulated customer participant
     */
    export interface UnionMember2 {
      /**
       * Conversation participant ID
       */
      id: string;

      /**
       * ID of the conversation customer record
       */
      customerId: string | null;

      type: 'SIMULATED_CUSTOMER';
    }

    /**
     * A background speaker participant
     */
    export interface UnionMember3 {
      /**
       * Conversation participant ID
       */
      id: string;

      type: 'BACKGROUND_SPEAKER';
    }
  }
}

export interface CallListMetricsResponse {
  /**
   * Conversation metrics response payload grouped by metric definition
   */
  data: Array<CallListMetricsResponse.Data>;
}

export namespace CallListMetricsResponse {
  /**
   * Metric data grouped by metric definition
   */
  export interface Data {
    /**
     * Description of what the metric measures
     */
    description: string;

    /**
     * Unique identifier for the metric definition
     */
    metricDefinitionId: string;

    /**
     * Alias of `slug` retained for backwards compatibility. Same value as `slug`.
     */
    metricId: string;

    /**
     * Name of the metric
     */
    name: string;

    /**
     * Whether metric is global or per-participant
     */
    scope: 'GLOBAL' | 'PER_PARTICIPANT';

    /**
     * Stable metric slug
     */
    slug: string;

    /**
     * Type of value this metric produces
     */
    type: 'COUNT' | 'NUMERIC' | 'BOOLEAN' | 'SCALE' | 'TEXT' | 'CLASSIFICATION' | 'OFFSET';

    /**
     * Array of metric values (multiple for PER_PARTICIPANT metrics, or multiple
     * segments/turns)
     */
    values: Array<Data.StandardMetricValue | Data.PropertyVerificationMetricValue>;

    /**
     * Unit information if applicable
     */
    unit?: Data.Unit;
  }

  export namespace Data {
    /**
     * A metric value entry. Applies to every metric.
     */
    export interface StandardMetricValue {
      /**
       * Result state of this metric computation. SUCCESS carries a real `value`;
       * NOT_APPLICABLE / DATA_MISSING / ERROR do not (the `value` field is omitted).
       * Non-SUCCESS rows only appear when the request includes ?status=all.
       */
      captureStatus: 'SUCCESS' | 'NOT_APPLICABLE' | 'DATA_MISSING' | 'ERROR';

      /**
       * ISO 8601 timestamp when the metric was computed
       */
      computedAt: string;

      /**
       * Context level: CALL (entire conversation), SEGMENT (single segment),
       * SEGMENT_RANGE (between/across segments)
       */
      context: 'CALL' | 'SEGMENT' | 'SEGMENT_RANGE';

      /**
       * ID of the call this value was computed on. Only set when the response spans
       * multiple conversations (e.g. job-scoped metric values).
       */
      callId?: string;

      /**
       * ID of the chat this value was computed on. Only set when the response spans
       * multiple conversations (e.g. job-scoped metric values).
       */
      chatId?: string;

      /**
       * Confidence score (0-1) for the computed value. Defaults to 1.0 for deterministic
       * metrics. Omitted on non-SUCCESS rows.
       */
      confidence?: number;

      /**
       * Error detail when captureStatus is ERROR — e.g. provider down, LLM timeout.
       * Undefined for other statuses.
       */
      errorMessage?: string;

      /**
       * For CALL-context values: the transcript spans the value rests on, most decisive
       * first. The lines an LLM judge cited, or the turns a timing metric was measured
       * between (the two turns either side of a pause, each slow reply, the first
       * words). Omitted when there are none.
       */
      evidenceSpans?: Array<StandardMetricValue.EvidenceSpan>;

      /**
       * Starting segment information (for SEGMENT_RANGE context metrics)
       */
      fromSegment?: StandardMetricValue.FromSegment;

      /**
       * Role of participant (only for PER_PARTICIPANT metrics)
       */
      participantRole?: 'agent' | 'customer';

      /**
       * IDs of metric policies that triggered this metric computation
       */
      policyIds?: Array<string>;

      /**
       * Segment information (for SEGMENT context metrics)
       */
      segment?: StandardMetricValue.Segment;

      /**
       * Ending segment information (for SEGMENT_RANGE context metrics)
       */
      toSegment?: StandardMetricValue.ToSegment;

      /**
       * The metric value (type depends on outputType). Present only on SUCCESS rows;
       * omitted for NOT_APPLICABLE / DATA_MISSING / ERROR.
       */
      value?: number | boolean | string;

      /**
       * Explanation for the metric value (especially useful for AI-computed metrics)
       */
      valueReasoning?: string;
    }

    export namespace StandardMetricValue {
      export interface EvidenceSpan {
        /**
         * First segment of the span
         */
        fromSegment: EvidenceSpan.FromSegment;

        /**
         * Last segment of the span (the same as fromSegment for one line)
         */
        toSegment: EvidenceSpan.ToSegment;

        /**
         * One line on what happens in the span
         */
        reason?: string;
      }

      export namespace EvidenceSpan {
        /**
         * First segment of the span
         */
        export interface FromSegment {
          /**
           * Segment ID
           */
          id: string;

          /**
           * End time offset in milliseconds
           */
          endOffsetMs: number;

          /**
           * Start time offset in milliseconds
           */
          startOffsetMs: number;

          /**
           * Segment text content
           */
          text: string;
        }

        /**
         * Last segment of the span (the same as fromSegment for one line)
         */
        export interface ToSegment {
          /**
           * Segment ID
           */
          id: string;

          /**
           * End time offset in milliseconds
           */
          endOffsetMs: number;

          /**
           * Start time offset in milliseconds
           */
          startOffsetMs: number;

          /**
           * Segment text content
           */
          text: string;
        }
      }

      /**
       * Starting segment information (for SEGMENT_RANGE context metrics)
       */
      export interface FromSegment {
        /**
         * Segment ID
         */
        id: string;

        /**
         * End time offset in milliseconds
         */
        endOffsetMs: number;

        /**
         * Start time offset in milliseconds
         */
        startOffsetMs: number;

        /**
         * Segment text content
         */
        text: string;
      }

      /**
       * Segment information (for SEGMENT context metrics)
       */
      export interface Segment {
        /**
         * Segment ID
         */
        id: string;

        /**
         * End time offset in milliseconds
         */
        endOffsetMs: number;

        /**
         * Start time offset in milliseconds
         */
        startOffsetMs: number;

        /**
         * Segment text content
         */
        text: string;
      }

      /**
       * Ending segment information (for SEGMENT_RANGE context metrics)
       */
      export interface ToSegment {
        /**
         * Segment ID
         */
        id: string;

        /**
         * End time offset in milliseconds
         */
        endOffsetMs: number;

        /**
         * Start time offset in milliseconds
         */
        startOffsetMs: number;

        /**
         * Segment text content
         */
        text: string;
      }
    }

    /**
     * Returned for the Property Mismatch metric (`property_transcript_mismatch`): the
     * standard entry plus the per-property verdict breakdown.
     */
    export interface PropertyVerificationMetricValue {
      /**
       * Result state of this metric computation. SUCCESS carries a real `value`;
       * NOT_APPLICABLE / DATA_MISSING / ERROR do not (the `value` field is omitted).
       * Non-SUCCESS rows only appear when the request includes ?status=all.
       */
      captureStatus: 'SUCCESS' | 'NOT_APPLICABLE' | 'DATA_MISSING' | 'ERROR';

      /**
       * ISO 8601 timestamp when the metric was computed
       */
      computedAt: string;

      /**
       * Context level: CALL (entire conversation), SEGMENT (single segment),
       * SEGMENT_RANGE (between/across segments)
       */
      context: 'CALL' | 'SEGMENT' | 'SEGMENT_RANGE';

      /**
       * ID of the call this value was computed on. Only set when the response spans
       * multiple conversations (e.g. job-scoped metric values).
       */
      callId?: string;

      /**
       * ID of the chat this value was computed on. Only set when the response spans
       * multiple conversations (e.g. job-scoped metric values).
       */
      chatId?: string;

      /**
       * Confidence score (0-1) for the computed value. Defaults to 1.0 for deterministic
       * metrics. Omitted on non-SUCCESS rows.
       */
      confidence?: number;

      /**
       * Error detail when captureStatus is ERROR — e.g. provider down, LLM timeout.
       * Undefined for other statuses.
       */
      errorMessage?: string;

      /**
       * For CALL-context values: the transcript spans the value rests on, most decisive
       * first. The lines an LLM judge cited, or the turns a timing metric was measured
       * between (the two turns either side of a pause, each slow reply, the first
       * words). Omitted when there are none.
       */
      evidenceSpans?: Array<PropertyVerificationMetricValue.EvidenceSpan>;

      /**
       * Starting segment information (for SEGMENT_RANGE context metrics)
       */
      fromSegment?: PropertyVerificationMetricValue.FromSegment;

      /**
       * Role of participant (only for PER_PARTICIPANT metrics)
       */
      participantRole?: 'agent' | 'customer';

      /**
       * IDs of metric policies that triggered this metric computation
       */
      policyIds?: Array<string>;

      /**
       * Per-property verdicts for the Property Mismatch metric, in the order the
       * properties were checked. Omitted for every other metric.
       */
      propertyVerdicts?: Array<PropertyVerificationMetricValue.PropertyVerdict>;

      /**
       * Segment information (for SEGMENT context metrics)
       */
      segment?: PropertyVerificationMetricValue.Segment;

      /**
       * Ending segment information (for SEGMENT_RANGE context metrics)
       */
      toSegment?: PropertyVerificationMetricValue.ToSegment;

      /**
       * The metric value (type depends on outputType). Present only on SUCCESS rows;
       * omitted for NOT_APPLICABLE / DATA_MISSING / ERROR.
       */
      value?: number | boolean | string;

      /**
       * Explanation for the metric value (especially useful for AI-computed metrics)
       */
      valueReasoning?: string;
    }

    export namespace PropertyVerificationMetricValue {
      export interface EvidenceSpan {
        /**
         * First segment of the span
         */
        fromSegment: EvidenceSpan.FromSegment;

        /**
         * Last segment of the span (the same as fromSegment for one line)
         */
        toSegment: EvidenceSpan.ToSegment;

        /**
         * One line on what happens in the span
         */
        reason?: string;
      }

      export namespace EvidenceSpan {
        /**
         * First segment of the span
         */
        export interface FromSegment {
          /**
           * Segment ID
           */
          id: string;

          /**
           * End time offset in milliseconds
           */
          endOffsetMs: number;

          /**
           * Start time offset in milliseconds
           */
          startOffsetMs: number;

          /**
           * Segment text content
           */
          text: string;
        }

        /**
         * Last segment of the span (the same as fromSegment for one line)
         */
        export interface ToSegment {
          /**
           * Segment ID
           */
          id: string;

          /**
           * End time offset in milliseconds
           */
          endOffsetMs: number;

          /**
           * Start time offset in milliseconds
           */
          startOffsetMs: number;

          /**
           * Segment text content
           */
          text: string;
        }
      }

      /**
       * Starting segment information (for SEGMENT_RANGE context metrics)
       */
      export interface FromSegment {
        /**
         * Segment ID
         */
        id: string;

        /**
         * End time offset in milliseconds
         */
        endOffsetMs: number;

        /**
         * Start time offset in milliseconds
         */
        startOffsetMs: number;

        /**
         * Segment text content
         */
        text: string;
      }

      export interface PropertyVerdict {
        /**
         * The value supplied at ingest, frozen at scoring time
         */
        expectedValue: string;

        /**
         * The call property checked, as sent at ingest
         */
        propertyName: string;

        /**
         * How this property resolved against the transcript. NOT_MENTIONED means the
         * subject never came up and is not a mismatch.
         */
        verdict: 'MATCH' | 'MISMATCH' | 'TRANSCRIPTION_ERROR' | 'NOT_MENTIONED';

        /**
         * What the transcript said instead. Only present when verdict is MISMATCH.
         */
        observedValue?: string;

        /**
         * Judge reasoning for this verdict
         */
        reasoning?: string;

        /**
         * The transcript segment this property was referred to in: the conflicting value
         * for MISMATCH, the confirming reference for MATCH. Omitted for NOT_MENTIONED and
         * when the verdict could not be anchored.
         */
        segment?: PropertyVerdict.Segment;
      }

      export namespace PropertyVerdict {
        /**
         * The transcript segment this property was referred to in: the conflicting value
         * for MISMATCH, the confirming reference for MATCH. Omitted for NOT_MENTIONED and
         * when the verdict could not be anchored.
         */
        export interface Segment {
          /**
           * Segment ID
           */
          id: string;

          /**
           * End time offset in milliseconds
           */
          endOffsetMs: number;

          /**
           * Start time offset in milliseconds
           */
          startOffsetMs: number;

          /**
           * Segment text content
           */
          text: string;
        }
      }

      /**
       * Segment information (for SEGMENT context metrics)
       */
      export interface Segment {
        /**
         * Segment ID
         */
        id: string;

        /**
         * End time offset in milliseconds
         */
        endOffsetMs: number;

        /**
         * Start time offset in milliseconds
         */
        startOffsetMs: number;

        /**
         * Segment text content
         */
        text: string;
      }

      /**
       * Ending segment information (for SEGMENT_RANGE context metrics)
       */
      export interface ToSegment {
        /**
         * Segment ID
         */
        id: string;

        /**
         * End time offset in milliseconds
         */
        endOffsetMs: number;

        /**
         * Start time offset in milliseconds
         */
        startOffsetMs: number;

        /**
         * Segment text content
         */
        text: string;
      }
    }

    /**
     * Unit information if applicable
     */
    export interface Unit {
      /**
       * Name of the unit
       */
      name: string;

      /**
       * Symbol for the unit
       */
      symbol: string | null;
    }
  }
}

export interface CallListSentimentRunsResponse {
  /**
   * Sentiment run response payload
   */
  data: CallListSentimentRunsResponse.Data;
}

export namespace CallListSentimentRunsResponse {
  /**
   * Sentiment run response payload
   */
  export interface Data {
    /**
     * Status of the sentiment run
     */
    status: string;

    /**
     * NEUTRAL / NEGATIVE / POSITIVE
     */
    averageCategoricalSentiment?: string;

    /**
     * Average sentiment score between 0-1 of the call
     */
    averageSentiment?: number;

    /**
     * Common emotion of the call
     */
    commonEmotion?: string;
  }
}

export interface CallUpdatePropertiesResponse {
  /**
   * Result of updating the properties of a call.
   */
  data: CallUpdatePropertiesResponse.Data;
}

export namespace CallUpdatePropertiesResponse {
  /**
   * Result of updating the properties of a call.
   */
  export interface Data {
    /**
     * The call whose properties were updated
     */
    callId: string;

    /**
     * Present (non-null) only when `metrics` were requested but the collection job
     * could not be started (e.g. insufficient credits, or an unknown metric id). The
     * properties were still written. Retry scoring via POST
     * /v1/metric/collection-jobs, or re-send this request (writing the same values
     * again is harmless). Null on success or when no metrics were requested.
     */
    metricCollectionError: string | null;

    /**
     * A metric collection job that processes metrics for calls or chats
     */
    metricCollectionJob: Data.MetricCollectionJob | null;

    /**
     * All of the call's properties after the update, including the ones Roark sets,
     * when the key also has the 'call:read' permission. A key without it gets back
     * only the properties this request wrote. Values are returned as strings, as on
     * GET /v1/call/:callId.
     */
    properties: { [key: string]: string };

    /**
     * Stored names of the properties removed by this request. A property sent as null
     * that was not on the call is not listed.
     */
    removed: Array<string>;

    /**
     * Stored (snake_case) names of the properties written by this request, including
     * ones sent with the value they already had
     */
    updated: Array<string>;
  }

  export namespace Data {
    /**
     * A metric collection job that processes metrics for calls or chats
     */
    export interface MetricCollectionJob {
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
}

export interface CallCreateParams {
  /**
   * Direction of the call (INBOUND or OUTBOUND)
   */
  callDirection: 'INBOUND' | 'OUTBOUND';

  /**
   * Interface type of the call (PHONE or WEB)
   */
  interfaceType: 'PHONE' | 'WEB';

  /**
   * URL of source recording (must be an accessible WAV, MP3, MP4, or OGG file). Can
   * be a signed URL.
   */
  recordingUrl: string;

  /**
   * When the call started (ISO 8601 format)
   */
  startedAt: string;

  /**
   * Single agent participating in the call. Use this for simpler API when you have
   * only one agent.
   */
  agent?:
    | CallCreateParams.AgentIdentificationByRoarkID
    | CallCreateParams.AgentIdentificationByName
    | CallCreateParams.AgentIdentificationByCustomID;

  /**
   * Agents participating in the call. Each agent requires identification and prompt
   * information.
   */
  agents?: Array<
    | CallCreateParams.AgentIdentificationByRoarkID
    | CallCreateParams.AgentIdentificationByName
    | CallCreateParams.AgentIdentificationByCustomID
  >;

  /**
   * Single customer participating in the call. Use this for simpler API when you
   * have only one customer.
   */
  customer?: CallCreateParams.Customer;

  /**
   * Customers participating in the call.
   */
  customers?: Array<CallCreateParams.Customer>;

  /**
   * High-level call end status, indicating how the call terminated
   */
  endedStatus?:
    | 'PARTICIPANTS_DID_NOT_SPEAK'
    | 'AGENT_DID_NOT_ANSWER'
    | 'AGENT_DID_NOT_SPEAK'
    | 'AGENT_STOPPED_SPEAKING'
    | 'AGENT_ENDED_CALL'
    | 'AGENT_SAID_END_CALL_PHRASE'
    | 'AGENT_TRANSFERRED_CALL'
    | 'AGENT_BUSY'
    | 'AGENT_ERROR'
    | 'CUSTOMER_ENDED_CALL'
    | 'VOICE_MAIL_REACHED'
    | 'SILENCE_TIME_OUT'
    | 'PHONE_CALL_PROVIDER_CONNECTION_ERROR'
    | 'CUSTOMER_DID_NOT_ANSWER'
    | 'CUSTOMER_DID_NOT_SPEAK'
    | 'CUSTOMER_STOPPED_SPEAKING'
    | 'CUSTOMER_BUSY'
    | 'DIAL_ERROR'
    | 'MAX_DURATION_REACHED'
    | 'UNKNOWN';

  /**
   * A stable identifier from your own system (e.g. session ID, conversation ID) used
   * to correlate this call with OpenTelemetry traces. Set the same value as a
   * `roark.external_id` span or resource attribute on your traces and the matching
   * trace will be linked automatically. Must be unique within a project.
   */
  externalId?: string;

  /**
   * The LiveKit Cloud room ID to link this call with OpenTelemetry trace data from
   * LiveKit. Used for matching calls with OTEL traces.
   */
  livekitRoomId?: string;

  /**
   * Custom properties to include with the call. These can be used for filtering and
   * will show in the call details page
   */
  properties?: { [key: string]: unknown };

  /**
   * URL of source stereo recording. Must be accessible. Can be a signed URL.
   * Supported formats: WAV, MP3, MP4, OGG.
   */
  stereoRecordingUrl?: string;

  /**
   * List of tool invocations made during the call
   */
  toolInvocations?: Array<CallCreateParams.ToolInvocation>;

  /**
   * List of transcript entries made during the call
   */
  transcript?: Array<CallCreateParams.TranscriptEntryAgent | CallCreateParams.TranscriptEntryCustomer>;

  /**
   * The Vapi call ID (UUID) to link this call with OpenTelemetry trace data from
   * Vapi. Used for matching calls with OTEL traces.
   */
  vapiCallId?: string;
}

export namespace CallCreateParams {
  export interface AgentIdentificationByRoarkID {
    /**
     * Existing Roark agent ID
     */
    roarkId: string;

    /**
     * Endpoint configuration for this agent (optional)
     */
    endpoint?:
      | AgentIdentificationByRoarkID.AgentEndpointByID
      | AgentIdentificationByRoarkID.AgentEndpointByValue;

    /**
     * The models the agent ran on in this conversation, each once, in any order. Read
     * back on the conversation with `modelsSource` set to `REPORTED`.
     */
    models?: Array<AgentIdentificationByRoarkID.Model>;

    /**
     * Agent's prompt configuration (optional)
     */
    prompt?: AgentIdentificationByRoarkID.Prompt;
  }

  export namespace AgentIdentificationByRoarkID {
    export interface AgentEndpointByID {
      /**
       * Existing Roark endpoint ID
       */
      id: string;
    }

    /**
     * Lookup or create endpoint if one with these values does not exist
     */
    export interface AgentEndpointByValue {
      /**
       * Type of endpoint (phone or websocket)
       */
      type: string;

      /**
       * Endpoint value (phone number in E.164 format or websocket URL)
       */
      value: string;

      /**
       * Call direction for this endpoint
       */
      direction?: string;
    }

    export interface Model {
      /**
       * What the model does: `LLM` writes the replies, `STT` transcribes the caller,
       * `TTS` speaks, and `SPEECH_TO_SPEECH` does all three
       */
      kind: 'LLM' | 'STT' | 'TTS' | 'SPEECH_TO_SPEECH';

      /**
       * The model id, stored as sent without spaces around it
       */
      model: string;

      /**
       * Who serves the model, such as `OPENAI`. Required: for a model your platform runs
       * without naming a provider, send the platform. Any name is accepted, and stored
       * in upper case with underscores, so `Together AI` reads back as `TOGETHER_AI`
       */
      provider: string;

      /**
       * Whether it is a backup that took over after another model of its kind failed
       */
      failover?: boolean | null;

      /**
       * The voice, on a `TTS` or `SPEECH_TO_SPEECH` model only
       */
      voiceId?: string | null;
    }

    /**
     * Agent's prompt configuration (optional)
     */
    export interface Prompt {
      /**
       * The agent's system prompt used during this call
       */
      resolvedPrompt: string;
    }
  }

  /**
   * Find existing by customId if provided, otherwise reuse exact project name match
   * before creating
   */
  export interface AgentIdentificationByName {
    /**
     * Agent name
     */
    name: string;

    /**
     * Agent custom ID
     */
    customId?: string;

    /**
     * Agent description
     */
    description?: string;

    /**
     * Endpoint configuration for this agent (optional)
     */
    endpoint?: AgentIdentificationByName.AgentEndpointByID | AgentIdentificationByName.AgentEndpointByValue;

    /**
     * The models the agent ran on in this conversation, each once, in any order. Read
     * back on the conversation with `modelsSource` set to `REPORTED`.
     */
    models?: Array<AgentIdentificationByName.Model>;

    /**
     * Agent's prompt configuration (optional)
     */
    prompt?: AgentIdentificationByName.Prompt;
  }

  export namespace AgentIdentificationByName {
    export interface AgentEndpointByID {
      /**
       * Existing Roark endpoint ID
       */
      id: string;
    }

    /**
     * Lookup or create endpoint if one with these values does not exist
     */
    export interface AgentEndpointByValue {
      /**
       * Type of endpoint (phone or websocket)
       */
      type: string;

      /**
       * Endpoint value (phone number in E.164 format or websocket URL)
       */
      value: string;

      /**
       * Call direction for this endpoint
       */
      direction?: string;
    }

    export interface Model {
      /**
       * What the model does: `LLM` writes the replies, `STT` transcribes the caller,
       * `TTS` speaks, and `SPEECH_TO_SPEECH` does all three
       */
      kind: 'LLM' | 'STT' | 'TTS' | 'SPEECH_TO_SPEECH';

      /**
       * The model id, stored as sent without spaces around it
       */
      model: string;

      /**
       * Who serves the model, such as `OPENAI`. Required: for a model your platform runs
       * without naming a provider, send the platform. Any name is accepted, and stored
       * in upper case with underscores, so `Together AI` reads back as `TOGETHER_AI`
       */
      provider: string;

      /**
       * Whether it is a backup that took over after another model of its kind failed
       */
      failover?: boolean | null;

      /**
       * The voice, on a `TTS` or `SPEECH_TO_SPEECH` model only
       */
      voiceId?: string | null;
    }

    /**
     * Agent's prompt configuration (optional)
     */
    export interface Prompt {
      /**
       * The agent's system prompt used during this call
       */
      resolvedPrompt: string;
    }
  }

  export interface AgentIdentificationByCustomID {
    /**
     * Existing custom ID for a Roark agent
     */
    customId: string;

    /**
     * Endpoint configuration for this agent (optional)
     */
    endpoint?:
      | AgentIdentificationByCustomID.AgentEndpointByID
      | AgentIdentificationByCustomID.AgentEndpointByValue;

    /**
     * The models the agent ran on in this conversation, each once, in any order. Read
     * back on the conversation with `modelsSource` set to `REPORTED`.
     */
    models?: Array<AgentIdentificationByCustomID.Model>;

    /**
     * Agent's prompt configuration (optional)
     */
    prompt?: AgentIdentificationByCustomID.Prompt;
  }

  export namespace AgentIdentificationByCustomID {
    export interface AgentEndpointByID {
      /**
       * Existing Roark endpoint ID
       */
      id: string;
    }

    /**
     * Lookup or create endpoint if one with these values does not exist
     */
    export interface AgentEndpointByValue {
      /**
       * Type of endpoint (phone or websocket)
       */
      type: string;

      /**
       * Endpoint value (phone number in E.164 format or websocket URL)
       */
      value: string;

      /**
       * Call direction for this endpoint
       */
      direction?: string;
    }

    export interface Model {
      /**
       * What the model does: `LLM` writes the replies, `STT` transcribes the caller,
       * `TTS` speaks, and `SPEECH_TO_SPEECH` does all three
       */
      kind: 'LLM' | 'STT' | 'TTS' | 'SPEECH_TO_SPEECH';

      /**
       * The model id, stored as sent without spaces around it
       */
      model: string;

      /**
       * Who serves the model, such as `OPENAI`. Required: for a model your platform runs
       * without naming a provider, send the platform. Any name is accepted, and stored
       * in upper case with underscores, so `Together AI` reads back as `TOGETHER_AI`
       */
      provider: string;

      /**
       * Whether it is a backup that took over after another model of its kind failed
       */
      failover?: boolean | null;

      /**
       * The voice, on a `TTS` or `SPEECH_TO_SPEECH` model only
       */
      voiceId?: string | null;
    }

    /**
     * Agent's prompt configuration (optional)
     */
    export interface Prompt {
      /**
       * The agent's system prompt used during this call
       */
      resolvedPrompt: string;
    }
  }

  /**
   * Single customer participating in the call. Use this for simpler API when you
   * have only one customer.
   */
  export interface Customer {
    /**
     * Customer phone number in E.164 format (e.g., +14155551234)
     */
    phoneNumberE164: string | null;

    /**
     * Your own stable id for this person. Links conversations to one customer profile
     * where there is no phone number, such as web calls.
     */
    externalId?: string | null;

    /**
     * Label to identify this customer in the transcript (e.g., "speaker-01",
     * "speaker-02")
     */
    label?: string | null;
  }

  export interface ToolInvocation {
    /**
     * Name of the tool that was invoked
     */
    name: string;

    /**
     * Parameters provided to the tool during invocation
     */
    parameters: { [key: string]: ToolInvocation.UnionMember0 | unknown };

    /**
     * Result returned by the tool after execution. Can be a string or a JSON object
     */
    result: string | { [key: string]: unknown };

    /**
     * Offset in milliseconds from the start of the call when the tool was invoked
     */
    startOffsetMs: number;

    /**
     * Metadata about the agent that invoked this tool - used to match which agent from
     * the agents array this tool invocation belongs to
     */
    agent?: ToolInvocation.Agent;

    /**
     * Description of when the tool should be invoked
     */
    description?: string;

    /**
     * Offset in milliseconds from the start of the call when the tool execution
     * completed. Used to calculate duration of the tool execution
     */
    endOffsetMs?: number;

    /**
     * Whether the tool failed. Leave it out when you do not know: a result with an
     * `error`, a `status` of "error", an `isError` of true, or text that starts with
     * "error" then counts as failed.
     */
    isError?: boolean;
  }

  export namespace ToolInvocation {
    export interface UnionMember0 {
      description?: string;

      required?: boolean;

      type?: 'string' | 'number' | 'boolean';

      value?: unknown;
    }

    /**
     * Metadata about the agent that invoked this tool - used to match which agent from
     * the agents array this tool invocation belongs to
     */
    export interface Agent {
      /**
       * The custom ID set on the agent
       */
      customId?: string;

      /**
       * The Roark ID of the agent
       */
      roarkId?: string;
    }
  }

  export interface TranscriptEntryAgent {
    endOffsetMs: number;

    role: 'AGENT';

    startOffsetMs: number;

    text: string;

    /**
     * Metadata about the agent that spoke this turn - used to match which agent from
     * the `agents` array this transcript entry belongs to
     */
    agent?: TranscriptEntryAgent.Agent;

    languageCode?: string;

    payload?: { [key: string]: unknown } | null;
  }

  export namespace TranscriptEntryAgent {
    /**
     * Metadata about the agent that spoke this turn - used to match which agent from
     * the `agents` array this transcript entry belongs to
     */
    export interface Agent {
      /**
       * The custom ID set on the agent
       */
      customId?: string;

      /**
       * The Roark ID of the agent
       */
      roarkId?: string;
    }
  }

  export interface TranscriptEntryCustomer {
    endOffsetMs: number;

    role: 'CUSTOMER';

    startOffsetMs: number;

    text: string;

    /**
     * Metadata about the customer that spoke this turn - used to match which customer
     * from the `customers` array this transcript entry belongs to
     */
    customer?: TranscriptEntryCustomer.Customer;

    languageCode?: string;

    payload?: { [key: string]: unknown } | null;
  }

  export namespace TranscriptEntryCustomer {
    /**
     * Metadata about the customer that spoke this turn - used to match which customer
     * from the `customers` array this transcript entry belongs to
     */
    export interface Customer {
      /**
       * Label matching the `label` field on the `customers` array when creating the call
       */
      label?: string;

      /**
       * The phone number of the customer in E.164 format, matching the `phoneNumberE164`
       * field on the `customers` array when creating the call
       */
      phoneNumberE164?: string;
    }
  }
}

export interface CallListParams {
  /**
   * Cursor for pagination - use the nextCursor value from a previous response
   */
  after?: string;

  /**
   * Calls that include any of these agents. One id, or several separated by commas,
   * at most 100. A call with more than one agent matches when any of them is listed.
   * An id that is not an agent on a call in this project matches nothing. Combines
   * with the other filters, including sortBy and sortDirection.
   */
  agentId?: string;

  /**
   * true: only simulated calls their run's results count (not invalidated, for
   * example because the agent never spoke). false: only the simulated calls the
   * results leave out, each invalidated. Live calls, and calls removed from their
   * run, match neither.
   */
  countedInResults?: 'true' | 'false';

  /**
   * true: leave out calls from runs hidden from the runs list. Live calls stay in.
   * false is the same as leaving it out.
   */
  excludeHiddenRuns?: 'true' | 'false';

  /**
   * Calls that came through any of these: PHONE, WEB or DEVICE, comma-separated
   */
  interfaceType?: string;

  /**
   * Maximum number of calls to return (default: 20, max: 100)
   */
  limit?: number;

  /**
   * Filter on properties, one entry per property name.
   * properties[<name>][exists]=true keeps calls that have the property set (whatever
   * the value), properties[<name>][exists]=false keeps calls missing it (never sent,
   * sent as null, or removed). properties[<name>][eq]=<value> keeps calls whose
   * value equals it, ignoring case. agent_name and agent_id are built in and read
   * the agents linked to the call, not a stored snapshot: agent_name matches an
   * agent name, agent_id matches an agent id (a UUID). A call with several agents
   * matches when any of them does. A custom property the project has never stored
   * matches no calls under eq. Names match the way properties are stored, so
   * planTier and plan_tier are one property, and agentName is agent_name. At most 20
   * properties. A name taken by a built-in call filter, such as status, is rejected
   * with 400. One operator per property.
   */
  properties?: { [key: string]: CallListParams.Property };

  /**
   * Search text to filter calls by title, summary, transcript, notes or call id. A
   * phone number in any common format, such as (608) 813-8733 or +16088138733,
   * matches the customer phone number on the call instead of the transcript. A
   * search that takes too long returns 400 with code search_timeout: narrow the
   * search text or add filters and try again.
   */
  searchText?: string;

  /**
   * Calls from every run of any of these run plans, comma-separated, at most 100
   */
  simulationRunPlanIds?: string;

  /**
   * Filter by simulation run plan job ID to get all calls from a specific simulation
   * batch
   */
  simulationRunPlanJobId?: string;

  /**
   * Calls from any of these simulation runs (run plan job ids), comma-separated, at
   * most 100
   */
  simulationRunPlanJobIds?: string;

  /**
   * Field to sort by (default: createdAt)
   */
  sortBy?: 'createdAt' | 'startedAt' | 'endedAt' | 'duration' | 'title' | 'status';

  /**
   * Sort direction (default: desc)
   */
  sortDirection?: 'asc' | 'desc';

  /**
   * Filter by call status
   */
  status?: 'RINGING' | 'IN_PROGRESS' | 'ENDED';
}

export namespace CallListParams {
  /**
   * Filter on properties, one entry per property name.
   * properties[<name>][exists]=true keeps calls that have the property set (whatever
   * the value), properties[<name>][exists]=false keeps calls missing it (never sent,
   * sent as null, or removed). properties[<name>][eq]=<value> keeps calls whose
   * value equals it, ignoring case. agent_name and agent_id are built in and read
   * the agents linked to the call, not a stored snapshot: agent_name matches an
   * agent name, agent_id matches an agent id (a UUID). A call with several agents
   * matches when any of them does. A custom property the project has never stored
   * matches no calls under eq. Names match the way properties are stored, so
   * planTier and plan_tier are one property, and agentName is agent_name. At most 20
   * properties. A name taken by a built-in call filter, such as status, is rejected
   * with 400. One operator per property.
   */
  export interface Property {
    /**
     * Case-insensitive exact match. For agent_name and agent_id this matches any agent
     * on the call. For any other name it matches the stored property value.
     */
    eq?: string;

    /**
     * true: the property is set. false: the property is missing.
     */
    exists?: boolean;
  }
}

export interface CallAppendToolInvocationsParams {
  /**
   * Tool invocations that fired during the call, to attach to it. Max 500 per
   * request. Re-sending an invocation already present on the call (same tool name
   * and timing) is skipped, so retries are safe.
   */
  toolInvocations: Array<CallAppendToolInvocationsParams.ToolInvocation>;

  /**
   * Optional. Metric definitions to (re)score on this call after the tool
   * invocations are attached, e.g. the Tool Invocation Analysis metrics. Triggers a
   * metric collection job (billed, credit-gated) and requires the 'metric:create'
   * permission. Omit to attach tools without scoring. Max 20.
   */
  metrics?: Array<CallAppendToolInvocationsParams.Metric>;
}

export namespace CallAppendToolInvocationsParams {
  export interface ToolInvocation {
    /**
     * Name of the tool that was invoked
     */
    name: string;

    /**
     * Parameters provided to the tool during invocation
     */
    parameters: { [key: string]: ToolInvocation.UnionMember0 | unknown };

    /**
     * Result returned by the tool after execution. Can be a string or a JSON object
     */
    result: string | { [key: string]: unknown };

    /**
     * Offset in milliseconds from the start of the call when the tool was invoked
     */
    startOffsetMs: number;

    /**
     * Metadata about the agent that invoked this tool - used to match which agent from
     * the agents array this tool invocation belongs to
     */
    agent?: ToolInvocation.Agent;

    /**
     * Description of when the tool should be invoked
     */
    description?: string;

    /**
     * Offset in milliseconds from the start of the call when the tool execution
     * completed. Used to calculate duration of the tool execution
     */
    endOffsetMs?: number;

    /**
     * Whether the tool failed. Leave it out when you do not know: a result with an
     * `error`, a `status` of "error", an `isError` of true, or text that starts with
     * "error" then counts as failed.
     */
    isError?: boolean;
  }

  export namespace ToolInvocation {
    export interface UnionMember0 {
      description?: string;

      required?: boolean;

      type?: 'string' | 'number' | 'boolean';

      value?: unknown;
    }

    /**
     * Metadata about the agent that invoked this tool - used to match which agent from
     * the agents array this tool invocation belongs to
     */
    export interface Agent {
      /**
       * The custom ID set on the agent
       */
      customId?: string;

      /**
       * The Roark ID of the agent
       */
      roarkId?: string;
    }
  }

  export interface Metric {
    id: string;
  }
}

export interface CallBatchDeleteParams {
  /**
   * IDs of the calls to delete, at most 100. Repeated IDs are counted once.
   */
  callIds: Array<string>;
}

export interface CallGetTranscriptParams {
  /**
   * Transcription source to fetch. When omitted, uses the preferred source based on
   * availability: CUSTOMER_AGENT_REALTIME > SIMULATION_AGENT_REALTIME >
   * ROARK_POST_CALL
   */
  source?: 'ROARK_POST_CALL' | 'SIMULATION_AGENT_REALTIME' | 'CUSTOMER_AGENT_REALTIME';
}

export interface CallListMetricsParams {
  /**
   * Whether to return a flat list instead of grouped by metric definition (default:
   * false)
   */
  flatten?: string;

  /**
   * Filter metrics by capture status. `success` (default) returns only successfully
   * computed metrics — backwards-compatible with the historical behavior. `all` also
   * returns NOT_APPLICABLE / DATA_MISSING / ERROR rows (with `value` omitted), so
   * clients can distinguish "still computing" from "computed but no value" and exit
   * retry loops correctly.
   */
  status?: 'success' | 'all';
}

export interface CallUpdatePropertiesParams {
  /**
   * Properties to change on the call. A string, number or boolean value adds the
   * property or overwrites it; null removes it. Properties left out are untouched.
   * Keys are stored in snake_case, as on POST /v1/call. A property keeps the value
   * type it was first stored with in the project, so a value of another type is
   * rejected. Properties Roark sets itself (direction, duration_seconds, agent_id,
   * ...) can't be changed. Max 100 per request.
   */
  properties: { [key: string]: string | number | boolean | null };

  /**
   * Optional. Metric definitions to (re)score on this call once the properties are
   * written, e.g. metrics that read the call's properties. Triggers a metric
   * collection job (billed, credit-gated) and requires the 'metric:create'
   * permission. Omit to update properties without scoring. Max 20.
   */
  metrics?: Array<CallUpdatePropertiesParams.Metric>;
}

export namespace CallUpdatePropertiesParams {
  export interface Metric {
    id: string;
  }
}

export declare namespace Call {
  export {
    type CallCreateResponse as CallCreateResponse,
    type CallListResponse as CallListResponse,
    type CallDeleteResponse as CallDeleteResponse,
    type CallAppendToolInvocationsResponse as CallAppendToolInvocationsResponse,
    type CallBatchDeleteResponse as CallBatchDeleteResponse,
    type CallGetByIDResponse as CallGetByIDResponse,
    type CallGetCostResponse as CallGetCostResponse,
    type CallGetTranscriptResponse as CallGetTranscriptResponse,
    type CallListMetricsResponse as CallListMetricsResponse,
    type CallListSentimentRunsResponse as CallListSentimentRunsResponse,
    type CallUpdatePropertiesResponse as CallUpdatePropertiesResponse,
    type CallCreateParams as CallCreateParams,
    type CallListParams as CallListParams,
    type CallAppendToolInvocationsParams as CallAppendToolInvocationsParams,
    type CallBatchDeleteParams as CallBatchDeleteParams,
    type CallGetTranscriptParams as CallGetTranscriptParams,
    type CallListMetricsParams as CallListMetricsParams,
    type CallUpdatePropertiesParams as CallUpdatePropertiesParams,
  };
}
