// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class SimulationPersona extends APIResource {
  /**
   * Creates a new persona for the authenticated project.
   *
   * @example
   * ```ts
   * const simulationPersona =
   *   await client.simulationPersona.create({
   *     accent: 'US',
   *     gender: 'MALE',
   *     language: 'EN',
   *     name: 'name',
   *   });
   * ```
   */
  create(
    body: SimulationPersonaCreateParams,
    options?: RequestOptions,
  ): APIPromise<SimulationPersonaCreateResponse> {
    return this._client.post('/v1/persona', { body, ...options });
  }

  /**
   * Updates an existing persona by its ID.
   *
   * @example
   * ```ts
   * const simulationPersona =
   *   await client.simulationPersona.update('personaId');
   * ```
   */
  update(
    personaID: string,
    body: SimulationPersonaUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SimulationPersonaUpdateResponse> {
    return this._client.put(path`/v1/persona/${personaID}`, { body, ...options });
  }

  /**
   * Returns a paginated list of personas for the authenticated project.
   *
   * @example
   * ```ts
   * const simulationPersonas =
   *   await client.simulationPersona.list();
   * ```
   */
  list(
    query: SimulationPersonaListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SimulationPersonaListResponse> {
    return this._client.get('/v1/persona', { query, ...options });
  }

  /**
   * Returns a specific persona by its ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.simulationPersona.getByID('personaId');
   * ```
   */
  getByID(personaID: string, options?: RequestOptions): APIPromise<SimulationPersonaGetByIDResponse> {
    return this._client.get(path`/v1/persona/${personaID}`, options);
  }
}

export interface SimulationPersonaCreateResponse {
  data: SimulationPersonaCreateResponse.Data;
}

export namespace SimulationPersonaCreateResponse {
  export interface Data {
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

export interface SimulationPersonaUpdateResponse {
  data: SimulationPersonaUpdateResponse.Data;
}

export namespace SimulationPersonaUpdateResponse {
  export interface Data {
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

export interface SimulationPersonaListResponse {
  data: Array<SimulationPersonaListResponse.Data>;

  pagination: SimulationPersonaListResponse.Pagination;
}

export namespace SimulationPersonaListResponse {
  export interface Data {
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

export interface SimulationPersonaGetByIDResponse {
  data: SimulationPersonaGetByIDResponse.Data;
}

export namespace SimulationPersonaGetByIDResponse {
  export interface Data {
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

export interface SimulationPersonaCreateParams {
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
   * Gender of the persona
   */
  gender: 'MALE' | 'FEMALE';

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
   * The name the agent will identify as during conversations
   */
  name: string;

  /**
   * How old the caller sounds and behaves. Only ages the persona's accent has a
   * voice for are accepted; defaults to ADULT, which every accent supports.
   */
  age?: 'CHILD' | 'TEENAGER' | 'ADULT' | 'ELDERLY';

  /**
   * Background noise setting
   */
  backgroundNoise?:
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
   * Background story and behavioral patterns for the persona
   */
  backstoryPrompt?: string | null;

  /**
   * Base emotional state of the persona
   */
  baseEmotion?:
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
  confirmationStyle?: 'EXPLICIT' | 'VAGUE';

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
   * Whether the persona uses filler words like "um" and "uh"
   */
  hasDisfluencies?: boolean;

  /**
   * Maximum number of idle messages the persona will send before giving up
   */
  idleMessageMaxSpokenCount?: number;

  /**
   * Whether the idle message counter resets when the agent speaks
   */
  idleMessageResetCountOnUserSpeechEnabled?: boolean;

  /**
   * Messages the persona will say when the agent goes silent during a call. Defaults
   * to language-appropriate phrases when omitted or sent as null.
   */
  idleMessages?: Array<string> | null;

  /**
   * Seconds of silence before the persona sends an idle message
   */
  idleTimeoutSeconds?: number;

  /**
   * How clearly the persona expresses their intentions
   */
  intentClarity?: 'CLEAR' | 'INDIRECT' | 'VAGUE';

  /**
   * How much the persona talks over the agent. Defaults to OFF, a caller that waits
   * its turn.
   */
  interruption?: 'OFF' | 'BACKCHANNEL' | 'OCCASIONAL' | 'HEAVY';

  /**
   * How reliable the persona's memory is
   */
  memoryReliability?: 'HIGH' | 'LOW';

  /**
   * Additional custom properties about the persona
   */
  properties?: { [key: string]: unknown };

  /**
   * Deprecated and inert: it no longer affects the call. It set how long the persona
   * waited once the agent stopped talking, and measured across production
   * simulations it moved the reply gap by less than the noise floor, because model
   * and speech latency dominate it. Every persona now uses one voice-activity
   * profile. Use `interruption` for a caller who talks over the agent. Still
   * accepted and stored so existing clients keep working. BARGE_IN is stored as
   * `responseTiming: QUICK` with `interruption: OCCASIONAL`.
   */
  responseTiming?: 'RELAXED' | 'NORMAL' | 'QUICK' | 'BARGE_IN';

  /**
   * Secondary language ISO 639-1 code for code-switching (e.g., Hinglish, Spanglish)
   */
  secondaryLanguage?: 'EN' | null;

  /**
   * Speech clarity of the persona
   */
  speechClarity?: 'CLEAR' | 'VAGUE' | 'RAMBLING';

  /**
   * Speech pace of the persona
   */
  speechPace?: 'SUPER_SLOW' | 'SLOW' | 'NORMAL' | 'FAST' | 'SUPER_FAST';

  /**
   * Languages the persona can understand. Defaults to the languages the persona
   * speaks.
   */
  understoodLanguages?: Array<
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
}

export interface SimulationPersonaUpdateParams {
  /**
   * Accent of the persona, defined using ISO 3166-1 alpha-2 country codes with
   * optional variants
   */
  accent?:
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
  age?: 'CHILD' | 'TEENAGER' | 'ADULT' | 'ELDERLY';

  /**
   * Background noise setting
   */
  backgroundNoise?:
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
   * Background story and behavioral patterns for the persona
   */
  backstoryPrompt?: string | null;

  /**
   * Base emotional state of the persona
   */
  baseEmotion?:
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
  confirmationStyle?: 'EXPLICIT' | 'VAGUE';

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
   * Gender of the persona
   */
  gender?: 'MALE' | 'FEMALE';

  /**
   * Whether the persona uses filler words like "um" and "uh"
   */
  hasDisfluencies?: boolean;

  /**
   * Maximum number of idle messages the persona will send before giving up
   */
  idleMessageMaxSpokenCount?: number;

  /**
   * Whether the idle message counter resets when the agent speaks
   */
  idleMessageResetCountOnUserSpeechEnabled?: boolean;

  /**
   * Messages the persona will say when the agent goes silent during a call. null =
   * "Automatic": language-appropriate defaults are used at call time.
   */
  idleMessages?: Array<string> | null;

  /**
   * Seconds of silence before the persona sends an idle message
   */
  idleTimeoutSeconds?: number;

  /**
   * How clearly the persona expresses their intentions
   */
  intentClarity?: 'CLEAR' | 'INDIRECT' | 'VAGUE';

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
  interruption?: 'OFF' | 'BACKCHANNEL' | 'OCCASIONAL' | 'HEAVY';

  /**
   * Primary language ISO 639-1 code for the persona
   */
  language?:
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
  memoryReliability?: 'HIGH' | 'LOW';

  /**
   * The name the agent will identify as during conversations
   */
  name?: string;

  /**
   * Additional custom properties about the persona
   */
  properties?: { [key: string]: unknown };

  /**
   * Deprecated and inert: it no longer affects the call. It set how long the persona
   * waited once the agent stopped talking, and measured across production
   * simulations it moved the reply gap by less than the noise floor, because model
   * and speech latency dominate it. Every persona now uses one voice-activity
   * profile. Use `interruption` for a caller who talks over the agent. Still
   * accepted and stored so existing clients keep working. BARGE_IN is stored as
   * `responseTiming: QUICK` with `interruption: OCCASIONAL`.
   */
  responseTiming?: 'RELAXED' | 'NORMAL' | 'QUICK' | 'BARGE_IN';

  /**
   * Secondary language ISO 639-1 code for code-switching (e.g., Hinglish, Spanglish)
   */
  secondaryLanguage?: 'EN' | null;

  /**
   * Speech clarity of the persona
   */
  speechClarity?: 'CLEAR' | 'VAGUE' | 'RAMBLING';

  /**
   * Speech pace of the persona
   */
  speechPace?: 'SUPER_SLOW' | 'SLOW' | 'NORMAL' | 'FAST' | 'SUPER_FAST';

  /**
   * Languages the persona can understand. Multilingual combinations are limited by
   * multilingual speech recognition support.
   */
  understoodLanguages?: Array<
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
}

export interface SimulationPersonaListParams {
  after?: string;

  limit?: number;

  searchText?: string;
}

export declare namespace SimulationPersona {
  export {
    type SimulationPersonaCreateResponse as SimulationPersonaCreateResponse,
    type SimulationPersonaUpdateResponse as SimulationPersonaUpdateResponse,
    type SimulationPersonaListResponse as SimulationPersonaListResponse,
    type SimulationPersonaGetByIDResponse as SimulationPersonaGetByIDResponse,
    type SimulationPersonaCreateParams as SimulationPersonaCreateParams,
    type SimulationPersonaUpdateParams as SimulationPersonaUpdateParams,
    type SimulationPersonaListParams as SimulationPersonaListParams,
  };
}
