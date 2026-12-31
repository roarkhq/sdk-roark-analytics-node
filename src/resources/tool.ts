// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Tool extends APIResource {
  /**
   * Creates a tool and declares its first version. A tool only recorded from calls
   * under the same name is adopted; one already declared returns 409. Give it a
   * `runtime` for a hosted agent to call your endpoint, a `calendar` for it to book
   * on a calendar connected to the project, `mcp` for it to call a tool on an MCP
   * server connected to the project, `transfer` for it to put the caller through to
   * a person: a fixed number or SIP address, or `LOOKUP` to ask your server where
   * each call goes, or `device` for the device the conversation is on to run it.
   * Header values are returned on read, so keep secrets out of them.
   *
   * @example
   * ```ts
   * const tool = await client.tool.create({
   *   description: 'x',
   *   name: 'book_appointment',
   * });
   * ```
   */
  create(body: ToolCreateParams, options?: RequestOptions): APIPromise<ToolCreateResponse> {
    return this._client.post('/v1/tool', { body, ...options });
  }

  /**
   * Replaces the tool: its name, scope, inputs, description, grading hints, runtime,
   * calendar, MCP tool, transfer and device. A field left out is cleared, so
   * omitting agentId makes the tool project-wide and omitting calendar, mcp,
   * transfer or device makes it an ordinary tool. Only `inTests` stays as it is when
   * left out: it is not part of a version. A change declares a new version; agent
   * versions pinned to an older one keep it. A tool managed by config-as-code
   * returns 409.
   *
   * @example
   * ```ts
   * const tool = await client.tool.update(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   { description: 'x', name: 'book_appointment' },
   * );
   * ```
   */
  update(toolID: string, body: ToolUpdateParams, options?: RequestOptions): APIPromise<ToolUpdateResponse> {
    return this._client.put(path`/v1/tool/${toolID}`, { body, ...options });
  }

  /**
   * The project's tools and the built-in ones, each with its latest version: inputs,
   * description and, for a tool a hosted agent runs, its request. Attach one to an
   * agent draft by id.
   *
   * @example
   * ```ts
   * const tools = await client.tool.list();
   * ```
   */
  list(
    query: ToolListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ToolListResponse> {
    return this._client.get('/v1/tool', { query, ...options });
  }

  /**
   * Deletes a tool. Past calls keep its name and results, and its name can be used
   * again. Returns 409 while an agent that can still run the tool uses it: the
   * agent's draft, live or earlier published versions, or a version still finishing
   * calls. A deleted agent or a discarded draft does not count.
   *
   * @example
   * ```ts
   * const tool = await client.tool.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  delete(toolID: string, options?: RequestOptions): APIPromise<ToolDeleteResponse> {
    return this._client.delete(path`/v1/tool/${toolID}`, options);
  }

  /**
   * Get a tool
   *
   * @example
   * ```ts
   * const response = await client.tool.getByID(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  getByID(toolID: string, options?: RequestOptions): APIPromise<ToolGetByIDResponse> {
    return this._client.get(path`/v1/tool/${toolID}`, options);
  }
}

export interface ToolCreateResponse {
  data: ToolCreateResponse.Data;
}

export namespace ToolCreateResponse {
  export interface Data {
    id: string;

    /**
     * The agent the tool is scoped to; null for the project
     */
    agentId: string | null;

    /**
     * What a calendar tool books into. Roark runs it; it has no runtime.
     */
    calendar: Data.Calendar | null;

    createdAt: string;

    description: string | null;

    /**
     * A tool the device the conversation is on runs, such as a light switch or a
     * sensor read. It has no runtime: the agent sends the call to the device and waits
     * for its answer. Only a conversation started with channel device can use it.
     */
    device: Data.Device | null;

    /**
     * How it should handle the result, for grading
     */
    expectedResult: string | null;

    /**
     * What a tool with a `runtime` or `mcp` does in tests of an agent hosted on Roark:
     * `REAL` really calls it, `MOCK` never does and gives its mock answers (the tool
     * fixtures), or "Done." without one that fits. Null when nobody chose: it is then
     * really called. A new tool that changes data starts as `MOCK`. A flow with its
     * own answers for the tool always mocks it. Always null for any other tool: a
     * device tool is always mocked, and calendar and transfer tools are acted out.
     */
    inTests: 'REAL' | 'MOCK' | null;

    inputs: Array<Data.Input>;

    /**
     * When the agent should call it, for grading
     */
    invocationCriteria: string | null;

    /**
     * A tool on one of the project's MCP servers. The server runs it and defines its
     * arguments.
     */
    mcp: Data.Mcp | null;

    name: string;

    /**
     * What a hosted agent sends and says when it calls the tool
     */
    runtime: Data.Runtime | null;

    /**
     * SYSTEM for a built-in tool. Calls record them, but an agent hosted on Roark is
     * never given one as a tool: it presses keys where its prompt has a
     * `#{press_keys:...}` action, ends the call by its end detection reasons, and
     * hands off through its handoffs.
     */
    source: 'CUSTOM' | 'SYSTEM';

    /**
     * The stable key of a built-in tool, such as dtmf (the keypad) or end_call
     */
    systemKey: string | null;

    /**
     * Where a transfer tool puts the caller through. Roark runs it; it has no runtime.
     */
    transfer: Data.Transfer | null;

    updatedAt: string;

    /**
     * The latest version; null before any is declared
     */
    version: number | null;
  }

  export namespace Data {
    /**
     * What a calendar tool books into. Roark runs it; it has no runtime.
     */
    export interface Calendar {
      /**
       * The kinds of appointment the tool may reach
       */
      appointmentTypes: Array<Calendar.AppointmentType>;

      /**
       * The connected calendar the tool books on
       */
      calendarConnectionId: string;

      messages: Calendar.Messages;

      /**
       * The one action this tool takes on the calendar
       */
      operation: 'CHECK_AVAILABILITY' | 'BOOK' | 'LOOKUP_BOOKING' | 'RESCHEDULE' | 'CANCEL' | 'LIST_BOOKINGS';

      /**
       * Every call books on a simulated calendar instead of the customer's
       */
      simulate: boolean;
    }

    export namespace Calendar {
      export interface AppointmentType {
        /**
         * For a calendar with no scheduling of its own: the bookable target it books into,
         * which carries the duration, buffers, notice, horizon and weekly hours
         */
        calendarTargetId: string | null;

        /**
         * Only for an event type offering several durations
         */
        durationMinutes: number | null;

        /**
         * For Cal.com: the event type it books
         */
        eventTypeId: number | null;

        /**
         * For Calendly: the event type it books, which Calendly names by URI
         */
        eventTypeUri: string | null;

        /**
         * For GoHighLevel: the calendar it books into, by its own id
         */
        goHighLevelCalendar: string | null;

        /**
         * What the agent passes to name it
         */
        name: string;

        /**
         * The line that tells the agent when it applies
         */
        whenToUse: string | null;
      }

      export interface Messages {
        /**
         * Said as the request goes out
         */
        before: string | null;

        /**
         * Given to the agent to say when the request fails
         */
        failure: string | null;

        /**
         * Said once if the request is slow
         */
        slow: string | null;
      }
    }

    /**
     * A tool the device the conversation is on runs, such as a light switch or a
     * sensor read. It has no runtime: the agent sends the call to the device and waits
     * for its answer. Only a conversation started with channel device can use it.
     */
    export interface Device {
      /**
       * The tool changes something: its call is not abandoned when the person
       * interrupts.
       */
      changesData: boolean;

      messages: Device.Messages;

      /**
       * How long the agent waits for the device to answer, 1000 to 30000 ms. Null waits
       * 10 seconds.
       */
      timeoutMs: number | null;
    }

    export namespace Device {
      export interface Messages {
        /**
         * Said as the call goes to the device
         */
        before: string | null;

        /**
         * Given to the agent to say when the device fails or does not answer
         */
        failure: string | null;

        /**
         * Said once if the device is slow to answer
         */
        slow: string | null;
      }
    }

    export interface Input {
      /**
       * What the input is, so the agent fills it in right
       */
      description: string | null;

      /**
       * The input name, as the agent passes it
       */
      name: string;

      /**
       * The agent must pass it
       */
      required: boolean;

      /**
       * string, number or boolean
       */
      type: 'string' | 'number' | 'boolean';
    }

    /**
     * A tool on one of the project's MCP servers. The server runs it and defines its
     * arguments.
     */
    export interface Mcp {
      /**
       * The MCP server the tool calls
       */
      mcpServerId: string;

      messages: Mcp.Messages;

      /**
       * The tool as the server names it
       */
      tool: string;
    }

    export namespace Mcp {
      export interface Messages {
        /**
         * Said as the request goes out
         */
        before: string | null;

        /**
         * Given to the agent to say when the request fails
         */
        failure: string | null;

        /**
         * Said once if the request is slow
         */
        slow: string | null;
      }
    }

    /**
     * What a hosted agent sends and says when it calls the tool
     */
    export interface Runtime {
      /**
       * The tool books, cancels or sends something: its call is not abandoned when the
       * caller interrupts, and each request carries an Idempotency-Key.
       */
      changesData: boolean;

      messages: Runtime.Messages;

      request: Runtime.Request;

      /**
       * Dot paths into the JSON response the agent is given. Null gives it the whole
       * response.
       */
      responseFields: Array<string> | null;
    }

    export namespace Runtime {
      export interface Messages {
        /**
         * Said as the request goes out
         */
        before: string | null;

        /**
         * Given to the agent to say when the request fails
         */
        failure: string | null;

        /**
         * Said once if the request is slow
         */
        slow: string | null;
      }

      export interface Request {
        /**
         * JSON body template. Null sends the inputs as the body (POST, PUT, PATCH) or the
         * query (GET, DELETE).
         */
        body: string | null;

        headers: Array<Request.Header>;

        method: 'POST' | 'PUT' | 'PATCH' | 'GET' | 'DELETE';

        /**
         * How long the agent waits, 1000 to 30000 ms
         */
        timeoutMs: number | null;

        /**
         * https URL. Placeholders {{args.<input>}} and {{conversation.\*}} (id, direction,
         * modality, agentNumber, customerNumber, startedAt) may appear in the path and
         * query.
         */
        url: string;
      }

      export namespace Request {
        export interface Header {
          name: string;

          value: string;
        }
      }
    }

    /**
     * Where a transfer tool puts the caller through. Roark runs it; it has no runtime.
     */
    export interface Transfer {
      /**
       * What the person hears before the caller is connected, in the agent voice: TEXT
       * says your words, SUMMARY says two sentences on the call so far. Null puts the
       * caller straight through.
       */
      briefing: Transfer.ToolTransferTextBriefing | Transfer.ToolTransferSummaryBriefing | null;

      /**
       * Where the call goes: a fixed NUMBER or SIP address, or LOOKUP, which sends the
       * request when the agent transfers and dials the destination your server answers.
       */
      destination:
        | Transfer.ToolTransferNumberDestination
        | Transfer.ToolTransferSipDestination
        | Transfer.ToolTransferLookupDestination;

      messages: Transfer.Messages;
    }

    export namespace Transfer {
      export interface ToolTransferTextBriefing {
        text: string;

        type: 'TEXT';
      }

      export interface ToolTransferSummaryBriefing {
        type: 'SUMMARY';
      }

      export interface ToolTransferNumberDestination {
        /**
         * Keys pressed once the line answers
         */
        extension: string | null;

        number: string;

        type: 'NUMBER';
      }

      export interface ToolTransferSipDestination {
        /**
         * X- headers sent with the call
         */
        headers: Array<ToolTransferSipDestination.Header>;

        type: 'SIP';

        uri: string;
      }

      export namespace ToolTransferSipDestination {
        export interface Header {
          name: string;

          value: string;
        }
      }

      export interface ToolTransferLookupDestination {
        request: ToolTransferLookupDestination.Request;

        type: 'LOOKUP';
      }

      export namespace ToolTransferLookupDestination {
        export interface Request {
          /**
           * JSON body template. Null sends the inputs as the body (POST, PUT, PATCH) or the
           * query (GET, DELETE).
           */
          body: string | null;

          headers: Array<Request.Header>;

          method: 'POST' | 'PUT' | 'PATCH' | 'GET' | 'DELETE';

          /**
           * How long the agent waits, 1000 to 30000 ms
           */
          timeoutMs: number | null;

          /**
           * https URL. Placeholders {{args.<input>}} and {{conversation.\*}} (id, direction,
           * modality, agentNumber, customerNumber, startedAt) may appear in the path and
           * query.
           */
          url: string;
        }

        export namespace Request {
          export interface Header {
            name: string;

            value: string;
          }
        }
      }

      export interface Messages {
        /**
         * Said before the caller is put through
         */
        before: string | null;

        /**
         * Given to the agent to say when nobody picks up
         */
        failure: string | null;
      }
    }
  }
}

