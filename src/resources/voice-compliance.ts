// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class VoiceCompliance extends APIResource {
  /**
   * Sets the jurisdictions the Voice AI Compliance checks apply on this project. A
   * state brings in its country. Send null to go back to the default selection.
   *
   * @example
   * ```ts
   * const voiceCompliance = await client.voiceCompliance.update(
   *   { jurisdictions: ['US', 'US-CA'] },
   * );
   * ```
   */
  update(
    body: VoiceComplianceUpdateParams,
    options?: RequestOptions,
  ): APIPromise<VoiceComplianceUpdateResponse> {
    return this._client.put('/v1/voice-compliance', { body, ...options });
  }

  /**
   * Returns the jurisdictions the Voice AI Compliance checks apply on this project,
   * and every jurisdiction that can be selected with the rules it adds.
   *
   * @example
   * ```ts
   * const voiceCompliance = await client.voiceCompliance.get();
   * ```
   */
  get(options?: RequestOptions): APIPromise<VoiceComplianceGetResponse> {
    return this._client.get('/v1/voice-compliance', options);
  }
}

export interface VoiceComplianceUpdateResponse {
  /**
   * The voice compliance jurisdictions of the project and the rules each one adds
   */
  data: VoiceComplianceUpdateResponse.Data;
}

export namespace VoiceComplianceUpdateResponse {
  /**
   * The voice compliance jurisdictions of the project and the rules each one adds
   */
  export interface Data {
    /**
     * Every jurisdiction that can be selected, with the rules it adds.
     */
    availableJurisdictions: Array<Data.AvailableJurisdiction>;

    disclaimer: string;

    /**
     * True when nobody has chosen jurisdictions, so the default selection applies.
     */
    isDefault: boolean;

    /**
     * The jurisdictions chosen for this project. A state also applies the rules of its
     * country.
     */
    jurisdictions: Array<
      | 'US'
      | 'US-CA'
      | 'US-CO'
      | 'US-CT'
      | 'US-FL'
      | 'US-IL'
      | 'US-MD'
      | 'US-MA'
      | 'US-MT'
      | 'US-NV'
      | 'US-NH'
      | 'US-PA'
      | 'US-UT'
      | 'US-WA'
      | 'CA'
      | 'EU'
      | 'GB'
      | 'AU'
    >;

    projectId: string;

    /**
     * The date the rules were last reviewed (YYYY-MM-DD).
     */
    rulesReviewedOn: string;
  }

  export namespace Data {
    export interface AvailableJurisdiction {
      code:
        | 'US'
        | 'US-CA'
        | 'US-CO'
        | 'US-CT'
        | 'US-FL'
        | 'US-IL'
        | 'US-MD'
        | 'US-MA'
        | 'US-MT'
        | 'US-NV'
        | 'US-NH'
        | 'US-PA'
        | 'US-UT'
        | 'US-WA'
        | 'CA'
        | 'EU'
        | 'GB'
        | 'AU';

      kind: 'COUNTRY' | 'STATE' | 'REGION';

      name: string;

      parentCode:
        | 'US'
        | 'US-CA'
        | 'US-CO'
        | 'US-CT'
        | 'US-FL'
        | 'US-IL'
        | 'US-MD'
        | 'US-MA'
        | 'US-MT'
        | 'US-NV'
        | 'US-NH'
        | 'US-PA'
        | 'US-UT'
        | 'US-WA'
        | 'CA'
        | 'EU'
        | 'GB'
        | 'AU'
        | null;

      rules: Array<AvailableJurisdiction.Rule>;
    }

    export namespace AvailableJurisdiction {
      export interface Rule {
        callingWindow: Rule.CallingWindow | null;

        check: 'AI_DISCLOSURE' | 'RECORDING_NOTICE' | 'CALLER_IDENTIFICATION' | 'OPT_OUT' | 'CALLING_HOURS';

        direction: 'ANY' | 'OUTBOUND';

        effectiveFrom: string | null;

        key: string;

        note: string | null;

        requirement: string;

        sources: Array<Rule.Source>;

        summary: string;

        trigger: 'PROACTIVE' | 'ON_REQUEST';
      }

      export namespace Rule {
        export interface CallingWindow {
          saturday: CallingWindow.Saturday | null;

          sunday: CallingWindow.Sunday | null;

          weekday: CallingWindow.Weekday;
        }

        export namespace CallingWindow {
          export interface Saturday {
            endHour: number;

