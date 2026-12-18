// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class AgentAutoimproveSuite extends APIResource {
  /**
   * The test cases Roark runs before it offers an Autoimprove job, so a job cannot
   * break what earlier jobs repaired: each case with its checks, its issue's
   * severity and its last result, and the suite's latest changes with the reason for
   * each. Roark keeps the suite; it cannot be changed through the API. Needs the
   * `agent:read`, `issue:read`, `metric:read` and `simulation:read` permissions.
   *
   * @example
   * ```ts
   * const agentAutoimproveSuite =
   *   await client.agentAutoimproveSuite.get(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  get(agentID: string, options?: RequestOptions): APIPromise<AgentAutoimproveSuiteGetResponse> {
    return this._client.get(path`/v1/agent/${agentID}/autoimprove-suite`, options);
  }
}

export interface AgentAutoimproveSuiteGetResponse {
  data: AgentAutoimproveSuiteGetResponse.Data;
}

export namespace AgentAutoimproveSuiteGetResponse {
  export interface Data {
    /**
     * At most 10, the highest severity first.
     */
    cases: Array<Data.Case>;

    /**
     * The latest 50 changes, the newest first.
     */
    changes: Array<Data.Change>;

    /**
     * The suite's run plan. You can run and copy it; only Roark changes it. Null until
     * a fix on the agent is approved.
     */
    runPlanId: string | null;
  }

  export namespace Data {
    export interface Case {
      id: string;

      addedAt: string;

      /**
       * The checks graded on the case, its own first. At most three, after merges.
       */
      checks: Array<Case.Check>;

      /**
       * The customer flows the case runs.
       */
      customerFlowIds: Array<string>;

      /**
       * The Autoimprove job whose test this case is. Null for a case the suite held
       * before cases were recorded.
       */
      fixId: string | null;

      /**
       * Flaky in at least 3 of its last 10 runs, so worth a look.
       */
      flaky: boolean;

      /**
       * The issue the case tests. Null when none.
       */
      issueId: string | null;

      /**
       * FLOW: one customer flow. SEQUENCE: several flows run as one conversation.
       */
      kind: 'FLOW' | 'SEQUENCE';

      /**
       * How the case did the last time it ran. Null when it has not run yet.
       */
      lastResult: Case.LastResult | null;

      /**
       * A case was merged into this one and the merge is not proven yet: the suite's
       * next run must grade every check on it, or the merged case comes back.
       */
      mergePending: boolean;

      /**
       * The issue's severity, which ranks the case: the lowest gives way first when the
       * suite is full, and Critical runs first when the month's test calls cannot pay
       * for every case. Null when the case has no issue; it ranks as MEDIUM.
       */
      severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' | null;

      title: string;
    }

    export namespace Case {
      export interface Check {
        metricDefinitionId: string;

        name: string;
      }

      /**
       * How the case did the last time it ran. Null when it has not run yet.
       */
      export interface LastResult {
        at: string;

        /**
         * Whether it ran on an Autoimprove job's changes, not the live agent.
         */
        onChanges: boolean;

        /**
         * PASSED, FAILED, FLAKY (failed its first call on an Autoimprove job and passed
         * the second try) or UNGRADED (no check applied to the call).
         */
        outcome: 'PASSED' | 'FAILED' | 'FLAKY' | 'UNGRADED';
      }
    }

    export interface Change {
      id: string;

      at: string;

      caseId: string;

      caseTitle: string;

      /**
       * RULE: a fixed rule of the suite. MODEL: Roark's curation step, inside those
       * rules.
       */
      decidedBy: 'RULE' | 'MODEL';

      /**
       * The Autoimprove job that made the change. Null when none did.
       */
      fixId: string | null;

      /**
       * ADDED, REPLACED (a newer case tests the same issue), RETIRED (its issue stayed
       * closed and it passed for 30 days), TRIMMED (the suite was full and it ranked
       * lowest), DROPPED (its flow or check is gone, or another case covers it), MERGED
       * (one call now tests it with another case) or RESTORED (a merge was not proven,
       * so it runs on its own again).
       */
      kind: 'ADDED' | 'REPLACED' | 'RETIRED' | 'TRIMMED' | 'DROPPED' | 'MERGED' | 'RESTORED';

      reason: string;

      /**
       * The other case of a merge or replacement: the one this case went into or was
       * replaced by.
       */
      relatedCaseId: string | null;
    }
  }
}

export declare namespace AgentAutoimproveSuite {
  export { type AgentAutoimproveSuiteGetResponse as AgentAutoimproveSuiteGetResponse };
}
