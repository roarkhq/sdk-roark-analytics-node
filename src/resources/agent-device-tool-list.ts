// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class AgentDeviceToolList extends APIResource {
  /**
   * Gives the agent a list, or replaces the one it has as a whole: a field you leave
   * out is not kept. An agent has one list, whatever version is tested, so this
   * publishes nothing. An agent managed by config as code is refused with 409
   * (`agent_config_managed`): change it in your config and apply.
   *
   * @example
   * ```ts
   * const agentDeviceToolList =
   *   await client.agentDeviceToolList.update(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       tools: [
   *         {
   *           changesData: true,
   *           description: 'x',
   *           name: 'x',
   *           timeoutMs: 1000,
   *         },
   *       ],
   *     },
   *   );
   * ```
   */
  update(
    agentID: string,
    body: AgentDeviceToolListUpdateParams,
    options?: RequestOptions,
  ): APIPromise<AgentDeviceToolListUpdateResponse> {
    return this._client.put(path`/v1/agent/${agentID}/device-tool-list`, { body, ...options });
  }

  /**
   * Removes the list and returns it. Tests of the agent then run without the tools
   * of a device. The answers written for them stay. Fails with 404 when the agent
   * has none. An agent managed by config as code is refused with 409
   * (`agent_config_managed`): change it in your config and apply.
   *
   * @example
   * ```ts
   * const agentDeviceToolList =
   *   await client.agentDeviceToolList.delete(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  delete(agentID: string, options?: RequestOptions): APIPromise<AgentDeviceToolListDeleteResponse> {
    return this._client.delete(path`/v1/agent/${agentID}/device-tool-list`, options);
  }

  /**
   * Returns what the device the agent runs on brings to a call, as its tests have
   * it: the tools, and what the device says about where it is. Tests use it when the
   * agent's `deviceToolSource` is `DEVICE`, and always mock these tools. What a tool
   * answers is a tool fixture with this agent's `agentId`. Fails with 404 when the
   * agent has no list.
   *
   * @example
   * ```ts
   * const agentDeviceToolList =
   *   await client.agentDeviceToolList.get(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  get(agentID: string, options?: RequestOptions): APIPromise<AgentDeviceToolListGetResponse> {
    return this._client.get(path`/v1/agent/${agentID}/device-tool-list`, options);
  }
}

export interface AgentDeviceToolListUpdateResponse {
  data: AgentDeviceToolListUpdateResponse.Data;
}

export namespace AgentDeviceToolListUpdateResponse {
  export interface Data {
    agentId: string;

    /**
     * Null when not set.
     */
    name: string | null;

    /**
     * What a device would tell the agent about where it is. Null when not set.
     */
    place: string | null;

    /**
     * Null when not set.
     */
    timezone: string | null;

    tools: Array<Data.Tool>;

    /**
     * When it was last changed (ISO 8601).
     */
    updatedAt: string;
  }

  export namespace Data {
    /**
     * A tool the device brings, as the device sends it when a call starts.
     * `parameters` is a JSON Schema object (`type: object`). `timeoutMs` defaults to
     * 10000 and `changesData` to false.
     */
    export interface Tool {
      changesData: boolean;

      description: string;

      name: string;

      timeoutMs: number;

      parameters?: Tool.Parameters;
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

export interface AgentDeviceToolListDeleteResponse {
  data: AgentDeviceToolListDeleteResponse.Data;
}

export namespace AgentDeviceToolListDeleteResponse {
  export interface Data {
    agentId: string;

    /**
     * Null when not set.
     */
    name: string | null;

    /**
     * What a device would tell the agent about where it is. Null when not set.
     */
    place: string | null;

    /**
     * Null when not set.
     */
    timezone: string | null;

    tools: Array<Data.Tool>;

    /**
     * When it was last changed (ISO 8601).
     */
    updatedAt: string;
  }

  export namespace Data {
    /**
     * A tool the device brings, as the device sends it when a call starts.
     * `parameters` is a JSON Schema object (`type: object`). `timeoutMs` defaults to
     * 10000 and `changesData` to false.
     */
    export interface Tool {
      changesData: boolean;

      description: string;

      name: string;

      timeoutMs: number;

      parameters?: Tool.Parameters;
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

export interface AgentDeviceToolListGetResponse {
  data: AgentDeviceToolListGetResponse.Data;
}

export namespace AgentDeviceToolListGetResponse {
  export interface Data {
    agentId: string;

    /**
     * Null when not set.
     */
    name: string | null;

    /**
     * What a device would tell the agent about where it is. Null when not set.
     */
    place: string | null;

    /**
     * Null when not set.
     */
    timezone: string | null;

    tools: Array<Data.Tool>;

    /**
     * When it was last changed (ISO 8601).
     */
    updatedAt: string;
  }

  export namespace Data {
    /**
     * A tool the device brings, as the device sends it when a call starts.
     * `parameters` is a JSON Schema object (`type: object`). `timeoutMs` defaults to
     * 10000 and `changesData` to false.
     */
    export interface Tool {
      changesData: boolean;

      description: string;

      name: string;

      timeoutMs: number;

      parameters?: Tool.Parameters;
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

export interface AgentDeviceToolListUpdateParams {
  /**
   * The tools the device brings, at most 64, and 64 KB as JSON. A name may not be a
   * built-in tool's, be used twice, or start with `handoff_to_`.
   */
  tools: Array<AgentDeviceToolListUpdateParams.Tool>;

  /**
   * A name for the device, shown where a test used it.
   */
  name?: string | null;

  /**
   * What a device would tell the agent about where it is, such as the rooms and what
   * is in them, at most 8192 bytes.
   */
  place?: string | null;

  /**
   * The IANA timezone of the place. The agent is told the current time there when a
   * test starts.
   */
  timezone?: string | null;
}

export namespace AgentDeviceToolListUpdateParams {
  /**
   * A tool the device brings, as the device sends it when a call starts.
   * `parameters` is a JSON Schema object (`type: object`). `timeoutMs` defaults to
   * 10000 and `changesData` to false.
   */
  export interface Tool {
    changesData: boolean;

    description: string;

    name: string;

    timeoutMs: number;

    parameters?: Tool.Parameters;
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

export declare namespace AgentDeviceToolList {
  export {
    type AgentDeviceToolListUpdateResponse as AgentDeviceToolListUpdateResponse,
    type AgentDeviceToolListDeleteResponse as AgentDeviceToolListDeleteResponse,
    type AgentDeviceToolListGetResponse as AgentDeviceToolListGetResponse,
    type AgentDeviceToolListUpdateParams as AgentDeviceToolListUpdateParams,
  };
}
