// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Roark from '@roarkanalytics/sdk';

const client = new Roark({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource call', () => {
  test('create: only required params', async () => {
    const responsePromise = client.call.create({
      callDirection: 'INBOUND',
      interfaceType: 'PHONE',
      recordingUrl: 'https://example.com',
      startedAt: 'startedAt',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.call.create({
      callDirection: 'INBOUND',
      interfaceType: 'PHONE',
      recordingUrl: 'https://example.com',
      startedAt: 'startedAt',
      agent: {
        roarkId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        endpoint: { id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
        models: [
          { kind: 'LLM', provider: 'OPENAI', model: 'gpt-4.1' },
          { kind: 'STT', provider: 'DEEPGRAM', model: 'nova-3' },
          {
            kind: 'TTS',
            provider: 'CARTESIA',
            model: 'sonic-3',
            voiceId: 'a0e99841-438c-4a64-b679-ae501e7d6091',
          },
        ],
        prompt: { resolvedPrompt: 'resolvedPrompt' },
      },
      agents: [
        {
          roarkId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          endpoint: { id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
          models: [
            { kind: 'LLM', provider: 'OPENAI', model: 'gpt-4.1' },
            { kind: 'STT', provider: 'DEEPGRAM', model: 'nova-3' },
            {
              kind: 'TTS',
              provider: 'CARTESIA',
              model: 'sonic-3',
              voiceId: 'a0e99841-438c-4a64-b679-ae501e7d6091',
            },
          ],
          prompt: { resolvedPrompt: 'resolvedPrompt' },
        },
      ],
      customer: { phoneNumberE164: 'phoneNumberE164', externalId: 'x', label: 'label' },
      customers: [{ phoneNumberE164: 'phoneNumberE164', externalId: 'x', label: 'label' }],
      endedStatus: 'PARTICIPANTS_DID_NOT_SPEAK',
      externalId: 'externalId',
      livekitRoomId: 'livekitRoomId',
      properties: { foo: 'string' },
      stereoRecordingUrl: 'https://example.com',
      toolInvocations: [
        {
          name: 'name',
          parameters: { foo: 'string' },
          result: 'string',
          startOffsetMs: 0,
          agent: { customId: 'customId', roarkId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
          description: 'description',
          endOffsetMs: 0,
          isError: true,
        },
      ],
      transcript: [
        {
          endOffsetMs: 0,
          role: 'AGENT',
          startOffsetMs: 0,
          text: 'text',
          agent: { customId: 'customId', roarkId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
          languageCode: 'languageCode',
          payload: { foo: 'string' },
        },
      ],
      vapiCallId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
  });

  test('list', async () => {
    const responsePromise = client.call.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.call.list(
        {
          after:
            'eyJzb3J0VmFsdWUiOiIyMDI1LTAxLTE1VDEwOjAwOjAwLjAwMDAwMFoiLCJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9',
          agentId: '550e8400-e29b-41d4-a716-446655440000,660e8400-e29b-41d4-a716-446655440001',
          countedInResults: 'true',
          excludeHiddenRuns: 'true',
          interfaceType: 'DEVICE',
          limit: 20,
          properties: { plan_tier: { exists: false }, agent_name: { eq: 'Billing Bot' } },
          searchText: 'billing inquiry',
          simulationRunPlanIds: '770e8400-e29b-41d4-a716-446655440002',
          simulationRunPlanJobId: '550e8400-e29b-41d4-a716-446655440000',
          simulationRunPlanJobIds:
            '550e8400-e29b-41d4-a716-446655440000,660e8400-e29b-41d4-a716-446655440001',
          sortBy: 'createdAt',
          sortDirection: 'desc',
          status: 'ENDED',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('delete', async () => {
    const responsePromise = client.call.delete('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('appendToolInvocations: only required params', async () => {
    const responsePromise = client.call.appendToolInvocations('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      toolInvocations: [{ name: 'name', parameters: { foo: 'string' }, result: 'string', startOffsetMs: 0 }],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('appendToolInvocations: required and optional params', async () => {
    const response = await client.call.appendToolInvocations('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      toolInvocations: [
        {
          name: 'name',
          parameters: { foo: 'string' },
          result: 'string',
          startOffsetMs: 0,
          agent: { customId: 'customId', roarkId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
          description: 'description',
          endOffsetMs: 0,
          isError: true,
        },
      ],
      metrics: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
    });
  });

  test('batchDelete: only required params', async () => {
    const responsePromise = client.call.batchDelete({
      callIds: ['550e8400-e29b-41d4-a716-446655440000', '660e8400-e29b-41d4-a716-446655440001'],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('batchDelete: required and optional params', async () => {
    const response = await client.call.batchDelete({
      callIds: ['550e8400-e29b-41d4-a716-446655440000', '660e8400-e29b-41d4-a716-446655440001'],
    });
  });

  test('getByID', async () => {
    const responsePromise = client.call.getByID('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getCost', async () => {
    const responsePromise = client.call.getCost('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getTranscript', async () => {
    const responsePromise = client.call.getTranscript('callId');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getTranscript: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.call.getTranscript(
        'callId',
        {
          source: 'ROARK_POST_CALL',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('listMetrics', async () => {
    const responsePromise = client.call.listMetrics('callId');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('listMetrics: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.call.listMetrics(
        'callId',
        {
          flatten: 'flatten',
          status: 'success',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('listSentimentRuns', async () => {
    const responsePromise = client.call.listSentimentRuns('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('updateProperties: only required params', async () => {
    const responsePromise = client.call.updateProperties('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      properties: { partner_outcome: 'apr_returned', delivered_apr: '21.99' },
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('updateProperties: required and optional params', async () => {
    const response = await client.call.updateProperties('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      properties: { partner_outcome: 'apr_returned', delivered_apr: '21.99' },
      metrics: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
    });
  });
});
