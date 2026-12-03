// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as CustomerFlowAPI from './customer-flow';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class CustomerFlowEdgeCase extends APIResource {
  /**
   * Updates an edge case's title, persona, environment, brief, hold settings,
   * preceded-by link or expectations. Omitted fields are left alone;
   * `additionalExpectations` replaces the set wholesale rather than appending.
   * Promoting it to the happy path is a separate call, since that also demotes the
   * incumbent.
   *
   * @example
   * ```ts
   * const customerFlowEdgeCase =
   *   await client.customerFlowEdgeCase.update(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     { flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
   *   );
   * ```
   */
  update(
    edgeCaseID: string,
    params: CustomerFlowEdgeCaseUpdateParams,
    options?: RequestOptions,
  ): APIPromise<CustomerFlowEdgeCaseUpdateResponse> {
    const { flowId, ...body } = params;
    return this._client.put(path`/v1/customer-flow/${flowId}/edge-case/${edgeCaseID}`, { body, ...options });
  }

  /**
   * Adds a variant to an IMPROV flow.
   *
   * A scripted flow's variants are owned by the path engine, one per path through
   * the graph, so they are created by editing the graph through PUT
   * /v1/customer-flow/{flowId}/graph rather than here.
   *
   * Leave personaOverrideId or environmentId unset to inherit the happy path's, and
   * holdMode unset to wait on hold the way the happy path does.
   *
   * @example
   * ```ts
   * const response = await client.customerFlowEdgeCase.add(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   { title: 'x' },
   * );
   * ```
   */
  add(
    flowID: string,
    body: CustomerFlowEdgeCaseAddParams,
    options?: RequestOptions,
  ): APIPromise<CustomerFlowEdgeCaseAddResponse> {
    return this._client.post(path`/v1/customer-flow/${flowID}/edge-case`, { body, ...options });
  }

  /**
   * Makes this edge case the flow's happy path, and the outgoing happy path an edge
   * case. Its persona and environment are baked into it first, so edge cases that
   * were inheriting keep the configuration they had.
   *
   * @example
   * ```ts
   * const response = await client.customerFlowEdgeCase.promote(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   { flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
   * );
   * ```
   */
  promote(
    edgeCaseID: string,
    params: CustomerFlowEdgeCasePromoteParams,
    options?: RequestOptions,
  ): APIPromise<CustomerFlowEdgeCasePromoteResponse> {
    const { flowId } = params;
    return this._client.post(path`/v1/customer-flow/${flowId}/edge-case/${edgeCaseID}/promote`, options);
  }

  /**
   * Soft-deletes a variant. On a scripted flow the path engine re-creates a variant
   * for any path still in the graph, so remove the path through PUT /graph instead
   * if that is what you meant.
   *
   * @example
   * ```ts
   * const customerFlowEdgeCase =
   *   await client.customerFlowEdgeCase.remove(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     { flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
   *   );
   * ```
   */
  remove(
    edgeCaseID: string,
    params: CustomerFlowEdgeCaseRemoveParams,
    options?: RequestOptions,
  ): APIPromise<CustomerFlowEdgeCaseRemoveResponse> {
    const { flowId } = params;
    return this._client.delete(path`/v1/customer-flow/${flowId}/edge-case/${edgeCaseID}`, options);
  }
}

export interface CustomerFlowEdgeCaseUpdateResponse {
  /**
   * One way of running a customer flow.
   */
  data:
    | CustomerFlowEdgeCaseUpdateResponse.ScriptedFlowVariant
    | CustomerFlowEdgeCaseUpdateResponse.ImprovFlowVariant
    | CustomerFlowEdgeCaseUpdateResponse.VoicemailFlowVariant;
}

export namespace CustomerFlowEdgeCaseUpdateResponse {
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

export interface CustomerFlowEdgeCaseAddResponse {
  /**
   * One way of running a customer flow.
   */
  data:
    | CustomerFlowEdgeCaseAddResponse.ScriptedFlowVariant
    | CustomerFlowEdgeCaseAddResponse.ImprovFlowVariant
    | CustomerFlowEdgeCaseAddResponse.VoicemailFlowVariant;
}

export namespace CustomerFlowEdgeCaseAddResponse {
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

export interface CustomerFlowEdgeCasePromoteResponse {
  /**
   * One way of running a customer flow.
   */
  data:
    | CustomerFlowEdgeCasePromoteResponse.ScriptedFlowVariant
    | CustomerFlowEdgeCasePromoteResponse.ImprovFlowVariant
    | CustomerFlowEdgeCasePromoteResponse.VoicemailFlowVariant;
}

export namespace CustomerFlowEdgeCasePromoteResponse {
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

export interface CustomerFlowEdgeCaseRemoveResponse {
  data: CustomerFlowEdgeCaseRemoveResponse.Data;
}

export namespace CustomerFlowEdgeCaseRemoveResponse {
  export interface Data {
    /**
     * Whether the variant was deleted
     */
    deleted: boolean;
  }
}

export interface CustomerFlowEdgeCaseUpdateParams {
  /**
   * Path param
   */
  flowId: string;

