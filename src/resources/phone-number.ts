// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class PhoneNumber extends APIResource {
  /**
   * Buys a number from the carrier for this project: the one named by e164, or one
   * Roark picks to match autoPick (trying the next match if the carrier has just
   * sold one). A Maltese number is bought with autoPick { country: MT } only, and
   * its digits are assigned at purchase. Free inside the plan allowance; past it,
   * the first month of rent is charged now and monthly after that.
   *
   * @example
   * ```ts
   * const phoneNumber = await client.phoneNumber.create();
   * ```
   */
  create(
    body: PhoneNumberCreateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PhoneNumberCreateResponse> {
    return this._client.post('/v1/phone-number', { body, ...options });
  }

  /**
   * Relabels a number or changes which agent it is assigned to. A field left out is
   * untouched; null clears it.
   *
   * @example
   * ```ts
   * const phoneNumber = await client.phoneNumber.update(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  update(
    phoneNumberID: string,
    body: PhoneNumberUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PhoneNumberUpdateResponse> {
    return this._client.put(path`/v1/phone-number/${phoneNumberID}`, { body, ...options });
  }

  /**
   * Returns the phone numbers the project owns, oldest first, with the agent each is
   * assigned to.
   *
   * @example
   * ```ts
   * const phoneNumbers = await client.phoneNumber.list();
   * ```
   */
  list(
    query: PhoneNumberListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PhoneNumberListResponse> {
    return this._client.get('/v1/phone-number', { query, ...options });
  }

  /**
   * Gives the number back to the carrier. This cannot be undone: rent stops today
   * and nothing is refunded.
   *
   * @example
   * ```ts
   * const phoneNumber = await client.phoneNumber.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  delete(phoneNumberID: string, options?: RequestOptions): APIPromise<PhoneNumberDeleteResponse> {
    return this._client.delete(path`/v1/phone-number/${phoneNumberID}`, options);
  }

  /**
   * Returns how many numbers the organization gets for free, how many it holds, what
   * the next number in a country costs a month, and whether a purchase would be
   * admitted right now. The first Maltese number can take a free slot; every Maltese
   * number after it is always paid.
   *
   * @example
   * ```ts
   * const response = await client.phoneNumber.getAllowance();
   * ```
   */
  getAllowance(
    query: PhoneNumberGetAllowanceParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PhoneNumberGetAllowanceResponse> {
    return this._client.get('/v1/phone-number/allowance', { query, ...options });
  }

  /**
   * Returns US or Canadian numbers for sale, narrowed by area code or by digits the
   * number must contain, local or toll-free. When an area code has no numbers,
   * nearby ones are returned flagged bestEffort; an empty list means nothing
   * matched. Buy one with POST /v1/phone-number, or let Roark pick with autoPick.
   * Maltese numbers cannot be searched yet: country=MT returns 400, and one is
   * bought with autoPick { country: MT }, which assigns its digits.
   *
   * @example
   * ```ts
   * const response = await client.phoneNumber.listAvailable();
   * ```
   */
  listAvailable(
    query: PhoneNumberListAvailableParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PhoneNumberListAvailableResponse> {
    return this._client.get('/v1/phone-number/available', { query, ...options });
  }

  /**
   * Asks the carrier where its verification of a number for the organization's end
   * user stands, keeps the answer and returns the number. Only a PENDING
   * verification can change; any other number is returned as it is.
   *
   * @example
   * ```ts
   * const response =
   *   await client.phoneNumber.refreshVerification(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  refreshVerification(
    phoneNumberID: string,
    options?: RequestOptions,
  ): APIPromise<PhoneNumberRefreshVerificationResponse> {
    return this._client.post(path`/v1/phone-number/${phoneNumberID}/refresh-verification`, options);
  }
}

export interface PhoneNumberCreateResponse {
  /**
   * A phone number the project owns
   */
  data: PhoneNumberCreateResponse.Data;
}

export namespace PhoneNumberCreateResponse {
  /**
   * A phone number the project owns
   */
  export interface Data {
    /**
     * Phone number ID
     */
    id: string;

    /**
     * The agent the number is assigned to, if any
     */
    agentId: string | null;

    /**
     * The number in E.164 format
     */
    e164: string;

    /**
     * Whether the number sits inside the plan free allowance right now
     */
    isFree: boolean;

    /**
     * ISO 3166-2 code of the region the number is from, when the carrier gave one
     */
    localityCode: string | null;

    /**
     * What a month of this number costs in micro-dollars; 0 while it is free
     */
    monthlyRentMicros: number;

    /**
     * Label the project gave the number
     */
    name: string | null;

    /**
     * When the number was bought (ISO 8601)
     */
    purchasedAt: string;

    /**
     * When the next month of rent is due (ISO 8601)
     */
    rentNextChargeAt: string;

    /**
     * Why the carrier rejected the verification, when it did
     */
    verificationRejectionReason: string | null;

    /**
     * The carrier's verification of the number for the organization's end user, in
     * countries that require one (Malta). The number takes and places calls once
     * APPROVED. FAILED means the carrier never received the request; contact support.
     * Null where no verification applies.
     */
    verificationStatus: 'PENDING' | 'APPROVED' | 'REJECTED' | 'FAILED' | null;
  }
}

export interface PhoneNumberUpdateResponse {
  /**
   * A phone number the project owns
   */
  data: PhoneNumberUpdateResponse.Data;
}

export namespace PhoneNumberUpdateResponse {
  /**
   * A phone number the project owns
   */
  export interface Data {
    /**
     * Phone number ID
     */
    id: string;

    /**
     * The agent the number is assigned to, if any
     */
    agentId: string | null;

    /**
     * The number in E.164 format
     */
    e164: string;

    /**
     * Whether the number sits inside the plan free allowance right now
     */
    isFree: boolean;

    /**
     * ISO 3166-2 code of the region the number is from, when the carrier gave one
     */
    localityCode: string | null;

    /**
     * What a month of this number costs in micro-dollars; 0 while it is free
     */
    monthlyRentMicros: number;

    /**
     * Label the project gave the number
     */
    name: string | null;

    /**
     * When the number was bought (ISO 8601)
     */
    purchasedAt: string;

    /**
     * When the next month of rent is due (ISO 8601)
     */
    rentNextChargeAt: string;

    /**
     * Why the carrier rejected the verification, when it did
     */
    verificationRejectionReason: string | null;

    /**
     * The carrier's verification of the number for the organization's end user, in
     * countries that require one (Malta). The number takes and places calls once
     * APPROVED. FAILED means the carrier never received the request; contact support.
     * Null where no verification applies.
     */
    verificationStatus: 'PENDING' | 'APPROVED' | 'REJECTED' | 'FAILED' | null;
  }
}

export interface PhoneNumberListResponse {
  data: Array<PhoneNumberListResponse.Data>;
}

export namespace PhoneNumberListResponse {
  /**
   * A phone number the project owns
   */
  export interface Data {
    /**
     * Phone number ID
     */
    id: string;

    /**
     * The agent the number is assigned to, if any
     */
    agentId: string | null;

    /**
     * The number in E.164 format
     */
    e164: string;

    /**
     * Whether the number sits inside the plan free allowance right now
     */
    isFree: boolean;

    /**
     * ISO 3166-2 code of the region the number is from, when the carrier gave one
     */
    localityCode: string | null;

    /**
     * What a month of this number costs in micro-dollars; 0 while it is free
     */
    monthlyRentMicros: number;

    /**
     * Label the project gave the number
     */
    name: string | null;

    /**
     * When the number was bought (ISO 8601)
     */
    purchasedAt: string;

    /**
     * When the next month of rent is due (ISO 8601)
     */
    rentNextChargeAt: string;

    /**
     * Why the carrier rejected the verification, when it did
     */
    verificationRejectionReason: string | null;

    /**
     * The carrier's verification of the number for the organization's end user, in
     * countries that require one (Malta). The number takes and places calls once
     * APPROVED. FAILED means the carrier never received the request; contact support.
     * Null where no verification applies.
     */
    verificationStatus: 'PENDING' | 'APPROVED' | 'REJECTED' | 'FAILED' | null;
  }
}

export interface PhoneNumberDeleteResponse {
  /**
   * Confirmation that a phone number was released
   */
  data: PhoneNumberDeleteResponse.Data;
}

export namespace PhoneNumberDeleteResponse {
  /**
   * Confirmation that a phone number was released
   */
  export interface Data {
    /**
     * Phone number ID
     */
    id: string;

    /**
     * Always true; the number is gone and rent has stopped
     */
    released: true;
  }
}

export interface PhoneNumberGetAllowanceResponse {
  /**
   * How many numbers the organization gets for free and whether it may buy the next
   * one
   */
  data: PhoneNumberGetAllowanceResponse.Data;
}

export namespace PhoneNumberGetAllowanceResponse {
  /**
   * How many numbers the organization gets for free and whether it may buy the next
   * one
   */
  export interface Data {
    /**
     * Why a purchase would be refused; null when canPurchase is true
     */
    blockedReason:
      | 'PAYMENT_METHOD_REQUIRED'
      | 'INSUFFICIENT_CREDITS'
      | 'SPEND_CAP_REACHED'
      | 'PLAN_LIMIT_REACHED'
      | null;

    /**
     * Whether a purchase would be admitted right now
     */
    canPurchase: boolean;

    /**
     * Numbers included at no charge
     */
    freeLimit: number;

    /**
     * How many free slots those numbers take. Every Maltese number after the first is
     * paid and takes none.
     */
    freeUsed: number;

    /**
     * True when the free allowance comes from a per-organization override
     */
    isOverridden: boolean;

    /**
     * What the next number costs a month when it is not free, in micro-dollars
     */
    monthlyRentMicros: number;

    /**
     * Whether the next number, in the country asked about, would be free
     */
    nextIsFree: boolean;

    /**
     * How many of those sit outside the free allowance
     */
    paidCount: number;

    /**
     * The billing plan the allowance comes from
     */
    plan: 'PAYG' | 'TEAM' | 'ENTERPRISE';

    /**
     * Numbers the organization holds right now
     */
    used: number;
  }
}

export interface PhoneNumberListAvailableResponse {
  data: Array<PhoneNumberListAvailableResponse.Data>;
}

export namespace PhoneNumberListAvailableResponse {
  /**
   * A number the carrier has for sale
   */
  export interface Data {
    /**
     * True when the area code asked for had no numbers and the carrier offered this
     * nearby one instead
     */
    bestEffort: boolean;

    /**
     * The number in E.164 format
     */
    e164: string;

    /**
     * Locality the carrier lists, e.g. a city
     */
    locality: string | null;

    /**
     * Region the carrier lists, e.g. a state code
     */
    region: string | null;
  }
}

export interface PhoneNumberRefreshVerificationResponse {
  /**
   * A phone number the project owns
   */
  data: PhoneNumberRefreshVerificationResponse.Data;
}

export namespace PhoneNumberRefreshVerificationResponse {
  /**
   * A phone number the project owns
   */
  export interface Data {
    /**
     * Phone number ID
     */
    id: string;

    /**
     * The agent the number is assigned to, if any
     */
    agentId: string | null;

    /**
     * The number in E.164 format
     */
    e164: string;

    /**
     * Whether the number sits inside the plan free allowance right now
     */
    isFree: boolean;

    /**
     * ISO 3166-2 code of the region the number is from, when the carrier gave one
     */
    localityCode: string | null;

    /**
     * What a month of this number costs in micro-dollars; 0 while it is free
     */
    monthlyRentMicros: number;

    /**
     * Label the project gave the number
     */
    name: string | null;

    /**
     * When the number was bought (ISO 8601)
     */
    purchasedAt: string;

    /**
     * When the next month of rent is due (ISO 8601)
     */
    rentNextChargeAt: string;

    /**
     * Why the carrier rejected the verification, when it did
     */
    verificationRejectionReason: string | null;

    /**
     * The carrier's verification of the number for the organization's end user, in
     * countries that require one (Malta). The number takes and places calls once
     * APPROVED. FAILED means the carrier never received the request; contact support.
     * Null where no verification applies.
     */
    verificationStatus: 'PENDING' | 'APPROVED' | 'REJECTED' | 'FAILED' | null;
  }
}

export interface PhoneNumberCreateParams {
  /**
   * The agent to assign the number to
   */
  agentId?: string;

  /**
   * Let Roark pick a matching number instead of naming one. Give this or e164.
   */
  autoPick?: PhoneNumberCreateParams.AutoPick;

  /**
   * The country of the number given by e164 (default: US). An auto-picked number
   * uses autoPick.country.
   */
  country?: 'US' | 'CA' | 'MT';

  /**
   * The number to buy, in E.164 format, from a search result. Give this or autoPick.
   */
  e164?: string;

  /**
   * Whether you expect this number to be free (from the allowance). The purchase is
   * refused with 409 if that has changed since you checked.
   */
  expectFree?: boolean;

  /**
   * The monthly rent you expect for a paid number, in micros (from the allowance).
   * The purchase is refused with 409 if that has changed since you checked.
   */
  expectMonthlyRentMicros?: number;

  /**
   * A label for the number
   */
  name?: string;
}

export namespace PhoneNumberCreateParams {
  /**
   * Let Roark pick a matching number instead of naming one. Give this or e164.
   */
  export interface AutoPick {
    /**
     * Three-digit area code, or a toll-free prefix such as 800. When it has no
     * numbers, nearby ones are returned instead, flagged bestEffort. Not accepted for
     * Malta.
     */
    areaCode?: string;

    /**
     * Digits or letters the number must contain (1 to 7, \* matches any digit)
     */
    contains?: string;

    /**
     * ISO 3166-1 alpha-2 country of the number: US, CA or MT
     */
    country?: 'US' | 'CA' | 'MT';

    /**
     * LOCAL for a number in an area code (any Maltese number), TOLL_FREE for one from
     * the shared US and Canada toll-free pool
     */
    numberType?: 'LOCAL' | 'TOLL_FREE';
  }
}

export interface PhoneNumberUpdateParams {
  /**
   * Agent to assign the number to; null unassigns, omit to leave it alone
   */
  agentId?: string | null;

  /**
   * New label; null clears it, omit to leave it alone
   */
  name?: string | null;
}

export interface PhoneNumberListParams {
  /**
   * Only the numbers assigned to this agent
   */
  agentId?: string;
}

export interface PhoneNumberGetAllowanceParams {
  /**
   * The country of the next number, which decides its price (default: US)
   */
  country?: 'US' | 'CA' | 'MT';
}

export interface PhoneNumberListAvailableParams {
  /**
   * Three-digit area code, or a toll-free prefix such as 800. When it has no
   * numbers, nearby ones are returned instead, flagged bestEffort. Not accepted for
   * Malta.
   */
  areaCode?: string;

  /**
   * Digits or letters the number must contain (1 to 7, \* matches any digit)
   */
  contains?: string;

  /**
   * ISO 3166-1 alpha-2 country of the number: US, CA or MT
   */
  country?: 'US' | 'CA' | 'MT';

  /**
   * Maximum number of results (default: 20, max: 100)
   */
  limit?: number;

  /**
   * LOCAL for a number in an area code (any Maltese number), TOLL_FREE for one from
   * the shared US and Canada toll-free pool
   */
  numberType?: 'LOCAL' | 'TOLL_FREE';
}

export declare namespace PhoneNumber {
  export {
    type PhoneNumberCreateResponse as PhoneNumberCreateResponse,
    type PhoneNumberUpdateResponse as PhoneNumberUpdateResponse,
    type PhoneNumberListResponse as PhoneNumberListResponse,
    type PhoneNumberDeleteResponse as PhoneNumberDeleteResponse,
    type PhoneNumberGetAllowanceResponse as PhoneNumberGetAllowanceResponse,
    type PhoneNumberListAvailableResponse as PhoneNumberListAvailableResponse,
    type PhoneNumberRefreshVerificationResponse as PhoneNumberRefreshVerificationResponse,
    type PhoneNumberCreateParams as PhoneNumberCreateParams,
    type PhoneNumberUpdateParams as PhoneNumberUpdateParams,
    type PhoneNumberListParams as PhoneNumberListParams,
    type PhoneNumberGetAllowanceParams as PhoneNumberGetAllowanceParams,
    type PhoneNumberListAvailableParams as PhoneNumberListAvailableParams,
  };
}
