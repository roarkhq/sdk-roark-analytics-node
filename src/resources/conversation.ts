// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Conversation extends APIResource {
  /**
   * Fetches one conversation by its id, whether it is a call or a chat. The same
   * endpoint reads both modalities, and `modality` in the response says which one it
   * is, so you do not need to know it up front. A conversation started with
   * `POST /v1/agent/{agentId}/conversations` reads back from the moment it is
   * created, before it is recorded as a call or chat. For its transcript and
   * metrics, use the call or chat endpoints that match its `modality`.
   *
   * @example
   * ```ts
   * const response = await client.conversation.getByID(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  getByID(conversationID: string, options?: RequestOptions): APIPromise<ConversationGetByIDResponse> {
    return this._client.get(path`/v1/conversation/${conversationID}`, options);
  }
}

export interface ConversationGetByIDResponse {
  data: ConversationGetByIDResponse.Data;
}

export namespace ConversationGetByIDResponse {
  export interface Data {
    /**
     * The conversation id: its call id or chat id. `modality` says which, and where to
     * read its transcript and metrics (`/v1/call/{callId}` or `/v1/chat/{id}`).
     */
    id: string;

    /**
     * The agents that handled it, and what each ran on.
     */
    agents: Array<Data.Agent>;

    createdAt: string;

    /**
     * How long it ran. Null until it ends.
     */
    durationMs: number | null;

    /**
     * When it ended (ISO 8601). Null until it ends.
     */
    endedAt: string | null;

    /**
     * Your own id for it, if one was given.
     */
    externalId: string | null;

    /**
     * `voice` or `chat`. A voice conversation is recorded as a call
     * (`/v1/call/{callId}`), a chat as a chat (`/v1/chat/{id}`).
     */
    modality: 'voice' | 'chat';

    projectId: string;

    /**
     * When it started, or was created while pending (ISO 8601).
     */
    startedAt: string;

    /**
     * `PENDING` until it starts (a call ringing, a chat nobody has joined yet),
     * `IN_PROGRESS`, then `ENDED`.
     */
    status: 'PENDING' | 'IN_PROGRESS' | 'ENDED';

    summary: string | null;

    title: string | null;
  }

  export namespace Data {
    export interface Agent {
      id: string;

      /**
       * For an agent hosted on Roark, the version of it that handled the conversation
       */
      agentVersionId?: string | null;

      /**
       * Present and true when the agent has been deleted since. Its id then no longer
       * reads at `/v1/agent/{agentId}`.
       */
      deleted?: boolean;

      /**
       * The models the agent ran on, in order of first use where that is known, the rest
       * by kind: `LLM`, `STT`, `TTS`, `SPEECH_TO_SPEECH`. Empty when `modelsSource` is
       * null.
       */
      models?: Array<Agent.Model>;

      /**
       * Where `models` comes from. `REPORTED`: the models the conversation ran on.
       * `VERSION`: nothing was reported, so these are the models the agent version is
       * configured with, which a failover or a test of unsaved changes can differ from.
       * Null when neither is known.
       */
      modelsSource?: 'REPORTED' | 'VERSION' | null;

      /**
       * For an agent hosted on Roark, what voice isolation did on the call. The
       * recording keeps the call as it came in either way. Null on a chat, while the
       * call is in progress, and on a call nothing was reported for.
       */
      voiceIsolation?: Agent.VoiceIsolation | null;
    }

    export namespace Agent {
      export interface Model {
        /**
         * What the model does: `LLM` writes the replies, `STT` transcribes the caller,
         * `TTS` speaks, and `SPEECH_TO_SPEECH` does all three.
         */
        kind: 'LLM' | 'STT' | 'TTS' | 'SPEECH_TO_SPEECH';

        /**
         * The model id, as reported
         */
        model: string;

        /**
         * Who serves the model, in upper case with underscores. Always set.
         */
        provider: string;

        /**
         * Present and true when this model is a backup that took over after another of its
         * kind failed
         */
        failover?: boolean;

        /**
         * The voice of a `TTS` or `SPEECH_TO_SPEECH` model
         */
        voiceId?: string;
      }

      /**
       * For an agent hosted on Roark, what voice isolation did on the call. The
       * recording keeps the call as it came in either way. Null on a chat, while the
       * call is in progress, and on a call nothing was reported for.
       */
      export interface VoiceIsolation {
        /**
         * The provider that isolated the voice. Null when none did.
         */
        provider: string | null;

        /**
         * How much speech in the call as it came in had nothing left of it once isolated,
         * in milliseconds. It counts background voices, and the caller if they were lost.
         * Null when it was not measured, which is not the same as 0.
         */
        removedSpeechMs: number | null;

        /**
         * `ON`: the agent listened to the isolated voice for the whole call.
         * `STEPPED_ASIDE`: it started so, then heard the rest of the call as it came in.
         * `OFF`: not used. A model's own noise filter is not reported here.
         */
        status: 'OFF' | 'ON' | 'STEPPED_ASIDE';

        /**
         * With `STEPPED_ASIDE`, where in the recording the agent started to hear the call
         * as it came in, in milliseconds. Null otherwise.
         */
        steppedAsideAtMs: number | null;

        /**
         * With `STEPPED_ASIDE`, why: `ERROR` when isolating failed, `TOO_SLOW` when it
         * fell behind the call. Others may be added. Null otherwise.
         */
        steppedAsideReason: string | null;
      }
    }
  }
}

export declare namespace Conversation {
  export { type ConversationGetByIDResponse as ConversationGetByIDResponse };
}