export interface ToolUpdateResponse {
  data: ToolUpdateResponse.Data;
}

export namespace ToolUpdateResponse {
  export interface Data {
    id: string;

    /**
     * The agent the tool is scoped to; null for the project
     */
    agentId: string | null;

    /**
     * What a calendar tool books into. Roark runs it; it has no runtime.
     */
    calendar: Data.Calendar | null;

    createdAt: string;

    description: string | null;

    /**
     * A tool the device the conversation is on runs, such as a light switch or a
     * sensor read. It has no runtime: the agent sends the call to the device and waits
     * for its answer. Only a conversation started with channel device can use it.
     */
    device: Data.Device | null;

    /**
     * How it should handle the result, for grading
     */
    expectedResult: string | null;

    /**
     * What a tool with a `runtime` or `mcp` does in tests of an agent hosted on Roark:
     * `REAL` really calls it, `MOCK` never does and gives its mock answers (the tool
     * fixtures), or "Done." without one that fits. Null when nobody chose: it is then
     * really called. A new tool that changes data starts as `MOCK`. A flow with its
     * own answers for the tool always mocks it. Always null for any other tool: a
     * device tool is always mocked, and calendar and transfer tools are acted out.
     */
    inTests: 'REAL' | 'MOCK' | null;

    inputs: Array<Data.Input>;

    /**
     * When the agent should call it, for grading
     */
    invocationCriteria: string | null;

    /**
     * A tool on one of the project's MCP servers. The server runs it and defines its
     * arguments.
     */
    mcp: Data.Mcp | null;

    name: string;

    /**
     * What a hosted agent sends and says when it calls the tool
     */
    runtime: Data.Runtime | null;

    /**
     * SYSTEM for a built-in tool. Calls record them, but an agent hosted on Roark is
     * never given one as a tool: it presses keys where its prompt has a
     * `#{press_keys:...}` action, ends the call by its end detection reasons, and
     * hands off through its handoffs.
     */
    source: 'CUSTOM' | 'SYSTEM';

    /**
     * The stable key of a built-in tool, such as dtmf (the keypad) or end_call
     */
    systemKey: string | null;

