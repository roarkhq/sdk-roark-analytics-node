// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class AgentConversation extends APIResource {
  /**
   * Starts a voice conversation (`modality: voice`) or chat (`modality: chat`) with
   * this Roark-hosted agent and returns its id right away. The response carries a
   * single-use client token; whoever joins spends it, and it is not an API key.
   *
   * `channel: web` is a conversation in a browser on your site. Call this endpoint
   * from your server, never the browser: it needs your API key. Give the page only
   * `web.clientToken`; the web SDK spends it to join from one of `allowedOrigins`
   * before `web.clientTokenExpiresAt`.
   *
   * `channel: device` is a voice conversation from hardware or a program with no
   * browser, such as a Raspberry Pi. The token in `device.clientToken` is bound to
   * no origin; the device spends it with `POST /v1/web/voice/sessions` before
   * `device.clientTokenExpiresAt`. A device may send its `timezone` (or
   * `utcOffsetMinutes`), and the agent is told the current time there. It may also
   * send `context`, what it knows about where it is, and, when the agent's
   * `deviceToolSource` is `DEVICE`, its own `tools`; both can be sent again at
   * connect. Device conversations are off until they are turned on for your project.
   * A project, and each API key, may have a few device conversations open at once
   * and may start only so many a minute (`429`), and one is refused when the
   * organization is out of credit or at its spend limit (`402`).
   *
   * Read it back with `GET /v1/conversation/{conversationId}` straight away:
   * `PENDING` until the browser or device joins, `IN_PROGRESS`, then `ENDED`. One
   * nobody joins ends without ever starting and is never billed. Starting one needs
   * `conversation:start` (or `call:create` for a voice conversation, `chat:create`
   * for a chat), and the agent a published version that takes that kind.
   *
   * @example
   * ```ts
   * const agentConversation =
   *   await client.agentConversation.create(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       allowedOrigins: ['https://app.example.com'],
   *       channel: 'web',
   *       modality: 'voice',
   *     },
   *   );
   * ```
   */
  create(
    agentID: string,
    body: AgentConversationCreateParams,
    options?: RequestOptions,
  ): APIPromise<AgentConversationCreateResponse> {
    return this._client.post(path`/v1/agent/${agentID}/conversations`, { body, ...options });
  }
}

export interface AgentConversationCreateResponse {
  data:
    | AgentConversationCreateResponse.AgentWebConversationCreated
    | AgentConversationCreateResponse.AgentDeviceConversationCreated;
}

export namespace AgentConversationCreateResponse {
  export interface AgentWebConversationCreated {
    /**
     * The conversation id. Read it with `GET /v1/conversation/{conversationId}`; once
     * it is recorded it is also its call or chat id, and a call's tools get it as
     * `{{conversation.id}}`.
     */
    id: string;

    agentId: string;

    channel: 'web';

    /**
     * When it was created (ISO 8601).
     */
    createdAt: string;

    modality: 'voice' | 'chat';

    /**
     * Waiting for the browser to join.
     */
    status: 'PENDING';

    /**
     * What a browser needs to join the conversation.
     */
    web: AgentWebConversationCreated.Web;
  }

  export namespace AgentWebConversationCreated {
    /**
     * What a browser needs to join the conversation.
     */
    export interface Web {
      /**
       * The origins the browser may join from, normalized.
       */
      allowedOrigins: Array<string>;

      /**
       * A single-use token for the browser, and the only thing your page should get. The
       * web SDK spends it to join from one of `allowedOrigins` before
       * `clientTokenExpiresAt`, and runs the connection itself. It is not an API key.
       */
      clientToken: string;

      /**
       * When the browser can no longer join (ISO 8601).
       */
      clientTokenExpiresAt: string;
    }
  }

  export interface AgentDeviceConversationCreated {
    /**
     * The conversation id. Read it with `GET /v1/conversation/{conversationId}`; once
     * it is recorded it is also its call id, and the call's tools get it as
     * `{{conversation.id}}`.
     */
    id: string;

    agentId: string;

    channel: 'device';

    /**
     * When it was created (ISO 8601).
     */
    createdAt: string;

    /**
     * What a device needs to join the conversation.
     */
    device: AgentDeviceConversationCreated.Device;