            startHour: number;
          }

          export interface Sunday {
            endHour: number;

            startHour: number;
          }

          export interface Weekday {
            endHour: number;

            startHour: number;
          }
        }

        export interface Source {
          citation: string;

          url: string | null;
        }
      }
    }
  }
}

export interface VoiceComplianceGetResponse {
  /**
   * The voice compliance jurisdictions of the project and the rules each one adds
   */
  data: VoiceComplianceGetResponse.Data;
}

export namespace VoiceComplianceGetResponse {
  /**
   * The voice compliance jurisdictions of the project and the rules each one adds
   */
  export interface Data {
    /**
     * Every jurisdiction that can be selected, with the rules it adds.
     */
    availableJurisdictions: Array<Data.AvailableJurisdiction>;

    disclaimer: string;

    /**
     * True when nobody has chosen jurisdictions, so the default selection applies.
     */
    isDefault: boolean;

    /**
     * The jurisdictions chosen for this project. A state also applies the rules of its
     * country.
     */
    jurisdictions: Array<
      | 'US'
      | 'US-CA'
      | 'US-CO'
      | 'US-CT'
      | 'US-FL'
      | 'US-IL'
      | 'US-MD'
      | 'US-MA'
      | 'US-MT'
      | 'US-NV'
      | 'US-NH'
      | 'US-PA'
      | 'US-UT'
      | 'US-WA'
      | 'CA'
      | 'EU'
      | 'GB'
      | 'AU'
    >;

    projectId: string;

    /**
     * The date the rules were last reviewed (YYYY-MM-DD).
     */
    rulesReviewedOn: string;
  }

  export namespace Data {
    export interface AvailableJurisdiction {
      code:
        | 'US'
        | 'US-CA'
        | 'US-CO'
        | 'US-CT'
        | 'US-FL'
        | 'US-IL'
        | 'US-MD'
        | 'US-MA'
        | 'US-MT'
        | 'US-NV'
        | 'US-NH'
        | 'US-PA'
        | 'US-UT'
        | 'US-WA'
        | 'CA'
        | 'EU'
        | 'GB'
        | 'AU';

      kind: 'COUNTRY' | 'STATE' | 'REGION';

      name: string;

      parentCode:
        | 'US'
        | 'US-CA'
        | 'US-CO'
        | 'US-CT'
        | 'US-FL'
        | 'US-IL'
        | 'US-MD'
        | 'US-MA'
        | 'US-MT'
        | 'US-NV'
        | 'US-NH'
        | 'US-PA'
        | 'US-UT'
        | 'US-WA'
        | 'CA'
        | 'EU'
        | 'GB'
        | 'AU'
        | null;

      rules: Array<AvailableJurisdiction.Rule>;
    }

    export namespace AvailableJurisdiction {
      export interface Rule {
        callingWindow: Rule.CallingWindow | null;

        check: 'AI_DISCLOSURE' | 'RECORDING_NOTICE' | 'CALLER_IDENTIFICATION' | 'OPT_OUT' | 'CALLING_HOURS';

        direction: 'ANY' | 'OUTBOUND';

        effectiveFrom: string | null;

        key: string;

        note: string | null;

        requirement: string;

        sources: Array<Rule.Source>;

        summary: string;

        trigger: 'PROACTIVE' | 'ON_REQUEST';
      }

      export namespace Rule {
        export interface CallingWindow {
          saturday: CallingWindow.Saturday | null;

          sunday: CallingWindow.Sunday | null;

          weekday: CallingWindow.Weekday;
        }

        export namespace CallingWindow {
          export interface Saturday {
            endHour: number;

            startHour: number;
          }

          export interface Sunday {
            endHour: number;

            startHour: number;
          }

          export interface Weekday {
            endHour: number;

            startHour: number;
          }
        }

        export interface Source {
          citation: string;

          url: string | null;
        }
      }
    }
  }
}

export interface VoiceComplianceUpdateParams {
  /**
   * Jurisdiction codes, such as US, US-CA, CA, EU, GB or AU. A state brings in its
   * country. Null goes back to the default selection.
   */
  jurisdictions: Array<string> | null;
}

export declare namespace VoiceCompliance {
  export {
    type VoiceComplianceUpdateResponse as VoiceComplianceUpdateResponse,
    type VoiceComplianceGetResponse as VoiceComplianceGetResponse,
    type VoiceComplianceUpdateParams as VoiceComplianceUpdateParams,
  };
}