    /**
     * Where a transfer tool puts the caller through. Roark runs it; it has no runtime.
     */
    transfer: Data.Transfer | null;

    updatedAt: string;

    /**
     * The latest version; null before any is declared
     */
    version: number | null;
  }

  export namespace Data {
    /**
     * What a calendar tool books into. Roark runs it; it has no runtime.
     */
    export interface Calendar {
      /**
       * The kinds of appointment the tool may reach
       */
      appointmentTypes: Array<Calendar.AppointmentType>;

      /**
       * The connected calendar the tool books on
       */
      calendarConnectionId: string;

      messages: Calendar.Messages;

      /**
       * The one action this tool takes on the calendar
       */
      operation: 'CHECK_AVAILABILITY' | 'BOOK' | 'LOOKUP_BOOKING' | 'RESCHEDULE' | 'CANCEL' | 'LIST_BOOKINGS';

      /**
       * Every call books on a simulated calendar instead of the customer's
       */
      simulate: boolean;
    }

    export namespace Calendar {
      export interface AppointmentType {
        /**
         * For a calendar with no scheduling of its own: the bookable target it books into,
         * which carries the duration, buffers, notice, horizon and weekly hours
         */
        calendarTargetId: string | null;

        /**
         * Only for an event type offering several durations
         */
        durationMinutes: number | null;

        /**
         * For Cal.com: the event type it books
         */
        eventTypeId: number | null;

        /**
         * For Calendly: the event type it books, which Calendly names by URI
         */
        eventTypeUri: string | null;

        /**
         * For GoHighLevel: the calendar it books into, by its own id
         */
        goHighLevelCalendar: string | null;

        /**
         * What the agent passes to name it
         */
        name: string;

        /**
         * The line that tells the agent when it applies
         */
        whenToUse: string | null;
      }

      export interface Messages {
        /**
         * Said as the request goes out
         */
        before: string | null;

        /**
         * Given to the agent to say when the request fails
         */
        failure: string | null;

        /**
         * Said once if the request is slow
         */
        slow: string | null;
      }
    }

    /**
     * A tool the device the conversation is on runs, such as a light switch or a
     * sensor read. It has no runtime: the agent sends the call to the device and waits
     * for its answer. Only a conversation started with channel device can use it.
     */
    export interface Device {
      /**
       * The tool changes something: its call is not abandoned when the person
       * interrupts.
       */
      changesData: boolean;

      messages: Device.Messages;

      /**
       * How long the agent waits for the device to answer, 1000 to 30000 ms. Null waits
       * 10 seconds.
       */
      timeoutMs: number | null;
    }

    export namespace Device {
      export interface Messages {
        /**
         * Said as the call goes to the device
         */
        before: string | null;

        /**
         * Given to the agent to say when the device fails or does not answer
         */
        failure: string | null;

        /**
         * Said once if the device is slow to answer
         */
        slow: string | null;
      }
    }

    export interface Input {
      /**
       * What the input is, so the agent fills it in right
       */
      description: string | null;

      /**
       * The input name, as the agent passes it
       */
      name: string;

      /**
       * The agent must pass it
       */
      required: boolean;

      /**
       * string, number or boolean
       */
      type: 'string' | 'number' | 'boolean';
    }

    /**
     * A tool on one of the project's MCP servers. The server runs it and defines its
     * arguments.
     */
    export interface Mcp {
      /**
       * The MCP server the tool calls
       */
      mcpServerId: string;

      messages: Mcp.Messages;

      /**
       * The tool as the server names it
       */
      tool: string;
    }

    export namespace Mcp {
      export interface Messages {
        /**
         * Said as the request goes out
         */
        before: string | null;

        /**
         * Given to the agent to say when the request fails
         */
        failure: string | null;

        /**
         * Said once if the request is slow
         */
        slow: string | null;
      }
    }

    /**
     * What a hosted agent sends and says when it calls the tool
     */
    export interface Runtime {
      /**
       * The tool books, cancels or sends something: its call is not abandoned when the
       * caller interrupts, and each request carries an Idempotency-Key.
       */
      changesData: boolean;

      messages: Runtime.Messages;

      request: Runtime.Request;

      /**
       * Dot paths into the JSON response the agent is given. Null gives it the whole
       * response.
       */
      responseFields: Array<string> | null;
    }

    export namespace Runtime {
      export interface Messages {
        /**
         * Said as the request goes out
         */
        before: string | null;

        /**
         * Given to the agent to say when the request fails
         */
        failure: string | null;

        /**
         * Said once if the request is slow
         */
        slow: string | null;
      }

      export interface Request {
        /**
         * JSON body template. Null sends the inputs as the body (POST, PUT, PATCH) or the
         * query (GET, DELETE).
         */
        body: string | null;

        headers: Array<Request.Header>;

        method: 'POST' | 'PUT' | 'PATCH' | 'GET' | 'DELETE';

        /**
         * How long the agent waits, 1000 to 30000 ms
         */
        timeoutMs: number | null;

        /**
         * https URL. Placeholders {{args.<input>}} and {{conversation.\*}} (id, direction,
         * modality, agentNumber, customerNumber, startedAt) may appear in the path and
         * query.
         */
        url: string;
      }

      export namespace Request {
        export interface Header {
          name: string;

          value: string;
        }
      }
    }

    /**
     * Where a transfer tool puts the caller through. Roark runs it; it has no runtime.
     */
    export interface Transfer {
      /**
       * What the person hears before the caller is connected, in the agent voice: TEXT
       * says your words, SUMMARY says two sentences on the call so far. Null puts the
       * caller straight through.
       */
      briefing: Transfer.ToolTransferTextBriefing | Transfer.ToolTransferSummaryBriefing | null;

      /**
       * Where the call goes: a fixed NUMBER or SIP address, or LOOKUP, which sends the
       * request when the agent transfers and dials the destination your server answers.
       */
      destination:
        | Transfer.ToolTransferNumberDestination
        | Transfer.ToolTransferSipDestination
        | Transfer.ToolTransferLookupDestination;

      messages: Transfer.Messages;
    }

    export namespace Transfer {
      export interface ToolTransferTextBriefing {
        text: string;

        type: 'TEXT';
      }

      export interface ToolTransferSummaryBriefing {
        type: 'SUMMARY';
      }

      export interface ToolTransferNumberDestination {
        /**
         * Keys pressed once the line answers
         */
        extension: string | null;

        number: string;

        type: 'NUMBER';
      }

      export interface ToolTransferSipDestination {
        /**
         * X- headers sent with the call
         */
        headers: Array<ToolTransferSipDestination.Header>;

        type: 'SIP';

        uri: string;
      }

      export namespace ToolTransferSipDestination {
        export interface Header {
          name: string;

          value: string;
        }
      }

      export interface ToolTransferLookupDestination {
        request: ToolTransferLookupDestination.Request;

        type: 'LOOKUP';
      }

      export namespace ToolTransferLookupDestination {
        export interface Request {
          /**
           * JSON body template. Null sends the inputs as the body (POST, PUT, PATCH) or the
           * query (GET, DELETE).
           */
          body: string | null;

          headers: Array<Request.Header>;

          method: 'POST' | 'PUT' | 'PATCH' | 'GET' | 'DELETE';

          /**
           * How long the agent waits, 1000 to 30000 ms
           */
          timeoutMs: number | null;

          /**
           * https URL. Placeholders {{args.<input>}} and {{conversation.\*}} (id, direction,
           * modality, agentNumber, customerNumber, startedAt) may appear in the path and
           * query.
           */
          url: string;
        }

        export namespace Request {
          export interface Header {
            name: string;

