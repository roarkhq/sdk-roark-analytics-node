// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class KnowledgeBase extends APIResource {
  /**
   * Creates a knowledge base. TEXT and JSON sources accept inline `content`. FILE
   * sources require `filename`, `mimeType`, and base64-encoded `contentBase64`: the
   * file is decoded server-side, stored, and (for PDFs) text-extracted before the
   * response returns. URL sources require `url`, a public page that is read into
   * markdown before the response returns.
   *
   * @example
   * ```ts
   * const knowledgeBase = await client.knowledgeBase.create({
   *   name: 'x',
   *   sourceType: 'TEXT',
   * });
   * ```
   */
  create(body: KnowledgeBaseCreateParams, options?: RequestOptions): APIPromise<KnowledgeBaseCreateResponse> {
    return this._client.post('/v1/knowledge-base', { body, ...options });
  }

  /**
   * Changes the name, the description, or the content of a knowledge base. Content
   * can be replaced for TEXT, JSON and URL knowledge bases, not FILE ones. Agents
   * keep reading the copy they were published with until they are published again;
   * metrics read the new content at once.
   *
   * @example
   * ```ts
   * const knowledgeBase =
   *   await client.knowledgeBase.update('id');
   * ```
   */
  update(
    id: string,
    body: KnowledgeBaseUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<KnowledgeBaseUpdateResponse> {
    return this._client.put(path`/v1/knowledge-base/${id}`, { body, ...options });
  }

  /**
   * Returns a cursor-paginated list of knowledge bases for the authenticated
   * project. Soft-deleted knowledge bases are excluded.
   *
   * @example
   * ```ts
   * const knowledgeBases = await client.knowledgeBase.list();
   * ```
   */
  list(
    query: KnowledgeBaseListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<KnowledgeBaseListResponse> {
    return this._client.get('/v1/knowledge-base', { query, ...options });
  }

  /**
   * Deletes a knowledge base. Metrics stop receiving it at once. Published agents
   * keep the copy they were published with; publishing an agent that still uses it
   * fails until it is removed from that agent.
   *
   * @example
   * ```ts
   * const knowledgeBase =
   *   await client.knowledgeBase.delete('id');
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<KnowledgeBaseDeleteResponse> {
    return this._client.delete(path`/v1/knowledge-base/${id}`, options);
  }

  /**
   * Returns metadata for a single knowledge base. Does not include content — content
   * is read by metrics at evaluation time and is not exposed over the public API.
   *
   * @example
   * ```ts
   * const response = await client.knowledgeBase.getByID('id');
   * ```
   */
  getByID(id: string, options?: RequestOptions): APIPromise<KnowledgeBaseGetByIDResponse> {
    return this._client.get(path`/v1/knowledge-base/${id}`, options);
  }
}

export interface KnowledgeBaseCreateResponse {
  /**
   * A customer-uploaded reference document. Agents answer from it, and metrics use
   * it as ground truth at evaluation time.
   */
  data: KnowledgeBaseCreateResponse.Data;
}

export namespace KnowledgeBaseCreateResponse {
  /**
   * A customer-uploaded reference document. Agents answer from it, and metrics use
   * it as ground truth at evaluation time.
   */
  export interface Data {
    /**
     * Unique identifier of the knowledge base.
     */
    id: string;

    /**
     * Size of the content the model will read at evaluation time. For FILE this is the
     * EXTRACTED text size, not the original PDF size.
     */
    byteSize: number;

    /**
     * SHA-256 of the content. Stable across whitespace-equivalent edits for JSON
     * (pretty-printed before hashing). Use it to detect change without diffing the
     * content.
     */
    contentHash: string | null;

    /**
     * Creation timestamp in ISO 8601 format.
     */
    createdAt: string;

    /**
     * Optional customer-supplied description.
     */
    description: string | null;

    /**
     * When `status` is FAILED, the reason. Null otherwise.
     */
    errorMessage: string | null;

    /**
     * Writing the search index of the current content failed. Saving or uploading the
     * content again retries it.
     */
    indexFailed: boolean;

    /**
     * Whether the current content can be searched. Agents search every knowledge base
     * they use, so publishing an agent with it waits until this is true.
     */
    indexed: boolean;

    /**
     * For FILE source: the mime type of the uploaded file. Null for TEXT/JSON/URL.
     */
    mimeType: string | null;

    /**
     * Customer-supplied name. Unique within the project.
     */
    name: string;

    /**
     * For FILE source: the customer-supplied filename. Null for TEXT/JSON/URL.
     */
    originalFilename: string | null;

    /**
     * How the knowledge base content was provided. TEXT/JSON are stored as-is; FILE
     * was uploaded and its text content extracted (PDF → text); URL was scraped from a
     * webpage into markdown.
     */
    sourceType: 'TEXT' | 'FILE' | 'JSON' | 'URL';

    /**
     * For URL source: the page that was scraped into markdown. Null for
     * TEXT/JSON/FILE.
     */
    sourceUrl: string | null;

    /**
     * Lifecycle of the knowledge base. READY means the content is available to
     * metrics. PROCESSING is set during PDF text extraction. FAILED means extraction
     * errored — see `errorMessage`.
     */
    status: 'READY' | 'PROCESSING' | 'PENDING_UPLOAD' | 'FAILED';

    /**
     * Last update timestamp in ISO 8601 format.
     */
    updatedAt: string;
  }
}

export interface KnowledgeBaseUpdateResponse {
  /**
   * A customer-uploaded reference document. Agents answer from it, and metrics use
   * it as ground truth at evaluation time.
   */
  data: KnowledgeBaseUpdateResponse.Data;
}

export namespace KnowledgeBaseUpdateResponse {
  /**
   * A customer-uploaded reference document. Agents answer from it, and metrics use
   * it as ground truth at evaluation time.
   */
  export interface Data {
    /**
     * Unique identifier of the knowledge base.
     */
    id: string;

    /**
     * Size of the content the model will read at evaluation time. For FILE this is the
     * EXTRACTED text size, not the original PDF size.
     */
    byteSize: number;

    /**
     * SHA-256 of the content. Stable across whitespace-equivalent edits for JSON
     * (pretty-printed before hashing). Use it to detect change without diffing the
     * content.
     */
    contentHash: string | null;

    /**
     * Creation timestamp in ISO 8601 format.
     */
    createdAt: string;

    /**
     * Optional customer-supplied description.
     */
    description: string | null;

    /**
     * When `status` is FAILED, the reason. Null otherwise.
     */
    errorMessage: string | null;

    /**
     * Writing the search index of the current content failed. Saving or uploading the
     * content again retries it.
     */
    indexFailed: boolean;

    /**
     * Whether the current content can be searched. Agents search every knowledge base
     * they use, so publishing an agent with it waits until this is true.
     */
    indexed: boolean;

    /**
     * For FILE source: the mime type of the uploaded file. Null for TEXT/JSON/URL.
     */
    mimeType: string | null;

    /**
     * Customer-supplied name. Unique within the project.
     */
    name: string;

    /**
     * For FILE source: the customer-supplied filename. Null for TEXT/JSON/URL.
     */
    originalFilename: string | null;

    /**
     * How the knowledge base content was provided. TEXT/JSON are stored as-is; FILE
     * was uploaded and its text content extracted (PDF → text); URL was scraped from a
     * webpage into markdown.
     */
    sourceType: 'TEXT' | 'FILE' | 'JSON' | 'URL';

    /**
     * For URL source: the page that was scraped into markdown. Null for
     * TEXT/JSON/FILE.
     */
    sourceUrl: string | null;

    /**
     * Lifecycle of the knowledge base. READY means the content is available to
     * metrics. PROCESSING is set during PDF text extraction. FAILED means extraction
     * errored — see `errorMessage`.
     */
    status: 'READY' | 'PROCESSING' | 'PENDING_UPLOAD' | 'FAILED';

    /**
     * Last update timestamp in ISO 8601 format.
     */
    updatedAt: string;
  }
}

export interface KnowledgeBaseListResponse {
  data: Array<KnowledgeBaseListResponse.Data>;

  pagination: KnowledgeBaseListResponse.Pagination;
}

export namespace KnowledgeBaseListResponse {
  /**
   * A customer-uploaded reference document. Agents answer from it, and metrics use
   * it as ground truth at evaluation time.
   */
  export interface Data {
    /**
     * Unique identifier of the knowledge base.
     */
    id: string;

    /**
     * Size of the content the model will read at evaluation time. For FILE this is the
     * EXTRACTED text size, not the original PDF size.
     */
    byteSize: number;

    /**
     * SHA-256 of the content. Stable across whitespace-equivalent edits for JSON
     * (pretty-printed before hashing). Use it to detect change without diffing the
     * content.
     */
    contentHash: string | null;

    /**
     * Creation timestamp in ISO 8601 format.
     */
    createdAt: string;

    /**
     * Optional customer-supplied description.
     */
    description: string | null;

    /**
     * When `status` is FAILED, the reason. Null otherwise.
     */
    errorMessage: string | null;

    /**
     * Writing the search index of the current content failed. Saving or uploading the
     * content again retries it.
     */
    indexFailed: boolean;

    /**
     * Whether the current content can be searched. Agents search every knowledge base
     * they use, so publishing an agent with it waits until this is true.
     */
    indexed: boolean;

    /**
     * For FILE source: the mime type of the uploaded file. Null for TEXT/JSON/URL.
     */
    mimeType: string | null;

    /**
     * Customer-supplied name. Unique within the project.
     */
    name: string;

    /**
     * For FILE source: the customer-supplied filename. Null for TEXT/JSON/URL.
     */
    originalFilename: string | null;

    /**
     * How the knowledge base content was provided. TEXT/JSON are stored as-is; FILE
     * was uploaded and its text content extracted (PDF → text); URL was scraped from a
     * webpage into markdown.
     */
    sourceType: 'TEXT' | 'FILE' | 'JSON' | 'URL';

    /**
     * For URL source: the page that was scraped into markdown. Null for
     * TEXT/JSON/FILE.
     */
    sourceUrl: string | null;

    /**
     * Lifecycle of the knowledge base. READY means the content is available to
     * metrics. PROCESSING is set during PDF text extraction. FAILED means extraction
     * errored — see `errorMessage`.
     */
    status: 'READY' | 'PROCESSING' | 'PENDING_UPLOAD' | 'FAILED';

    /**
     * Last update timestamp in ISO 8601 format.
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

export interface KnowledgeBaseDeleteResponse {
  data: KnowledgeBaseDeleteResponse.Data;
}

export namespace KnowledgeBaseDeleteResponse {
  export interface Data {
    /**
     * The deleted knowledge base.
     */
    id: string;

    deleted: true;
  }
}

export interface KnowledgeBaseGetByIDResponse {
  /**
   * A customer-uploaded reference document. Agents answer from it, and metrics use
   * it as ground truth at evaluation time.
   */
  data: KnowledgeBaseGetByIDResponse.Data;
}

export namespace KnowledgeBaseGetByIDResponse {
  /**
   * A customer-uploaded reference document. Agents answer from it, and metrics use
   * it as ground truth at evaluation time.
   */
  export interface Data {
    /**
     * Unique identifier of the knowledge base.
     */
    id: string;

    /**
     * Size of the content the model will read at evaluation time. For FILE this is the
     * EXTRACTED text size, not the original PDF size.
     */
    byteSize: number;

    /**
     * SHA-256 of the content. Stable across whitespace-equivalent edits for JSON
     * (pretty-printed before hashing). Use it to detect change without diffing the
     * content.
     */
    contentHash: string | null;

    /**
     * Creation timestamp in ISO 8601 format.
     */
    createdAt: string;

    /**
     * Optional customer-supplied description.
     */
    description: string | null;

    /**
     * When `status` is FAILED, the reason. Null otherwise.
     */
    errorMessage: string | null;

    /**
     * Writing the search index of the current content failed. Saving or uploading the
     * content again retries it.
     */
    indexFailed: boolean;

    /**
     * Whether the current content can be searched. Agents search every knowledge base
     * they use, so publishing an agent with it waits until this is true.
     */
    indexed: boolean;

    /**
     * For FILE source: the mime type of the uploaded file. Null for TEXT/JSON/URL.
     */
    mimeType: string | null;

    /**
     * Customer-supplied name. Unique within the project.
     */
    name: string;

    /**
     * For FILE source: the customer-supplied filename. Null for TEXT/JSON/URL.
     */
    originalFilename: string | null;

    /**
     * How the knowledge base content was provided. TEXT/JSON are stored as-is; FILE
     * was uploaded and its text content extracted (PDF → text); URL was scraped from a
     * webpage into markdown.
     */
    sourceType: 'TEXT' | 'FILE' | 'JSON' | 'URL';

    /**
     * For URL source: the page that was scraped into markdown. Null for
     * TEXT/JSON/FILE.
     */
    sourceUrl: string | null;

    /**
     * Lifecycle of the knowledge base. READY means the content is available to
     * metrics. PROCESSING is set during PDF text extraction. FAILED means extraction
     * errored — see `errorMessage`.
     */
    status: 'READY' | 'PROCESSING' | 'PENDING_UPLOAD' | 'FAILED';

    /**
     * Last update timestamp in ISO 8601 format.
     */
    updatedAt: string;
  }
}

export interface KnowledgeBaseCreateParams {
  /**
   * Customer-facing name. Unique within the project. Required.
   */
  name: string;

  /**
   * How the content is provided: TEXT or JSON inline in `content`, FILE as
   * `contentBase64`, URL as a public page in `url` that is read once into markdown.
   */
  sourceType: 'TEXT' | 'FILE' | 'JSON' | 'URL';

  /**
   * For TEXT: raw markdown/text. For JSON: a JSON string (validated server-side and
   * re-formatted with stable whitespace). Required for TEXT and JSON; omit for FILE.
   */
  content?: string | null;

  /**
   * For FILE: base64-encoded file bytes. Required for FILE. Max 10 MB after
   * decoding. PDFs are text-extracted server-side; image-only PDFs are rejected.
   */
  contentBase64?: string | null;

  /**
   * Optional short blurb shown in pickers.
   */
  description?: string | null;

  /**
   * For FILE: customer-supplied filename (informational only — used for download
   * links).
   */
  filename?: string | null;

  /**
   * For FILE: mime type of the uploaded file. Only `application/pdf`, `text/plain`,
   * and `text/markdown` are accepted.
   */
  mimeType?: 'application/pdf' | 'text/plain' | 'text/markdown' | null;

  /**
   * For URL: the public page to read. Required for URL. It is read once, when the
   * knowledge base is created.
   */
  url?: string | null;
}

export interface KnowledgeBaseUpdateParams {
  /**
   * New content, for TEXT, JSON and URL knowledge bases. A FILE knowledge base
   * cannot be edited: create a new one. Agents keep the copy they were published
   * with until they are published again.
   */
  content?: string;

  /**
   * New description. Null clears it.
   */
  description?: string | null;

  /**
   * New name. Unique within the project.
   */
  name?: string;
}

export interface KnowledgeBaseListParams {
  after?: string;

  limit?: number;

  searchText?: string;

  /**
   * How the knowledge base content was provided. TEXT/JSON are stored as-is; FILE
   * was uploaded and its text content extracted (PDF → text); URL was scraped from a
   * webpage into markdown.
   */
  sourceType?: 'TEXT' | 'FILE' | 'JSON' | 'URL';
}

export declare namespace KnowledgeBase {
  export {
    type KnowledgeBaseCreateResponse as KnowledgeBaseCreateResponse,
    type KnowledgeBaseUpdateResponse as KnowledgeBaseUpdateResponse,
    type KnowledgeBaseListResponse as KnowledgeBaseListResponse,
    type KnowledgeBaseDeleteResponse as KnowledgeBaseDeleteResponse,
    type KnowledgeBaseGetByIDResponse as KnowledgeBaseGetByIDResponse,
    type KnowledgeBaseCreateParams as KnowledgeBaseCreateParams,
    type KnowledgeBaseUpdateParams as KnowledgeBaseUpdateParams,
    type KnowledgeBaseListParams as KnowledgeBaseListParams,
  };
}
