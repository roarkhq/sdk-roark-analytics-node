// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class ModelMigrationReplaySet extends APIResource {
  /**
   * Makes a set of recorded requests and returns a signed link to send its file to.
   * A migration replays these requests on the models you compare.
   *
   * The file is JSON Lines (one record a line), one JSON document (an array of
   * records, or one record), or a zip of `.json`, `.jsonl` and `.ndjson` files. A
   * record can be:
   *
   * - Roark's own recorded request: an object with `conversationId` (the call or
   *   chat it was made on) and `request` (the body as it was sent to the model
   *   provider, `messages` for Chat Completions or `input` for Responses, with its
   *   `model`). Add `response` (the provider's whole answer, with its usage),
   *   `turn`, `kind`, `promptKey` and `timings` where you have them: a file without
   *   them is used with warnings.
   * - A batch API input line. Its answer is the output line with the same
   *   `custom_id`; in a zip, input and output files pair by name, such as
   *   `input/b1.jsonl` and `output/b1.jsonl`.
   * - A logged request with its answer beside it.
   * - In a zip, a call-trace package: a `manifest.json` naming the documents that
   *   hold the system prompts and tools, with the traces of the calls.
   *
   * The set's `format` and `shapes` say how the file was read. The requests are sent
   * to the models exactly as they are in the file, so it must hold no caller
   * details.
   *
   * Then: send the whole file as the body of one PUT to `upload.url`, with exactly
   * the headers in `upload.headers`, before `upload.expiresAt` (15 minutes). Then
   * call `POST /v1/model-migration/replay-set/{replaySetId}/submit`, and read the
   * set until its status is READY or REFUSED.
   *
   * Needs a credential that acts as a person: a personal API key with write access,
   * made in Settings, or the key an MCP connector received when someone signed it
   * in. Any other project API key is refused with
   * `model_migration_personal_credential_required`, and so is a person who may no
   * longer change agents in the project. A set whose file is not submitted within an
   * hour is removed.
   *
   * @example
   * ```ts
   * const modelMigrationReplaySet =
   *   await client.modelMigrationReplaySet.create({
   *     byteCount: 482113,
   *     name: 'name',
   *   });
   * ```
   */
  create(
    body: ModelMigrationReplaySetCreateParams,
    options?: RequestOptions,
  ): APIPromise<ModelMigrationReplaySetCreateResponse> {
    return this._client.post('/v1/model-migration/replay-set', { body, ...options });
  }

  /**
   * The project's submitted sets of recorded requests, newest first, whatever their
   * status. A READY one can start any number of migrations. Sets whose file was
   * never submitted are left out.
   *
   * @example
   * ```ts
   * const modelMigrationReplaySets =
   *   await client.modelMigrationReplaySet.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<ModelMigrationReplaySetListResponse> {
    return this._client.get('/v1/model-migration/replay-set', options);
  }

  /**
   * One set of recorded requests and what the check of its file found. While its
   * status is CHECKING, ask again: a check can wait its turn behind other files and
   * has no set time.
   *
   * A set always ends READY or REFUSED. READY: start a migration with it, or
   * estimate one first. REFUSED: `refusedReason` and `issues` say why; fix the file,
   * make a new set and upload again. A set whose file was never submitted is removed
   * after an hour and then answers 404.
   *
   * @example
   * ```ts
   * const response =
   *   await client.modelMigrationReplaySet.getByID(
   *     'replaySetId',
   *   );
   * ```
   */
  getByID(replaySetID: string, options?: RequestOptions): APIPromise<ModelMigrationReplaySetGetByIDResponse> {
    return this._client.get(path`/v1/model-migration/replay-set/${replaySetID}`, options);
  }

  /**
   * Says the file has been sent to the upload link and asks for it to be checked,
   * once. The set goes to CHECKING; read it with
   * `GET /v1/model-migration/replay-set/{replaySetId}` until it is READY or REFUSED.
   *
   * @example
   * ```ts
   * const response =
   *   await client.modelMigrationReplaySet.submit(
   *     'replaySetId',
   *   );
   * ```
   */
  submit(replaySetID: string, options?: RequestOptions): APIPromise<ModelMigrationReplaySetSubmitResponse> {
    return this._client.post(path`/v1/model-migration/replay-set/${replaySetID}/submit`, options);
  }
}

export interface ModelMigrationReplaySetCreateResponse {
  /**
   * The new set and where to send its file
   */
  data: ModelMigrationReplaySetCreateResponse.Data;
}

export namespace ModelMigrationReplaySetCreateResponse {
  /**
   * The new set and where to send its file
   */
  export interface Data {
    /**
     * A file of recorded requests and what a check of it found
     */
    replaySet: Data.ReplaySet;

    /**
     * Where and how to send the file: one PUT of the whole file as the body, nothing
     * else. Then submit the set.
     */
    upload: Data.Upload;
  }

  export namespace Data {
    /**
     * A file of recorded requests and what a check of it found
     */
    export interface ReplaySet {
      id: string;

      /**
       * Set while the status is AWAITING_UPLOAD: the set is checked only once
       * `POST /v1/model-migration/replay-set/{replaySetId}/submit` is called, even after
       * its file has arrived. Null for any other status.
       */
      awaitingUpload: ReplaySet.AwaitingUpload | null;

      byteCount: number;

      /**
       * A READY set checked by an earlier version of the check: what it found may differ
       * from what the check finds today. An estimate or a start checks it again from the
       * same file while that file is kept and no migration has used it (it is then
       * CHECKING for a minute or so). Otherwise, upload it again for a current check.
       */
      checkOutOfDate: boolean;