            value: string;
          }
        }
      }

      export interface Messages {
        /**
         * Said before the caller is put through
         */
        before: string | null;

        /**
         * Given to the agent to say when nobody picks up
         */
        failure: string | null;
      }
    }
  }
}

export interface ToolListResponse {
  data: Array<ToolListResponse.Data>;
}

export namespace ToolListResponse {
  export interface Data {
    id: string;

    /**
     * The agent the tool is scoped to; null for the project
     */
    agentId: string | null;

    /**
     * What a calendar tool books into. Roark runs it; it has no runtime.
     */
    calendar: Data.Calendar | null;

    createdAt: string;

    description: string | null;

    /**
     * A tool the device the conversation is on runs, such as a light switch or a
     * sensor read. It has no runtime: the agent sends the call to the device and waits
     * for its answer. Only a conversation started with channel device can use it.
     */
    device: Data.Device | null;

    /**
     * How it should handle the result, for grading
     */
    expectedResult: string | null;

    /**
     * What a tool with a `runtime` or `mcp` does in tests of an agent hosted on Roark:
     * `REAL` really calls it, `MOCK` never does and gives its mock answers (the tool
     * fixtures), or "Done." without one that fits. Null when nobody chose: it is then
     * really called. A new tool that changes data starts as `MOCK`. A flow with its
     * own answers for the tool always mocks it. Always null for any other tool: a
     * device tool is always mocked, and calendar and transfer tools are acted out.
     */
    inTests: 'REAL' | 'MOCK' | null;

    inputs: Array<Data.Input>;

    /**
     * When the agent should call it, for grading
     */
    invocationCriteria: string | null;

    /**
     * A tool on one of the project's MCP servers. The server runs it and defines its
     * arguments.
     */
    mcp: Data.Mcp | null;

    name: string;

    /**
     * What a hosted agent sends and says when it calls the tool
     */
    runtime: Data.Runtime | null;

    /**
     * SYSTEM for a built-in tool. Calls record them, but an agent hosted on Roark is
     * never given one as a tool: it presses keys where its prompt has a
     * `#{press_keys:...}` action, ends the call by its end detection reasons, and
     * hands off through its handoffs.
     */
    source: 'CUSTOM' | 'SYSTEM';

    /**
     * The stable key of a built-in tool, such as dtmf (the keypad) or end_call
     */
    systemKey: string | null;

    /**
     * Where a transfer tool puts the caller through. Roark runs it; it has no runtime.
     */
    transfer: Data.Transfer | null;

    updatedAt: string;

    /**
     * The latest version; null before any is declared
     */
    version: number | null;
  }

  export namespace Data {
    /**
     * What a calendar tool books into. Roark runs it; it has no runtime.
     */
    export interface Calendar {
      /**
       * The kinds of appointment the tool may reach
       */
      appointmentTypes: Array<Calendar.AppointmentType>;

      /**
       * The connected calendar the tool books on
       */
      calendarConnectionId: string;

      messages: Calendar.Messages;

      /**
       * The one action this tool takes on the calendar
       */
      operation: 'CHECK_AVAILABILITY' | 'BOOK' | 'LOOKUP_BOOKING' | 'RESCHEDULE' | 'CANCEL' | 'LIST_BOOKINGS';

      /**
       * Every call books on a simulated calendar instead of the customer's
       */
      simulate: boolean;
    }

    export namespace Calendar {
      export interface AppointmentType {
        /**
         * For a calendar with no scheduling of its own: the bookable target it books into,
         * which carries the duration, buffers, notice, horizon and weekly hours
         */
        calendarTargetId: string | null;

        /**
         * Only for an event type offering several durations
         */
        durationMinutes: number | null;

        /**
         * For Cal.com: the event type it books
         */
        eventTypeId: number | null;

        /**
         * For Calendly: the event type it books, which Calendly names by URI
         */
        eventTypeUri: string | null;

        /**
         * For GoHighLevel: the calendar it books into, by its own id
         */
        goHighLevelCalendar: string | null;

        /**
         * What the agent passes to name it
         */
        name: string;

        /**
         * The line that tells the agent when it applies
         */
        whenToUse: string | null;
      }

      export interface Messages {
        /**
         * Said as the request goes out
         */
        before: string | null;

        /**
         * Given to the agent to say when the request fails
         */
        failure: string | null;

        /**
         * Said once if the request is slow
         */
        slow: string | null;
      }
    }

    /**
     * A tool the device the conversation is on runs, such as a light switch or a
     * sensor read. It has no runtime: the agent sends the call to the device and waits
     * for its answer. Only a conversation started with channel device can use it.
     */
    export interface Device {
      /**
       * The tool changes something: its call is not abandoned when the person
       * interrupts.
       */
      changesData: boolean;

      messages: Device.Messages;

      /**
       * How long the agent waits for the device to answer, 1000 to 30000 ms. Null waits
       * 10 seconds.
       */
      timeoutMs: number | null;
    }

    export namespace Device {
      export interface Messages {
        /**
         * Said as the call goes to the device
         */
        before: string | null;

        /**
         * Given to the agent to say when the device fails or does not answer
         */
        failure: string | null;

        /**
         * Said once if the device is slow to answer
         */
        slow: string | null;
      }
    }

    export interface Input {
      /**
       * What the input is, so the agent fills it in right
       */
      description: string | null;

      /**
       * The input name, as the agent passes it
       */
      name: string;

      /**
       * The agent must pass it
       */
      required: boolean;

      /**
       * string, number or boolean
       */
      type: 'string' | 'number' | 'boolean';
    }

    /**
     * A tool on one of the project's MCP servers. The server runs it and defines its
     * arguments.
     */
    export interface Mcp {
      /**
       * The MCP server the tool calls
       */
      mcpServerId: string;

      messages: Mcp.Messages;

      /**
       * The tool as the server names it
       */
      tool: string;
    }

    export namespace Mcp {
      export interface Messages {
        /**
         * Said as the request goes out
         */
        before: string | null;

        /**
         * Given to the agent to say when the request fails
         */
        failure: string | null;

        /**
         * Said once if the request is slow
         */
        slow: string | null;
      }
    }

    /**
     * What a hosted agent sends and says when it calls the tool
     */
    export interface Runtime {
      /**
       * The tool books, cancels or sends something: its call is not abandoned when the
       * caller interrupts, and each request carries an Idempotency-Key.
       */
      changesData: boolean;

      messages: Runtime.Messages;

      request: Runtime.Request;

      /**
       * Dot paths into the JSON response the agent is given. Null gives it the whole
       * response.
       */
      responseFields: Array<string> | null;
    }

    export namespace Runtime {
      export interface Messages {
        /**
         * Said as the request goes out
         */
        before: string | null;

        /**
         * Given to the agent to say when the request fails
         */
        failure: string | null;

        /**
         * Said once if the request is slow
         */
        slow: string | null;
      }

      export interface Request {
        /**
         * JSON body template. Null sends the inputs as the body (POST, PUT, PATCH) or the
         * query (GET, DELETE).
         */
        body: string | null;

        headers: Array<Request.Header>;

        method: 'POST' | 'PUT' | 'PATCH' | 'GET' | 'DELETE';

        /**
         * How long the agent waits, 1000 to 30000 ms
         */
        timeoutMs: number | null;

        /**
         * https URL. Placeholders {{args.<input>}} and {{conversation.\*}} (id, direction,
         * modality, agentNumber, customerNumber, startedAt) may appear in the path and
         * query.
         */
        url: string;
      }

      export namespace Request {
        export interface Header {
          name: string;

