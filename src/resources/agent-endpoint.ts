// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class AgentEndpoint extends APIResource {
  /**
   * Creates a new agent endpoint for the authenticated project. Fails with 403 when
   * the agent is managed in config as code: change its phone numbers in config.
   *
   * @example
   * ```ts
   * const agentEndpoint = await client.agentEndpoint.create({
   *   agentId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   direction: 'INCOMING',
   * });
   * ```
   */
  create(body: AgentEndpointCreateParams, options?: RequestOptions): APIPromise<AgentEndpointCreateResponse> {
    return this._client.post('/v1/agent/endpoint', { body, ...options });
  }

  /**
   * Updates an agent endpoint by its ID: its phone number, environment and outbound
   * dial settings. Changing the phone number replaces the endpoint, so the response
   * carries a new id: use that id from then on. Saved simulation run plans move to
   * the new endpoint, and past conversations stay on the old one. Fails with 400
   * when the agent already has that number for the same direction, and with 403 when
   * the agent is managed in config as code (any change) or the endpoint is synced
   * from a provider integration (a new number).
   *
   * @example
   * ```ts
   * const agentEndpoint =
   *   await client.agentEndpoint.update('endpointId');
   * ```
   */
  update(
    endpointID: string,
    body: AgentEndpointUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentEndpointUpdateResponse> {
    return this._client.put(path`/v1/agent/endpoint/${endpointID}`, { body, ...options });
  }

  /**
   * Returns a paginated list of agent endpoints for the authenticated project.
   *
   * @example
   * ```ts
   * const agentEndpoints = await client.agentEndpoint.list();
   * ```
   */
  list(
    query: AgentEndpointListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentEndpointListResponse> {
    return this._client.get('/v1/agent/endpoint', { query, ...options });
  }

  /**
   * Soft-deletes an agent endpoint by its ID. Past conversations keep it, and new
   * ones are no longer matched to it. Fails with 409 while saved simulation run
   * plans use the endpoint; the error names them. Remove the endpoint from those
   * plans first. Fails with 403 when the agent is managed in config as code.
   *
   * @example
   * ```ts
   * const agentEndpoint =
   *   await client.agentEndpoint.delete('endpointId');
   * ```
   */
  delete(endpointID: string, options?: RequestOptions): APIPromise<AgentEndpointDeleteResponse> {
    return this._client.delete(path`/v1/agent/endpoint/${endpointID}`, options);
  }

  /**
   * Returns a specific agent endpoint by its ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentEndpoint.getByID('endpointId');
   * ```
   */
  getByID(endpointID: string, options?: RequestOptions): APIPromise<AgentEndpointGetByIDResponse> {
    return this._client.get(path`/v1/agent/endpoint/${endpointID}`, options);
  }
}

export interface AgentEndpointCreateResponse {
  /**
   * Detailed agent endpoint response
   */
  data: AgentEndpointCreateResponse.Data;
}

export namespace AgentEndpointCreateResponse {
  /**
   * Detailed agent endpoint response
   */
  export interface Data {
    /**
     * Agent endpoint ID
     */
    id: string;

    /**
     * Agent ID this endpoint belongs to
     */
    agentId: string;

    /**
     * Creation timestamp
     */
    createdAt: string;

    /**
     * Agent endpoint direction (INCOMING, OUTGOING, INCOMING_AND_OUTGOING)
     */
    direction: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

    /**
     * Agent endpoint environment
     */
    environment: string;

    /**
     * ID of the linked HTTP request definition for outbound dialing
     */
    outboundDialHttpRequestDefinitionId: string | null;

    /**
     * Outbound dial type (NONE or HTTP_REQUEST)
     */
    outboundDialType: 'NONE' | 'HTTP_REQUEST';

    /**
     * Agent endpoint type (PHONE, WEBSOCKET, LIVEKIT, SMALL_WEBRTC, or ELEVENLABS_WS)
     */
    type:
      | 'PHONE'
      | 'WEBSOCKET'
      | 'LIVEKIT'
      | 'SMALL_WEBRTC'
      | 'ELEVENLABS_WS'
      | 'KORE'
      | 'GOOGLE_CES'
      | 'DAILY'
      | 'ROARK_WEBRTC'
      | 'ROARK_DEVICE';

    /**
     * Last update timestamp
     */
    updatedAt: string;

    /**
     * Agent endpoint value (phone number, URL, etc.). Null for an outbound phone
     * endpoint with no fixed calling number.
     */
    value: string | null;
  }
}

export interface AgentEndpointUpdateResponse {
  /**
   * Detailed agent endpoint response
   */
  data: AgentEndpointUpdateResponse.Data;
}

export namespace AgentEndpointUpdateResponse {
  /**
   * Detailed agent endpoint response
   */
  export interface Data {
    /**
     * Agent endpoint ID
     */
    id: string;

    /**
     * Agent ID this endpoint belongs to
     */
    agentId: string;

    /**
     * Creation timestamp
     */
    createdAt: string;

    /**
     * Agent endpoint direction (INCOMING, OUTGOING, INCOMING_AND_OUTGOING)
     */
    direction: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

    /**
     * Agent endpoint environment
     */
    environment: string;

    /**
     * ID of the linked HTTP request definition for outbound dialing
     */
    outboundDialHttpRequestDefinitionId: string | null;

    /**
     * Outbound dial type (NONE or HTTP_REQUEST)
     */
    outboundDialType: 'NONE' | 'HTTP_REQUEST';

    /**
     * Agent endpoint type (PHONE, WEBSOCKET, LIVEKIT, SMALL_WEBRTC, or ELEVENLABS_WS)
     */
    type:
      | 'PHONE'
      | 'WEBSOCKET'
      | 'LIVEKIT'
      | 'SMALL_WEBRTC'
      | 'ELEVENLABS_WS'
      | 'KORE'
      | 'GOOGLE_CES'
      | 'DAILY'
      | 'ROARK_WEBRTC'
      | 'ROARK_DEVICE';

    /**
     * Last update timestamp
     */
    updatedAt: string;

    /**
     * Agent endpoint value (phone number, URL, etc.). Null for an outbound phone
     * endpoint with no fixed calling number.
     */
    value: string | null;
  }
}

export interface AgentEndpointListResponse {
  data: Array<AgentEndpointListResponse.Data>;

  pagination: AgentEndpointListResponse.Pagination;
}

export namespace AgentEndpointListResponse {
  /**
   * Detailed agent endpoint response
   */
  export interface Data {
    /**
     * Agent endpoint ID
     */
    id: string;

    /**
     * Agent ID this endpoint belongs to
     */
    agentId: string;

    /**
     * Creation timestamp
     */
    createdAt: string;

    /**
     * Agent endpoint direction (INCOMING, OUTGOING, INCOMING_AND_OUTGOING)
     */
    direction: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

    /**
     * Agent endpoint environment
     */
    environment: string;

    /**
     * ID of the linked HTTP request definition for outbound dialing
     */
    outboundDialHttpRequestDefinitionId: string | null;

    /**
     * Outbound dial type (NONE or HTTP_REQUEST)
     */
    outboundDialType: 'NONE' | 'HTTP_REQUEST';

    /**
     * Agent endpoint type (PHONE, WEBSOCKET, LIVEKIT, SMALL_WEBRTC, or ELEVENLABS_WS)
     */
    type:
      | 'PHONE'
      | 'WEBSOCKET'
      | 'LIVEKIT'
      | 'SMALL_WEBRTC'
      | 'ELEVENLABS_WS'
      | 'KORE'
      | 'GOOGLE_CES'
      | 'DAILY'
      | 'ROARK_WEBRTC'
      | 'ROARK_DEVICE';

    /**
     * Last update timestamp
     */
    updatedAt: string;

    /**
     * Agent endpoint value (phone number, URL, etc.). Null for an outbound phone
     * endpoint with no fixed calling number.
     */
    value: string | null;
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

export interface AgentEndpointDeleteResponse {
  /**
   * The deleted agent endpoint
   */
  data: AgentEndpointDeleteResponse.Data;
}

export namespace AgentEndpointDeleteResponse {
  /**
   * The deleted agent endpoint
   */
  export interface Data {
    /**
     * Unique identifier of the deleted agent endpoint
     */
    id: string;

    /**
     * Always true when the agent endpoint was deleted
     */
    deleted: true;
  }
}

export interface AgentEndpointGetByIDResponse {
  /**
   * Detailed agent endpoint response
   */
  data: AgentEndpointGetByIDResponse.Data;
}

export namespace AgentEndpointGetByIDResponse {
  /**
   * Detailed agent endpoint response
   */
  export interface Data {
    /**
     * Agent endpoint ID
     */
    id: string;

    /**
     * Agent ID this endpoint belongs to
     */
    agentId: string;

    /**
     * Creation timestamp
     */
    createdAt: string;

    /**
     * Agent endpoint direction (INCOMING, OUTGOING, INCOMING_AND_OUTGOING)
     */
    direction: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

    /**
     * Agent endpoint environment
     */
    environment: string;

    /**
     * ID of the linked HTTP request definition for outbound dialing
     */
    outboundDialHttpRequestDefinitionId: string | null;

    /**
     * Outbound dial type (NONE or HTTP_REQUEST)
     */
    outboundDialType: 'NONE' | 'HTTP_REQUEST';

    /**
     * Agent endpoint type (PHONE, WEBSOCKET, LIVEKIT, SMALL_WEBRTC, or ELEVENLABS_WS)
     */
    type:
      | 'PHONE'
      | 'WEBSOCKET'
      | 'LIVEKIT'
      | 'SMALL_WEBRTC'
      | 'ELEVENLABS_WS'
      | 'KORE'
      | 'GOOGLE_CES'
      | 'DAILY'
      | 'ROARK_WEBRTC'
      | 'ROARK_DEVICE';

    /**
     * Last update timestamp
     */
    updatedAt: string;

    /**
     * Agent endpoint value (phone number, URL, etc.). Null for an outbound phone
     * endpoint with no fixed calling number.
     */
    value: string | null;
  }
}

export interface AgentEndpointCreateParams {
  /**
   * Agent ID to associate this endpoint with
   */
  agentId: string;

  /**
   * Call direction: INCOMING, OUTGOING, or INCOMING_AND_OUTGOING
   */
  direction: 'INCOMING' | 'OUTGOING' | 'INCOMING_AND_OUTGOING';

  /**
   * Environment name (default: production)
   */
  environment?: string;

  /**
   * ID of the HTTP request definition for outbound dialing (required when
   * outboundDialType is HTTP_REQUEST)
   */
  outboundDialHttpRequestDefinitionId?: string | null;

  /**
   * Outbound dial type: NONE or HTTP_REQUEST (default: NONE)
   */
  outboundDialType?: 'NONE' | 'HTTP_REQUEST';

  /**
   * Phone number in E.164 format (e.g., +12345678900). Optional when direction is
   * OUTGOING, for an agent that calls from numbers you do not know up front.
   */
  value?: string | null;
}

export interface AgentEndpointUpdateParams {
  /**
   * Environment name
   */
  environment?: string;

  /**
   * ID of the HTTP request definition for outbound dialing
   */
  outboundDialHttpRequestDefinitionId?: string | null;

  /**
   * Outbound dial type: NONE or HTTP_REQUEST
   */
  outboundDialType?: 'NONE' | 'HTTP_REQUEST';

  /**
   * A new phone number in E.164 format (e.g., +12345678900). Changing the number
   * replaces the endpoint: the response has a new id, saved simulation run plans
   * move to it, and past conversations stay on the old endpoint.
   */
  value?: string;
}

export interface AgentEndpointListParams {
  /**
   * Cursor for pagination - endpoint ID to start after
   */
  after?: string;

  /**
   * Filter by agent ID
   */
  agentId?: string;

  /**
   * Maximum number of endpoints to return (default: 20, max: 50)
   */
  limit?: number;

  /**
   * Search text to filter endpoints
   */
  searchText?: string;
}

export declare namespace AgentEndpoint {
  export {
    type AgentEndpointCreateResponse as AgentEndpointCreateResponse,
    type AgentEndpointUpdateResponse as AgentEndpointUpdateResponse,
    type AgentEndpointListResponse as AgentEndpointListResponse,
    type AgentEndpointDeleteResponse as AgentEndpointDeleteResponse,
    type AgentEndpointGetByIDResponse as AgentEndpointGetByIDResponse,
    type AgentEndpointCreateParams as AgentEndpointCreateParams,
    type AgentEndpointUpdateParams as AgentEndpointUpdateParams,
    type AgentEndpointListParams as AgentEndpointListParams,
  };
}
