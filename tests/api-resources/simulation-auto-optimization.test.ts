// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Roark from '@roarkanalytics/sdk';

const client = new Roark({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource simulationAutoOptimization', () => {
  test('list', async () => {
    const responsePromise = client.simulationAutoOptimization.list();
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
      client.simulationAutoOptimization.list(
        {
          after: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          limit: 1,
          simulationRunPlanJobId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          status: 'RUNNING',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('cancel', async () => {
    const responsePromise = client.simulationAutoOptimization.cancel('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getByID', async () => {
    const responsePromise = client.simulationAutoOptimization.getByID('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('start: only required params', async () => {
    const responsePromise = client.simulationAutoOptimization.start({
      maxRounds: 4,
      plan: {
        agentEndpoints: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
        direction: 'INBOUND',
        maxSimulationDurationSeconds: 300,
      },
      spendCapUsdMicros: 50000000,
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('start: required and optional params', async () => {
    const response = await client.simulationAutoOptimization.start({
      maxRounds: 4,
      plan: {
        agentEndpoints: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
        direction: 'INBOUND',
        maxSimulationDurationSeconds: 300,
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
        name: 'Billing regression',
        noResponseRetryBackoffSeconds: 90,
        personas: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
        rampUpSeconds: 60,
        scenarios: [
          {
            id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
            variables: { customerName: 'John Doe', appointmentDate: '2024-02-15' },
          },
        ],
        silenceTimeoutSeconds: 30,
      },
      spendCapUsdMicros: 50000000,
      capabilities: ['ADD_METRICS', 'EDIT_METRICS'],
      saveAsPlan: true,
    });
  });
});