          value: string;
        }
      }
    }

    /**
     * Where a transfer tool puts the caller through. Roark runs it; it has no runtime.
     */
    export interface Transfer {
      /**
       * What the person hears before the caller is connected, in the agent voice: TEXT
       * says your words, SUMMARY says two sentences on the call so far. Null puts the
       * caller straight through.
       */
      briefing: Transfer.ToolTransferTextBriefing | Transfer.ToolTransferSummaryBriefing | null;

      /**
       * Where the call goes: a fixed NUMBER or SIP address, or LOOKUP, which sends the
       * request when the agent transfers and dials the destination your server answers.
       */
      destination:
        | Transfer.ToolTransferNumberDestination
        | Transfer.ToolTransferSipDestination
        | Transfer.ToolTransferLookupDestination;

      messages: Transfer.Messages;
    }

    export namespace Transfer {
      export interface ToolTransferTextBriefing {
        text: string;

        type: 'TEXT';
      }

      export interface ToolTransferSummaryBriefing {
        type: 'SUMMARY';
      }

      export interface ToolTransferNumberDestination {
        /**
         * Keys pressed once the line answers
         */
        extension: string | null;

        number: string;

        type: 'NUMBER';
      }

      export interface ToolTransferSipDestination {
        /**
         * X- headers sent with the call
         */
        headers: Array<ToolTransferSipDestination.Header>;

        type: 'SIP';

        uri: string;
      }

      export namespace ToolTransferSipDestination {
        export interface Header {
          name: string;

          value: string;
        }
      }

      export interface ToolTransferLookupDestination {
        request: ToolTransferLookupDestination.Request;

        type: 'LOOKUP';
      }

      export namespace ToolTransferLookupDestination {
        export interface Request {
          /**
           * JSON body template. Null sends the inputs as the body (POST, PUT, PATCH) or the
           * query (GET, DELETE).
           */
          body: string | null;

          headers: Array<Request.Header>;

          method: 'POST' | 'PUT' | 'PATCH' | 'GET' | 'DELETE';

          /**
           * How long the agent waits, 1000 to 30000 ms
           */
          timeoutMs: number | null;

          /**
           * https URL. Placeholders {{args.<input>}} and {{conversation.\*}} (id, direction,
           * modality, agentNumber, customerNumber, startedAt) may appear in the path and
           * query.
           */
          url: string;
        }

        export namespace Request {
          export interface Header {
            name: string;

            value: string;
          }
        }
      }

      export interface Messages {
        /**
         * Said before the caller is put through
         */
        before: string | null;

        /**
         * Given to the agent to say when nobody picks up
         */
        failure: string | null;
      }
    }
  }
}

export interface ToolDeleteResponse {
  data: ToolDeleteResponse.Data;
}

export namespace ToolDeleteResponse {
  export interface Data {
    id: string;

    deleted: true;
  }
}

export interface ToolGetByIDResponse {
  data: ToolGetByIDResponse.Data;
}

export namespace ToolGetByIDResponse {
  export interface Data {
    id: string;

    /**
     * The agent the tool is scoped to; null for the project
     */
    agentId: string | null;

    /**
     * What a calendar tool books into. Roark runs it; it has no runtime.
     */
    calendar: Data.Calendar | null;

    createdAt: string;

    description: string | null;

    /**
     * A tool the device the conversation is on runs, such as a light switch or a
     * sensor read. It has no runtime: the agent sends the call to the device and waits
     * for its answer. Only a conversation started with channel device can use it.
     */
    device: Data.Device | null;

    /**
     * How it should handle the result, for grading
     */
    expectedResult: string | null;

    /**
     * What a tool with a `runtime` or `mcp` does in tests of an agent hosted on Roark:
     * `REAL` really calls it, `MOCK` never does and gives its mock answers (the tool
     * fixtures), or "Done." without one that fits. Null when nobody chose: it is then
     * really called. A new tool that changes data starts as `MOCK`. A flow with its
     * own answers for the tool always mocks it. Always null for any other tool: a
     * device tool is always mocked, and calendar and transfer tools are acted out.
     */
    inTests: 'REAL' | 'MOCK' | null;

    inputs: Array<Data.Input>;

    /**
     * When the agent should call it, for grading
     */
    invocationCriteria: string | null;

    /**
     * A tool on one of the project's MCP servers. The server runs it and defines its
     * arguments.
     */
    mcp: Data.Mcp | null;

    name: string;

    /**
     * What a hosted agent sends and says when it calls the tool
     */
    runtime: Data.Runtime | null;

    /**
     * SYSTEM for a built-in tool. Calls record them, but an agent hosted on Roark is
     * never given one as a tool: it presses keys where its prompt has a
     * `#{press_keys:...}` action, ends the call by its end detection reasons, and
     * hands off through its handoffs.
     */
    source: 'CUSTOM' | 'SYSTEM';

    /**
     * The stable key of a built-in tool, such as dtmf (the keypad) or end_call
     */
    systemKey: string | null;

    /**
     * Where a transfer tool puts the caller through. Roark runs it; it has no runtime.
     */
    transfer: Data.Transfer | null;

    updatedAt: string;

    /**
     * The latest version; null before any is declared
     */
    version: number | null;
  }

  export namespace Data {
    /**
     * What a calendar tool books into. Roark runs it; it has no runtime.
     */
    export interface Calendar {
      /**
       * The kinds of appointment the tool may reach
       */
      appointmentTypes: Array<Calendar.AppointmentType>;

      /**
       * The connected calendar the tool books on
       */
      calendarConnectionId: string;

      messages: Calendar.Messages;

      /**
       * The one action this tool takes on the calendar
       */
      operation: 'CHECK_AVAILABILITY' | 'BOOK' | 'LOOKUP_BOOKING' | 'RESCHEDULE' | 'CANCEL' | 'LIST_BOOKINGS';

      /**
       * Every call books on a simulated calendar instead of the customer's
       */
      simulate: boolean;
    }

    export namespace Calendar {
      export interface AppointmentType {
        /**
         * For a calendar with no scheduling of its own: the bookable target it books into,
         * which carries the duration, buffers, notice, horizon and weekly hours
         */
        calendarTargetId: string | null;

        /**
         * Only for an event type offering several durations
         */
        durationMinutes: number | null;

        /**
         * For Cal.com: the event type it books
         */
        eventTypeId: number | null;

        /**
         * For Calendly: the event type it books, which Calendly names by URI
         */
        eventTypeUri: string | null;

        /**
         * For GoHighLevel: the calendar it books into, by its own id
         */
        goHighLevelCalendar: string | null;

        /**
         * What the agent passes to name it
         */
        name: string;

        /**
         * The line that tells the agent when it applies
         */
        whenToUse: string | null;
      }

      export interface Messages {
        /**
         * Said as the request goes out
         */
        before: string | null;

        /**
         * Given to the agent to say when the request fails
         */
        failure: string | null;

        /**
         * Said once if the request is slow
         */
        slow: string | null;
      }
    }

    /**
     * A tool the device the conversation is on runs, such as a light switch or a
     * sensor read. It has no runtime: the agent sends the call to the device and waits
     * for its answer. Only a conversation started with channel device can use it.
     */
    export interface Device {
      /**
       * The tool changes something: its call is not abandoned when the person
       * interrupts.
       */
      changesData: boolean;

      messages: Device.Messages;

      /**
       * How long the agent waits for the device to answer, 1000 to 30000 ms. Null waits
       * 10 seconds.
       */
      timeoutMs: number | null;
    }

    export namespace Device {
      export interface Messages {
        /**
         * Said as the call goes to the device
         */
        before: string | null;

