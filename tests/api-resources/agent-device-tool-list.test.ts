// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Roark from '@roarkanalytics/sdk';

const client = new Roark({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource agentDeviceToolList', () => {
  test('update: only required params', async () => {
    const responsePromise = client.agentDeviceToolList.update('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      tools: [{ changesData: true, description: 'x', name: 'x', timeoutMs: 1000 }],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('update: required and optional params', async () => {
    const response = await client.agentDeviceToolList.update('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      tools: [
        {
          changesData: true,
          description: 'x',
          name: 'x',
          timeoutMs: 1000,
          parameters: {
            type: 'object',
            $defs: { foo: { foo: 'string' } },
            definitions: { foo: { foo: 'string' } },
            properties: { foo: { foo: 'string' } },
            required: ['required'],
          },
        },
      ],
      name: 'Room 12',
      place: 'Hotel room 12. Lamps: desk (off), bed (on). Blinds: closed.',
      timezone: 'Europe/Malta',
    });
  });

  test('delete', async () => {
    const responsePromise = client.agentDeviceToolList.delete('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('get', async () => {
    const responsePromise = client.agentDeviceToolList.get('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
