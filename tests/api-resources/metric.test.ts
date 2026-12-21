// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Roark from '@roarkanalytics/sdk';

const client = new Roark({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource metric', () => {
  test('createDefinition: only required params', async () => {
    const responsePromise = client.metric.createDefinition({
      calculationType: 'LLM_JUDGE',
      name: 'Customer Satisfaction',
      outputType: 'BOOLEAN',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('createDefinition: required and optional params', async () => {
    const response = await client.metric.createDefinition({
      calculationType: 'LLM_JUDGE',
      name: 'Customer Satisfaction',
      outputType: 'BOOLEAN',
      analysisPackageId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      applicabilityCondition: 'applicabilityCondition',
      booleanFalseLabel: 'booleanFalseLabel',
      booleanTrueLabel: 'booleanTrueLabel',
      classificationOptions: [{ description: 'description', displayOrder: 0, label: 'label' }],
      gradesShortCalls: true,
      llmPrompt:
        'Evaluate whether the customer expressed satisfaction with the service provided.\n\n{{transcript}}\n\nContext: {{world_context}}',
      maxClassifications: 1,
      metricId: 'customer_satisfaction',
      participantRole: 'AGENT',
      scaleLabels: [
        {
          displayOrder: 0,
          label: 'label',
          rangeMax: 0,
          rangeMin: 0,
          colorHex: 'colorHex',
          description: 'description',
        },
      ],
      scaleMax: 0,
      scaleMin: 0,
      scope: 'GLOBAL',
      slug: 'customer_satisfaction',
      supportedContexts: ['CALL', 'TURN'],
    });
  });

  test('createPronunciationList: only required params', async () => {
    const responsePromise = client.metric.createPronunciationList({ language: 'en-US', name: 'Brand names' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('createPronunciationList: required and optional params', async () => {
    const response = await client.metric.createPronunciationList({
      language: 'en-US',
      name: 'Brand names',
      description: 'x',
      entries: [{ word: 'Roark', pronunciations: [{ ipa: 'ɹɔːɹk' }] }],
    });
  });

  test('deletePronunciationList', async () => {
    const responsePromise = client.metric.deletePronunciationList('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getPronunciationList', async () => {
    const responsePromise = client.metric.getPronunciationList('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('listDefinitions', async () => {
    const responsePromise = client.metric.listDefinitions();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('listDefinitions: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.metric.listDefinitions({ after: 'after', limit: 1 }, { path: '/_stainless_unknown_path' }),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('listPronunciationLists', async () => {
    const responsePromise = client.metric.listPronunciationLists();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('listPronunciationLists: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.metric.listPronunciationLists(
        {
          after: 'after',
          language: 'xx',
          limit: 1,
          searchText: 'x',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('replacePronunciationListEntries: only required params', async () => {
    const responsePromise = client.metric.replacePronunciationListEntries(
      '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      { entries: [{ word: 'Roark' }] },
    );
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('replacePronunciationListEntries: required and optional params', async () => {
    const response = await client.metric.replacePronunciationListEntries(
      '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      { entries: [{ word: 'Roark', pronunciations: [{ ipa: 'ɹɔːɹk' }] }] },
    );
  });

  test('updateDefinition', async () => {
    const responsePromise = client.metric.updateDefinition('idOrSlug');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('updateDefinition: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.metric.updateDefinition(
        'idOrSlug',
        {
          analysisPackageId: 'analysisPackageId',
          applicabilityCondition: 'applicabilityCondition',
          booleanFalseLabel: 'booleanFalseLabel',
          booleanTrueLabel: 'booleanTrueLabel',
          calcType: 'calcType',
          changeReason: 'changeReason',
          classificationOptions: [{ description: 'description', displayOrder: 0, label: 'label' }],
          formula: 'x',
          gradesShortCalls: true,
          httpRequest: {
            url: 'https://api.example.com/roark/checks/pin-changed',
            body: 'x',
            headers: { Authorization: 'Bearer sk_live_...' },
            maxAttempts: 1,
            method: 'GET',
            timeoutMs: 60000,
          },
          llmPrompt: 'llmPrompt',
          maxClassifications: 1,
          metricId: 'metricId',
          name: 'x',
          opensIssues: false,
          operator: 'LESS_THAN_OR_EQUALS',
          organizationId: 'organizationId',
          outputType: 'outputType',
          participantRole: 'participantRole',
          projectId: 'projectId',
          scaleLabels: [
            {
              displayOrder: 0,
              label: 'label',
              rangeMax: 0,
              rangeMin: 0,
              colorHex: 'colorHex',
              description: 'description',
            },
          ],
          scaleMax: 0,
          scaleMin: 0,
          scope: 'scope',
          slug: 'slug',
          source: 'source',
          sources: [
            {
              sourceMetricDefinitionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              sourceVariantId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
            },
          ],
          supportedContexts: ['CALL'],
          supportsMultipleVariants: 'supportsMultipleVariants',
          thresholdValue: '8000',
          toolDefinitionIds: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('updatePronunciationList', async () => {
    const responsePromise = client.metric.updatePronunciationList('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('updatePronunciationList: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.metric.updatePronunciationList(
        '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        {
          description: 'x',
          name: 'x',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });
});