        /**
         * Given to the agent to say when the device fails or does not answer
         */
        failure: string | null;

        /**
         * Said once if the device is slow to answer
         */
        slow: string | null;
      }
    }

    export interface Input {
      /**
       * What the input is, so the agent fills it in right
       */
      description: string | null;

      /**
       * The input name, as the agent passes it
       */
      name: string;

      /**
       * The agent must pass it
       */
      required: boolean;

      /**
       * string, number or boolean
       */
      type: 'string' | 'number' | 'boolean';
    }

    /**
     * A tool on one of the project's MCP servers. The server runs it and defines its
     * arguments.
     */
    export interface Mcp {
      /**
       * The MCP server the tool calls
       */
      mcpServerId: string;

      messages: Mcp.Messages;

      /**
       * The tool as the server names it
       */
      tool: string;
    }

    export namespace Mcp {
      export interface Messages {
        /**
         * Said as the request goes out
         */
        before: string | null;

        /**
         * Given to the agent to say when the request fails
         */
        failure: string | null;

        /**
         * Said once if the request is slow
         */
        slow: string | null;
      }
    }

    /**
     * What a hosted agent sends and says when it calls the tool
     */
    export interface Runtime {
      /**
       * The tool books, cancels or sends something: its call is not abandoned when the
       * caller interrupts, and each request carries an Idempotency-Key.
       */
      changesData: boolean;

      messages: Runtime.Messages;

      request: Runtime.Request;

      /**
       * Dot paths into the JSON response the agent is given. Null gives it the whole
       * response.
       */
      responseFields: Array<string> | null;
    }

    export namespace Runtime {
      export interface Messages {
        /**
         * Said as the request goes out
         */
        before: string | null;

        /**
         * Given to the agent to say when the request fails
         */
        failure: string | null;

        /**
         * Said once if the request is slow
         */
        slow: string | null;
      }

      export interface Request {
        /**
         * JSON body template. Null sends the inputs as the body (POST, PUT, PATCH) or the
         * query (GET, DELETE).
         */
        body: string | null;

        headers: Array<Request.Header>;

        method: 'POST' | 'PUT' | 'PATCH' | 'GET' | 'DELETE';

        /**
         * How long the agent waits, 1000 to 30000 ms
         */
        timeoutMs: number | null;

        /**
         * https URL. Placeholders {{args.<input>}} and {{conversation.\*}} (id, direction,
         * modality, agentNumber, customerNumber, startedAt) may appear in the path and
         * query.
         */
        url: string;
      }

      export namespace Request {
        export interface Header {
          name: string;

          value: string;
        }
      }
    }

    /**
     * Where a transfer tool puts the caller through. Roark runs it; it has no runtime.
     */
    export interface Transfer {
      /**
       * What the person hears before the caller is connected, in the agent voice: TEXT
       * says your words, SUMMARY says two sentences on the call so far. Null puts the
       * caller straight through.
       */
      briefing: Transfer.ToolTransferTextBriefing | Transfer.ToolTransferSummaryBriefing | null;

      /**
       * Where the call goes: a fixed NUMBER or SIP address, or LOOKUP, which sends the
       * request when the agent transfers and dials the destination your server answers.
       */
      destination:
        | Transfer.ToolTransferNumberDestination
        | Transfer.ToolTransferSipDestination
        | Transfer.ToolTransferLookupDestination;

      messages: Transfer.Messages;
    }

    export namespace Transfer {
      export interface ToolTransferTextBriefing {
        text: string;

        type: 'TEXT';
      }

      export interface ToolTransferSummaryBriefing {
        type: 'SUMMARY';
      }

      export interface ToolTransferNumberDestination {
        /**
         * Keys pressed once the line answers
         */
        extension: string | null;

        number: string;

        type: 'NUMBER';
      }

      export interface ToolTransferSipDestination {
        /**
         * X- headers sent with the call
         */
        headers: Array<ToolTransferSipDestination.Header>;

        type: 'SIP';

        uri: string;
      }

      export namespace ToolTransferSipDestination {
        export interface Header {
          name: string;

          value: string;
        }
      }

      export interface ToolTransferLookupDestination {
        request: ToolTransferLookupDestination.Request;

        type: 'LOOKUP';
      }

      export namespace ToolTransferLookupDestination {
        export interface Request {
          /**
           * JSON body template. Null sends the inputs as the body (POST, PUT, PATCH) or the
           * query (GET, DELETE).
           */
          body: string | null;

          headers: Array<Request.Header>;

          method: 'POST' | 'PUT' | 'PATCH' | 'GET' | 'DELETE';

          /**
           * How long the agent waits, 1000 to 30000 ms
           */
          timeoutMs: number | null;

          /**
           * https URL. Placeholders {{args.<input>}} and {{conversation.\*}} (id, direction,
           * modality, agentNumber, customerNumber, startedAt) may appear in the path and
           * query.
           */
          url: string;
        }

        export namespace Request {
          export interface Header {
            name: string;

            value: string;
          }
        }
      }

      export interface Messages {
        /**
         * Said before the caller is put through
         */
        before: string | null;

        /**
         * Given to the agent to say when nobody picks up
         */
        failure: string | null;
      }
    }
  }
}

export interface ToolCreateParams {
  /**
   * When the agent should use the tool
   */
  description: string;

  name: string;

  agentId?: string | null;

  /**
   * Makes this a calendar tool, which Roark runs against a connected calendar: it
   * takes no runtime and no inputs. Omit or null for any other tool; on update,
   * omitting it makes the tool an ordinary one.
   */
  calendar?: ToolCreateParams.Calendar | null;

  /**
   * Makes this a device tool: the device the conversation is on runs it, with the
   * inputs the agent fills in. It takes no runtime, no calendar, no MCP server and
   * no transfer. Only a conversation started with channel device can use it. On
   * update, omitting it makes the tool an ordinary one.
   */
  device?: ToolCreateParams.Device | null;

  expectedResult?: string | null;

  /**
   * What the tool does in tests: `REAL` really calls it, `MOCK` never does, and
   * `null` takes the choice back. Only for a tool with `runtime` or `mcp`: a choice
   * is refused with 400 on any other. Leave it out on an update to keep what is
   * chosen. Leave it out on a new tool and it starts as `MOCK` when a real call
   * could change data (`runtime.changesData`, or an `mcp` tool whose server does not
   * say that it only reads), and with no choice otherwise, which really calls it.
   * Send `null` to start one with no choice.
   */
  inTests?: 'REAL' | 'MOCK' | null;

  inputs?: Array<ToolCreateParams.Input>;

  invocationCriteria?: string | null;

  /**
   * Makes this a tool on one of the project's MCP servers: it takes no runtime, no
   * inputs and no calendar, and the description replaces the server's own. On
   * update, omitting it makes the tool an ordinary one.
   */
  mcp?: ToolCreateParams.Mcp | null;

  /**
   * Omit or null for a tool that is only graded
   */
  runtime?: ToolCreateParams.Runtime | null;

  /**
   * Makes this a transfer tool: the agent puts the caller through to a person. It
   * takes no runtime, no calendar and no MCP server, and inputs only with a LOOKUP
   * destination (the inputs are sent in its request). Use only a number, SIP address
   * or URL the user gave: never make one up, since a wrong destination puts real
   * callers through to a stranger. On update, omitting it makes the tool an ordinary
   * one.
   */
  transfer?: ToolCreateParams.Transfer | null;
}