      /**
       * When the check ended (ISO 8601).
       */
      checkedAt: string | null;

      conversationCount: number | null;

      /**
       * When the set was made (ISO 8601).
       */
      createdAt: string;

      /**
       * For a zip: its files by what became of them. READ, NO_REQUESTS, NOT_READ (only
       * .json, .jsonl and .ndjson are read; in a call-trace package, only its manifest,
       * the documents it names and its traces), NOT_JSON, TOO_LARGE, OVER_LIMIT,
       * UNSAFE_NAME, ENCRYPTED, UNSUPPORTED_COMPRESSION, NESTED_ZIP, DAMAGED. Empty for
       * anything else.
       */
      files: Array<ReplaySet.File>;

      /**
       * How the file was written. JSON_LINES: one request a line. JSON: one document, an
       * array of requests or one request. ZIP: a zip of JSON and JSON Lines files. Null
       * until checked.
       */
      format: 'JSON_LINES' | 'JSON' | 'ZIP' | null;

      /**
       * The first 50 reasons records were skipped: the file inside a zip (null
       * otherwise), the line or array item from 1 (0 for the whole file), where in it,
       * and why. A reason never repeats a value from the file.
       */
      issues: Array<ReplaySet.Issue>;

      /**
       * The models the requests were recorded on.
       */
      models: Array<string>;

      name: string;

      /**
       * Per prompt: its requests, the model it is compared with, and the API family it
       * uses.
       */
      prompts: Array<ReplaySet.Prompt>;

      /**
       * Records skipped in all.
       */
      refusedLineCount: number;

      /**
       * NOTHING_USABLE: no record is a request that can be replayed. TOO_MANY_REQUESTS:
       * more requests than one set holds. TOO_MANY_RECORDS: more records than a check
       * reads, counting those that are not requests. EMPTY and INVALID_LINES are given
       * only on sets checked before NOTHING_USABLE.
       */
      refusedReason:
        | 'NO_FILE'
        | 'EMPTY'
        | 'INVALID_LINES'
        | 'TOO_MANY_REQUESTS'
        | 'TOO_MANY_PROMPTS'
        | 'CHECK_FAILED'
        | 'NOTHING_USABLE'
        | 'TOO_MANY_RECORDS'
        | null;

      /**
       * Requests in the file. Null until checked.
       */
      requestCount: number | null;

      /**
       * The shapes the records were written in, each converted to recorded requests:
       * RECORDED_REQUESTS (Roark's own), BATCH_FILES (batch API input lines with their
       * answers from the output lines that share a custom_id), REQUEST_RESPONSE_PAIRS
       * (logged requests with their answers), CALL_TRACE_PACKAGE (call traces whose
       * system prompts and tools are in documents named by a manifest). Empty until
       * checked.
       */
      shapes: Array<'RECORDED_REQUESTS' | 'BATCH_FILES' | 'REQUEST_RESPONSE_PAIRS' | 'CALL_TRACE_PACKAGE'>;

      /**
       * Records that were not read as requests, by reason: NOT_UTF_8, TOO_LONG,
       * NOT_JSON, NOT_A_REQUEST (`issues` says how), DUPLICATE_REQUEST_ID, WARM_UP (made
       * only to warm the provider's cache), INPUT_NOT_RECORDED (the export has the
       * answer but not what was sent), PROMPT_NOT_IN_PACKAGE (a call trace names a
       * system prompt its package does not document). A record is a line, an item of a
       * JSON array, or a request of a call trace. Skipped records never refuse a set by
       * themselves.
       */
      skipped: Array<ReplaySet.Skipped>;

      /**
       * AWAITING_UPLOAD: waiting for the file and the submit; `awaitingUpload` says
       * which. CHECKING: being read, which can wait its turn; ask again. READY: it can
       * be used. REFUSED: it cannot; make a new set and upload again.
       */
      status: 'AWAITING_UPLOAD' | 'CHECKING' | 'READY' | 'REFUSED';

      /**
       * When the file was submitted (ISO 8601).
       */
      submittedAt: string | null;

      /**
       * Whether the rebuilt requests have the tokens their answers report. Null for a
       * set that is not READY.
       */
      tokenCheck: ReplaySet.TokenCheck | null;

      /**
       * Accepted requests that cannot be replayed, by reason.
       */
      unusable: Array<ReplaySet.Unusable>;

      /**
       * Requests that can be replayed and compared. Null until checked.
       */
      usableRequestCount: number | null;

      /**
       * What the file does not cover well. A warning never refuses a set.
       */
      warnings: Array<ReplaySet.Warning>;
    }

    export namespace ReplaySet {
      /**
       * Set while the status is AWAITING_UPLOAD: the set is checked only once
       * `POST /v1/model-migration/replay-set/{replaySetId}/submit` is called, even after
       * its file has arrived. Null for any other status.
       */
      export interface AwaitingUpload {
        /**
         * Whether a file of the declared size has reached the upload link. Null in a list,
         * which does not look, and when storage could not be checked.
         */
        fileReceived: boolean | null;

        /**
         * What the set still needs, in words, to show as it is.
         */
        nextStep: string;
      }

      export interface File {
        fileCount: number;

        outcome:
          | 'READ'
          | 'NO_REQUESTS'
          | 'NOT_READ'
          | 'NOT_JSON'
          | 'TOO_LARGE'
          | 'OVER_LIMIT'
          | 'UNSAFE_NAME'
          | 'ENCRYPTED'
          | 'UNSUPPORTED_COMPRESSION'
          | 'NESTED_ZIP'
          | 'DAMAGED';
      }

