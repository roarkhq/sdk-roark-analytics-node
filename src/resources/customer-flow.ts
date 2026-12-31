// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as CustomerFlowAPI from './customer-flow';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class CustomerFlow extends APIResource {
  /**
   * Creates a customer flow. A SCRIPTED flow carries a step graph and gets one way
   * of running it per path through the graph; an IMPROV flow carries the briefs you
   * send. Customer flows replace the older simulation scenarios, so build a flow for
   * anything new.
   *
   * @example
   * ```ts
   * const customerFlow = await client.customerFlow.create({
   *   graph: [{ type: 'AGENT_TURN' }],
   *   title: 'Reschedule an appointment',
   *   type: 'SCRIPTED',
   * });
   * ```
   */
  create(body: CustomerFlowCreateParams, options?: RequestOptions): APIPromise<CustomerFlowCreateResponse> {
    return this._client.post('/v1/customer-flow', { body, ...options });
  }

  /**
   * Updates a flow's title, description, branching mode, linked agents, flow-level
   * expectations or folder. The step graph is replaced through PUT /graph.
   *
   * @example
   * ```ts
   * const customerFlow = await client.customerFlow.update(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  update(
    flowID: string,
    body: CustomerFlowUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CustomerFlowUpdateResponse> {
    return this._client.put(path`/v1/customer-flow/${flowID}`, { body, ...options });
  }

  /**
   * Returns a paginated list of customer flows with their agents, expectations,
   * happy path and edge cases. The step graph is the one field omitted: reading it
   * walks the project's whole step graph, so it comes back from the single-flow
   * endpoint instead. Customer flows are how a project describes what to test; they
   * replace the older simulation scenarios.
   *
   * @example
   * ```ts
   * const customerFlows = await client.customerFlow.list();
   * ```
   */
  list(
    query: CustomerFlowListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CustomerFlowListResponse> {
    return this._client.get('/v1/customer-flow', { query, ...options });
  }

  /**
   * Soft-deletes a customer flow along with its edge cases, expectations and (for
   * scripted flows) its step graph. Run plans that linked it drop it from their test
   * cases.
   *
   * @example
   * ```ts
   * const customerFlow = await client.customerFlow.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  delete(flowID: string, options?: RequestOptions): APIPromise<CustomerFlowDeleteResponse> {
    return this._client.delete(path`/v1/customer-flow/${flowID}`, options);
  }

  /**
   * Deep-copies a flow into a new project-owned flow. The copy carries the source's
   * description, branching mode, linked agents, flow-level expectations and
   * flow-owned metrics. A scripted flow copies its whole step graph; an improv flow
   * copies its variants (personas, briefs, expectations). Duplicating a
   * Roark-managed flow is how you customise it. Voicemail flows are Roark-managed
   * and cannot be duplicated.
   *
   * @example
   * ```ts
   * const response = await client.customerFlow.duplicate(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  duplicate(
    flowID: string,
    body: CustomerFlowDuplicateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CustomerFlowDuplicateResponse> {
    return this._client.post(path`/v1/customer-flow/${flowID}/duplicate`, { body, ...options });
  }

  /**
   * Returns a customer flow with its happy path, edge cases, expectations and linked
   * agents. Scripted flows also carry their step graph.
   *
   * @example
   * ```ts
   * const response = await client.customerFlow.getByID(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  getByID(flowID: string, options?: RequestOptions): APIPromise<CustomerFlowGetByIDResponse> {
    return this._client.get(path`/v1/customer-flow/${flowID}`, options);
  }

  /**
   * Replaces a scripted flow's conversation graph with the tree you send. This is a
   * full replace, not a merge: a step you omit is removed.
   *
   * Include `nodeId` on a step to update the existing one, omit it to create a new
   * step. Where two branches rejoin, keep the `mergeIntoNodeIds` references a read
   * gave you. Dropping them un-merges those branches and is refused unless
   * `allowUnmerge` is set.
   *
   * A change to the set of paths re-seeds how the flow runs, which the response
   * reports as `variantsReshaped` along with the resulting happy path and edge
   * cases.
   *
   * @example
   * ```ts
   * const response = await client.customerFlow.replaceGraph(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   { graph: [{ type: 'AGENT_TURN' }] },
   * );
   * ```
   */
  replaceGraph(
    flowID: string,
    body: CustomerFlowReplaceGraphParams,
    options?: RequestOptions,
  ): APIPromise<CustomerFlowReplaceGraphResponse> {
    return this._client.put(path`/v1/customer-flow/${flowID}/graph`, { body, ...options });
  }

  /**
   * Updates the happy path's title, persona, environment, brief, hold settings or
   * expectations. Omitted fields are left alone; `additionalExpectations` replaces
   * the set wholesale rather than appending.
   *
   * Its persona, environment and hold settings are what the edge cases inherit, so
   * changing them here changes every edge case that does not name its own.
   *
   * @example
   * ```ts
   * const response = await client.customerFlow.updateHappyPath(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  updateHappyPath(
    flowID: string,
    body: CustomerFlowUpdateHappyPathParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CustomerFlowUpdateHappyPathResponse> {
    return this._client.put(path`/v1/customer-flow/${flowID}/happy-path`, { body, ...options });
  }
}

/**
 * One step in a scripted flow's conversation.
 *
 * `nodeId` is the identity contract: include it to update the existing step, omit
 * it to create a new one. A step continues into `steps` (more than one child is a
 * branch point) and/or `mergeIntoNodeIds`, which names steps elsewhere in the same
 * request that this step rejoins. Branches that come back together are represented
 * that way rather than by repeating the shared step, so reading a flow, editing it
 * and writing it back preserves it exactly.
 *
 * A merge target is named by its `nodeId` when it already exists, or by `ref` when
 * it is being created in the same request. `ref` is a label you choose, it is
 * request-local, and it is never stored or returned. Put the shared step inline
 * under the first branch that reaches it and point the others at it: a top-level
 * step is a root wired straight from the start of the flow, so a merge target
 * parked there would also be reachable directly.
 *
 * A `CUSTOMER_TURN` describes what the simulated customer says and the persona
 * phrases it; a `CUSTOMER_VERBATIM_TURN` is said word for word, and one placed as
 * a top-level step opens the call the moment it connects, before the agent speaks.
 * `CUSTOMER_FIRST_MESSAGE` is the retired name for that opening case: still
 * accepted, stored and returned as `CUSTOMER_VERBATIM_TURN`.
 *
 * A step's `content` may carry caller cues that steer the simulated caller from
 * that point: `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
 * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
 * in on your agent (on an `AGENT_TURN`, cut in while your agent says that line).
 * Cues are voice only. See "Caller cues" in the scripted flows concept.
 *
 * The two DTMF types are mirror images and both require `dtmfDigits`.
 * `CUSTOMER_DTMF` is keys the simulated caller presses while navigating your
 * agent. `AGENT_DTMF` is keys your agent under test is expected to press while
 * navigating a menu the simulation is playing, so its digits are an assertion the
 * run is graded against rather than an instruction, and it counts as an agent turn
 * for role alternation.
 *
 * A `CUSTOMER_HANDOFF` hands the phone to another persona (`handoffPersonaId`), or
 * back to the flow's own persona when it is null. The steps after it are spoken by
 * whoever holds the phone. It sits between turns like a silence, so it may follow
 * either side.
 *
 * A `CUSTOMER_AUDIO` plays audio from the library (`audioClip`, see GET
 * /v1/simulation/audio-clip) on the line for `silenceDurationSeconds` (up to 600,
 * 30 when unset), looping it or cutting it to fit, the way an IVR plays hold
 * music. It plays in a STRICT voice flow only: anywhere else it is a pause of the
 * same length. It sits between turns like a silence.
 *
 * When an improv flow opens with a STRICT scripted flow, every path through the
 * script hands over to the improv. Set `endsCall: true` on the last step of a path
 * to end the call there instead, as an IVR does after saying goodbye. Sharing the
 * script between improvs shares this too. A step with steps after it, or a
 * `SCENARIO_LINK`, is rejected.
 *
 * In a STRICT flow an `AGENT_TURN` may carry its own `offScriptPolicy`, which
 * replaces the flow-level one at that step. Omit it (or send null) to follow the
 * flow's policy. Use it where one missed step makes the rest of the call
 * meaningless: an authentication menu, say, with `then: HANG_UP_INVALIDATE`.
 *
 * In a STRICT flow an `AGENT_DTMF` may carry an `offScriptPolicy` too, read
 * differently: `waitSeconds` is how long to wait for the keys (at least 5, and
 * just under the run's silence timeout by default and at most) and `then` what
 * follows (`MOVE_ON`, `HANG_UP` or `HANG_UP_INVALIDATE`). Without one the call
 * hangs up in silence after that wait, whatever the flow-level policy says. Speech
 * does not end the wait. `reaction` is `STAY_SILENT` or `REPEAT`: with `REPEAT`
 * the caller says the line before the step again each time the wait runs out, up
 * to `maxAttempts` waits (at most 5), and `then` follows the last one.
 *
 * Any step may set `stage`, the named phase of the flow it belongs to: the IVR,
 * the login, the scenario itself. Steps in one stage are drawn as a group in the
 * editor, and the name is yours: the reports say it back to you. The stage does
 * not have to exist first, it is created the first time a step names it, and a
 * name already in the project is matched ignoring case.
 *
 * A stage with `required: true` is a gate. A run that ends without getting PAST it
 * never reached what was being measured, so it is invalidated: it stays in the
 * report, labelled with the stage it never completed and the one it stopped in,
 * and is left out of the run score and the success-criteria verdict: an agent that
 * never clears the IVR does not fail every check in a scenario it never started.
 * `required` belongs to the stage rather than to the step, so a read returns it on
 * every step in that stage, and a write that sets it on any one of them marks the
 * whole stage. A flow that requires no stage is scored exactly as before.
 *
 * A stage with `analyze: false` is not measured. Its turns are kept out of the
 * core call metrics (talk time, speech pace, turn and response timings), which is
 * what an IVR usually wants alongside `required: true`: the run has to get through
 * the menu, but how the agent sounded reading it is not what is being tested.
 * Coverage is being extended package by package, so the judged metrics (quality,
 * compliance, repetition, escalation, tone) still read the whole call for now.
 * Nothing is cut and nothing is re-timed, so a turn at 4:10 is still at 4:10 with
 * an earlier stage excluded, and rate metrics divide by the part of the call that
 * was measured rather than by the whole of it. Defaults to true, belongs to the
 * stage the same way `required` does, and turning it off on any one step turns it
 * off for the stage.
 */
export type FlowStep =
  | FlowStep.UnionMember0
  | FlowStep.UnionMember1
  | FlowStep.UnionMember2
  | FlowStep.UnionMember3
  | FlowStep.UnionMember4
  | FlowStep.UnionMember5
  | FlowStep.UnionMember6
  | FlowStep.UnionMember7
  | FlowStep.UnionMember8
  | FlowStep.UnionMember9
  | FlowStep.UnionMember10;

export namespace FlowStep {
  export interface UnionMember0 {
    type: 'AGENT_TURN';

    content?: string | null;

    endsCall?: boolean;

    mergeIntoNodeIds?: Array<string>;

    nodeId?: string;

    offScriptPolicy?: UnionMember0.OffScriptPolicy | null;

    ref?: string;

    stage?: UnionMember0.Stage | null;

    steps?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace UnionMember0 {
    export interface OffScriptPolicy {
      maxAttempts: number;

      reaction: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

      then: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

      sayLine?: string | null;

      waitSeconds?: number | null;
    }

    export interface Stage {
      name: string;

      analyze?: boolean;

      required?: boolean;
    }
  }

  export interface UnionMember1 {
    type: 'CUSTOMER_TURN';

    content?: string | null;

    endsCall?: boolean;

    mergeIntoNodeIds?: Array<string>;

    nodeId?: string;

    ref?: string;

    stage?: UnionMember1.Stage | null;

    steps?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace UnionMember1 {
    export interface Stage {
      name: string;

      analyze?: boolean;

      required?: boolean;
    }
  }

  export interface UnionMember2 {
    type: 'CUSTOMER_FIRST_MESSAGE';

    content?: string | null;

    endsCall?: boolean;

    mergeIntoNodeIds?: Array<string>;

    nodeId?: string;

    ref?: string;

    stage?: UnionMember2.Stage | null;

    steps?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace UnionMember2 {
    export interface Stage {
      name: string;

      analyze?: boolean;

      required?: boolean;
    }
  }

  export interface UnionMember3 {
    type: 'CUSTOMER_VERBATIM_TURN';

    content?: string | null;

    endsCall?: boolean;

    mergeIntoNodeIds?: Array<string>;

    nodeId?: string;

    ref?: string;

    stage?: UnionMember3.Stage | null;

    steps?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace UnionMember3 {
    export interface Stage {
      name: string;

      analyze?: boolean;

      required?: boolean;
    }
  }

  export interface UnionMember4 {
    type: 'CUSTOMER_SILENCE';

    endsCall?: boolean;

    mergeIntoNodeIds?: Array<string>;

    nodeId?: string;

    ref?: string;

    silenceDurationSeconds?: number | null;

    stage?: UnionMember4.Stage | null;

    steps?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace UnionMember4 {
    export interface Stage {
      name: string;

      analyze?: boolean;

      required?: boolean;
    }
  }

  export interface UnionMember5 {
    type: 'CUSTOMER_AUDIO';

    audioClip?:
      | 'HOLD_MUSIC_CLASSICAL_PIANO'
      | 'HOLD_MUSIC_CLASSICAL_ORCHESTRA'
      | 'HOLD_MUSIC_STRING_QUARTET'
      | 'HOLD_MUSIC_AMBIENT'
      | 'HOLD_MUSIC_SMOOTH_JAZZ'
      | 'HOLD_MUSIC_SOFT_SYNTH'
      | 'HOLD_BEEP'
      | 'RINGBACK_US'
      | 'RINGBACK_UK'
      | null;

    endsCall?: boolean;

    mergeIntoNodeIds?: Array<string>;

    nodeId?: string;

    ref?: string;

    silenceDurationSeconds?: number | null;

    stage?: UnionMember5.Stage | null;

    steps?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace UnionMember5 {
    export interface Stage {
      name: string;

      analyze?: boolean;

      required?: boolean;
    }
  }

  export interface UnionMember6 {
    type: 'CUSTOMER_DTMF';

    dtmfDigits?: string | null;

    endsCall?: boolean;

    mergeIntoNodeIds?: Array<string>;

    nodeId?: string;

    ref?: string;

    stage?: UnionMember6.Stage | null;

    steps?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace UnionMember6 {
    export interface Stage {
      name: string;

      analyze?: boolean;

      required?: boolean;
    }
  }

  export interface UnionMember7 {
    type: 'AGENT_DTMF';

    dtmfDigits?: string | null;

    endsCall?: boolean;

    mergeIntoNodeIds?: Array<string>;

    nodeId?: string;

    offScriptPolicy?: UnionMember7.OffScriptPolicy | null;

    ref?: string;

    stage?: UnionMember7.Stage | null;

    steps?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace UnionMember7 {
    export interface OffScriptPolicy {
      maxAttempts: number;

      reaction: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

      then: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

      sayLine?: string | null;

      waitSeconds?: number | null;
    }

    export interface Stage {
      name: string;

      analyze?: boolean;

      required?: boolean;
    }
  }

  export interface UnionMember8 {
    type: 'VOICEMAIL';

    endsCall?: boolean;

    mergeIntoNodeIds?: Array<string>;

    nodeId?: string;

    ref?: string;

    stage?: UnionMember8.Stage | null;

    steps?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace UnionMember8 {
    export interface Stage {
      name: string;

      analyze?: boolean;

      required?: boolean;
    }
  }

  export interface UnionMember9 {
    type: 'CUSTOMER_HANDOFF';

    endsCall?: boolean;

    handoffPersonaId?: string | null;

    mergeIntoNodeIds?: Array<string>;

    nodeId?: string;

    ref?: string;

    stage?: UnionMember9.Stage | null;

    steps?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace UnionMember9 {
    export interface Stage {
      name: string;

      analyze?: boolean;

      required?: boolean;
    }
  }

  export interface UnionMember10 {
    type: 'SCENARIO_LINK';

    endsCall?: boolean;

    linkedCustomerFlowId?: string | null;

    linkedCustomerFlowVariantId?: string | null;

    mergeIntoNodeIds?: Array<string>;

    nodeId?: string;

    ref?: string;

    stage?: UnionMember10.Stage | null;

    steps?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace UnionMember10 {
    export interface Stage {
      name: string;

      analyze?: boolean;

      required?: boolean;
    }
  }
}

export interface CustomerFlowCreateResponse {
  /**
   * The conversation a simulated customer has with the agent under test.
   */
  data:
    | CustomerFlowCreateResponse.ScriptedCustomerFlow
    | CustomerFlowCreateResponse.ImprovCustomerFlow
    | CustomerFlowCreateResponse.VoicemailCustomerFlow;
}

export namespace CustomerFlowCreateResponse {
  /**
   * A flow whose conversation is written out as a graph of turns.
   */
  export interface ScriptedCustomerFlow {
    id: string;

    agentExpectations: Array<ScriptedCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<ScriptedCustomerFlow.Agent>;

    /**
     * How a run walks the graph. DETERMINISTIC ("Simulate every path" in the app)
     * places one call per variant, each following its path exactly whatever the agent
     * says. ADAPTIVE ("Adapt to your agent") collapses the paths into one call PER
     * PERSONA, on which the simulated customer picks a branch from what the agent
     * actually said. Both modes speak the exact authored lines, and neither changes
     * how metrics or expectations grade.
     */
    branchingMode: 'DETERMINISTIC' | 'ADAPTIVE';

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<ScriptedCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: ScriptedCustomerFlow.Folder | null;

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    happyPath: ScriptedCustomerFlow.HappyPath | null;

    /**
     * STRICT only. What the simulated customer does when your agent does not say the
     * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
     * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
     * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
     * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
     * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
     * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
     * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
     * stay silent, 3 attempts, hang up. The default for every agent step; an
     * AGENT_TURN step can carry its own.
     */
    offScriptPolicy: ScriptedCustomerFlow.OffScriptPolicy | null;

    /**
     * How closely a run follows the script. LOOSE (default) hands the whole script to
     * the simulated customer as one prompt; it keeps the call moving whatever your
     * agent says. STRICT runs the script as a state machine on the agent service: at
     * every agent step the simulated customer waits, silent, until your agent has said
     * the expected line, and only then moves on. Scripted flows only; STRICT needs the
     * agent-service transport and is not available on realtime models.
     */
    scriptAdherence: 'LOOSE' | 'STRICT';

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'SCRIPTED';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;

    /**
     * The conversation, as a graph of steps. Present on a single flow; omitted from
     * the list, where reading it would mean walking the project step graph once per
     * row.
     */
    graph?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace ScriptedCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      /**
       * The one path through the graph this variant runs, in order. Linear by
       * construction, so these steps never nest.
       */
      steps: Array<CustomerFlowAPI.FlowStep>;

      title: string;

      type: 'SCRIPTED';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      /**
       * The one path through the graph this variant runs, in order. Linear by
       * construction, so these steps never nest.
       */
      steps: Array<CustomerFlowAPI.FlowStep>;

      title: string;

      type: 'SCRIPTED';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * STRICT only. What the simulated customer does when your agent does not say the
     * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
     * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
     * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
     * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
     * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
     * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
     * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
     * stay silent, 3 attempts, hang up. The default for every agent step; an
     * AGENT_TURN step can carry its own.
     */
    export interface OffScriptPolicy {
      maxAttempts: number;

      reaction: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

      then: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

      sayLine?: string | null;

      waitSeconds?: number | null;
    }
  }

  /**
   * A flow whose conversation is not written out: each variant gives the simulated
   * customer a brief and lets it improvise.
   */
  export interface ImprovCustomerFlow {
    id: string;

    agentExpectations: Array<ImprovCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<ImprovCustomerFlow.Agent>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<ImprovCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: ImprovCustomerFlow.Folder | null;

    /**
     * One brief to run an improv flow with.
     */
    happyPath: ImprovCustomerFlow.HappyPath | null;

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'IMPROV';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;
  }

  export namespace ImprovCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One brief to run an improv flow with.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * The personas this brief hands the phone to, in order of first mention. Empty
       * when the brief inherits the happy path's: read the happy path's list.
       */
      handoffPersonas: Array<EdgeCase.HandoffPersona>;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'IMPROV';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * What the simulated customer says word for word as the call connects. Null on an
       * edge case inherits the happy path's; null on the happy path waits for your agent
       * to speak first. Ignored when a preceding flow runs first. Cannot use
       * {{variables}}.
       */
      openingLine?: string | null;

      /**
       * The brief the simulated customer improvises from. A `@{persona:<id>}` mention
       * hands the phone to that persona mid-call; the sentences around the mention say
       * when. Caller cues steer the caller from that point in the brief:
       * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
       * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
       * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
       * concept.
       */
      prompt?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      export interface HandoffPersona {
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
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One brief to run an improv flow with.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * The personas this brief hands the phone to, in order of first mention. Empty
       * when the brief inherits the happy path's: read the happy path's list.
       */
      handoffPersonas: Array<HappyPath.HandoffPersona>;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'IMPROV';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * What the simulated customer says word for word as the call connects. Null on an
       * edge case inherits the happy path's; null on the happy path waits for your agent
       * to speak first. Ignored when a preceding flow runs first. Cannot use
       * {{variables}}.
       */
      openingLine?: string | null;

      /**
       * The brief the simulated customer improvises from. A `@{persona:<id>}` mention
       * hands the phone to that persona mid-call; the sentences around the mention say
       * when. Caller cues steer the caller from that point in the brief:
       * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
       * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
       * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
       * concept.
       */
      prompt?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      export interface HandoffPersona {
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
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }
  }

  /**
   * A flow that leaves a voicemail. Curated by Roark, read-only.
   */
  export interface VoicemailCustomerFlow {
    id: string;

    agentExpectations: Array<VoicemailCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<VoicemailCustomerFlow.Agent>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<VoicemailCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: VoicemailCustomerFlow.Folder | null;

    /**
     * One voicemail greeting.
     */
    happyPath: VoicemailCustomerFlow.HappyPath | null;

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'VOICEMAIL';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;
  }

  export namespace VoicemailCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One voicemail greeting.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'VOICEMAIL';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One voicemail greeting.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'VOICEMAIL';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }
  }
}

export interface CustomerFlowUpdateResponse {
  /**
   * The conversation a simulated customer has with the agent under test.
   */
  data:
    | CustomerFlowUpdateResponse.ScriptedCustomerFlow
    | CustomerFlowUpdateResponse.ImprovCustomerFlow
    | CustomerFlowUpdateResponse.VoicemailCustomerFlow;
}

export namespace CustomerFlowUpdateResponse {
  /**
   * A flow whose conversation is written out as a graph of turns.
   */
  export interface ScriptedCustomerFlow {
    id: string;

    agentExpectations: Array<ScriptedCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<ScriptedCustomerFlow.Agent>;

    /**
     * How a run walks the graph. DETERMINISTIC ("Simulate every path" in the app)
     * places one call per variant, each following its path exactly whatever the agent
     * says. ADAPTIVE ("Adapt to your agent") collapses the paths into one call PER
     * PERSONA, on which the simulated customer picks a branch from what the agent
     * actually said. Both modes speak the exact authored lines, and neither changes
     * how metrics or expectations grade.
     */
    branchingMode: 'DETERMINISTIC' | 'ADAPTIVE';

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<ScriptedCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: ScriptedCustomerFlow.Folder | null;

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    happyPath: ScriptedCustomerFlow.HappyPath | null;

    /**
     * STRICT only. What the simulated customer does when your agent does not say the
     * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
     * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
     * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
     * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
     * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
     * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
     * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
     * stay silent, 3 attempts, hang up. The default for every agent step; an
     * AGENT_TURN step can carry its own.
     */
    offScriptPolicy: ScriptedCustomerFlow.OffScriptPolicy | null;

    /**
     * How closely a run follows the script. LOOSE (default) hands the whole script to
     * the simulated customer as one prompt; it keeps the call moving whatever your
     * agent says. STRICT runs the script as a state machine on the agent service: at
     * every agent step the simulated customer waits, silent, until your agent has said
     * the expected line, and only then moves on. Scripted flows only; STRICT needs the
     * agent-service transport and is not available on realtime models.
     */
    scriptAdherence: 'LOOSE' | 'STRICT';

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'SCRIPTED';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;

    /**
     * The conversation, as a graph of steps. Present on a single flow; omitted from
     * the list, where reading it would mean walking the project step graph once per
     * row.
     */
    graph?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace ScriptedCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      /**
       * The one path through the graph this variant runs, in order. Linear by
       * construction, so these steps never nest.
       */
      steps: Array<CustomerFlowAPI.FlowStep>;

      title: string;

      type: 'SCRIPTED';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      /**
       * The one path through the graph this variant runs, in order. Linear by
       * construction, so these steps never nest.
       */
      steps: Array<CustomerFlowAPI.FlowStep>;

      title: string;

      type: 'SCRIPTED';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * STRICT only. What the simulated customer does when your agent does not say the
     * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
     * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
     * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
     * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
     * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
     * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
     * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
     * stay silent, 3 attempts, hang up. The default for every agent step; an
     * AGENT_TURN step can carry its own.
     */
    export interface OffScriptPolicy {
      maxAttempts: number;

      reaction: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

      then: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

      sayLine?: string | null;

      waitSeconds?: number | null;
    }
  }

  /**
   * A flow whose conversation is not written out: each variant gives the simulated
   * customer a brief and lets it improvise.
   */
  export interface ImprovCustomerFlow {
    id: string;

    agentExpectations: Array<ImprovCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<ImprovCustomerFlow.Agent>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<ImprovCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: ImprovCustomerFlow.Folder | null;

    /**
     * One brief to run an improv flow with.
     */
    happyPath: ImprovCustomerFlow.HappyPath | null;

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'IMPROV';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;
  }

  export namespace ImprovCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One brief to run an improv flow with.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * The personas this brief hands the phone to, in order of first mention. Empty
       * when the brief inherits the happy path's: read the happy path's list.
       */
      handoffPersonas: Array<EdgeCase.HandoffPersona>;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'IMPROV';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * What the simulated customer says word for word as the call connects. Null on an
       * edge case inherits the happy path's; null on the happy path waits for your agent
       * to speak first. Ignored when a preceding flow runs first. Cannot use
       * {{variables}}.
       */
      openingLine?: string | null;

      /**
       * The brief the simulated customer improvises from. A `@{persona:<id>}` mention
       * hands the phone to that persona mid-call; the sentences around the mention say
       * when. Caller cues steer the caller from that point in the brief:
       * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
       * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
       * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
       * concept.
       */
      prompt?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      export interface HandoffPersona {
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
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One brief to run an improv flow with.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * The personas this brief hands the phone to, in order of first mention. Empty
       * when the brief inherits the happy path's: read the happy path's list.
       */
      handoffPersonas: Array<HappyPath.HandoffPersona>;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'IMPROV';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * What the simulated customer says word for word as the call connects. Null on an
       * edge case inherits the happy path's; null on the happy path waits for your agent
       * to speak first. Ignored when a preceding flow runs first. Cannot use
       * {{variables}}.
       */
      openingLine?: string | null;

      /**
       * The brief the simulated customer improvises from. A `@{persona:<id>}` mention
       * hands the phone to that persona mid-call; the sentences around the mention say
       * when. Caller cues steer the caller from that point in the brief:
       * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
       * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
       * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
       * concept.
       */
      prompt?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      export interface HandoffPersona {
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
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }
  }

  /**
   * A flow that leaves a voicemail. Curated by Roark, read-only.
   */
  export interface VoicemailCustomerFlow {
    id: string;

    agentExpectations: Array<VoicemailCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<VoicemailCustomerFlow.Agent>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<VoicemailCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: VoicemailCustomerFlow.Folder | null;

    /**
     * One voicemail greeting.
     */
    happyPath: VoicemailCustomerFlow.HappyPath | null;

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'VOICEMAIL';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;
  }

  export namespace VoicemailCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One voicemail greeting.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'VOICEMAIL';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One voicemail greeting.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'VOICEMAIL';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }
  }
}

/**
 * Paginated list of customer flows
 */
export interface CustomerFlowListResponse {
  data: Array<
    | CustomerFlowListResponse.ScriptedCustomerFlow
    | CustomerFlowListResponse.ImprovCustomerFlow
    | CustomerFlowListResponse.VoicemailCustomerFlow
  >;

  pagination: CustomerFlowListResponse.Pagination;
}

export namespace CustomerFlowListResponse {
  /**
   * A flow whose conversation is written out as a graph of turns.
   */
  export interface ScriptedCustomerFlow {
    id: string;

    agentExpectations: Array<ScriptedCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<ScriptedCustomerFlow.Agent>;

    /**
     * How a run walks the graph. DETERMINISTIC ("Simulate every path" in the app)
     * places one call per variant, each following its path exactly whatever the agent
     * says. ADAPTIVE ("Adapt to your agent") collapses the paths into one call PER
     * PERSONA, on which the simulated customer picks a branch from what the agent
     * actually said. Both modes speak the exact authored lines, and neither changes
     * how metrics or expectations grade.
     */
    branchingMode: 'DETERMINISTIC' | 'ADAPTIVE';

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<ScriptedCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: ScriptedCustomerFlow.Folder | null;

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    happyPath: ScriptedCustomerFlow.HappyPath | null;

    /**
     * STRICT only. What the simulated customer does when your agent does not say the
     * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
     * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
     * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
     * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
     * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
     * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
     * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
     * stay silent, 3 attempts, hang up. The default for every agent step; an
     * AGENT_TURN step can carry its own.
     */
    offScriptPolicy: ScriptedCustomerFlow.OffScriptPolicy | null;

    /**
     * How closely a run follows the script. LOOSE (default) hands the whole script to
     * the simulated customer as one prompt; it keeps the call moving whatever your
     * agent says. STRICT runs the script as a state machine on the agent service: at
     * every agent step the simulated customer waits, silent, until your agent has said
     * the expected line, and only then moves on. Scripted flows only; STRICT needs the
     * agent-service transport and is not available on realtime models.
     */
    scriptAdherence: 'LOOSE' | 'STRICT';

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'SCRIPTED';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;

    /**
     * The conversation, as a graph of steps. Present on a single flow; omitted from
     * the list, where reading it would mean walking the project step graph once per
     * row.
     */
    graph?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace ScriptedCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      /**
       * The one path through the graph this variant runs, in order. Linear by
       * construction, so these steps never nest.
       */
      steps: Array<CustomerFlowAPI.FlowStep>;

      title: string;

      type: 'SCRIPTED';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      /**
       * The one path through the graph this variant runs, in order. Linear by
       * construction, so these steps never nest.
       */
      steps: Array<CustomerFlowAPI.FlowStep>;

      title: string;

      type: 'SCRIPTED';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * STRICT only. What the simulated customer does when your agent does not say the
     * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
     * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
     * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
     * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
     * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
     * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
     * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
     * stay silent, 3 attempts, hang up. The default for every agent step; an
     * AGENT_TURN step can carry its own.
     */
    export interface OffScriptPolicy {
      maxAttempts: number;

      reaction: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

      then: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

      sayLine?: string | null;

      waitSeconds?: number | null;
    }
  }

  /**
   * A flow whose conversation is not written out: each variant gives the simulated
   * customer a brief and lets it improvise.
   */
  export interface ImprovCustomerFlow {
    id: string;

    agentExpectations: Array<ImprovCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<ImprovCustomerFlow.Agent>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<ImprovCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: ImprovCustomerFlow.Folder | null;

    /**
     * One brief to run an improv flow with.
     */
    happyPath: ImprovCustomerFlow.HappyPath | null;

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'IMPROV';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;
  }

  export namespace ImprovCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One brief to run an improv flow with.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * The personas this brief hands the phone to, in order of first mention. Empty
       * when the brief inherits the happy path's: read the happy path's list.
       */
      handoffPersonas: Array<EdgeCase.HandoffPersona>;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'IMPROV';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * What the simulated customer says word for word as the call connects. Null on an
       * edge case inherits the happy path's; null on the happy path waits for your agent
       * to speak first. Ignored when a preceding flow runs first. Cannot use
       * {{variables}}.
       */
      openingLine?: string | null;

      /**
       * The brief the simulated customer improvises from. A `@{persona:<id>}` mention
       * hands the phone to that persona mid-call; the sentences around the mention say
       * when. Caller cues steer the caller from that point in the brief:
       * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
       * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
       * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
       * concept.
       */
      prompt?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      export interface HandoffPersona {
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
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One brief to run an improv flow with.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * The personas this brief hands the phone to, in order of first mention. Empty
       * when the brief inherits the happy path's: read the happy path's list.
       */
      handoffPersonas: Array<HappyPath.HandoffPersona>;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'IMPROV';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * What the simulated customer says word for word as the call connects. Null on an
       * edge case inherits the happy path's; null on the happy path waits for your agent
       * to speak first. Ignored when a preceding flow runs first. Cannot use
       * {{variables}}.
       */
      openingLine?: string | null;

      /**
       * The brief the simulated customer improvises from. A `@{persona:<id>}` mention
       * hands the phone to that persona mid-call; the sentences around the mention say
       * when. Caller cues steer the caller from that point in the brief:
       * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
       * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
       * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
       * concept.
       */
      prompt?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      export interface HandoffPersona {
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
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }
  }

  /**
   * A flow that leaves a voicemail. Curated by Roark, read-only.
   */
  export interface VoicemailCustomerFlow {
    id: string;

    agentExpectations: Array<VoicemailCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<VoicemailCustomerFlow.Agent>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<VoicemailCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: VoicemailCustomerFlow.Folder | null;

    /**
     * One voicemail greeting.
     */
    happyPath: VoicemailCustomerFlow.HappyPath | null;

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'VOICEMAIL';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;
  }

  export namespace VoicemailCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One voicemail greeting.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'VOICEMAIL';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One voicemail greeting.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'VOICEMAIL';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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

export interface CustomerFlowDeleteResponse {
  data: CustomerFlowDeleteResponse.Data;
}

export namespace CustomerFlowDeleteResponse {
  export interface Data {
    /**
     * Whether the flow was deleted
     */
    deleted: boolean;
  }
}

export interface CustomerFlowDuplicateResponse {
  /**
   * The conversation a simulated customer has with the agent under test.
   */
  data:
    | CustomerFlowDuplicateResponse.ScriptedCustomerFlow
    | CustomerFlowDuplicateResponse.ImprovCustomerFlow
    | CustomerFlowDuplicateResponse.VoicemailCustomerFlow;
}

export namespace CustomerFlowDuplicateResponse {
  /**
   * A flow whose conversation is written out as a graph of turns.
   */
  export interface ScriptedCustomerFlow {
    id: string;

    agentExpectations: Array<ScriptedCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<ScriptedCustomerFlow.Agent>;

    /**
     * How a run walks the graph. DETERMINISTIC ("Simulate every path" in the app)
     * places one call per variant, each following its path exactly whatever the agent
     * says. ADAPTIVE ("Adapt to your agent") collapses the paths into one call PER
     * PERSONA, on which the simulated customer picks a branch from what the agent
     * actually said. Both modes speak the exact authored lines, and neither changes
     * how metrics or expectations grade.
     */
    branchingMode: 'DETERMINISTIC' | 'ADAPTIVE';

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<ScriptedCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: ScriptedCustomerFlow.Folder | null;

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    happyPath: ScriptedCustomerFlow.HappyPath | null;

    /**
     * STRICT only. What the simulated customer does when your agent does not say the
     * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
     * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
     * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
     * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
     * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
     * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
     * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
     * stay silent, 3 attempts, hang up. The default for every agent step; an
     * AGENT_TURN step can carry its own.
     */
    offScriptPolicy: ScriptedCustomerFlow.OffScriptPolicy | null;

    /**
     * How closely a run follows the script. LOOSE (default) hands the whole script to
     * the simulated customer as one prompt; it keeps the call moving whatever your
     * agent says. STRICT runs the script as a state machine on the agent service: at
     * every agent step the simulated customer waits, silent, until your agent has said
     * the expected line, and only then moves on. Scripted flows only; STRICT needs the
     * agent-service transport and is not available on realtime models.
     */
    scriptAdherence: 'LOOSE' | 'STRICT';

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'SCRIPTED';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;

    /**
     * The conversation, as a graph of steps. Present on a single flow; omitted from
     * the list, where reading it would mean walking the project step graph once per
     * row.
     */
    graph?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace ScriptedCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      /**
       * The one path through the graph this variant runs, in order. Linear by
       * construction, so these steps never nest.
       */
      steps: Array<CustomerFlowAPI.FlowStep>;

      title: string;

      type: 'SCRIPTED';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      /**
       * The one path through the graph this variant runs, in order. Linear by
       * construction, so these steps never nest.
       */
      steps: Array<CustomerFlowAPI.FlowStep>;

      title: string;

      type: 'SCRIPTED';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * STRICT only. What the simulated customer does when your agent does not say the
     * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
     * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
     * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
     * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
     * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
     * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
     * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
     * stay silent, 3 attempts, hang up. The default for every agent step; an
     * AGENT_TURN step can carry its own.
     */
    export interface OffScriptPolicy {
      maxAttempts: number;

      reaction: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

      then: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

      sayLine?: string | null;

      waitSeconds?: number | null;
    }
  }

  /**
   * A flow whose conversation is not written out: each variant gives the simulated
   * customer a brief and lets it improvise.
   */
  export interface ImprovCustomerFlow {
    id: string;

    agentExpectations: Array<ImprovCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<ImprovCustomerFlow.Agent>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<ImprovCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: ImprovCustomerFlow.Folder | null;

    /**
     * One brief to run an improv flow with.
     */
    happyPath: ImprovCustomerFlow.HappyPath | null;

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'IMPROV';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;
  }

  export namespace ImprovCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One brief to run an improv flow with.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * The personas this brief hands the phone to, in order of first mention. Empty
       * when the brief inherits the happy path's: read the happy path's list.
       */
      handoffPersonas: Array<EdgeCase.HandoffPersona>;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'IMPROV';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * What the simulated customer says word for word as the call connects. Null on an
       * edge case inherits the happy path's; null on the happy path waits for your agent
       * to speak first. Ignored when a preceding flow runs first. Cannot use
       * {{variables}}.
       */
      openingLine?: string | null;

      /**
       * The brief the simulated customer improvises from. A `@{persona:<id>}` mention
       * hands the phone to that persona mid-call; the sentences around the mention say
       * when. Caller cues steer the caller from that point in the brief:
       * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
       * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
       * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
       * concept.
       */
      prompt?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      export interface HandoffPersona {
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
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One brief to run an improv flow with.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * The personas this brief hands the phone to, in order of first mention. Empty
       * when the brief inherits the happy path's: read the happy path's list.
       */
      handoffPersonas: Array<HappyPath.HandoffPersona>;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'IMPROV';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * What the simulated customer says word for word as the call connects. Null on an
       * edge case inherits the happy path's; null on the happy path waits for your agent
       * to speak first. Ignored when a preceding flow runs first. Cannot use
       * {{variables}}.
       */
      openingLine?: string | null;

      /**
       * The brief the simulated customer improvises from. A `@{persona:<id>}` mention
       * hands the phone to that persona mid-call; the sentences around the mention say
       * when. Caller cues steer the caller from that point in the brief:
       * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
       * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
       * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
       * concept.
       */
      prompt?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      export interface HandoffPersona {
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
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }
  }

  /**
   * A flow that leaves a voicemail. Curated by Roark, read-only.
   */
  export interface VoicemailCustomerFlow {
    id: string;

    agentExpectations: Array<VoicemailCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<VoicemailCustomerFlow.Agent>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<VoicemailCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: VoicemailCustomerFlow.Folder | null;

    /**
     * One voicemail greeting.
     */
    happyPath: VoicemailCustomerFlow.HappyPath | null;

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'VOICEMAIL';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;
  }

  export namespace VoicemailCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One voicemail greeting.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'VOICEMAIL';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One voicemail greeting.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'VOICEMAIL';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }
  }
}

export interface CustomerFlowGetByIDResponse {
  /**
   * The conversation a simulated customer has with the agent under test.
   */
  data:
    | CustomerFlowGetByIDResponse.ScriptedCustomerFlow
    | CustomerFlowGetByIDResponse.ImprovCustomerFlow
    | CustomerFlowGetByIDResponse.VoicemailCustomerFlow;
}

export namespace CustomerFlowGetByIDResponse {
  /**
   * A flow whose conversation is written out as a graph of turns.
   */
  export interface ScriptedCustomerFlow {
    id: string;

    agentExpectations: Array<ScriptedCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<ScriptedCustomerFlow.Agent>;

    /**
     * How a run walks the graph. DETERMINISTIC ("Simulate every path" in the app)
     * places one call per variant, each following its path exactly whatever the agent
     * says. ADAPTIVE ("Adapt to your agent") collapses the paths into one call PER
     * PERSONA, on which the simulated customer picks a branch from what the agent
     * actually said. Both modes speak the exact authored lines, and neither changes
     * how metrics or expectations grade.
     */
    branchingMode: 'DETERMINISTIC' | 'ADAPTIVE';

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<ScriptedCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: ScriptedCustomerFlow.Folder | null;

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    happyPath: ScriptedCustomerFlow.HappyPath | null;

    /**
     * STRICT only. What the simulated customer does when your agent does not say the
     * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
     * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
     * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
     * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
     * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
     * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
     * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
     * stay silent, 3 attempts, hang up. The default for every agent step; an
     * AGENT_TURN step can carry its own.
     */
    offScriptPolicy: ScriptedCustomerFlow.OffScriptPolicy | null;

    /**
     * How closely a run follows the script. LOOSE (default) hands the whole script to
     * the simulated customer as one prompt; it keeps the call moving whatever your
     * agent says. STRICT runs the script as a state machine on the agent service: at
     * every agent step the simulated customer waits, silent, until your agent has said
     * the expected line, and only then moves on. Scripted flows only; STRICT needs the
     * agent-service transport and is not available on realtime models.
     */
    scriptAdherence: 'LOOSE' | 'STRICT';

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'SCRIPTED';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;

    /**
     * The conversation, as a graph of steps. Present on a single flow; omitted from
     * the list, where reading it would mean walking the project step graph once per
     * row.
     */
    graph?: Array<CustomerFlowAPI.FlowStep>;
  }

  export namespace ScriptedCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      /**
       * The one path through the graph this variant runs, in order. Linear by
       * construction, so these steps never nest.
       */
      steps: Array<CustomerFlowAPI.FlowStep>;

      title: string;

      type: 'SCRIPTED';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      /**
       * The one path through the graph this variant runs, in order. Linear by
       * construction, so these steps never nest.
       */
      steps: Array<CustomerFlowAPI.FlowStep>;

      title: string;

      type: 'SCRIPTED';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * STRICT only. What the simulated customer does when your agent does not say the
     * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
     * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
     * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
     * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
     * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
     * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
     * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
     * stay silent, 3 attempts, hang up. The default for every agent step; an
     * AGENT_TURN step can carry its own.
     */
    export interface OffScriptPolicy {
      maxAttempts: number;

      reaction: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

      then: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

      sayLine?: string | null;

      waitSeconds?: number | null;
    }
  }

  /**
   * A flow whose conversation is not written out: each variant gives the simulated
   * customer a brief and lets it improvise.
   */
  export interface ImprovCustomerFlow {
    id: string;

    agentExpectations: Array<ImprovCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<ImprovCustomerFlow.Agent>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<ImprovCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: ImprovCustomerFlow.Folder | null;

    /**
     * One brief to run an improv flow with.
     */
    happyPath: ImprovCustomerFlow.HappyPath | null;

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'IMPROV';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;
  }

  export namespace ImprovCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One brief to run an improv flow with.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * The personas this brief hands the phone to, in order of first mention. Empty
       * when the brief inherits the happy path's: read the happy path's list.
       */
      handoffPersonas: Array<EdgeCase.HandoffPersona>;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'IMPROV';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * What the simulated customer says word for word as the call connects. Null on an
       * edge case inherits the happy path's; null on the happy path waits for your agent
       * to speak first. Ignored when a preceding flow runs first. Cannot use
       * {{variables}}.
       */
      openingLine?: string | null;

      /**
       * The brief the simulated customer improvises from. A `@{persona:<id>}` mention
       * hands the phone to that persona mid-call; the sentences around the mention say
       * when. Caller cues steer the caller from that point in the brief:
       * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
       * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
       * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
       * concept.
       */
      prompt?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      export interface HandoffPersona {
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
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One brief to run an improv flow with.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * The personas this brief hands the phone to, in order of first mention. Empty
       * when the brief inherits the happy path's: read the happy path's list.
       */
      handoffPersonas: Array<HappyPath.HandoffPersona>;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'IMPROV';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * What the simulated customer says word for word as the call connects. Null on an
       * edge case inherits the happy path's; null on the happy path waits for your agent
       * to speak first. Ignored when a preceding flow runs first. Cannot use
       * {{variables}}.
       */
      openingLine?: string | null;

      /**
       * The brief the simulated customer improvises from. A `@{persona:<id>}` mention
       * hands the phone to that persona mid-call; the sentences around the mention say
       * when. Caller cues steer the caller from that point in the brief:
       * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
       * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
       * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
       * concept.
       */
      prompt?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      export interface HandoffPersona {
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
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }
  }

  /**
   * A flow that leaves a voicemail. Curated by Roark, read-only.
   */
  export interface VoicemailCustomerFlow {
    id: string;

    agentExpectations: Array<VoicemailCustomerFlow.AgentExpectation>;

    /**
     * The agents this flow is run against.
     */
    agents: Array<VoicemailCustomerFlow.Agent>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * Every other way of running this flow.
     */
    edgeCases: Array<VoicemailCustomerFlow.EdgeCase>;

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    folder: VoicemailCustomerFlow.Folder | null;

    /**
     * One voicemail greeting.
     */
    happyPath: VoicemailCustomerFlow.HappyPath | null;

    source: 'SYSTEM' | 'CUSTOM';

    title: string;

    type: 'VOICEMAIL';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    description?: string | null;
  }

  export namespace VoicemailCustomerFlow {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AgentExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface Agent {
      /**
       * Unique identifier of the agent
       */
      id: string;

      /**
       * What the agent handles. Null until it has been said.
       */
      capabilities: Array<
        | 'APPOINTMENT_BOOKING'
        | 'FAQ'
        | 'IDENTITY_VERIFICATION'
        | 'ACCOUNT_MANAGEMENT'
        | 'BILLING_AND_PAYMENTS'
        | 'ORDER_MANAGEMENT'
        | 'TROUBLESHOOTING'
        | 'CALL_ROUTING'
        | 'LEAD_QUALIFICATION'
        | 'COLLECTIONS'
        | 'OUTBOUND_CALLING'
      > | null;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * Custom identifier for the agent
       */
      customId: string | null;

      /**
       * Description of the agent
       */
      description: string | null;

      /**
       * The industry the agent serves
       */
      industry:
        | 'HEALTHCARE'
        | 'FINANCIAL_SERVICES'
        | 'INSURANCE'
        | 'DEBT_COLLECTION'
        | 'RETAIL'
        | 'TRAVEL_AND_HOSPITALITY'
        | 'TELECOMMUNICATIONS'
        | 'TECHNOLOGY'
        | 'PUBLIC_SECTOR'
        | 'UTILITIES'
        | 'LOGISTICS'
        | 'AUTOMOTIVE'
        | 'HOME_SERVICES'
        | 'RESTAURANTS'
        | 'EDUCATION'
        | 'RECRUITING_AND_STAFFING'
        | 'OTHER'
        | null;

      /**
       * The industry in the customer's own words, when none of the listed ones fits
       * (industry OTHER)
       */
      industryDescription: string | null;

      /**
       * Name of the agent
       */
      name: string;

      /**
       * The agent's Autoimprove suite: the run plan with the tests Roark keeps from
       * approved fixes, at most 10 cases. Not every fix's test is kept: one the suite
       * could not reach the agent for, judge at no extra cost or decide on with one call
       * is left out. Roark keeps it, so updating or deleting it returns 409
       * `autoimprove_suite_locked`. Run it with POST /v1/simulation/run and this id as
       * `planId`, or copy it into a plan you can change. Null until the test of a fix is
       * kept.
       */
      savedTestsPlanId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * The business's website, which simulation setup reads
       */
      websiteUrl: string | null;
    }

    /**
     * One voicemail greeting.
     */
    export interface EdgeCase {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<EdgeCase.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: EdgeCase.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: EdgeCase.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'VOICEMAIL';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace EdgeCase {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * A folder that groups customer flows. A flow sits in at most one folder. Folders
     * can sit inside other folders, up to 5 levels deep.
     */
    export interface Folder {
      id: string;

      /**
       * Whether Roark curates this folder. Built-in folders cannot be deleted or have
       * your flows filed in them.
       */
      builtIn: boolean;

      /**
       * The color the folder is shown with in the app. Folders share the palette labels
       * use.
       */
      color:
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

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * What belongs in this folder.
       */
      description: string | null;

      /**
       * The folder name, unique within its parent folder.
       */
      name: string;

      /**
       * The folder this one sits inside, or null when it is a top-level folder.
       */
      parentId: string | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;
    }

    /**
     * One voicemail greeting.
     */
    export interface HappyPath {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<HappyPath.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: HappyPath.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: HappyPath.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'VOICEMAIL';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace HappyPath {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }
  }
}

export interface CustomerFlowReplaceGraphResponse {
  data: CustomerFlowReplaceGraphResponse.Data;
}

export namespace CustomerFlowReplaceGraphResponse {
  export interface Data {
    /**
     * The edge cases after the write.
     */
    edgeCases: Array<Data.ScriptedFlowVariant | Data.ImprovFlowVariant | Data.VoicemailFlowVariant>;

    graph: Array<CustomerFlowAPI.FlowStep>;

    /**
     * The way a customer flow is meant to go.
     */
    happyPath: Data.ScriptedFlowVariant | Data.ImprovFlowVariant | Data.VoicemailFlowVariant | null;

    /**
     * True when the write changed the set of paths, so the flow's variants were
     * re-seeded and any variant id you were holding may no longer exist.
     */
    variantsReshaped: boolean;

    warnings: Array<string>;
  }

  export namespace Data {
    /**
     * One path through a scripted flow. The path engine owns which paths exist, so
     * editing the graph is what creates and removes these.
     */
    export interface ScriptedFlowVariant {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<ScriptedFlowVariant.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: ScriptedFlowVariant.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: ScriptedFlowVariant.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      /**
       * The one path through the graph this variant runs, in order. Linear by
       * construction, so these steps never nest.
       */
      steps: Array<CustomerFlowAPI.FlowStep>;

      title: string;

      type: 'SCRIPTED';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace ScriptedFlowVariant {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * One brief to run an improv flow with.
     */
    export interface ImprovFlowVariant {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<ImprovFlowVariant.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: ImprovFlowVariant.Environment | null;

      /**
       * The personas this brief hands the phone to, in order of first mention. Empty
       * when the brief inherits the happy path's: read the happy path's list.
       */
      handoffPersonas: Array<ImprovFlowVariant.HandoffPersona>;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: ImprovFlowVariant.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'IMPROV';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      /**
       * What the simulated customer says word for word as the call connects. Null on an
       * edge case inherits the happy path's; null on the happy path waits for your agent
       * to speak first. Ignored when a preceding flow runs first. Cannot use
       * {{variables}}.
       */
      openingLine?: string | null;

      /**
       * The brief the simulated customer improvises from. A `@{persona:<id>}` mention
       * hands the phone to that persona mid-call; the sentences around the mention say
       * when. Caller cues steer the caller from that point in the brief:
       * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
       * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
       * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
       * concept.
       */
      prompt?: string | null;

      systemKey?: string | null;
    }

    export namespace ImprovFlowVariant {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      export interface HandoffPersona {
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
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }

    /**
     * One voicemail greeting.
     */
    export interface VoicemailFlowVariant {
      id: string;

      /**
       * Graded on top of the flow's own expectations, for this variant only.
       */
      additionalExpectations: Array<VoicemailFlowVariant.AdditionalExpectation>;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      environment: VoicemailFlowVariant.Environment | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this variant is graded on the flow's agentExpectations as well as its
       * additionalExpectations. False grades it on its additionalExpectations only.
       * Always true on the happy path.
       */
      includeFlowExpectations: boolean;

      isGenerated: boolean;

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      personaOverride: VoicemailFlowVariant.PersonaOverride | null;

      precededByCustomerFlowId: string | null;

      precededByCustomerFlowVariantId: string | null;

      title: string;

      type: 'VOICEMAIL';

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      openingLine?: string | null;

      systemKey?: string | null;
    }

    export namespace VoicemailFlowVariant {
      /**
       * One thing the agent under test is graded against.
       */
      export interface AdditionalExpectation {
        id: string;

        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }

      /**
       * A simulation environment: the ambient conditions a customer flow variant runs
       * under. The list includes both your own and the ones Roark curates for every
       * project.
       */
      export interface Environment {
        id: string;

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

        backgroundNoiseVolume: number;

        /**
         * Creation timestamp in ISO 8601 format
         */
        createdAt: string;

        /**
         * The per-direction loss of a CUSTOM line.
         */
        lineCustom: Environment.LineCustom | null;

        /**
         * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
         * speech). Combines with the phone and lineQuality.
         */
        lineNoise: number;

        /**
         * The phone line the simulated caller is on: packet loss applied to its 20 ms
         * audio packets, per direction. The loss pattern is seeded per call, so a redial
         * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
         * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
         * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
         * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
         * burst of up to 10 packets (omit it for random loss).
         */
        lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

        name: string;

        /**
         * The phone the simulated caller is on: the codecs the call passes through, both
         * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
         * band of a phone handset and the codec of the phone network. MOBILE: The narrow
         * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
         * car kit or headset: the Bluetooth link adds fizz under the voice, then the
         * mobile codec.
         */
        phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

        /**
         * Last update timestamp in ISO 8601 format
         */
        updatedAt: string;

        description?: string | null;
      }

      export namespace Environment {
        /**
         * The per-direction loss of a CUSTOM line.
         */
        export interface LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          fromAgent?: LineCustom.FromAgent;

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          toAgent?: LineCustom.ToAgent;
        }

        export namespace LineCustom {
          /**
           * The agent's audio on its way to the caller: what the caller hears. Omit for no
           * loss.
           */
          export interface FromAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }

          /**
           * The caller's audio on its way to the agent: what the agent hears. Omit for no
           * loss.
           */
          export interface ToAgent {
            /**
             * Share of packets lost, 0 to 20 in steps of 0.5.
             */
            packetLossPercent: number;

            /**
             * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
             */
            meanBurstPackets?: number;
          }
        }
      }

      /**
       * The persona this runs as instead of the happy path's. Null means it inherits.
       */
      export interface PersonaOverride {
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
    }
  }
}

export interface CustomerFlowUpdateHappyPathResponse {
  /**
   * One way of running a customer flow.
   */
  data:
    | CustomerFlowUpdateHappyPathResponse.ScriptedFlowVariant
    | CustomerFlowUpdateHappyPathResponse.ImprovFlowVariant
    | CustomerFlowUpdateHappyPathResponse.VoicemailFlowVariant;
}

export namespace CustomerFlowUpdateHappyPathResponse {
  /**
   * One path through a scripted flow. The path engine owns which paths exist, so
   * editing the graph is what creates and removes these.
   */
  export interface ScriptedFlowVariant {
    id: string;

    /**
     * Graded on top of the flow's own expectations, for this variant only.
     */
    additionalExpectations: Array<ScriptedFlowVariant.AdditionalExpectation>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * A simulation environment: the ambient conditions a customer flow variant runs
     * under. The list includes both your own and the ones Roark curates for every
     * project.
     */
    environment: ScriptedFlowVariant.Environment | null;

    /**
     * CUSTOM only: when the simulated customer waits quietly, written as instructions
     * it follows. It stays silent until the agent speaks again or the longest wait
     * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
     * characters.
     */
    holdInstructions: string | null;

    /**
     * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
     * out the simulated customer takes the turn back. Null uses the default, 180.
     * Ignored when holdMode is NEVER.
     */
    holdMaxSeconds: number | null;

    /**
     * How the simulated customer waits quietly on hold while your agent is busy.
     * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
     * ("bear with me", "let me pull that up"), and never in place of answering a
     * question. CUSTOM follows holdInstructions. NEVER means this customer never
     * holds. Null on an edge case uses the happy path's mode, instructions and longest
     * wait together; null on the happy path is DEFAULT. Applies to improv variants and
     * to the improvised turns of scripted ones.
     */
    holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

    /**
     * Whether this variant is graded on the flow's agentExpectations as well as its
     * additionalExpectations. False grades it on its additionalExpectations only.
     * Always true on the happy path.
     */
    includeFlowExpectations: boolean;

    isGenerated: boolean;

    /**
     * The persona this runs as instead of the happy path's. Null means it inherits.
     */
    personaOverride: ScriptedFlowVariant.PersonaOverride | null;

    precededByCustomerFlowId: string | null;

    precededByCustomerFlowVariantId: string | null;

    /**
     * The one path through the graph this variant runs, in order. Linear by
     * construction, so these steps never nest.
     */
    steps: Array<CustomerFlowAPI.FlowStep>;

    title: string;

    type: 'SCRIPTED';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    openingLine?: string | null;

    systemKey?: string | null;
  }

  export namespace ScriptedFlowVariant {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AdditionalExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    /**
     * A simulation environment: the ambient conditions a customer flow variant runs
     * under. The list includes both your own and the ones Roark curates for every
     * project.
     */
    export interface Environment {
      id: string;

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

      backgroundNoiseVolume: number;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * The per-direction loss of a CUSTOM line.
       */
      lineCustom: Environment.LineCustom | null;

      /**
       * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
       * speech). Combines with the phone and lineQuality.
       */
      lineNoise: number;

      /**
       * The phone line the simulated caller is on: packet loss applied to its 20 ms
       * audio packets, per direction. The loss pattern is seeded per call, so a redial
       * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
       * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
       * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
       * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
       * burst of up to 10 packets (omit it for random loss).
       */
      lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

      name: string;

      /**
       * The phone the simulated caller is on: the codecs the call passes through, both
       * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
       * band of a phone handset and the codec of the phone network. MOBILE: The narrow
       * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
       * car kit or headset: the Bluetooth link adds fizz under the voice, then the
       * mobile codec.
       */
      phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      description?: string | null;
    }

    export namespace Environment {
      /**
       * The per-direction loss of a CUSTOM line.
       */
      export interface LineCustom {
        /**
         * The agent's audio on its way to the caller: what the caller hears. Omit for no
         * loss.
         */
        fromAgent?: LineCustom.FromAgent;

        /**
         * The caller's audio on its way to the agent: what the agent hears. Omit for no
         * loss.
         */
        toAgent?: LineCustom.ToAgent;
      }

      export namespace LineCustom {
        /**
         * The agent's audio on its way to the caller: what the caller hears. Omit for no
         * loss.
         */
        export interface FromAgent {
          /**
           * Share of packets lost, 0 to 20 in steps of 0.5.
           */
          packetLossPercent: number;

          /**
           * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
           */
          meanBurstPackets?: number;
        }

        /**
         * The caller's audio on its way to the agent: what the agent hears. Omit for no
         * loss.
         */
        export interface ToAgent {
          /**
           * Share of packets lost, 0 to 20 in steps of 0.5.
           */
          packetLossPercent: number;

          /**
           * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
           */
          meanBurstPackets?: number;
        }
      }
    }

    /**
     * The persona this runs as instead of the happy path's. Null means it inherits.
     */
    export interface PersonaOverride {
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
  }

  /**
   * One brief to run an improv flow with.
   */
  export interface ImprovFlowVariant {
    id: string;

    /**
     * Graded on top of the flow's own expectations, for this variant only.
     */
    additionalExpectations: Array<ImprovFlowVariant.AdditionalExpectation>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * A simulation environment: the ambient conditions a customer flow variant runs
     * under. The list includes both your own and the ones Roark curates for every
     * project.
     */
    environment: ImprovFlowVariant.Environment | null;

    /**
     * The personas this brief hands the phone to, in order of first mention. Empty
     * when the brief inherits the happy path's: read the happy path's list.
     */
    handoffPersonas: Array<ImprovFlowVariant.HandoffPersona>;

    /**
     * CUSTOM only: when the simulated customer waits quietly, written as instructions
     * it follows. It stays silent until the agent speaks again or the longest wait
     * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
     * characters.
     */
    holdInstructions: string | null;

    /**
     * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
     * out the simulated customer takes the turn back. Null uses the default, 180.
     * Ignored when holdMode is NEVER.
     */
    holdMaxSeconds: number | null;

    /**
     * How the simulated customer waits quietly on hold while your agent is busy.
     * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
     * ("bear with me", "let me pull that up"), and never in place of answering a
     * question. CUSTOM follows holdInstructions. NEVER means this customer never
     * holds. Null on an edge case uses the happy path's mode, instructions and longest
     * wait together; null on the happy path is DEFAULT. Applies to improv variants and
     * to the improvised turns of scripted ones.
     */
    holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

    /**
     * Whether this variant is graded on the flow's agentExpectations as well as its
     * additionalExpectations. False grades it on its additionalExpectations only.
     * Always true on the happy path.
     */
    includeFlowExpectations: boolean;

    isGenerated: boolean;

    /**
     * The persona this runs as instead of the happy path's. Null means it inherits.
     */
    personaOverride: ImprovFlowVariant.PersonaOverride | null;

    precededByCustomerFlowId: string | null;

    precededByCustomerFlowVariantId: string | null;

    title: string;

    type: 'IMPROV';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    /**
     * What the simulated customer says word for word as the call connects. Null on an
     * edge case inherits the happy path's; null on the happy path waits for your agent
     * to speak first. Ignored when a preceding flow runs first. Cannot use
     * {{variables}}.
     */
    openingLine?: string | null;

    /**
     * The brief the simulated customer improvises from. A `@{persona:<id>}` mention
     * hands the phone to that persona mid-call; the sentences around the mention say
     * when. Caller cues steer the caller from that point in the brief:
     * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
     * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
     * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
     * concept.
     */
    prompt?: string | null;

    systemKey?: string | null;
  }

  export namespace ImprovFlowVariant {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AdditionalExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    /**
     * A simulation environment: the ambient conditions a customer flow variant runs
     * under. The list includes both your own and the ones Roark curates for every
     * project.
     */
    export interface Environment {
      id: string;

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

      backgroundNoiseVolume: number;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * The per-direction loss of a CUSTOM line.
       */
      lineCustom: Environment.LineCustom | null;

      /**
       * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
       * speech). Combines with the phone and lineQuality.
       */
      lineNoise: number;

      /**
       * The phone line the simulated caller is on: packet loss applied to its 20 ms
       * audio packets, per direction. The loss pattern is seeded per call, so a redial
       * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
       * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
       * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
       * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
       * burst of up to 10 packets (omit it for random loss).
       */
      lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

      name: string;

      /**
       * The phone the simulated caller is on: the codecs the call passes through, both
       * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
       * band of a phone handset and the codec of the phone network. MOBILE: The narrow
       * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
       * car kit or headset: the Bluetooth link adds fizz under the voice, then the
       * mobile codec.
       */
      phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      description?: string | null;
    }

    export namespace Environment {
      /**
       * The per-direction loss of a CUSTOM line.
       */
      export interface LineCustom {
        /**
         * The agent's audio on its way to the caller: what the caller hears. Omit for no
         * loss.
         */
        fromAgent?: LineCustom.FromAgent;

        /**
         * The caller's audio on its way to the agent: what the agent hears. Omit for no
         * loss.
         */
        toAgent?: LineCustom.ToAgent;
      }

      export namespace LineCustom {
        /**
         * The agent's audio on its way to the caller: what the caller hears. Omit for no
         * loss.
         */
        export interface FromAgent {
          /**
           * Share of packets lost, 0 to 20 in steps of 0.5.
           */
          packetLossPercent: number;

          /**
           * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
           */
          meanBurstPackets?: number;
        }

        /**
         * The caller's audio on its way to the agent: what the agent hears. Omit for no
         * loss.
         */
        export interface ToAgent {
          /**
           * Share of packets lost, 0 to 20 in steps of 0.5.
           */
          packetLossPercent: number;

          /**
           * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
           */
          meanBurstPackets?: number;
        }
      }
    }

    export interface HandoffPersona {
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
     * The persona this runs as instead of the happy path's. Null means it inherits.
     */
    export interface PersonaOverride {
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
  }

  /**
   * One voicemail greeting.
   */
  export interface VoicemailFlowVariant {
    id: string;

    /**
     * Graded on top of the flow's own expectations, for this variant only.
     */
    additionalExpectations: Array<VoicemailFlowVariant.AdditionalExpectation>;

    /**
     * Creation timestamp in ISO 8601 format
     */
    createdAt: string;

    /**
     * A simulation environment: the ambient conditions a customer flow variant runs
     * under. The list includes both your own and the ones Roark curates for every
     * project.
     */
    environment: VoicemailFlowVariant.Environment | null;

    /**
     * CUSTOM only: when the simulated customer waits quietly, written as instructions
     * it follows. It stays silent until the agent speaks again or the longest wait
     * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
     * characters.
     */
    holdInstructions: string | null;

    /**
     * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
     * out the simulated customer takes the turn back. Null uses the default, 180.
     * Ignored when holdMode is NEVER.
     */
    holdMaxSeconds: number | null;

    /**
     * How the simulated customer waits quietly on hold while your agent is busy.
     * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
     * ("bear with me", "let me pull that up"), and never in place of answering a
     * question. CUSTOM follows holdInstructions. NEVER means this customer never
     * holds. Null on an edge case uses the happy path's mode, instructions and longest
     * wait together; null on the happy path is DEFAULT. Applies to improv variants and
     * to the improvised turns of scripted ones.
     */
    holdMode: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

    /**
     * Whether this variant is graded on the flow's agentExpectations as well as its
     * additionalExpectations. False grades it on its additionalExpectations only.
     * Always true on the happy path.
     */
    includeFlowExpectations: boolean;

    isGenerated: boolean;

    /**
     * The persona this runs as instead of the happy path's. Null means it inherits.
     */
    personaOverride: VoicemailFlowVariant.PersonaOverride | null;

    precededByCustomerFlowId: string | null;

    precededByCustomerFlowVariantId: string | null;

    title: string;

    type: 'VOICEMAIL';

    /**
     * Last update timestamp in ISO 8601 format
     */
    updatedAt: string;

    openingLine?: string | null;

    systemKey?: string | null;
  }

  export namespace VoicemailFlowVariant {
    /**
     * One thing the agent under test is graded against.
     */
    export interface AdditionalExpectation {
      id: string;

      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    /**
     * A simulation environment: the ambient conditions a customer flow variant runs
     * under. The list includes both your own and the ones Roark curates for every
     * project.
     */
    export interface Environment {
      id: string;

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

      backgroundNoiseVolume: number;

      /**
       * Creation timestamp in ISO 8601 format
       */
      createdAt: string;

      /**
       * The per-direction loss of a CUSTOM line.
       */
      lineCustom: Environment.LineCustom | null;

      /**
       * Hiss on the line, both ways, from 0 (none) to 1 (heavy, about 10 dB under phone
       * speech). Combines with the phone and lineQuality.
       */
      lineNoise: number;

      /**
       * The phone line the simulated caller is on: packet loss applied to its 20 ms
       * audio packets, per direction. The loss pattern is seeded per call, so a redial
       * loses the same packets. CLEAR: No loss. MINOR_LOSS: 1% random, both ways.
       * CELL_EDGE: 5% in 80 ms gaps, both ways. POOR_CONNECTION: 10% in 120 ms gaps,
       * both ways. ONE_WAY_DEGRADED: 8% in 80 ms gaps, toward the agent only. CUSTOM:
       * the per-direction loss in `lineCustom`, up to 20% in 0.5 steps, with a mean
       * burst of up to 10 packets (omit it for random loss).
       */
      lineQuality: 'CLEAR' | 'MINOR_LOSS' | 'CELL_EDGE' | 'POOR_CONNECTION' | 'ONE_WAY_DEGRADED' | 'CUSTOM';

      name: string;

      /**
       * The phone the simulated caller is on: the codecs the call passes through, both
       * ways, on top of any loss in lineQuality. Null is no phone. LANDLINE: The narrow
       * band of a phone handset and the codec of the phone network. MOBILE: The narrow
       * band and the compressed voice codec of a mobile call. BLUETOOTH: A mobile on a
       * car kit or headset: the Bluetooth link adds fizz under the voice, then the
       * mobile codec.
       */
      phone: 'LANDLINE' | 'MOBILE' | 'BLUETOOTH' | null;

      /**
       * Last update timestamp in ISO 8601 format
       */
      updatedAt: string;

      description?: string | null;
    }

    export namespace Environment {
      /**
       * The per-direction loss of a CUSTOM line.
       */
      export interface LineCustom {
        /**
         * The agent's audio on its way to the caller: what the caller hears. Omit for no
         * loss.
         */
        fromAgent?: LineCustom.FromAgent;

        /**
         * The caller's audio on its way to the agent: what the agent hears. Omit for no
         * loss.
         */
        toAgent?: LineCustom.ToAgent;
      }

      export namespace LineCustom {
        /**
         * The agent's audio on its way to the caller: what the caller hears. Omit for no
         * loss.
         */
        export interface FromAgent {
          /**
           * Share of packets lost, 0 to 20 in steps of 0.5.
           */
          packetLossPercent: number;

          /**
           * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
           */
          meanBurstPackets?: number;
        }

        /**
         * The caller's audio on its way to the agent: what the agent hears. Omit for no
         * loss.
         */
        export interface ToAgent {
          /**
           * Share of packets lost, 0 to 20 in steps of 0.5.
           */
          packetLossPercent: number;

          /**
           * Mean length of a loss gap in 20 ms packets, 2 to 10. Omit for random loss.
           */
          meanBurstPackets?: number;
        }
      }
    }

    /**
     * The persona this runs as instead of the happy path's. Null means it inherits.
     */
    export interface PersonaOverride {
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
  }
}

export type CustomerFlowCreateParams =
  | CustomerFlowCreateParams.CreateScriptedCustomerFlowInput
  | CustomerFlowCreateParams.CreateImprovCustomerFlowInput;

export declare namespace CustomerFlowCreateParams {
  export interface CreateScriptedCustomerFlowInput {
    /**
     * The conversation, as a graph of steps. At most 100 steps across at most 25
     * paths. The variants come from the graph: one per path, so they are not sent
     * here. A CUSTOMER_TURN describes what the simulated customer says and the persona
     * phrases it; a CUSTOMER_VERBATIM_TURN is said word for word.
     */
    graph: Array<FlowStep>;

    title: string;

    type: 'SCRIPTED';

    agentExpectations?: Array<CreateScriptedCustomerFlowInput.AgentExpectation>;

    /**
     * Agents this flow exercises. Optional for scripted flows.
     */
    agentIds?: Array<string>;

    /**
     * How a run walks the graph. DETERMINISTIC ("Simulate every path" in the app)
     * places one call per variant, each following its path exactly whatever the agent
     * says. ADAPTIVE ("Adapt to your agent") collapses the paths into one call PER
     * PERSONA, on which the simulated customer picks a branch from what the agent
     * actually said. Both modes speak the exact authored lines, and neither changes
     * how metrics or expectations grade. (DETERMINISTIC is the default.)
     */
    branchingMode?: 'DETERMINISTIC' | 'ADAPTIVE';

    description?: string | null;

    /**
     * A folder to file the flow in, from GET /v1/customer-flow/folder. Omit to leave
     * it in no folder.
     */
    folderId?: string;

    /**
     * STRICT only. What the simulated customer does when your agent does not say the
     * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
     * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
     * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
     * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
     * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
     * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
     * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
     * stay silent, 3 attempts, hang up. The default for every agent step; an
     * AGENT_TURN step can carry its own.
     */
    offScriptPolicy?: CreateScriptedCustomerFlowInput.OffScriptPolicy | null;

    /**
     * How closely a run follows the script. LOOSE (default) hands the whole script to
     * the simulated customer as one prompt; it keeps the call moving whatever your
     * agent says. STRICT runs the script as a state machine on the agent service: at
     * every agent step the simulated customer waits, silent, until your agent has said
     * the expected line, and only then moves on. Scripted flows only; STRICT needs the
     * agent-service transport and is not available on realtime models. (LOOSE is the
     * default.)
     */
    scriptAdherence?: 'LOOSE' | 'STRICT';
  }

  export namespace CreateScriptedCustomerFlowInput {
    export interface AgentExpectation {
      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    /**
     * STRICT only. What the simulated customer does when your agent does not say the
     * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
     * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
     * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
     * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
     * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
     * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
     * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
     * stay silent, 3 attempts, hang up. The default for every agent step; an
     * AGENT_TURN step can carry its own.
     */
    export interface OffScriptPolicy {
      maxAttempts: number;

      reaction: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

      then: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

      sayLine?: string | null;

      waitSeconds?: number | null;
    }
  }

  export interface CreateImprovCustomerFlowInput {
    /**
     * Agents this flow exercises. At least one is required for improv flows.
     */
    agentIds: Array<string>;

    /**
     * The way this flow is meant to go.
     */
    happyPath: CreateImprovCustomerFlowInput.HappyPath;

    title: string;

    type: 'IMPROV';

    agentExpectations?: Array<CreateImprovCustomerFlowInput.AgentExpectation>;

    description?: string | null;

    /**
     * Other ways of running it, each inheriting from the happy path what it does not
     * name.
     */
    edgeCases?: Array<CreateImprovCustomerFlowInput.EdgeCase>;

    /**
     * A folder to file the flow in, from GET /v1/customer-flow/folder. Omit to leave
     * it in no folder.
     */
    folderId?: string;
  }

  export namespace CreateImprovCustomerFlowInput {
    /**
     * The way this flow is meant to go.
     */
    export interface HappyPath {
      /**
       * The conditions this flow runs under. Edge cases inherit them unless they name
       * their own.
       */
      environmentId: string;

      /**
       * The persona this flow runs as. Edge cases inherit it unless they name their own.
       */
      personaOverrideId: string;

      title: string;

      /**
       * The expectations graded on this variant only, on top of the flow's own. Sent as
       * the complete set: it replaces whatever the variant had, so omit it to leave the
       * set alone and send [] to clear it. Improv flows only: a scripted variant's
       * expectations come from the agent turns on its path and are rewritten on every
       * graph edit.
       */
      additionalExpectations?: Array<HappyPath.AdditionalExpectation>;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions?: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds?: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      openingLine?: string | null;

      precededByCustomerFlowId?: string | null;

      precededByCustomerFlowVariantId?: string | null;

      /**
       * The brief the simulated customer improvises from. Caller cues steer the caller
       * from that point in the brief: `#{emotion:<emotion>}`,
       * `#{language:<ISO 639-1 code>}`, `#{noise:<environmentId>}`, and `#{interrupt}`,
       * whose sentence says when to cut in on your agent. Cues are voice only. See
       * "Caller cues" in the customer flows concept.
       */
      prompt?: string | null;
    }

    export namespace HappyPath {
      export interface AdditionalExpectation {
        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }
    }

    export interface AgentExpectation {
      /**
       * What the agent under test is graded against.
       */
      prompt: string;
    }

    export interface EdgeCase {
      title: string;

      /**
       * The expectations graded on this variant only, on top of the flow's own. Sent as
       * the complete set: it replaces whatever the variant had, so omit it to leave the
       * set alone and send [] to clear it. Improv flows only: a scripted variant's
       * expectations come from the agent turns on its path and are rewritten on every
       * graph edit.
       */
      additionalExpectations?: Array<EdgeCase.AdditionalExpectation>;

      environmentId?: string | null;

      /**
       * CUSTOM only: when the simulated customer waits quietly, written as instructions
       * it follows. It stays silent until the agent speaks again or the longest wait
       * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
       * characters.
       */
      holdInstructions?: string | null;

      /**
       * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
       * out the simulated customer takes the turn back. Null uses the default, 180.
       * Ignored when holdMode is NEVER.
       */
      holdMaxSeconds?: number | null;

      /**
       * How the simulated customer waits quietly on hold while your agent is busy.
       * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
       * ("bear with me", "let me pull that up"), and never in place of answering a
       * question. CUSTOM follows holdInstructions. NEVER means this customer never
       * holds. Null on an edge case uses the happy path's mode, instructions and longest
       * wait together; null on the happy path is DEFAULT. Applies to improv variants and
       * to the improvised turns of scripted ones.
       */
      holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

      /**
       * Whether this edge case is graded on the flow's agentExpectations as well as its
       * own additionalExpectations. Defaults to true; false grades it on its
       * additionalExpectations only.
       */
      includeFlowExpectations?: boolean;

      openingLine?: string | null;

      /**
       * The persona this runs as. Omit to inherit the happy path's.
       */
      personaOverrideId?: string | null;

      precededByCustomerFlowId?: string | null;

      precededByCustomerFlowVariantId?: string | null;

      /**
       * The brief the simulated customer improvises from. Caller cues steer the caller
       * from that point in the brief: `#{emotion:<emotion>}`,
       * `#{language:<ISO 639-1 code>}`, `#{noise:<environmentId>}`, and `#{interrupt}`,
       * whose sentence says when to cut in on your agent. Cues are voice only. See
       * "Caller cues" in the customer flows concept.
       */
      prompt?: string | null;
    }

    export namespace EdgeCase {
      export interface AdditionalExpectation {
        /**
         * What the agent under test is graded against.
         */
        prompt: string;
      }
    }
  }
}

export interface CustomerFlowUpdateParams {
  /**
   * Replaces the flow-level expectations. Omit to leave them unchanged.
   */
  agentExpectations?: Array<CustomerFlowUpdateParams.AgentExpectation>;

  /**
   * Replaces the linked agents. Omit to leave them unchanged. An improv flow must
   * keep at least one; a scripted flow can be left with none.
   */
  agentIds?: Array<string>;

  /**
   * Scripted flows only. How a run walks the graph. DETERMINISTIC ("Simulate every
   * path" in the app) places one call per variant, each following its path exactly
   * whatever the agent says. ADAPTIVE ("Adapt to your agent") collapses the paths
   * into one call PER PERSONA, on which the simulated customer picks a branch from
   * what the agent actually said. Both modes speak the exact authored lines, and
   * neither changes how metrics or expectations grade.
   */
  branchingMode?: 'DETERMINISTIC' | 'ADAPTIVE';

  description?: string | null;

  /**
   * Moves the flow into this folder. Null takes it out of its folder; omit to leave
   * it where it is.
   */
  folderId?: string | null;

  /**
   * STRICT only. What the simulated customer does when your agent does not say the
   * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
   * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
   * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
   * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
   * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
   * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
   * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
   * stay silent, 3 attempts, hang up. The default for every agent step; an
   * AGENT_TURN step can carry its own.
   */
  offScriptPolicy?: CustomerFlowUpdateParams.OffScriptPolicy | null;

  /**
   * Scripted flows only. How closely a run follows the script. LOOSE (default) hands
   * the whole script to the simulated customer as one prompt; it keeps the call
   * moving whatever your agent says. STRICT runs the script as a state machine on
   * the agent service: at every agent step the simulated customer waits, silent,
   * until your agent has said the expected line, and only then moves on. Scripted
   * flows only; STRICT needs the agent-service transport and is not available on
   * realtime models.
   */
  scriptAdherence?: 'LOOSE' | 'STRICT';

  title?: string;
}

export namespace CustomerFlowUpdateParams {
  export interface AgentExpectation {
    /**
     * What the agent under test is graded against.
     */
    prompt: string;
  }

  /**
   * STRICT only. What the simulated customer does when your agent does not say the
   * expected line. Each unmatched agent utterance is an attempt: `reaction` runs per
   * attempt (STAY_SILENT, REPEAT its last scripted line, RESPOND once in character
   * without moving on, or SAY `sayLine`), and `then` runs when attempts reach
   * `maxAttempts` or your agent stays silent for `waitSeconds` (HANG_UP ends the
   * call with ended reason SCRIPT_DIVERGED, HANG_UP_INVALIDATE ends it the same way
   * and invalidates the call so it is scored by nothing and counted nowhere, MOVE_ON
   * advances anyway, ADAPT hands the rest of the call to loose behaviour). Null:
   * stay silent, 3 attempts, hang up. The default for every agent step; an
   * AGENT_TURN step can carry its own.
   */
  export interface OffScriptPolicy {
    maxAttempts: number;

    reaction: 'STAY_SILENT' | 'REPEAT' | 'RESPOND' | 'SAY';

    then: 'HANG_UP' | 'MOVE_ON' | 'ADAPT' | 'HANG_UP_INVALIDATE';

    sayLine?: string | null;

    waitSeconds?: number | null;
  }
}

export interface CustomerFlowListParams {
  after?: string;

  agentId?: string;

  folderId?: string;

  includeSubfolders?: 'true' | 'false';

  includeSystem?: 'true' | 'false';

  limit?: number;

  searchText?: string;

  type?: 'SCRIPTED' | 'IMPROV' | 'VOICEMAIL';
}

export interface CustomerFlowDuplicateParams {
  /**
   * Agents to link on the copy. Omit to carry the source flow's agents over.
   * Required when the source is a Roark-managed flow with no agents of its own.
   */
  agentIds?: Array<string>;

  /**
   * Title for the copy. Defaults to "Copy of" the source flow.
   */
  title?: string;
}

export interface CustomerFlowReplaceGraphParams {
  /**
   * The complete graph. This replaces the flow's existing steps rather than merging
   * into them.
   */
  graph: Array<FlowStep>;

  /**
   * Confirms a write that drops branches which currently rejoin. Only needed when
   * the request omits mergeIntoNodeIds references the flow already had; a faithful
   * round trip never needs it.
   */
  allowUnmerge?: boolean;
}

export interface CustomerFlowUpdateHappyPathParams {
  /**
   * The expectations graded on this variant only, on top of the flow's own. Sent as
   * the complete set: it replaces whatever the variant had, so omit it to leave the
   * set alone and send [] to clear it. Improv flows only: a scripted variant's
   * expectations come from the agent turns on its path and are rewritten on every
   * graph edit.
   */
  additionalExpectations?: Array<CustomerFlowUpdateHappyPathParams.AdditionalExpectation>;

  environmentId?: string | null;

  /**
   * CUSTOM only: when the simulated customer waits quietly, written as instructions
   * it follows. It stays silent until the agent speaks again or the longest wait
   * runs out, then takes the turn back. Required when holdMode is CUSTOM. Up to 4000
   * characters.
   */
  holdInstructions?: string | null;

  /**
   * The longest one wait on hold can run, in seconds, from 5 to 600. When it runs
   * out the simulated customer takes the turn back. Null uses the default, 180.
   * Ignored when holdMode is NEVER.
   */
  holdMaxSeconds?: number | null;

  /**
   * How the simulated customer waits quietly on hold while your agent is busy.
   * DEFAULT follows Roark's built-in rules: wait when the agent asks for a moment
   * ("bear with me", "let me pull that up"), and never in place of answering a
   * question. CUSTOM follows holdInstructions. NEVER means this customer never
   * holds. Null on an edge case uses the happy path's mode, instructions and longest
   * wait together; null on the happy path is DEFAULT. Applies to improv variants and
   * to the improvised turns of scripted ones.
   */
  holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

  /**
   * Whether this edge case is graded on the flow's agentExpectations as well as its
   * own additionalExpectations. Defaults to true; false grades it on its
   * additionalExpectations only.
   */
  includeFlowExpectations?: boolean;

  openingLine?: string | null;

  /**
   * The persona this runs as. Null on an edge case inherits the happy path's.
   */
  personaOverrideId?: string | null;

  precededByCustomerFlowId?: string | null;

  precededByCustomerFlowVariantId?: string | null;

  /**
   * Improv flows only. The brief the simulated customer improvises from. Caller cues
   * steer the caller from that point in the brief: `#{emotion:<emotion>}`,
   * `#{language:<ISO 639-1 code>}`, `#{noise:<environmentId>}`, and `#{interrupt}`,
   * whose sentence says when to cut in on your agent. Cues are voice only. See
   * "Caller cues" in the customer flows concept.
   */
  prompt?: string | null;

  title?: string;
}

export namespace CustomerFlowUpdateHappyPathParams {
  export interface AdditionalExpectation {
    /**
     * What the agent under test is graded against.
     */
    prompt: string;
  }
}

export declare namespace CustomerFlow {
  export {
    type FlowStep as FlowStep,
    type CustomerFlowCreateResponse as CustomerFlowCreateResponse,
    type CustomerFlowUpdateResponse as CustomerFlowUpdateResponse,
    type CustomerFlowListResponse as CustomerFlowListResponse,
    type CustomerFlowDeleteResponse as CustomerFlowDeleteResponse,
    type CustomerFlowDuplicateResponse as CustomerFlowDuplicateResponse,
    type CustomerFlowGetByIDResponse as CustomerFlowGetByIDResponse,
    type CustomerFlowReplaceGraphResponse as CustomerFlowReplaceGraphResponse,
    type CustomerFlowUpdateHappyPathResponse as CustomerFlowUpdateHappyPathResponse,
    type CustomerFlowCreateParams as CustomerFlowCreateParams,
    type CustomerFlowUpdateParams as CustomerFlowUpdateParams,
    type CustomerFlowListParams as CustomerFlowListParams,
    type CustomerFlowDuplicateParams as CustomerFlowDuplicateParams,
    type CustomerFlowReplaceGraphParams as CustomerFlowReplaceGraphParams,
    type CustomerFlowUpdateHappyPathParams as CustomerFlowUpdateHappyPathParams,
  };
}