export namespace ToolCreateParams {
  /**
   * Makes this a calendar tool, which Roark runs against a connected calendar: it
   * takes no runtime and no inputs. Omit or null for any other tool; on update,
   * omitting it makes the tool an ordinary one.
   */
  export interface Calendar {
    appointmentTypes: Array<Calendar.AppointmentType>;

    calendarConnectionId: string;

    operation: 'CHECK_AVAILABILITY' | 'BOOK' | 'LOOKUP_BOOKING' | 'RESCHEDULE' | 'CANCEL' | 'LIST_BOOKINGS';

    messages?: Calendar.Messages;

    simulate?: boolean;
  }

  export namespace Calendar {
    export interface AppointmentType {
      name: string;

      /**
       * For a calendar with no scheduling of its own: the bookable target to book into
       */
      calendarTargetId?: string | null;

      durationMinutes?: number | null;

      /**
       * For Cal.com: the event type to book
       */
      eventTypeId?: number | null;

      /**
       * For Calendly: the event type to book, by URI
       */
      eventTypeUri?: string | null;

      /**
       * For GoHighLevel: the calendar to book into, by its own id
       */
      goHighLevelCalendar?: string | null;

      whenToUse?: string | null;
    }

    export interface Messages {
      before?: string | null;

      failure?: string | null;

      slow?: string | null;
    }
  }

  /**
   * Makes this a device tool: the device the conversation is on runs it, with the
   * inputs the agent fills in. It takes no runtime, no calendar, no MCP server and
   * no transfer. Only a conversation started with channel device can use it. On
   * update, omitting it makes the tool an ordinary one.
   */
  export interface Device {
    changesData?: boolean;

    messages?: Device.Messages;

    /**
     * How long the agent waits for the device, 1000 to 30000 ms. Omit for 10 seconds.
     */
    timeoutMs?: number | null;
  }

  export namespace Device {
    export interface Messages {
      before?: string | null;

      failure?: string | null;

      slow?: string | null;
    }
  }

  export interface Input {
    name: string;

    type: 'string' | 'number' | 'boolean';

    description?: string;

    required?: boolean;
  }

  /**
   * Makes this a tool on one of the project's MCP servers: it takes no runtime, no
   * inputs and no calendar, and the description replaces the server's own. On
   * update, omitting it makes the tool an ordinary one.
   */
  export interface Mcp {
    mcpServerId: string;

    /**
     * The tool as the server names it
     */
    tool: string;

    messages?: Mcp.Messages;
  }

  export namespace Mcp {
    export interface Messages {
      before?: string | null;

      failure?: string | null;

      slow?: string | null;
    }
  }

  /**
   * Omit or null for a tool that is only graded
   */
  export interface Runtime {
    request: Runtime.Request;

    changesData?: boolean;

    messages?: Runtime.Messages;

    responseFields?: Array<string> | null;
  }

  export namespace Runtime {
    export interface Request {
      url: string;

      body?: string | null;

      headers?: Array<Request.Header>;

      method?: 'POST' | 'PUT' | 'PATCH' | 'GET' | 'DELETE';

      timeoutMs?: number | null;
    }

    export namespace Request {
      export interface Header {
        name: string;

        value: string;
      }
    }

    export interface Messages {
      before?: string | null;

      failure?: string | null;

      slow?: string | null;
    }
  }

  /**
   * Makes this a transfer tool: the agent puts the caller through to a person. It
   * takes no runtime, no calendar and no MCP server, and inputs only with a LOOKUP
   * destination (the inputs are sent in its request). Use only a number, SIP address
   * or URL the user gave: never make one up, since a wrong destination puts real
   * callers through to a stranger. On update, omitting it makes the tool an ordinary
   * one.
   */
  export interface Transfer {
    destination: Transfer.UnionMember0 | Transfer.UnionMember1 | Transfer.UnionMember2;

    /**
     * What the person hears before the caller is connected, in the agent voice: {
     * "type": "TEXT", "text": "..." } (up to 300 characters) or { "type": "SUMMARY" }
     * for two sentences on the call so far. Leave it out or null to put the caller
     * straight through. Not available on speech-to-speech models.
     */
    briefing?: Transfer.UnionMember02 | Transfer.UnionMember12 | null;

    messages?: Transfer.Messages;
  }

  export namespace Transfer {
    export interface UnionMember0 {
      /**
       * US and Canada for now: +1 and ten digits
       */
      number: string;

      type: 'NUMBER';

      /**
       * Keys pressed once the line answers: 0-9, A-D, \*, #, and w (half a second) or W
       * (a second) to wait
       */
      extension?: string | null;
    }

    export interface UnionMember1 {
      type: 'SIP';

      uri: string;

      /**
       * X- headers sent with the call. X-Roark- is reserved.
       */
      headers?: Array<UnionMember1.Header>;
    }

    export namespace UnionMember1 {
      export interface Header {
        name: string;

        value: string;
      }
    }

    export interface UnionMember2 {
      /**
       * Sent when the agent transfers, with the inputs and a reason. Your server answers
       * 200 with { "destination": "+14155550100" } or a sip: address, and may add
       * "extension". To keep the caller with the agent, answer { "error": "what the
       * agent tells the caller" }.
       */
      request: UnionMember2.Request;

      type: 'LOOKUP';
    }

    export namespace UnionMember2 {
      /**
       * Sent when the agent transfers, with the inputs and a reason. Your server answers
       * 200 with { "destination": "+14155550100" } or a sip: address, and may add
       * "extension". To keep the caller with the agent, answer { "error": "what the
       * agent tells the caller" }.
       */
      export interface Request {
        url: string;

        body?: string | null;

        headers?: Array<Request.Header>;

        method?: 'POST' | 'PUT' | 'PATCH' | 'GET' | 'DELETE';

        timeoutMs?: number | null;
      }

      export namespace Request {
        export interface Header {
          name: string;

          value: string;
        }
      }
    }

    export interface UnionMember02 {
      text: string;

      type: 'TEXT';
    }

    export interface UnionMember12 {
      type: 'SUMMARY';
    }

    export interface Messages {
      before?: string | null;

      failure?: string | null;
    }
  }
}

export interface ToolUpdateParams {
  /**
   * When the agent should use the tool
   */
  description: string;

  name: string;

  agentId?: string | null;

  /**
   * Makes this a calendar tool, which Roark runs against a connected calendar: it
   * takes no runtime and no inputs. Omit or null for any other tool; on update,
   * omitting it makes the tool an ordinary one.
   */
  calendar?: ToolUpdateParams.Calendar | null;

  /**
   * Makes this a device tool: the device the conversation is on runs it, with the
   * inputs the agent fills in. It takes no runtime, no calendar, no MCP server and
   * no transfer. Only a conversation started with channel device can use it. On
   * update, omitting it makes the tool an ordinary one.
   */
  device?: ToolUpdateParams.Device | null;

  expectedResult?: string | null;

  /**
   * What the tool does in tests: `REAL` really calls it, `MOCK` never does, and
   * `null` takes the choice back. Only for a tool with `runtime` or `mcp`: a choice
   * is refused with 400 on any other. Leave it out on an update to keep what is
   * chosen. Leave it out on a new tool and it starts as `MOCK` when a real call
   * could change data (`runtime.changesData`, or an `mcp` tool whose server does not
   * say that it only reads), and with no choice otherwise, which really calls it.
   * Send `null` to start one with no choice.
   */
  inTests?: 'REAL' | 'MOCK' | null;

  inputs?: Array<ToolUpdateParams.Input>;

  invocationCriteria?: string | null;

