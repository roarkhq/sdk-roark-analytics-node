// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class PhoneNumberEndUser extends APIResource {
  /**
   * Puts the end user on file for a country whose numbers must be registered to one
   * (Malta) and hands it to the carrier. Upload each document first. Once the
   * response says ready, Maltese numbers can be bought, and each goes through a
   * short carrier verification before it takes calls. A record whose hand-off failed
   * can be submitted again; one that is ready cannot be replaced here (409).
   *
   * @example
   * ```ts
   * const phoneNumberEndUser =
   *   await client.phoneNumberEndUser.create({
   *     address: {
   *       city: 'Valletta',
   *       postalCode: 'VLT 1117',
   *       street: 'x',
   *     },
   *     country: 'MT',
   *     documents: [
   *       {
   *         contentType: 'application/pdf',
   *         filename: 'x',
   *         kind: 'PASSPORT',
   *         uploadKey: 'x',
   *       },
   *       {
   *         contentType: 'application/pdf',
   *         filename: 'x',
   *         kind: 'PASSPORT',
   *         uploadKey: 'x',
   *       },
   *     ],
   *     identity: {
   *       contactPhone: '+35621234567',
   *       firstName: 'x',
   *       lastName: 'x',
   *       type: 'PERSON',
   *     },
   *   });
   * ```
   */
  create(
    body: PhoneNumberEndUserCreateParams,
    options?: RequestOptions,
  ): APIPromise<PhoneNumberEndUserCreateResponse> {
    return this._client.post('/v1/phone-number/end-user', { body, ...options });
  }

  /**
   * Returns a short-lived URL to PUT one proof document to (PDF, JPEG or PNG, at
   * most 4 MB), and the key that names it in POST /v1/phone-number/end-user.
   * Documents are stored privately.
   *
   * @example
   * ```ts
   * const response =
   *   await client.phoneNumberEndUser.createDocumentUpload({
   *     byteSize: 482113,
   *     contentType: 'application/pdf',
   *     filename: 'passport.pdf',
   *     kind: 'PASSPORT',
   *   });
   * ```
   */
  createDocumentUpload(
    body: PhoneNumberEndUserCreateDocumentUploadParams,
    options?: RequestOptions,
  ): APIPromise<PhoneNumberEndUserCreateDocumentUploadResponse> {
    return this._client.post('/v1/phone-number/end-user/document-upload', { body, ...options });
  }

  /**
   * Returns the end user the organization has on file for a country whose numbers
   * must be registered to one (Malta), or null when there is none yet. A Maltese
   * number bought while the end user is ready is registered to it and verified by
   * the carrier.
   *
   * @example
   * ```ts
   * const phoneNumberEndUser =
   *   await client.phoneNumberEndUser.get({ country: 'MT' });
   * ```
   */
  get(
    query: PhoneNumberEndUserGetParams,
    options?: RequestOptions,
  ): APIPromise<PhoneNumberEndUserGetResponse> {
    return this._client.get('/v1/phone-number/end-user', { query, ...options });
  }
}

export interface PhoneNumberEndUserCreateResponse {
  /**
   * The end user the organization has on file for a country whose numbers must name
   * one. Every number bought there is registered to it, and the carrier verifies
   * each number on its own.
   */
  data: PhoneNumberEndUserCreateResponse.Data;
}

export namespace PhoneNumberEndUserCreateResponse {
  /**
   * The end user the organization has on file for a country whose numbers must name
   * one. Every number bought there is registered to it, and the carrier verifies
   * each number on its own.
   */
  export interface Data {
    /**
     * End-user record ID
     */
    id: string;

    address: Data.Address;

    /**
     * ISO 3166-1 alpha-2 country whose numbers must name an end user. MT only.
     */
    country: 'MT';

    /**
     * ISO 8601
     */
    createdAt: string;

    documents: Array<Data.Document>;

    identity: Data.Identity;

    /**
     * Whether the carrier holds the details, so numbers in the country can be bought
     * against them
     */
    ready: boolean;

    /**
     * Why the details did not reach the carrier, when they did not. Submit them again.
     */
    submissionError: string | null;

    /**
     * ISO 8601
     */
    updatedAt: string;
  }

  export namespace Data {
    export interface Address {
      building: string | null;

      city: string;

      /**
       * ISO 3166-1 alpha-2
       */
      country: string;

      postalCode: string;

      street: string;
    }

    export interface Document {
      id: string;

      contentType: string;

      /**
       * ISO 8601
       */
      createdAt: string;

      filename: string;

      /**
       * PASSPORT or ID_CARD proves a person, INCORPORATION_CERT a business, and
       * UTILITY_BILL (dated within the last six months) the address
       */
      kind: 'PASSPORT' | 'ID_CARD' | 'INCORPORATION_CERT' | 'UTILITY_BILL';
    }

    export interface Identity {
      /**
       * Set for a business
       */
      companyName: string | null;

      /**
       * E.164
       */
      contactPhone: string;

      /**
       * The person, or the business contact person
       */
      firstName: string;

      lastName: string;

      /**
       * PERSON or BUSINESS
       */
      type: 'PERSON' | 'BUSINESS';
    }
  }
}

export interface PhoneNumberEndUserCreateDocumentUploadResponse {
  data: PhoneNumberEndUserCreateDocumentUploadResponse.Data;
}

export namespace PhoneNumberEndUserCreateDocumentUploadResponse {
  export interface Data {
    /**
     * Names the uploaded document when the end user is submitted
     */
    uploadKey: string;