      export interface Issue {
        file: string | null;

        line: number;

        path: string;

        reason: string;
      }

      export interface Prompt {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES' | null;

        baselineModel: string | null;

        baselineRecordedName: string | null;

        conversationCount: number;

        documented: boolean;

        key: string;

        kind: 'AGENT_TURN' | 'ROUTER' | 'GUARD' | 'SIGNAL' | 'OTHER' | 'FILLER' | null;

        models: Array<string>;

        name: string;

        recordedModels: Array<Prompt.RecordedModel>;

        requestCount: number;

        tokenCheck: Prompt.TokenCheck | null;

        usableRequestCount: number;
      }

      export namespace Prompt {
        export interface RecordedModel {
          model: string;

          recordedName: string;

          requestCount: number;

          usableRequestCount: number;
        }

        export interface TokenCheck {
          checkedRequestCount: number;

          differingRequestCount: number;

          uncheckedRequestCount: number;
        }
      }

      export interface Skipped {
        reason:
          | 'NOT_UTF_8'
          | 'TOO_LONG'
          | 'NOT_JSON'
          | 'NOT_A_REQUEST'
          | 'DUPLICATE_REQUEST_ID'
          | 'WARM_UP'
          | 'INPUT_NOT_RECORDED'
          | 'PROMPT_NOT_IN_PACKAGE';

        recordCount: number;
      }

      /**
       * Whether the rebuilt requests have the tokens their answers report. Null for a
       * set that is not READY.
       */
      export interface TokenCheck {
        checkedRequestCount: number;

        differingLines: Array<number>;

        differingRequestCount: number;

        unchecked: Array<TokenCheck.Unchecked>;
      }

      export namespace TokenCheck {
        export interface Unchecked {
          reason: 'NO_USAGE' | 'MODEL_NOT_KNOWN' | 'NOT_TEXT' | 'TOO_LONG' | 'TOO_FEW' | 'OUT_OF_TIME';

          requestCount: number;
        }
      }

      export interface Unusable {
        reason:
          | 'NO_INPUT'
          | 'CANCELLED'
          | 'NO_RESPONSE'
          | 'PREVIOUS_RESPONSE'
          | 'PROVIDER_SIDE_REFERENCE'
          | 'BUILT_IN_TOOL'
          | 'SEVERAL_ANSWERS';

        requestCount: number;
      }

      export interface Warning {
        detail: string;

        kind:
          | 'FEW_REQUESTS'
          | 'MIXED_MODELS'
          | 'GROUPED_BY_PROMPT_TEXT'
          | 'KIND_NOT_STATED'
          | 'ROUTER_ANSWERS_NOT_GIVEN'
          | 'NO_TURNS'
          | 'NO_USAGE'
          | 'NO_TIMINGS'
          | 'TOKEN_COUNT_DIFFERS'
          | 'FINE_TUNED_MODEL'
          | 'RECORDED_REASONING_LEFT_OUT';

        promptKey: string | null;

        requestCount: number;
      }
    }

    /**
     * Where and how to send the file: one PUT of the whole file as the body, nothing
     * else. Then submit the set.
     */
    export interface Upload {
      /**
       * When the link stops working, 15 minutes after it was made (ISO 8601).
       */
      expiresAt: string;

      /**
       * Send exactly these headers, whatever the file is: JSON Lines, a JSON document,
       * or a zip of them. Any other size or type is refused by the link.
       */
      headers: Upload.Headers;

      method: 'PUT';

      /**
       * The signed link to send the file to.
       */
      url: string;
    }

    export namespace Upload {
      /**
       * Send exactly these headers, whatever the file is: JSON Lines, a JSON document,
       * or a zip of them. Any other size or type is refused by the link.
       */
      export interface Headers {
        /**
         * The `byteCount` the set was made with.
         */
        'Content-Length': string;

        'Content-Type': 'application/x-ndjson';
      }
    }
  }
}

export interface ModelMigrationReplaySetListResponse {
  data: Array<ModelMigrationReplaySetListResponse.Data>;
}

export namespace ModelMigrationReplaySetListResponse {
  /**
   * A file of recorded requests and what a check of it found
   */
  export interface Data {
    id: string;

    /**
     * Set while the status is AWAITING_UPLOAD: the set is checked only once
     * `POST /v1/model-migration/replay-set/{replaySetId}/submit` is called, even after
     * its file has arrived. Null for any other status.
     */
    awaitingUpload: Data.AwaitingUpload | null;

    byteCount: number;

    /**
     * A READY set checked by an earlier version of the check: what it found may differ
     * from what the check finds today. An estimate or a start checks it again from the
     * same file while that file is kept and no migration has used it (it is then
     * CHECKING for a minute or so). Otherwise, upload it again for a current check.
     */
    checkOutOfDate: boolean;

    /**
     * When the check ended (ISO 8601).
     */
    checkedAt: string | null;

    conversationCount: number | null;

    /**
     * When the set was made (ISO 8601).
     */
    createdAt: string;

    /**
     * For a zip: its files by what became of them. READ, NO_REQUESTS, NOT_READ (only
     * .json, .jsonl and .ndjson are read; in a call-trace package, only its manifest,
     * the documents it names and its traces), NOT_JSON, TOO_LARGE, OVER_LIMIT,
     * UNSAFE_NAME, ENCRYPTED, UNSUPPORTED_COMPRESSION, NESTED_ZIP, DAMAGED. Empty for
     * anything else.
     */
    files: Array<Data.File>;

