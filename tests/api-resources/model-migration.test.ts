// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Roark from '@roarkanalytics/sdk';

const client = new Roark({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource modelMigration', () => {
  test('create: only required params', async () => {
    const responsePromise = client.modelMigration.create({
      candidates: [{ model: 'gpt-5.1' }],
      currentModel: 'gpt-4.1',
      name: 'Move the payments agent',
      noCallerDetailsConfirmed: true,
      platformAnswers: { apiFamilyMayChange: 'YES', reasoningEffortPerPrompt: 'YES' },
      replaySetId: 'replaySetId',
      spendCapUsdMicros: 120000000,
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
    const response = await client.modelMigration.create({
      candidates: [{ model: 'gpt-5.1', helperReasoningEffort: 'none', reasoningEffort: 'low' }],
      currentModel: 'gpt-4.1',
      name: 'Move the payments agent',
      noCallerDetailsConfirmed: true,
      platformAnswers: {
        apiFamilyMayChange: 'YES',
        reasoningEffortPerPrompt: 'YES',
        handoverToSelf: 'CARRIES_ON',
      },
      replaySetId: 'replaySetId',
      spendCapUsdMicros: 120000000,
      namedModels: [{ model: 'gpt-4.1', recordedName: 'quillmere-prod-deployment' }],
      simulationAnswers: [{ answer: 'YES', questionId: 'questionId' }],
    });
  });

  test('list', async () => {
    const responsePromise = client.modelMigration.list();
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
      client.modelMigration.list(
        {
          after: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          limit: 20,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('answerQuestion: only required params', async () => {
    const responsePromise = client.modelMigration.answerQuestion('questionId', {
      migrationId: 'migrationId',
      resultVersion: 'resultVersion',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('answerQuestion: required and optional params', async () => {
    const response = await client.modelMigration.answerQuestion('questionId', {
      migrationId: 'migrationId',
      resultVersion: 'resultVersion',
      answerId: 'refuse',
      confirmedRerunUsdMicros: 840000,
      note: 'note',
    });
  });

  test('cancel', async () => {
    const responsePromise = client.modelMigration.cancel('migrationId');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('clearAnswer: only required params', async () => {
    const responsePromise = client.modelMigration.clearAnswer('questionId', { migrationId: 'migrationId' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('clearAnswer: required and optional params', async () => {
    const response = await client.modelMigration.clearAnswer('questionId', { migrationId: 'migrationId' });
  });

  test('continueRun', async () => {
    const responsePromise = client.modelMigration.continueRun('migrationId');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('continueRun: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.modelMigration.continueRun(
        'migrationId',
        {
          spendCapUsdMicros: 150000000,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('estimate: only required params', async () => {
    const responsePromise = client.modelMigration.estimate({
      candidates: [{ model: 'gpt-5.1' }],
      currentModel: 'gpt-4.1',
      platformAnswers: { apiFamilyMayChange: 'YES', reasoningEffortPerPrompt: 'YES' },
      replaySetId: 'replaySetId',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('estimate: required and optional params', async () => {
    const response = await client.modelMigration.estimate({
      candidates: [{ model: 'gpt-5.1', helperReasoningEffort: 'none', reasoningEffort: 'low' }],
      currentModel: 'gpt-4.1',
      platformAnswers: {
        apiFamilyMayChange: 'YES',
        reasoningEffortPerPrompt: 'YES',
        handoverToSelf: 'CARRIES_ON',
      },
      replaySetId: 'replaySetId',
      namedModels: [{ model: 'gpt-4.1', recordedName: 'quillmere-prod-deployment' }],
    });
  });

  test('finish', async () => {
    const responsePromise = client.modelMigration.finish('migrationId');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getByID', async () => {
    const responsePromise = client.modelMigration.getByID('migrationId');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getDownload: only required params', async () => {
    const responsePromise = client.modelMigration.getDownload('PROMPTS', { migrationId: 'migrationId' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getDownload: required and optional params', async () => {
    const response = await client.modelMigration.getDownload('PROMPTS', { migrationId: 'migrationId' });
  });

  test('listModels', async () => {
    const responsePromise = client.modelMigration.listModels();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('updateSpendCap: only required params', async () => {
    const responsePromise = client.modelMigration.updateSpendCap('migrationId', {
      spendCapUsdMicros: 150000000,
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('updateSpendCap: required and optional params', async () => {
    const response = await client.modelMigration.updateSpendCap('migrationId', {
      spendCapUsdMicros: 150000000,
    });
  });
});
