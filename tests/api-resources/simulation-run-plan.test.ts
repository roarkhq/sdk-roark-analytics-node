// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Roark from '@roarkanalytics/sdk';

const client = new Roark({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource simulationRunPlan', () => {
  test('create: only required params', async () => {
    const responsePromise = client.simulationRunPlan.create({
      agentEndpoints: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
      direction: 'INBOUND',
      maxSimulationDurationSeconds: 300,
      name: 'My Run Plan',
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
    const response = await client.simulationRunPlan.create({
      agentEndpoints: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
      direction: 'INBOUND',
      maxSimulationDurationSeconds: 300,
      name: 'My Run Plan',
      autoRun: false,
      callsPerSecond: 0.5,
      comparisonBaseline: 'NONE',
      comparisonProperty: 'BACKGROUND_NOISE',
      comparisonValues: [
        'NONE',
        { value: 'OFFICE', backgroundNoiseVolume: 0.6 },
        { value: 'DRIVING', backgroundNoiseVolume: 0.7 },
        { value: 'DRIVING', backgroundNoiseVolume: 1 },
      ],
      description: 'A run plan for testing inbound calls',
      endCallPhrases: ['goodbye'],
      endCallReasons: ['Order has been confirmed by the agent'],
      enrichWithLiveConversation: false,
      executionMode: 'PARALLEL',
      flowSequences: [
        {
          name: 'Book, modify, cancel',
          steps: [
            {
              edgeCase: { id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', slug: 'x' },
              id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              slug: 'x',
              variables: { accountNumber: '10042' },
            },
            {
              edgeCase: { id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', slug: 'x' },
              id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              slug: 'x',
              variables: { accountNumber: '10042' },
            },
          ],
          customers: [
            {
              personaId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              label: 'Emma Johnson',
              variables: { accountNumber: '10042' },
            },
          ],
          id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          iterationCount: 1,
          onStepFailure: 'STOP',
          waitBetweenStepsSeconds: 30,
        },
      ],
      flows: [
        {
          edgeCases: 'ALL',
          environmentOverrideId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          happyPath: true,
          id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          overrides: [
            { property: 'ACCENT', value: 'IN' },
            { property: 'BACKGROUND_NOISE', value: 'TRAIN' },
          ],
          personaId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          personaOverrideId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          slug: 'sf-prompt-injection',
          variables: { customerName: 'John Doe', appointmentDate: '2024-02-15' },
        },
      ],
      includeAutomaticMetrics: true,
      includeFlowMetrics: true,
      iterationCount: 1,
      maxConcurrentJobs: 5,
      maxInvalidatedRetries: 2,
      maxNoResponseRetries: 0,
      metrics: [
        {
          conversationSource: 'SIMULATED',
          id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          metricId: 'x',
          minPassRate: 80,
          runsOnFlows: 'SYSTEM',
          settings: {
            pronunciation: { listId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', strictness: 'STRICT' },
          },
          slug: 'x',
        },
      ],
      noResponseRetryBackoffSeconds: 90,
      notifications: {
        email: { enabled: true, recipients: ['qa-lead@example.com'] },
        slack: [{ channelId: 'C07ABCDEF12', channelName: 'qa-reports' }],
      },
      personas: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
      rampUpSeconds: 60,
      scenarios: [
        {
          id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          variables: { customerName: 'John Doe', appointmentDate: '2024-02-15' },
        },
      ],
      silenceTimeoutSeconds: 30,
    });
  });

  test('update', async () => {
    const responsePromise = client.simulationRunPlan.update('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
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
      client.simulationRunPlan.update(
        '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        {
          agentEndpoints: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
          callsPerSecond: 0.01,
          comparisonBaseline: 'comparisonBaseline',
          comparisonProperty: 'ACCENT',
          comparisonValues: [
            'NONE',
            { value: 'OFFICE', backgroundNoiseVolume: 0.6 },
            { value: 'DRIVING', backgroundNoiseVolume: 0.7 },
            { value: 'DRIVING', backgroundNoiseVolume: 1 },
          ],
          description: 'description',
          direction: 'INBOUND',
          endCallPhrases: ['endCallPhrases'],
          endCallReasons: ['endCallReasons'],
          enrichWithLiveConversation: true,
          executionMode: 'PARALLEL',
          flowSequences: [
            {
              name: 'Book, modify, cancel',
              steps: [
                {
                  edgeCase: { id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', slug: 'x' },
                  id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                  slug: 'x',
                  variables: { accountNumber: '10042' },
                },
                {
                  edgeCase: { id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', slug: 'x' },
                  id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                  slug: 'x',
                  variables: { accountNumber: '10042' },
                },
              ],
              customers: [
                {
                  personaId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                  label: 'Emma Johnson',
                  variables: { accountNumber: '10042' },
                },
              ],
              id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              iterationCount: 1,
              onStepFailure: 'STOP',
              waitBetweenStepsSeconds: 30,
            },
          ],
          flows: [
            {
              edgeCases: 'ALL',
              environmentOverrideId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              happyPath: true,
              id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              overrides: [
                { property: 'ACCENT', value: 'IN' },
                { property: 'BACKGROUND_NOISE', value: 'TRAIN' },
              ],
              personaId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              personaOverrideId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              slug: 'sf-prompt-injection',
              variables: { customerName: 'John Doe', appointmentDate: '2024-02-15' },
            },
          ],
          includeAutomaticMetrics: true,
          includeFlowMetrics: true,
          isHidden: true,
          iterationCount: 1,
          maxConcurrentJobs: 1,
          maxInvalidatedRetries: 0,
          maxNoResponseRetries: 0,
          maxSimulationDurationSeconds: 1,
          metrics: [
            {
              conversationSource: 'SIMULATED',
              id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              metricId: 'x',
              minPassRate: 80,
              runsOnFlows: 'SYSTEM',
              settings: {
                pronunciation: { listId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', strictness: 'STRICT' },
              },
              slug: 'x',
            },
          ],
          name: 'x',
          noResponseRetryBackoffSeconds: 30,
          notifications: {
            email: { enabled: true, recipients: ['qa-lead@example.com'] },
            slack: [{ channelId: 'C07ABCDEF12', channelName: 'qa-reports' }],
          },
          personas: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
          rampUpSeconds: 0,
          scenarios: [
            {
              id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              variables: { customerName: 'John Doe', appointmentDate: '2024-02-15' },
            },
          ],
          silenceTimeoutSeconds: 1,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('list', async () => {
    const responsePromise = client.simulationRunPlan.list();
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
      client.simulationRunPlan.list(
        {
          after: 'after',
          agentId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          limit: 20,
          searchText: 'searchText',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('delete', async () => {
    const responsePromise = client.simulationRunPlan.delete('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getByID', async () => {
    const responsePromise = client.simulationRunPlan.getByID('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
