// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class AgentTimeline extends APIResource {
  /**
   * What is running on an agent, what is planned and what has finished: test setups,
   * fixes, simulation runs, reports, issues, published versions and metric policies.
   * `limit` and `after` page through `recent`; `nowAndNext` is returned whole. Needs
   * the `agent:read`, `issue:read`, `metric:read` and `simulation:read` permissions.
   *
   * @example
   * ```ts
   * const agentTimeline =
   *   await client.agentTimeline.get('agentId');
   * ```
   */
  get(
    agentID: string,
    query: AgentTimelineGetParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentTimelineGetResponse> {
    return this._client.get(path`/v1/agent/${agentID}/timeline`, { query, ...options });
  }
}

export interface AgentTimelineGetResponse {
  data: AgentTimelineGetResponse.Data;
}

export namespace AgentTimelineGetResponse {
  export interface Data {
    /**
     * Everything open: what waits on a person, then what is running, then what is
     * planned.
     */
    nowAndNext: Array<Data.NowAndNext>;

    recent: Data.Recent;
  }

  export namespace Data {
    export interface NowAndNext {
      /**
       * Stays the same as the item moves from running to finished.
       */
      id: string;

      /**
       * When it happened or last changed.
       */
      at: string;

      /**
       * How far along it is, or why it ended as it did.
       */
      detail: string | null;

      /**
       * What the item is about.
       */
      kind:
        | 'TEST_SETUP'
        | 'FIX'
        | 'AUTO_OPTIMIZATION'
        | 'REPORT'
        | 'SIMULATION_RUN'
        | 'ISSUE'
        | 'FIX_SKIPPED'
        | 'VERSION'
        | 'METRICS'
        | 'AUTOIMPROVE_SUITE';

      /**
       * When a planned item is due. Null when it waits on something other than a time.
       */
      plannedFor: string | null;

      /**
       * PROJECT: the item covers every agent in the project, this one included.
       */
      scope: 'AGENT' | 'PROJECT';

      /**
       * Null when nothing on record says.
       */
      startedBy: NowAndNext.StartedBy | null;

      /**
       * PLANNED, RUNNING and NEEDS_YOU (it waits on a person) are open. SUCCEEDED,
       * FAILED and SKIPPED (it ended without doing what it set out to) are finished.
       */
      state: 'PLANNED' | 'RUNNING' | 'NEEDS_YOU' | 'SUCCEEDED' | 'FAILED' | 'SKIPPED';

      title: string;
    }

    export namespace NowAndNext {
      /**
       * Null when nothing on record says.
       */
      export interface StartedBy {
        /**
         * The person's name. Null for ROARKY and API.
         */
        name: string | null;

        /**
         * ROARKY: Roark started it by itself, on a schedule included.
         */
        type: 'ROARKY' | 'PERSON' | 'API';
      }
    }

    export interface Recent {
      /**
       * What has finished, newest first.
       */
      items: Array<Recent.Item>;

      /**
       * Pass as `after` for the next page. Null on the last one.
       */
      nextCursor: string | null;
    }

    export namespace Recent {
      export interface Item {
        /**
         * Stays the same as the item moves from running to finished.
         */
        id: string;

        /**
         * When it happened or last changed.
         */
        at: string;

        /**
         * How far along it is, or why it ended as it did.
         */
        detail: string | null;

        /**
         * What the item is about.
         */
        kind:
          | 'TEST_SETUP'
          | 'FIX'
          | 'AUTO_OPTIMIZATION'
          | 'REPORT'
          | 'SIMULATION_RUN'
          | 'ISSUE'
          | 'FIX_SKIPPED'
          | 'VERSION'
          | 'METRICS'
          | 'AUTOIMPROVE_SUITE';

        /**
         * When a planned item is due. Null when it waits on something other than a time.
         */
        plannedFor: string | null;

        /**
         * PROJECT: the item covers every agent in the project, this one included.
         */
        scope: 'AGENT' | 'PROJECT';

        /**
         * Null when nothing on record says.
         */
        startedBy: Item.StartedBy | null;

        /**
         * PLANNED, RUNNING and NEEDS_YOU (it waits on a person) are open. SUCCEEDED,
         * FAILED and SKIPPED (it ended without doing what it set out to) are finished.
         */
        state: 'PLANNED' | 'RUNNING' | 'NEEDS_YOU' | 'SUCCEEDED' | 'FAILED' | 'SKIPPED';

        title: string;
      }

      export namespace Item {
        /**
         * Null when nothing on record says.
         */
        export interface StartedBy {
          /**
           * The person's name. Null for ROARKY and API.
           */
          name: string | null;

          /**
           * ROARKY: Roark started it by itself, on a schedule included.
           */
          type: 'ROARKY' | 'PERSON' | 'API';
        }
      }
    }
  }
}

export interface AgentTimelineGetParams {
  after?: string;

  limit?: number;
}

export declare namespace AgentTimeline {
  export {
    type AgentTimelineGetResponse as AgentTimelineGetResponse,
    type AgentTimelineGetParams as AgentTimelineGetParams,
  };
}