    /**
     * How the file was written. JSON_LINES: one request a line. JSON: one document, an
     * array of requests or one request. ZIP: a zip of JSON and JSON Lines files. Null
     * until checked.
     */
    format: 'JSON_LINES' | 'JSON' | 'ZIP' | null;

    /**
     * The first 50 reasons records were skipped: the file inside a zip (null
     * otherwise), the line or array item from 1 (0 for the whole file), where in it,
     * and why. A reason never repeats a value from the file.
     */
    issues: Array<Data.Issue>;

    /**
     * The models the requests were recorded on.
     */
    models: Array<string>;

    name: string;

    /**
     * Per prompt: its requests, the model it is compared with, and the API family it
     * uses.
     */
    prompts: Array<Data.Prompt>;

    /**
     * Records skipped in all.
     */
    refusedLineCount: number;

    /**
     * NOTHING_USABLE: no record is a request that can be replayed. TOO_MANY_REQUESTS:
     * more requests than one set holds. TOO_MANY_RECORDS: more records than a check
     * reads, counting those that are not requests. EMPTY and INVALID_LINES are given
     * only on sets checked before NOTHING_USABLE.
     */
    refusedReason:
      | 'NO_FILE'
      | 'EMPTY'
      | 'INVALID_LINES'
      | 'TOO_MANY_REQUESTS'
      | 'TOO_MANY_PROMPTS'
      | 'CHECK_FAILED'
      | 'NOTHING_USABLE'
      | 'TOO_MANY_RECORDS'
      | null;

    /**
     * Requests in the file. Null until checked.
     */
    requestCount: number | null;

    /**
     * The shapes the records were written in, each converted to recorded requests:
     * RECORDED_REQUESTS (Roark's own), BATCH_FILES (batch API input lines with their
     * answers from the output lines that share a custom_id), REQUEST_RESPONSE_PAIRS
     * (logged requests with their answers), CALL_TRACE_PACKAGE (call traces whose
     * system prompts and tools are in documents named by a manifest). Empty until
     * checked.
     */
    shapes: Array<'RECORDED_REQUESTS' | 'BATCH_FILES' | 'REQUEST_RESPONSE_PAIRS' | 'CALL_TRACE_PACKAGE'>;

    /**
     * Records that were not read as requests, by reason: NOT_UTF_8, TOO_LONG,
     * NOT_JSON, NOT_A_REQUEST (`issues` says how), DUPLICATE_REQUEST_ID, WARM_UP (made
     * only to warm the provider's cache), INPUT_NOT_RECORDED (the export has the
     * answer but not what was sent), PROMPT_NOT_IN_PACKAGE (a call trace names a
     * system prompt its package does not document). A record is a line, an item of a
     * JSON array, or a request of a call trace. Skipped records never refuse a set by
     * themselves.
     */
    skipped: Array<Data.Skipped>;

    /**
     * AWAITING_UPLOAD: waiting for the file and the submit; `awaitingUpload` says
     * which. CHECKING: being read, which can wait its turn; ask again. READY: it can
     * be used. REFUSED: it cannot; make a new set and upload again.
     */
    status: 'AWAITING_UPLOAD' | 'CHECKING' | 'READY' | 'REFUSED';

    /**
     * When the file was submitted (ISO 8601).
     */
    submittedAt: string | null;

    /**
     * Whether the rebuilt requests have the tokens their answers report. Null for a
     * set that is not READY.
     */
    tokenCheck: Data.TokenCheck | null;

    /**
     * Accepted requests that cannot be replayed, by reason.
     */
    unusable: Array<Data.Unusable>;

    /**
     * Requests that can be replayed and compared. Null until checked.
     */
    usableRequestCount: number | null;

    /**
     * What the file does not cover well. A warning never refuses a set.
     */
    warnings: Array<Data.Warning>;
  }

  export namespace Data {
    /**
     * Set while the status is AWAITING_UPLOAD: the set is checked only once
     * `POST /v1/model-migration/replay-set/{replaySetId}/submit` is called, even after
     * its file has arrived. Null for any other status.
     */
    export interface AwaitingUpload {
      /**
       * Whether a file of the declared size has reached the upload link. Null in a list,
       * which does not look, and when storage could not be checked.
       */
      fileReceived: boolean | null;

      /**
       * What the set still needs, in words, to show as it is.
       */
      nextStep: string;
    }

    export interface File {
      fileCount: number;

      outcome:
        | 'READ'
        | 'NO_REQUESTS'
        | 'NOT_READ'
        | 'NOT_JSON'
        | 'TOO_LARGE'
        | 'OVER_LIMIT'
        | 'UNSAFE_NAME'
        | 'ENCRYPTED'
        | 'UNSUPPORTED_COMPRESSION'
        | 'NESTED_ZIP'
        | 'DAMAGED';
    }

    export interface Issue {
      file: string | null;

      line: number;

      path: string;

      reason: string;
    }

    export interface Prompt {
      apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES' | null;

      baselineModel: string | null;

      baselineRecordedName: string | null;

      conversationCount: number;

      documented: boolean;

      key: string;

      kind: 'AGENT_TURN' | 'ROUTER' | 'GUARD' | 'SIGNAL' | 'OTHER' | 'FILLER' | null;

      models: Array<string>;

      name: string;

      recordedModels: Array<Prompt.RecordedModel>;

      requestCount: number;

      tokenCheck: Prompt.TokenCheck | null;

      usableRequestCount: number;
    }