  /**
   * Body param: The expectations graded on this variant only, on top of the flow's
   * own. Sent as the complete set: it replaces whatever the variant had, so omit it
   * to leave the set alone and send [] to clear it. Improv flows only: a scripted
   * variant's expectations come from the agent turns on its path and are rewritten
   * on every graph edit.
   */
  additionalExpectations?: Array<CustomerFlowEdgeCaseUpdateParams.AdditionalExpectation>;

  /**
   * Body param
   */
  environmentId?: string | null;

  /**
   * Body param: CUSTOM only: when the simulated customer waits quietly, written as
   * instructions it follows. It stays silent until the agent speaks again or the
   * longest wait runs out, then takes the turn back. Required when holdMode is
   * CUSTOM. Up to 4000 characters.
   */
  holdInstructions?: string | null;

  /**
   * Body param: The longest one wait on hold can run, in seconds, from 5 to 600.
   * When it runs out the simulated customer takes the turn back. Null uses the
   * default, 180. Ignored when holdMode is NEVER.
   */
  holdMaxSeconds?: number | null;

  /**
   * Body param: How the simulated customer waits quietly on hold while your agent is
   * busy. DEFAULT follows Roark's built-in rules: wait when the agent asks for a
   * moment ("bear with me", "let me pull that up"), and never in place of answering
   * a question. CUSTOM follows holdInstructions. NEVER means this customer never
   * holds. Null on an edge case uses the happy path's mode, instructions and longest
   * wait together; null on the happy path is DEFAULT. Applies to improv variants and
   * to the improvised turns of scripted ones.
   */
  holdMode?: 'DEFAULT' | 'CUSTOM' | 'NEVER' | null;

  /**
   * Body param: Whether this edge case is graded on the flow's agentExpectations as
   * well as its own additionalExpectations. Defaults to true; false grades it on its
   * additionalExpectations only.
   */
  includeFlowExpectations?: boolean;

  /**
   * Body param
   */
  openingLine?: string | null;

  /**
   * Body param: The persona this runs as. Null on an edge case inherits the happy
   * path's.
   */
  personaOverrideId?: string | null;

  /**
   * Body param
   */
  precededByCustomerFlowId?: string | null;

  /**
   * Body param
   */
  precededByCustomerFlowVariantId?: string | null;

  /**
   * Body param: Improv flows only. The brief the simulated customer improvises from.
   * Caller cues steer the caller from that point in the brief:
   * `#{emotion:<emotion>}`, `#{language:<ISO 639-1 code>}`,
   * `#{noise:<environmentId>}`, and `#{interrupt}`, whose sentence says when to cut
   * in on your agent. Cues are voice only. See "Caller cues" in the customer flows
   * concept.
   */
  prompt?: string | null;

  /**
   * Body param
   */
  title?: string;
}

export namespace CustomerFlowEdgeCaseUpdateParams {
  export interface AdditionalExpectation {
    /**
     * What the agent under test is graded against.
     */
    prompt: string;
  }
}

export interface CustomerFlowEdgeCaseAddParams {
  title: string;

  /**
   * The expectations graded on this variant only, on top of the flow's own. Sent as
   * the complete set: it replaces whatever the variant had, so omit it to leave the
   * set alone and send [] to clear it. Improv flows only: a scripted variant's
   * expectations come from the agent turns on its path and are rewritten on every
   * graph edit.
   */
  additionalExpectations?: Array<CustomerFlowEdgeCaseAddParams.AdditionalExpectation>;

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

export namespace CustomerFlowEdgeCaseAddParams {
  export interface AdditionalExpectation {
    /**
     * What the agent under test is graded against.
     */
    prompt: string;
  }
}

export interface CustomerFlowEdgeCasePromoteParams {
  flowId: string;
}

export interface CustomerFlowEdgeCaseRemoveParams {
  flowId: string;
}

export declare namespace CustomerFlowEdgeCase {
  export {
    type CustomerFlowEdgeCaseUpdateResponse as CustomerFlowEdgeCaseUpdateResponse,
    type CustomerFlowEdgeCaseAddResponse as CustomerFlowEdgeCaseAddResponse,
    type CustomerFlowEdgeCasePromoteResponse as CustomerFlowEdgeCasePromoteResponse,
    type CustomerFlowEdgeCaseRemoveResponse as CustomerFlowEdgeCaseRemoveResponse,
    type CustomerFlowEdgeCaseUpdateParams as CustomerFlowEdgeCaseUpdateParams,
    type CustomerFlowEdgeCaseAddParams as CustomerFlowEdgeCaseAddParams,
    type CustomerFlowEdgeCasePromoteParams as CustomerFlowEdgeCasePromoteParams,
    type CustomerFlowEdgeCaseRemoveParams as CustomerFlowEdgeCaseRemoveParams,
  };
}
