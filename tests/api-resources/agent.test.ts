// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Roark from '@roarkanalytics/sdk';

const client = new Roark({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource agent', () => {
  test('create: only required params', async () => {
    const responsePromise = client.agent.create({ name: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.agent.create({
      name: 'x',
      capabilities: ['APPOINTMENT_BOOKING'],
      customId: 'customId',
      description: 'description',
      endpoint: {
        direction: 'INCOMING',
        environment: 'environment',
        outboundDialHttpRequestDefinitionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        outboundDialType: 'NONE',
        value: 'value',
      },
      greeting: 'x',
      industry: 'HEALTHCARE',
      industryDescription: 'industryDescription',
      jobDescription: 'x',
      knowledgeBases: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
      language: 'xx',
      llm: { model: 'x', provider: 'OPENAI' },
      modalities: ['voice'],
      prompt: 'x',
      provider: 'roark',
      setUpMetrics: true,
      setUpTests: true,
      settings: {
        backgroundNoise: 'NONE',
        backgroundNoiseUrl: 'https://example.com',
        backgroundNoiseVolume: 0,
        callMaxDurationSeconds: 30,
        callSilenceTimeoutSeconds: 5,
        chatInactivityTimeoutSeconds: 60,
        chatMaxDurationSeconds: 30,
        deviceToolSource: 'AGENT',
        endCallGoodbyeMessage: 'x',
        endCallGoodbyeMode: 'MODEL_DECIDES',
        endDetectionPhrases: ['x'],
        endDetectionReasons: ['x'],
        firstMessage: 'x',
        firstMessageAudioUrl: 'https://example.com',
        firstMessageMode: 'SPEAK_TEXT',
        idleMaxCount: 1,
        idleMessages: ['x'],
        idleTimeoutSeconds: 1,
        interruptionMode: 'ALLOW',
        knowledgeBases: [
          { knowledgeBaseId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', pinnedContentHash: 'pinnedContentHash' },
        ],
        language: 'xx',
        modalities: ['voice'],
        subAgents: [
          {
            handoffs: [{ description: 'x', history: 'SHARED', note: 'x', once: true, to: 'main' }],
            isInitial: true,
            key: 'main',
            modelConfigs: [
              {
                llm: [{ model: 'x', provider: 'OPENAI', maxTokens: 1, temperature: 0 }],
                stt: [
                  {
                    model: 'x',
                    provider: 'DEEPGRAM',
                    endpointingMs: 10,
                    keyterms: ['x'],
                    smartFormat: true,
                    turnDetection: 'pipeline',
                  },
                ],
                tts: [
                  {
                    model: 'x',
                    provider: 'CARTESIA',
                    voiceId: 'x',
                    similarityBoost: 0,
                    speed: 0.5,
                    stability: 0,
                  },
                ],
                type: 'CASCADE',
              },
            ],
            name: 'x',
            systemPrompt: 'x',
            tools: [{ pinnedVersion: 1, toolDefinitionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
          },
        ],
        turnTaking: {
          aircaps: {
            endCertainty: 0.2,
            maxSilenceSecs: 0.5,
            speechEagerness: 'high',
            speechLevel: 0.3,
            stopSecs: 0,
          },
          deepgramFlux: { endCertainty: 0.5, maxSilenceSecs: 0.5 },
          elevenRealtime: { detector: 'roark' },
          geminiLive: {
            detector: 'roark',
            preSpeechSecs: 0,
            speechEagerness: 'high',
            speechPickup: 'easily',
            stopSecs: 0.1,
          },
          grokVoice: { detector: 'roark' },
          novaSonic: { detector: 'roark', speechEagerness: 'high' },
          openaiLive: { detector: 'roark', speechEagerness: 'high' },
          openaiRealtime: {
            detector: 'roark',
            noiseFilter: 'none',
            noiseFilterStrength: 0,
            preSpeechSecs: 0,
            speechLevel: 0,
            stopSecs: 0.2,
            type: 'pauses',
          },
          phonic: { detector: 'roark', interruptMinWords: 1, speechEagerness: 'high' },
          rimePrism: {
            detector: 'roark',
            interruptMinWords: 1,
            interruptPhrases: ['x'],
            maxSilenceSecs: 1,
            neverInterruptPhrases: ['x'],
            replyOpener: 'none',
            speechEagerness: 'auto',
            stopSecs: 0,
          },
          roark: { interruptMinSpeechSecs: 0.2, interruptMinWords: 1, interruptPhrases: ['x'] },
          smallestHydra: { detector: 'roark' },
          smallestPulse: {},
          soniox: { endReadiness: -1, endSooner: 'none', maxSilenceSecs: 0.5 },
          speechmaticsAgent: { stopSecs: 0.2 },
          ultravox: {
            detector: 'roark',
            interruptMinSpeechSecs: 0,
            speechLevel: 0.1,
            startSecs: 0,
            stopSecs: 0.096,
          },
        },
        vadMaxSilenceSecs: 0,
        vadStartSecs: 0,
        vadStopSecs: 0,
        voiceIsolationMode: 'OFF',
        voiceIsolationProvider: 'NEARFIELD',
        whileToolRunsAfterSeconds: 1,
        whileToolRunsMessage: 'x',
        whileToolRunsMode: 'MODEL_DECIDES',
      },
      stt: { model: 'x', provider: 'DEEPGRAM' },
      template: 'HOME_ASSISTANT',
      tools: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
      tts: { provider: 'CARTESIA', voiceId: 'x', model: 'x' },
      voice: 'x',
      websiteUrl: 'https://example.com',
    });
  });

  test('update', async () => {
    const responsePromise = client.agent.update('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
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
      client.agent.update(
        '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        {
          addKnowledgeBases: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          addTools: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          autoimprove: {
            autopilot: 'FIX_AND_GO_LIVE',
            autopilotGoLive: 'TEST_THEN_DEPLOY',
            goLive: 'TEST_THEN_DEPLOY',
            locked: ['PROMPT'],
          },
          capabilities: ['APPOINTMENT_BOOKING'],
          customId: 'customId',
          description: 'description',
          expectedLiveVersionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          greeting: 'x',
          industry: 'HEALTHCARE',
          industryDescription: 'industryDescription',
          knowledgeBases: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          language: 'xx',
          llm: { model: 'x', provider: 'OPENAI' },
          modalities: ['voice'],
          name: 'x',
          prompt: 'prompt',
          provider: 'roark',
          removeKnowledgeBases: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          removeTools: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          saveAsDraft: true,
          settings: {
            backgroundNoise: 'NONE',
            backgroundNoiseUrl: 'https://example.com',
            backgroundNoiseVolume: 0,
            callMaxDurationSeconds: 30,
            callSilenceTimeoutSeconds: 5,
            chatInactivityTimeoutSeconds: 60,
            chatMaxDurationSeconds: 30,
            deviceToolSource: 'AGENT',
            endCallGoodbyeMessage: 'x',
            endCallGoodbyeMode: 'MODEL_DECIDES',
            endDetectionPhrases: ['x'],
            endDetectionReasons: ['x'],
            firstMessage: 'x',
            firstMessageAudioUrl: 'https://example.com',
            firstMessageMode: 'SPEAK_TEXT',
            idleMaxCount: 1,
            idleMessages: ['x'],
            idleTimeoutSeconds: 1,
            interruptionMode: 'ALLOW',
            knowledgeBases: [
              {
                knowledgeBaseId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                pinnedContentHash: 'pinnedContentHash',
              },
            ],
            language: 'xx',
            modalities: ['voice'],
            subAgents: [
              {
                handoffs: [{ description: 'x', history: 'SHARED', note: 'x', once: true, to: 'main' }],
                isInitial: true,
                key: 'main',
                modelConfigs: [
                  {
                    llm: [{ model: 'x', provider: 'OPENAI', maxTokens: 1, temperature: 0 }],
                    stt: [
                      {
                        model: 'x',
                        provider: 'DEEPGRAM',
                        endpointingMs: 10,
                        keyterms: ['x'],
                        smartFormat: true,
                        turnDetection: 'pipeline',
                      },
                    ],
                    tts: [
                      {
                        model: 'x',
                        provider: 'CARTESIA',
                        voiceId: 'x',
                        similarityBoost: 0,
                        speed: 0.5,
                        stability: 0,
                      },
                    ],
                    type: 'CASCADE',
                  },
                ],
                name: 'x',
                systemPrompt: 'x',
                tools: [{ pinnedVersion: 1, toolDefinitionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
              },
            ],
            turnTaking: {
              aircaps: {
                endCertainty: 0.2,
                maxSilenceSecs: 0.5,
                speechEagerness: 'high',
                speechLevel: 0.3,
                stopSecs: 0,
              },
              deepgramFlux: { endCertainty: 0.5, maxSilenceSecs: 0.5 },
              elevenRealtime: { detector: 'roark' },
              geminiLive: {
                detector: 'roark',
                preSpeechSecs: 0,
                speechEagerness: 'high',
                speechPickup: 'easily',
                stopSecs: 0.1,
              },
              grokVoice: { detector: 'roark' },
              novaSonic: { detector: 'roark', speechEagerness: 'high' },
              openaiLive: { detector: 'roark', speechEagerness: 'high' },
              openaiRealtime: {
                detector: 'roark',
                noiseFilter: 'none',
                noiseFilterStrength: 0,
                preSpeechSecs: 0,
                speechLevel: 0,
                stopSecs: 0.2,
                type: 'pauses',
              },
              phonic: { detector: 'roark', interruptMinWords: 1, speechEagerness: 'high' },
              rimePrism: {
                detector: 'roark',
                interruptMinWords: 1,
                interruptPhrases: ['x'],
                maxSilenceSecs: 1,
                neverInterruptPhrases: ['x'],
                replyOpener: 'none',
                speechEagerness: 'auto',
                stopSecs: 0,
              },
              roark: { interruptMinSpeechSecs: 0.2, interruptMinWords: 1, interruptPhrases: ['x'] },
              smallestHydra: { detector: 'roark' },
              smallestPulse: {},
              soniox: { endReadiness: -1, endSooner: 'none', maxSilenceSecs: 0.5 },
              speechmaticsAgent: { stopSecs: 0.2 },
              ultravox: {
                detector: 'roark',
                interruptMinSpeechSecs: 0,
                speechLevel: 0.1,
                startSecs: 0,
                stopSecs: 0.096,
              },
            },
            vadMaxSilenceSecs: 0,
            vadStartSecs: 0,
            vadStopSecs: 0,
            voiceIsolationMode: 'OFF',
            voiceIsolationProvider: 'NEARFIELD',
            whileToolRunsAfterSeconds: 1,
            whileToolRunsMessage: 'x',
            whileToolRunsMode: 'MODEL_DECIDES',
          },
          stt: { model: 'x', provider: 'DEEPGRAM' },
          summary: 'x',
          tools: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          tts: { provider: 'CARTESIA', voiceId: 'x', model: 'x' },
          websiteUrl: 'https://example.com',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('list', async () => {
    const responsePromise = client.agent.list();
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
      client.agent.list(
        {
          after: 'after',
          limit: 1,
          provider: 'roark',
          searchText: 'searchText',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Roark.NotFoundError);
  });

  test('delete', async () => {
    const responsePromise = client.agent.delete('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getByID', async () => {
    const responsePromise = client.agent.getByID('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('listOptions', async () => {
    const responsePromise = client.agent.listOptions();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