    export namespace Prompt {
      export interface RecordedModel {
        model: string;

        recordedName: string;

        requestCount: number;

        usableRequestCount: number;
      }

      export interface TokenCheck {
        checkedRequestCount: number;

        differingRequestCount: number;

        uncheckedRequestCount: number;
      }
    }

    export interface Skipped {
      reason:
        | 'NOT_UTF_8'
        | 'TOO_LONG'
        | 'NOT_JSON'
        | 'NOT_A_REQUEST'
        | 'DUPLICATE_REQUEST_ID'
        | 'WARM_UP'
        | 'INPUT_NOT_RECORDED'
        | 'PROMPT_NOT_IN_PACKAGE';

      recordCount: number;
    }

    /**
     * Whether the rebuilt requests have the tokens their answers report. Null for a
     * set that is not READY.
     */
    export interface TokenCheck {
      checkedRequestCount: number;

      differingLines: Array<number>;

      differingRequestCount: number;

      unchecked: Array<TokenCheck.Unchecked>;
    }

    export namespace TokenCheck {
      export interface Unchecked {
        reason: 'NO_USAGE' | 'MODEL_NOT_KNOWN' | 'NOT_TEXT' | 'TOO_LONG' | 'TOO_FEW' | 'OUT_OF_TIME';

        requestCount: number;
      }
    }

    export interface Unusable {
      reason:
        | 'NO_INPUT'
        | 'CANCELLED'
        | 'NO_RESPONSE'
        | 'PREVIOUS_RESPONSE'
        | 'PROVIDER_SIDE_REFERENCE'
        | 'BUILT_IN_TOOL'
        | 'SEVERAL_ANSWERS';

      requestCount: number;
    }

    export interface Warning {
      detail: string;

      kind:
        | 'FEW_REQUESTS'
        | 'MIXED_MODELS'
        | 'GROUPED_BY_PROMPT_TEXT'
        | 'KIND_NOT_STATED'
        | 'ROUTER_ANSWERS_NOT_GIVEN'
        | 'NO_TURNS'
        | 'NO_USAGE'
        | 'NO_TIMINGS'
        | 'TOKEN_COUNT_DIFFERS'
        | 'FINE_TUNED_MODEL'
        | 'RECORDED_REASONING_LEFT_OUT';

      promptKey: string | null;

      requestCount: number;
    }
  }
}

export interface ModelMigrationReplaySetGetByIDResponse {
  /**
   * A file of recorded requests and what a check of it found
   */
  data: ModelMigrationReplaySetGetByIDResponse.Data;
}

export namespace ModelMigrationReplaySetGetByIDResponse {
  /**
   * A file of recorded requests and what a check of it found
   */
  export interface Data {
    id: string;

    /**
     * Set while the status is AWAITING_UPLOAD: the set is checked only once
     * `POST /v1/model-migration/replay-set/{replaySetId}/submit` is called, even after
     * its file has arrived. Null for any other status.
     */
    awaitingUpload: Data.AwaitingUpload | null;

    byteCount: number;

    /**
     * A READY set checked by an earlier version of the check: what it found may differ
     * from what the check finds today. An estimate or a start checks it again from the
     * same file while that file is kept and no migration has used it (it is then
     * CHECKING for a minute or so). Otherwise, upload it again for a current check.
     */
    checkOutOfDate: boolean;

    /**
     * When the check ended (ISO 8601).
     */
    checkedAt: string | null;

    conversationCount: number | null;

    /**
     * When the set was made (ISO 8601).
     */
    createdAt: string;

    /**
     * For a zip: its files by what became of them. READ, NO_REQUESTS, NOT_READ (only
     * .json, .jsonl and .ndjson are read; in a call-trace package, only its manifest,
     * the documents it names and its traces), NOT_JSON, TOO_LARGE, OVER_LIMIT,
     * UNSAFE_NAME, ENCRYPTED, UNSUPPORTED_COMPRESSION, NESTED_ZIP, DAMAGED. Empty for
     * anything else.
     */
    files: Array<Data.File>;

    /**
     * How the file was written. JSON_LINES: one request a line. JSON: one document, an
     * array of requests or one request. ZIP: a zip of JSON and JSON Lines files. Null
     * until checked.
     */
    format: 'JSON_LINES' | 'JSON' | 'ZIP' | null;

    /**
     * The first 50 reasons records were skipped: the file inside a zip (null
     * otherwise), the line or array item from 1 (0 for the whole file), where in it,
     * and why. A reason never repeats a value from the file.
     */
    issues: Array<Data.Issue>;

    /**
     * The models the requests were recorded on.
     */
    models: Array<string>;

    name: string;

    /**
     * Per prompt: its requests, the model it is compared with, and the API family it
     * uses.
     */
    prompts: Array<Data.Prompt>;

    /**
     * Records skipped in all.
     */
    refusedLineCount: number;

    /**
     * NOTHING_USABLE: no record is a request that can be replayed. TOO_MANY_REQUESTS:
     * more requests than one set holds. TOO_MANY_RECORDS: more records than a check
     * reads, counting those that are not requests. EMPTY and INVALID_LINES are given
     * only on sets checked before NOTHING_USABLE.
     */
    refusedReason:
      | 'NO_FILE'
      | 'EMPTY'
      | 'INVALID_LINES'
      | 'TOO_MANY_REQUESTS'
      | 'TOO_MANY_PROMPTS'
      | 'CHECK_FAILED'
      | 'NOTHING_USABLE'
      | 'TOO_MANY_RECORDS'
      | null;