  /**
   * Makes this a tool on one of the project's MCP servers: it takes no runtime, no
   * inputs and no calendar, and the description replaces the server's own. On
   * update, omitting it makes the tool an ordinary one.
   */
  mcp?: ToolUpdateParams.Mcp | null;

  /**
   * Omit or null for a tool that is only graded
   */
  runtime?: ToolUpdateParams.Runtime | null;

  /**
   * Makes this a transfer tool: the agent puts the caller through to a person. It
   * takes no runtime, no calendar and no MCP server, and inputs only with a LOOKUP
   * destination (the inputs are sent in its request). Use only a number, SIP address
   * or URL the user gave: never make one up, since a wrong destination puts real
   * callers through to a stranger. On update, omitting it makes the tool an ordinary
   * one.
   */
  transfer?: ToolUpdateParams.Transfer | null;
}

export namespace ToolUpdateParams {
  /**
   * Makes this a calendar tool, which Roark runs against a connected calendar: it
   * takes no runtime and no inputs. Omit or null for any other tool; on update,
   * omitting it makes the tool an ordinary one.
   */
  export interface Calendar {
    appointmentTypes: Array<Calendar.AppointmentType>;

    calendarConnectionId: string;

    operation: 'CHECK_AVAILABILITY' | 'BOOK' | 'LOOKUP_BOOKING' | 'RESCHEDULE' | 'CANCEL' | 'LIST_BOOKINGS';

    messages?: Calendar.Messages;

    simulate?: boolean;
  }

  export namespace Calendar {
    export interface AppointmentType {
      name: string;

      /**
       * For a calendar with no scheduling of its own: the bookable target to book into
       */
      calendarTargetId?: string | null;

      durationMinutes?: number | null;

      /**
       * For Cal.com: the event type to book
       */
      eventTypeId?: number | null;

      /**
       * For Calendly: the event type to book, by URI
       */
      eventTypeUri?: string | null;

      /**
       * For GoHighLevel: the calendar to book into, by its own id
       */
      goHighLevelCalendar?: string | null;

      whenToUse?: string | null;
    }

    export interface Messages {
      before?: string | null;

      failure?: string | null;

      slow?: string | null;
    }
  }

  /**
   * Makes this a device tool: the device the conversation is on runs it, with the
   * inputs the agent fills in. It takes no runtime, no calendar, no MCP server and
   * no transfer. Only a conversation started with channel device can use it. On
   * update, omitting it makes the tool an ordinary one.
   */
  export interface Device {
    changesData?: boolean;

    messages?: Device.Messages;

    /**
     * How long the agent waits for the device, 1000 to 30000 ms. Omit for 10 seconds.
     */
    timeoutMs?: number | null;
  }

  export namespace Device {
    export interface Messages {
      before?: string | null;

      failure?: string | null;

      slow?: string | null;
    }
  }

  export interface Input {
    name: string;

    type: 'string' | 'number' | 'boolean';

    description?: string;

    required?: boolean;
  }

  /**
   * Makes this a tool on one of the project's MCP servers: it takes no runtime, no
   * inputs and no calendar, and the description replaces the server's own. On
   * update, omitting it makes the tool an ordinary one.
   */
  export interface Mcp {
    mcpServerId: string;

    /**
     * The tool as the server names it
     */
    tool: string;

    messages?: Mcp.Messages;
  }

  export namespace Mcp {
    export interface Messages {
      before?: string | null;

      failure?: string | null;

      slow?: string | null;
    }
  }

  /**
   * Omit or null for a tool that is only graded
   */
  export interface Runtime {
    request: Runtime.Request;

    changesData?: boolean;

    messages?: Runtime.Messages;

    responseFields?: Array<string> | null;
  }

  export namespace Runtime {
    export interface Request {
      url: string;

      body?: string | null;

      headers?: Array<Request.Header>;

      method?: 'POST' | 'PUT' | 'PATCH' | 'GET' | 'DELETE';

      timeoutMs?: number | null;
    }

    export namespace Request {
      export interface Header {
        name: string;

        value: string;
      }
    }

    export interface Messages {
      before?: string | null;

      failure?: string | null;

      slow?: string | null;
    }
  }

  /**
   * Makes this a transfer tool: the agent puts the caller through to a person. It
   * takes no runtime, no calendar and no MCP server, and inputs only with a LOOKUP
   * destination (the inputs are sent in its request). Use only a number, SIP address
   * or URL the user gave: never make one up, since a wrong destination puts real
   * callers through to a stranger. On update, omitting it makes the tool an ordinary
   * one.
   */
  export interface Transfer {
    destination: Transfer.UnionMember0 | Transfer.UnionMember1 | Transfer.UnionMember2;

    /**
     * What the person hears before the caller is connected, in the agent voice: {
     * "type": "TEXT", "text": "..." } (up to 300 characters) or { "type": "SUMMARY" }
     * for two sentences on the call so far. Leave it out or null to put the caller
     * straight through. Not available on speech-to-speech models.
     */
    briefing?: Transfer.UnionMember02 | Transfer.UnionMember12 | null;

    messages?: Transfer.Messages;
  }

  export namespace Transfer {
    export interface UnionMember0 {
      /**
       * US and Canada for now: +1 and ten digits
       */
      number: string;

      type: 'NUMBER';

      /**
       * Keys pressed once the line answers: 0-9, A-D, \*, #, and w (half a second) or W
       * (a second) to wait
       */
      extension?: string | null;
    }

    export interface UnionMember1 {
      type: 'SIP';

      uri: string;

      /**
       * X- headers sent with the call. X-Roark- is reserved.
       */
      headers?: Array<UnionMember1.Header>;
    }

    export namespace UnionMember1 {
      export interface Header {
        name: string;

        value: string;
      }
    }

    export interface UnionMember2 {
      /**
       * Sent when the agent transfers, with the inputs and a reason. Your server answers
       * 200 with { "destination": "+14155550100" } or a sip: address, and may add
       * "extension". To keep the caller with the agent, answer { "error": "what the
       * agent tells the caller" }.
       */
      request: UnionMember2.Request;

      type: 'LOOKUP';
    }

    export namespace UnionMember2 {
      /**
       * Sent when the agent transfers, with the inputs and a reason. Your server answers
       * 200 with { "destination": "+14155550100" } or a sip: address, and may add
       * "extension". To keep the caller with the agent, answer { "error": "what the
       * agent tells the caller" }.
       */
      export interface Request {
        url: string;

        body?: string | null;

        headers?: Array<Request.Header>;

        method?: 'POST' | 'PUT' | 'PATCH' | 'GET' | 'DELETE';

        timeoutMs?: number | null;
      }

      export namespace Request {
        export interface Header {
          name: string;

          value: string;
        }
      }
    }

    export interface UnionMember02 {
      text: string;

      type: 'TEXT';
    }

    export interface UnionMember12 {
      type: 'SUMMARY';
    }

    export interface Messages {
      before?: string | null;

      failure?: string | null;
    }
  }
}

export interface ToolListParams {
  /**
   * Only tools scoped to this agent
   */
  agentId?: string;

  /**
   * Include the built-in tools (default true)
   */
  includeBuiltIn?: 'true' | 'false';
}

export declare namespace Tool {
  export {
    type ToolCreateResponse as ToolCreateResponse,
    type ToolUpdateResponse as ToolUpdateResponse,
    type ToolListResponse as ToolListResponse,
    type ToolDeleteResponse as ToolDeleteResponse,
    type ToolGetByIDResponse as ToolGetByIDResponse,
    type ToolCreateParams as ToolCreateParams,
    type ToolUpdateParams as ToolUpdateParams,
    type ToolListParams as ToolListParams,
  };
}