    /**
     * PUT the file here, with the same Content-Type, within five minutes
     */
    uploadUrl: string;
  }
}

export interface PhoneNumberEndUserGetResponse {
  /**
   * The end user the organization has on file for a country whose numbers must name
   * one. Every number bought there is registered to it, and the carrier verifies
   * each number on its own.
   */
  data: PhoneNumberEndUserGetResponse.Data | null;
}

export namespace PhoneNumberEndUserGetResponse {
  /**
   * The end user the organization has on file for a country whose numbers must name
   * one. Every number bought there is registered to it, and the carrier verifies
   * each number on its own.
   */
  export interface Data {
    /**
     * End-user record ID
     */
    id: string;

    address: Data.Address;

    /**
     * ISO 3166-1 alpha-2 country whose numbers must name an end user. MT only.
     */
    country: 'MT';

    /**
     * ISO 8601
     */
    createdAt: string;

    documents: Array<Data.Document>;

    identity: Data.Identity;

    /**
     * Whether the carrier holds the details, so numbers in the country can be bought
     * against them
     */
    ready: boolean;

    /**
     * Why the details did not reach the carrier, when they did not. Submit them again.
     */
    submissionError: string | null;

    /**
     * ISO 8601
     */
    updatedAt: string;
  }

  export namespace Data {
    export interface Address {
      building: string | null;

      city: string;

      /**
       * ISO 3166-1 alpha-2
       */
      country: string;

      postalCode: string;

      street: string;
    }

    export interface Document {
      id: string;

      contentType: string;

      /**
       * ISO 8601
       */
      createdAt: string;

      filename: string;

      /**
       * PASSPORT or ID_CARD proves a person, INCORPORATION_CERT a business, and
       * UTILITY_BILL (dated within the last six months) the address
       */
      kind: 'PASSPORT' | 'ID_CARD' | 'INCORPORATION_CERT' | 'UTILITY_BILL';
    }

    export interface Identity {
      /**
       * Set for a business
       */
      companyName: string | null;

      /**
       * E.164
       */
      contactPhone: string;

      /**
       * The person, or the business contact person
       */
      firstName: string;

      lastName: string;

      /**
       * PERSON or BUSINESS
       */
      type: 'PERSON' | 'BUSINESS';
    }
  }
}

export interface PhoneNumberEndUserCreateParams {
  address: PhoneNumberEndUserCreateParams.Address;

  /**
   * ISO 3166-1 alpha-2 country whose numbers must name an end user. MT only.
   */
  country: 'MT';

  /**
   * A PASSPORT or ID_CARD for a person, or an INCORPORATION_CERT for a business, and
   * one UTILITY_BILL for the address
   */
  documents: Array<PhoneNumberEndUserCreateParams.Document>;

  identity: PhoneNumberEndUserCreateParams.Identity;
}

export namespace PhoneNumberEndUserCreateParams {
  export interface Address {
    city: string;

    postalCode: string;

    street: string;

    building?: string;
  }

  export interface Document {
    /**
     * application/pdf, image/jpeg or image/png
     */
    contentType: 'application/pdf' | 'image/jpeg' | 'image/png';

    filename: string;

    /**
     * PASSPORT or ID_CARD proves a person, INCORPORATION_CERT a business, and
     * UTILITY_BILL (dated within the last six months) the address
     */
    kind: 'PASSPORT' | 'ID_CARD' | 'INCORPORATION_CERT' | 'UTILITY_BILL';

    /**
     * From POST /v1/phone-number/end-user/document-upload
     */
    uploadKey: string;
  }

  export interface Identity {
    /**
     * E.164
     */
    contactPhone: string;

    /**
     * The person, or the business contact person
     */
    firstName: string;

    lastName: string;

    /**
     * PERSON or BUSINESS
     */
    type: 'PERSON' | 'BUSINESS';

    /**
     * Required for a business
     */
    companyName?: string;
  }
}

export interface PhoneNumberEndUserCreateDocumentUploadParams {
  /**
   * The file size in bytes, at most 4 MB
   */
  byteSize: number;

  /**
   * application/pdf, image/jpeg or image/png
   */
  contentType: 'application/pdf' | 'image/jpeg' | 'image/png';

  filename: string;

  /**
   * PASSPORT or ID_CARD proves a person, INCORPORATION_CERT a business, and
   * UTILITY_BILL (dated within the last six months) the address
   */
  kind: 'PASSPORT' | 'ID_CARD' | 'INCORPORATION_CERT' | 'UTILITY_BILL';
}

export interface PhoneNumberEndUserGetParams {
  /**
   * ISO 3166-1 alpha-2 country whose numbers must name an end user. MT only.
   */
  country: 'MT';
}

export declare namespace PhoneNumberEndUser {
  export {
    type PhoneNumberEndUserCreateResponse as PhoneNumberEndUserCreateResponse,
    type PhoneNumberEndUserCreateDocumentUploadResponse as PhoneNumberEndUserCreateDocumentUploadResponse,
    type PhoneNumberEndUserGetResponse as PhoneNumberEndUserGetResponse,
    type PhoneNumberEndUserCreateParams as PhoneNumberEndUserCreateParams,
    type PhoneNumberEndUserCreateDocumentUploadParams as PhoneNumberEndUserCreateDocumentUploadParams,
    type PhoneNumberEndUserGetParams as PhoneNumberEndUserGetParams,
  };
}