    /**
     * Requests in the file. Null until checked.
     */
    requestCount: number | null;

    /**
     * The shapes the records were written in, each converted to recorded requests:
     * RECORDED_REQUESTS (Roark's own), BATCH_FILES (batch API input lines with their
     * answers from the output lines that share a custom_id), REQUEST_RESPONSE_PAIRS
     * (logged requests with their answers), CALL_TRACE_PACKAGE (call traces whose
     * system prompts and tools are in documents named by a manifest). Empty until
     * checked.
     */
    shapes: Array<'RECORDED_REQUESTS' | 'BATCH_FILES' | 'REQUEST_RESPONSE_PAIRS' | 'CALL_TRACE_PACKAGE'>;

    /**
     * Records that were not read as requests, by reason: NOT_UTF_8, TOO_LONG,
     * NOT_JSON, NOT_A_REQUEST (`issues` says how), DUPLICATE_REQUEST_ID, WARM_UP (made
     * only to warm the provider's cache), INPUT_NOT_RECORDED (the export has the
     * answer but not what was sent), PROMPT_NOT_IN_PACKAGE (a call trace names a
     * system prompt its package does not document). A record is a line, an item of a
     * JSON array, or a request of a call trace. Skipped records never refuse a set by
     * themselves.
     */
    skipped: Array<Data.Skipped>;

    /**
     * AWAITING_UPLOAD: waiting for the file and the submit; `awaitingUpload` says
     * which. CHECKING: being read, which can wait its turn; ask again. READY: it can
     * be used. REFUSED: it cannot; make a new set and upload again.
     */
    status: 'AWAITING_UPLOAD' | 'CHECKING' | 'READY' | 'REFUSED';

    /**
     * When the file was submitted (ISO 8601).
     */
    submittedAt: string | null;

    /**
     * Whether the rebuilt requests have the tokens their answers report. Null for a
     * set that is not READY.
     */
    tokenCheck: Data.TokenCheck | null;

    /**
     * Accepted requests that cannot be replayed, by reason.
     */
    unusable: Array<Data.Unusable>;

    /**
     * Requests that can be replayed and compared. Null until checked.
     */
    usableRequestCount: number | null;

    /**
     * What the file does not cover well. A warning never refuses a set.
     */
    warnings: Array<Data.Warning>;
  }

  export namespace Data {
    /**
     * Set while the status is AWAITING_UPLOAD: the set is checked only once
     * `POST /v1/model-migration/replay-set/{replaySetId}/submit` is called, even after
     * its file has arrived. Null for any other status.
     */
    export interface AwaitingUpload {
      /**
       * Whether a file of the declared size has reached the upload link. Null in a list,
       * which does not look, and when storage could not be checked.
       */
      fileReceived: boolean | null;

      /**
       * What the set still needs, in words, to show as it is.
       */
      nextStep: string;
    }

    export interface File {
      fileCount: number;

      outcome:
        | 'READ'
        | 'NO_REQUESTS'
        | 'NOT_READ'
        | 'NOT_JSON'
        | 'TOO_LARGE'
        | 'OVER_LIMIT'
        | 'UNSAFE_NAME'
        | 'ENCRYPTED'
        | 'UNSUPPORTED_COMPRESSION'
        | 'NESTED_ZIP'
        | 'DAMAGED';
    }

    export interface Issue {
      file: string | null;

      line: number;

      path: string;

      reason: string;
    }

    export interface Prompt {
      apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES' | null;

      baselineModel: string | null;

      baselineRecordedName: string | null;

      conversationCount: number;

      documented: boolean;

      key: string;

      kind: 'AGENT_TURN' | 'ROUTER' | 'GUARD' | 'SIGNAL' | 'OTHER' | 'FILLER' | null;

      models: Array<string>;

      name: string;

      recordedModels: Array<Prompt.RecordedModel>;

      requestCount: number;

      tokenCheck: Prompt.TokenCheck | null;

      usableRequestCount: number;
    }

    export namespace Prompt {
      export interface RecordedModel {
        model: string;

        recordedName: string;

        requestCount: number;

        usableRequestCount: number;
      }

      export interface TokenCheck {
        checkedRequestCount: number;

        differingRequestCount: number;

        uncheckedRequestCount: number;
      }
    }

    export interface Skipped {
      reason:
        | 'NOT_UTF_8'
        | 'TOO_LONG'
        | 'NOT_JSON'
        | 'NOT_A_REQUEST'
        | 'DUPLICATE_REQUEST_ID'
        | 'WARM_UP'
        | 'INPUT_NOT_RECORDED'
        | 'PROMPT_NOT_IN_PACKAGE';

      recordCount: number;
    }

    /**
     * Whether the rebuilt requests have the tokens their answers report. Null for a
     * set that is not READY.
     */
    export interface TokenCheck {
      checkedRequestCount: number;

      differingLines: Array<number>;

      differingRequestCount: number;

      unchecked: Array<TokenCheck.Unchecked>;
    }

    export namespace TokenCheck {
      export interface Unchecked {
        reason: 'NO_USAGE' | 'MODEL_NOT_KNOWN' | 'NOT_TEXT' | 'TOO_LONG' | 'TOO_FEW' | 'OUT_OF_TIME';

        requestCount: number;
      }
    }

    export interface Unusable {
      reason:
        | 'NO_INPUT'
        | 'CANCELLED'
        | 'NO_RESPONSE'
        | 'PREVIOUS_RESPONSE'
        | 'PROVIDER_SIDE_REFERENCE'
        | 'BUILT_IN_TOOL'
        | 'SEVERAL_ANSWERS';

