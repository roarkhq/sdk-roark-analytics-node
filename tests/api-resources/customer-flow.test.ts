// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Roark from '@roarkanalytics/sdk';

const client = new Roark({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource customerFlow', () => {
  test('create: only required params', async () => {
    const responsePromise = client.customerFlow.create({
      graph: [{ type: 'AGENT_TURN' }],
      title: 'Reschedule an appointment',
      type: 'SCRIPTED',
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
    const response = await client.customerFlow.create({
      graph: [
        {
          type: 'AGENT_TURN',
          content: 'content',
          endsCall: true,
          mergeIntoNodeIds: ['x'],
          nodeId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          offScriptPolicy: {
            maxAttempts: 1,
            reaction: 'STAY_SILENT',
            then: 'HANG_UP',
            sayLine: 'x',
            waitSeconds: 1,
          },
          ref: 'x',
          stage: { name: 'x', analyze: true, required: true },
          steps: [
            {
              type: 'AGENT_TURN',
              content: 'content',
              endsCall: true,
              mergeIntoNodeIds: ['x'],
              nodeId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              offScriptPolicy: {
                maxAttempts: 1,
                reaction: 'STAY_SILENT',
                then: 'HANG_UP',
                sayLine: 'x',
                waitSeconds: 1,
              },
              ref: 'x',
              stage: { name: 'x', analyze: true, required: true },
              steps: [
                {
                  type: 'AGENT_TURN',
                  content: 'content',
                  endsCall: true,
                  mergeIntoNodeIds: ['x'],
                  nodeId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                  offScriptPolicy: {
                    maxAttempts: 1,
                    reaction: 'STAY_SILENT',
                    then: 'HANG_UP',
                    sayLine: 'x',
                    waitSeconds: 1,
                  },
                  ref: 'x',
                  stage: { name: 'x', analyze: true, required: true },
                  steps: [
                    {
                      type: 'AGENT_TURN',
                      content: 'content',
                      endsCall: true,
                      mergeIntoNodeIds: [],
                      nodeId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                      offScriptPolicy: { maxAttempts: 1, reaction: 'STAY_SILENT', then: 'HANG_UP' },
                      ref: 'x',
                      stage: { name: 'x' },
                      steps: [],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
      title: 'Reschedule an appointment',
      type: 'SCRIPTED',
      agentExpectations: [{ prompt: 'The agent confirmed the new appointment time back to the customer' }],
      agentIds: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
      branchingMode: 'DETERMINISTIC',
      description: 'description',
      folderId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      offScriptPolicy: {
        maxAttempts: 1,
        reaction: 'STAY_SILENT',
        then: 'HANG_UP',
        sayLine: 'x',
        waitSeconds: 1,
      },
      scriptAdherence: 'LOOSE',
    });
  });

  test('update', async () => {
    const responsePromise = client.customerFlow.update('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('update: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.customerFlow.update(
        '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        {
          agentExpectations: [
            { prompt: 'The agent confirmed the new appointment time back to the customer' },
          ],
          agentIds: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          branchingMode: 'DETERMINISTIC',
          description: 'description',
          folderId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          offScriptPolicy: {
            maxAttempts: 1,
            reaction: 'STAY_SILENT',
            then: 'HANG_UP',
            sayLine: 'x',
            waitSeconds: 1,
          },
          scriptAdherence: 'LOOSE',
          title: 'x',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('list', async () => {
    const responsePromise = client.customerFlow.list();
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
      client.customerFlow.list(
        {
          after: 'after',
          agentId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          folderId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          includeSubfolders: 'true',
          includeSystem: 'true',
          limit: 1,
          searchText: 'searchText',
          type: 'SCRIPTED',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('delete', async () => {
    const responsePromise = client.customerFlow.delete('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('duplicate', async () => {
    const responsePromise = client.customerFlow.duplicate('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('duplicate: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.customerFlow.duplicate(
        '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        {
          agentIds: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          title: 'Reschedule an appointment (v2)',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('getByID', async () => {
    const responsePromise = client.customerFlow.getByID('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('replaceGraph: only required params', async () => {
    const responsePromise = client.customerFlow.replaceGraph('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      graph: [{ type: 'AGENT_TURN' }],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('replaceGraph: required and optional params', async () => {
    const response = await client.customerFlow.replaceGraph('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      graph: [
        {
          type: 'AGENT_TURN',
          content: 'content',
          endsCall: true,
          mergeIntoNodeIds: ['x'],
          nodeId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          offScriptPolicy: {
            maxAttempts: 1,
            reaction: 'STAY_SILENT',
            then: 'HANG_UP',
            sayLine: 'x',
            waitSeconds: 1,
          },
          ref: 'x',
          stage: { name: 'x', analyze: true, required: true },
          steps: [
            {
              type: 'AGENT_TURN',
              content: 'content',
              endsCall: true,
              mergeIntoNodeIds: ['x'],
              nodeId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              offScriptPolicy: {
                maxAttempts: 1,
                reaction: 'STAY_SILENT',
                then: 'HANG_UP',
                sayLine: 'x',
                waitSeconds: 1,
              },
              ref: 'x',
              stage: { name: 'x', analyze: true, required: true },
              steps: [
                {
                  type: 'AGENT_TURN',
                  content: 'content',
                  endsCall: true,
                  mergeIntoNodeIds: ['x'],
                  nodeId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                  offScriptPolicy: {
                    maxAttempts: 1,
                    reaction: 'STAY_SILENT',
                    then: 'HANG_UP',
                    sayLine: 'x',
                    waitSeconds: 1,
                  },
                  ref: 'x',
                  stage: { name: 'x', analyze: true, required: true },
                  steps: [
                    {
                      type: 'AGENT_TURN',
                      content: 'content',
                      endsCall: true,
                      mergeIntoNodeIds: [],
                      nodeId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                      offScriptPolicy: { maxAttempts: 1, reaction: 'STAY_SILENT', then: 'HANG_UP' },
                      ref: 'x',
                      stage: { name: 'x' },
                      steps: [],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
      allowUnmerge: true,
    });
  });

  test('updateHappyPath', async () => {
    const responsePromise = client.customerFlow.updateHappyPath('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('updateHappyPath: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.customerFlow.updateHappyPath(
        '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        {
          additionalExpectations: [
            { prompt: 'The agent confirmed the new appointment time back to the customer' },
          ],
          environmentId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          holdInstructions: 'Hold whenever the agent is processing a credit card number and says okay.',
          holdMaxSeconds: 30,
          holdMode: 'CUSTOM',
          includeFlowExpectations: true,
          openingLine: 'openingLine',
          personaOverrideId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          precededByCustomerFlowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          precededByCustomerFlowVariantId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          prompt: 'prompt',
          title: 'x',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });
});