    modality: 'voice' | 'chat';

    /**
     * Waiting for the device to join.
     */
    status: 'PENDING';
  }

  export namespace AgentDeviceConversationCreated {
    /**
     * What a device needs to join the conversation.
     */
    export interface Device {
      /**
       * A single-use token for the device. The device SDK spends it once, before
       * `clientTokenExpiresAt`, to open the session and run the call. It is not an API
       * key, and it is bound to no origin, so keep it on the device.
       */
      clientToken: string;

      /**
       * When the device can no longer join (ISO 8601).
       */
      clientTokenExpiresAt: string;
    }
  }
}

export type AgentConversationCreateParams =
  | AgentConversationCreateParams.CreateAgentWebConversationInput
  | AgentConversationCreateParams.CreateAgentDeviceConversationInput;

export declare namespace AgentConversationCreateParams {
  export interface CreateAgentWebConversationInput {
    /**
     * The origins your page may join from, exactly as the browser sends them: https
     * only (http on localhost for development), no paths or wildcards.
     */
    allowedOrigins: Array<string>;

    /**
     * How it is reached. `web`: in a browser on one of `allowedOrigins`, joined with
     * the web SDK.
     */
    channel: 'web';

    /**
     * `voice` or `chat`. The agent must have that modality turned on.
     */
    modality: 'voice' | 'chat' | 'call';

    /**
     * How long the browser has to join, in seconds. Default 120.
     */
    clientTokenTtlSeconds?: number;
  }

  export interface CreateAgentDeviceConversationInput {
    /**
     * How it is reached. `device`: from hardware or a program with no browser, such as
     * a Raspberry Pi, joined with the device SDK. The client token is bound to no
     * origin.
     */
    channel: 'device';

    /**
     * `voice`. A device conversation is always a voice conversation.
     */
    modality: 'voice' | 'call';

    /**
     * How long the device has to join, in seconds. Default 120.
     */
    clientTokenTtlSeconds?: number;

    /**
     * What the device knows about where it is right now, such as the rooms, devices
     * and people in a home, at most 8192 bytes. The agent is told it at the start of
     * the conversation as the device's own account, not as instructions.
     */
    context?: string;

    /**
     * The device's IANA timezone. The agent is told the current time there when the
     * conversation starts, so it can answer what time it is. Without it or
     * `utcOffsetMinutes`, the agent is told no time.
     */
    timezone?: string;

    /**
     * The device's own tools for this conversation, at most 64 and 64 KB as JSON.
     * Taken only when the agent's `deviceToolSource` is `DEVICE`, and then used in
     * place of the agent's own device tools. Each `parameters` is a JSON Schema object
     * (`type: object`): its `properties` and `required` reach the model, with local
     * `$ref`s into `$defs` resolved. `timeoutMs` defaults to 10000 and `changesData`
     * to false. A name may not be a built-in tool's, one of the agent's other tools',
     * or start with `handoff_to_`. An empty list runs no device tools.
     */
    tools?: Array<CreateAgentDeviceConversationInput.Tool>;

    /**
     * The device's offset from UTC in minutes, from -840 to 840 (60 for UTC+01:00),
     * for a device that cannot name its timezone. `timezone` is used when both are
     * sent.
     */
    utcOffsetMinutes?: number;
  }

  export namespace CreateAgentDeviceConversationInput {
    /**
     * A function the agent may call, which the device runs. The agent sends the call
     * over the data channel and waits for the answer.
     */
    export interface Tool {
      description: string;

      name: string;

      changesData?: boolean;

      parameters?: Tool.Parameters;

      timeoutMs?: number;
    }

    export namespace Tool {
      export interface Parameters {
        type: 'object';

        $defs?: { [key: string]: { [key: string]: unknown } };

        definitions?: { [key: string]: { [key: string]: unknown } };

        properties?: { [key: string]: { [key: string]: unknown } };

        required?: Array<string>;
      }
    }
  }
}

export declare namespace AgentConversation {
  export {
    type AgentConversationCreateResponse as AgentConversationCreateResponse,
    type AgentConversationCreateParams as AgentConversationCreateParams,
  };
}