      requestCount: number;
    }

    export interface Warning {
      detail: string;

      kind:
        | 'FEW_REQUESTS'
        | 'MIXED_MODELS'
        | 'GROUPED_BY_PROMPT_TEXT'
        | 'KIND_NOT_STATED'
        | 'ROUTER_ANSWERS_NOT_GIVEN'
        | 'NO_TURNS'
        | 'NO_USAGE'
        | 'NO_TIMINGS'
        | 'TOKEN_COUNT_DIFFERS'
        | 'FINE_TUNED_MODEL'
        | 'RECORDED_REASONING_LEFT_OUT';

      promptKey: string | null;

      requestCount: number;
    }
  }
}

export interface ModelMigrationReplaySetSubmitResponse {
  /**
   * A file of recorded requests and what a check of it found
   */
  data: ModelMigrationReplaySetSubmitResponse.Data;
}

export namespace ModelMigrationReplaySetSubmitResponse {
  /**
   * A file of recorded requests and what a check of it found
   */
  export interface Data {
    id: string;

    /**
     * Set while the status is AWAITING_UPLOAD: the set is checked only once
     * `POST /v1/model-migration/replay-set/{replaySetId}/submit` is called, even after
     * its file has arrived. Null for any other status.
     */
    awaitingUpload: Data.AwaitingUpload | null;

    byteCount: number;

    /**
     * A READY set checked by an earlier version of the check: what it found may differ
     * from what the check finds today. An estimate or a start checks it again from the
     * same file while that file is kept and no migration has used it (it is then
     * CHECKING for a minute or so). Otherwise, upload it again for a current check.
     */
    checkOutOfDate: boolean;

    /**
     * When the check ended (ISO 8601).
     */
    checkedAt: string | null;

    conversationCount: number | null;

    /**
     * When the set was made (ISO 8601).
     */
    createdAt: string;

    /**
     * For a zip: its files by what became of them. READ, NO_REQUESTS, NOT_READ (only
     * .json, .jsonl and .ndjson are read; in a call-trace package, only its manifest,
     * the documents it names and its traces), NOT_JSON, TOO_LARGE, OVER_LIMIT,
     * UNSAFE_NAME, ENCRYPTED, UNSUPPORTED_COMPRESSION, NESTED_ZIP, DAMAGED. Empty for
     * anything else.
     */
    files: Array<Data.File>;

    /**
     * How the file was written. JSON_LINES: one request a line. JSON: one document, an
     * array of requests or one request. ZIP: a zip of JSON and JSON Lines files. Null
     * until checked.
     */
    format: 'JSON_LINES' | 'JSON' | 'ZIP' | null;

    /**
     * The first 50 reasons records were skipped: the file inside a zip (null
     * otherwise), the line or array item from 1 (0 for the whole file), where in it,
     * and why. A reason never repeats a value from the file.
     */
    issues: Array<Data.Issue>;

    /**
     * The models the requests were recorded on.
     */
    models: Array<string>;

    name: string;

    /**
     * Per prompt: its requests, the model it is compared with, and the API family it
     * uses.
     */
    prompts: Array<Data.Prompt>;

    /**
     * Records skipped in all.
     */
    refusedLineCount: number;

    /**
     * NOTHING_USABLE: no record is a request that can be replayed. TOO_MANY_REQUESTS:
     * more requests than one set holds. TOO_MANY_RECORDS: more records than a check
     * reads, counting those that are not requests. EMPTY and INVALID_LINES are given
     * only on sets checked before NOTHING_USABLE.
     */
    refusedReason:
      | 'NO_FILE'
      | 'EMPTY'
      | 'INVALID_LINES'
      | 'TOO_MANY_REQUESTS'
      | 'TOO_MANY_PROMPTS'
      | 'CHECK_FAILED'
      | 'NOTHING_USABLE'
      | 'TOO_MANY_RECORDS'
      | null;

    /**
     * Requests in the file. Null until checked.
     */
    requestCount: number | null;

    /**
     * The shapes the records were written in, each converted to recorded requests:
     * RECORDED_REQUESTS (Roark's own), BATCH_FILES (batch API input lines with their
     * answers from the output lines that share a custom_id), REQUEST_RESPONSE_PAIRS
     * (logged requests with their answers), CALL_TRACE_PACKAGE (call traces whose
     * system prompts and tools are in documents named by a manifest). Empty until
     * checked.
     */
    shapes: Array<'RECORDED_REQUESTS' | 'BATCH_FILES' | 'REQUEST_RESPONSE_PAIRS' | 'CALL_TRACE_PACKAGE'>;

    /**
     * Records that were not read as requests, by reason: NOT_UTF_8, TOO_LONG,
     * NOT_JSON, NOT_A_REQUEST (`issues` says how), DUPLICATE_REQUEST_ID, WARM_UP (made
     * only to warm the provider's cache), INPUT_NOT_RECORDED (the export has the
     * answer but not what was sent), PROMPT_NOT_IN_PACKAGE (a call trace names a
     * system prompt its package does not document). A record is a line, an item of a
     * JSON array, or a request of a call trace. Skipped records never refuse a set by
     * themselves.
     */
    skipped: Array<Data.Skipped>;

    /**
     * AWAITING_UPLOAD: waiting for the file and the submit; `awaitingUpload` says
     * which. CHECKING: being read, which can wait its turn; ask again. READY: it can
     * be used. REFUSED: it cannot; make a new set and upload again.
     */
    status: 'AWAITING_UPLOAD' | 'CHECKING' | 'READY' | 'REFUSED';

    /**
     * When the file was submitted (ISO 8601).
     */
    submittedAt: string | null;

    /**
     * Whether the rebuilt requests have the tokens their answers report. Null for a
     * set that is not READY.
     */
    tokenCheck: Data.TokenCheck | null;

    /**
     * Accepted requests that cannot be replayed, by reason.
     */
    unusable: Array<Data.Unusable>;

    /**
     * Requests that can be replayed and compared. Null until checked.
     */
    usableRequestCount: number | null;

    /**
     * What the file does not cover well. A warning never refuses a set.
     */
    warnings: Array<Data.Warning>;
  }

  export namespace Data {
    /**
     * Set while the status is AWAITING_UPLOAD: the set is checked only once
     * `POST /v1/model-migration/replay-set/{replaySetId}/submit` is called, even after
     * its file has arrived. Null for any other status.
     */
    export interface AwaitingUpload {
      /**
       * Whether a file of the declared size has reached the upload link. Null in a list,
       * which does not look, and when storage could not be checked.
       */
      fileReceived: boolean | null;

      /**
       * What the set still needs, in words, to show as it is.
       */
      nextStep: string;
    }

    export interface File {
      fileCount: number;

      outcome:
        | 'READ'
        | 'NO_REQUESTS'
        | 'NOT_READ'
        | 'NOT_JSON'
        | 'TOO_LARGE'
        | 'OVER_LIMIT'
        | 'UNSAFE_NAME'
        | 'ENCRYPTED'
        | 'UNSUPPORTED_COMPRESSION'
        | 'NESTED_ZIP'
        | 'DAMAGED';
    }

    export interface Issue {
      file: string | null;

      line: number;

      path: string;

      reason: string;
    }

    export interface Prompt {
      apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES' | null;

      baselineModel: string | null;

      baselineRecordedName: string | null;

      conversationCount: number;

      documented: boolean;

      key: string;

      kind: 'AGENT_TURN' | 'ROUTER' | 'GUARD' | 'SIGNAL' | 'OTHER' | 'FILLER' | null;

      models: Array<string>;

      name: string;

      recordedModels: Array<Prompt.RecordedModel>;

      requestCount: number;

      tokenCheck: Prompt.TokenCheck | null;

      usableRequestCount: number;
    }

    export namespace Prompt {
      export interface RecordedModel {
        model: string;

        recordedName: string;

        requestCount: number;

        usableRequestCount: number;
      }

      export interface TokenCheck {
        checkedRequestCount: number;

        differingRequestCount: number;

        uncheckedRequestCount: number;
      }
    }

    export interface Skipped {
      reason:
        | 'NOT_UTF_8'
        | 'TOO_LONG'
        | 'NOT_JSON'
        | 'NOT_A_REQUEST'
        | 'DUPLICATE_REQUEST_ID'
        | 'WARM_UP'
        | 'INPUT_NOT_RECORDED'
        | 'PROMPT_NOT_IN_PACKAGE';

      recordCount: number;
    }

    /**
     * Whether the rebuilt requests have the tokens their answers report. Null for a
     * set that is not READY.
     */
    export interface TokenCheck {
      checkedRequestCount: number;

      differingLines: Array<number>;

      differingRequestCount: number;

      unchecked: Array<TokenCheck.Unchecked>;
    }

    export namespace TokenCheck {
      export interface Unchecked {
        reason: 'NO_USAGE' | 'MODEL_NOT_KNOWN' | 'NOT_TEXT' | 'TOO_LONG' | 'TOO_FEW' | 'OUT_OF_TIME';

        requestCount: number;
      }
    }

    export interface Unusable {
      reason:
        | 'NO_INPUT'
        | 'CANCELLED'
        | 'NO_RESPONSE'
        | 'PREVIOUS_RESPONSE'
        | 'PROVIDER_SIDE_REFERENCE'
        | 'BUILT_IN_TOOL'
        | 'SEVERAL_ANSWERS';

      requestCount: number;
    }

    export interface Warning {
      detail: string;

      kind:
        | 'FEW_REQUESTS'
        | 'MIXED_MODELS'
        | 'GROUPED_BY_PROMPT_TEXT'
        | 'KIND_NOT_STATED'
        | 'ROUTER_ANSWERS_NOT_GIVEN'
        | 'NO_TURNS'
        | 'NO_USAGE'
        | 'NO_TIMINGS'
        | 'TOKEN_COUNT_DIFFERS'
        | 'FINE_TUNED_MODEL'
        | 'RECORDED_REASONING_LEFT_OUT';

      promptKey: string | null;

      requestCount: number;
    }
  }
}

export interface ModelMigrationReplaySetCreateParams {
  /**
   * The size of the file in bytes, at most 250 MB. The upload link takes exactly
   * this many bytes.
   */
  byteCount: number;

  /**
   * What to call the set, such as the file name. Up to 200 characters.
   */
  name: string;
}

export declare namespace ModelMigrationReplaySet {
  export {
    type ModelMigrationReplaySetCreateResponse as ModelMigrationReplaySetCreateResponse,
    type ModelMigrationReplaySetListResponse as ModelMigrationReplaySetListResponse,
    type ModelMigrationReplaySetGetByIDResponse as ModelMigrationReplaySetGetByIDResponse,
    type ModelMigrationReplaySetSubmitResponse as ModelMigrationReplaySetSubmitResponse,
    type ModelMigrationReplaySetCreateParams as ModelMigrationReplaySetCreateParams,
  };
}
