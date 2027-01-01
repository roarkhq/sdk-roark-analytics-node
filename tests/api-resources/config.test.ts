// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Roark from '@roarkanalytics/sdk';

const client = new Roark({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource config', () => {
  test('apply: only required params', async () => {
    const responsePromise = client.config.apply({ resources: [{ kind: 'agent', name: 'x' }] });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('apply: required and optional params', async () => {
    const response = await client.config.apply({
      resources: [
        {
          kind: 'agent',
          name: 'x',
          autoimprove: { autopilot: 'PREPARE', locked: ['PROMPT'] },
          customId: 'customId',
          description: 'description',
          deviceTools: {
            tools: [
              {
                description: 'x',
                name: 'x',
                answers: [
                  {
                    argumentMatch: { foo: 'string' },
                    message: 'message',
                    outcome: 'ANSWERS',
                    response: 'response',
                    responses: ['responses'],
                  },
                ],
                changesData: true,
                parameters: {
                  type: 'object',
                  $defs: { foo: { foo: 'string' } },
                  definitions: { foo: { foo: 'string' } },
                  properties: { foo: { foo: 'string' } },
                  required: ['required'],
                },
                timeoutMs: 1000,
              },
            ],
            name: 'Room 12',
            place: 'Hotel room 12. Lamps: desk (off), bed (on). Blinds: closed.',
            timezone: 'Europe/Malta',
          },
          displayName: 'displayName',
          endpoints: [
            {
              direction: 'INCOMING',
              environment: 'environment',
              outboundDialHttpRequestDefinition: 'x',
              outboundDialType: 'NONE',
              type: 'PHONE',
              value: 'x',
            },
          ],
          greeting: 'x',
          jobDescription: 'x',
          knowledgeBases: ['x'],
          language: 'xx',
          llm: { model: 'x', provider: 'OPENAI' },
          modalities: ['voice'],
          prompt: 'prompt',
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
            knowledgeBases: ['x'],
            language: 'xx',
            modalities: ['voice'],
            subAgents: [
              {
                key: 'x',
                handoffs: [{ description: 'x', to: 'x', history: 'SHARED', note: 'x', once: true }],
                isInitial: true,
                modelConfigs: [
                  {
                    llm: [{ model: 'x', provider: 'OPENAI' }],
                    stt: [{ model: 'x', provider: 'DEEPGRAM' }],
                    tts: [{ model: 'x', provider: 'CARTESIA', voiceId: 'x' }],
                    type: 'CASCADE',
                  },
                ],
                name: 'x',
                systemPrompt: 'systemPrompt',
                tools: ['x'],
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
          tools: ['x'],
          tts: { provider: 'CARTESIA', voiceId: 'x', model: 'x' },
          voice: 'x',
        },
      ],
      prune: true,
      saveAsDraft: true,
      source: {
        agents: [
          {
            name: 'name',
            file: 'roark/agents/lobby.yaml',
            project: 'project',
            valueFiles: [{ at: 'at', file: 'file' }],
          },
        ],
        branch: 'branch',
        commitSha: 'commitSha',
        origin: 'GITHUB_ACTIONS',
        repository: 'acme/voice-agents',
        repositoryHost: 'github.com',
        root: 'roark',
        whenUnchanged: 'SAVE_BRANCH',
      },
    });
  });

  test('diff: only required params', async () => {
    const responsePromise = client.config.diff({ resources: [{ kind: 'agent', name: 'x' }] });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('diff: required and optional params', async () => {
    const response = await client.config.diff({
      resources: [
        {
          kind: 'agent',
          name: 'x',
          autoimprove: { autopilot: 'PREPARE', locked: ['PROMPT'] },
          customId: 'customId',
          description: 'description',
          deviceTools: {
            tools: [
              {
                description: 'x',
                name: 'x',
                answers: [
                  {
                    argumentMatch: { foo: 'string' },
                    message: 'message',
                    outcome: 'ANSWERS',
                    response: 'response',
                    responses: ['responses'],
                  },
                ],
                changesData: true,
                parameters: {
                  type: 'object',
                  $defs: { foo: { foo: 'string' } },
                  definitions: { foo: { foo: 'string' } },
                  properties: { foo: { foo: 'string' } },
                  required: ['required'],
                },
                timeoutMs: 1000,
              },
            ],
            name: 'Room 12',
            place: 'Hotel room 12. Lamps: desk (off), bed (on). Blinds: closed.',
            timezone: 'Europe/Malta',
          },
          displayName: 'displayName',
          endpoints: [
            {
              direction: 'INCOMING',
              environment: 'environment',
              outboundDialHttpRequestDefinition: 'x',
              outboundDialType: 'NONE',
              type: 'PHONE',
              value: 'x',
            },
          ],
          greeting: 'x',
          jobDescription: 'x',
          knowledgeBases: ['x'],
          language: 'xx',
          llm: { model: 'x', provider: 'OPENAI' },
          modalities: ['voice'],
          prompt: 'prompt',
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
            knowledgeBases: ['x'],
            language: 'xx',
            modalities: ['voice'],
            subAgents: [
              {
                key: 'x',
                handoffs: [{ description: 'x', to: 'x', history: 'SHARED', note: 'x', once: true }],
                isInitial: true,
                modelConfigs: [
                  {
                    llm: [{ model: 'x', provider: 'OPENAI' }],
                    stt: [{ model: 'x', provider: 'DEEPGRAM' }],
                    tts: [{ model: 'x', provider: 'CARTESIA', voiceId: 'x' }],
                    type: 'CASCADE',
                  },
                ],
                name: 'x',
                systemPrompt: 'systemPrompt',
                tools: ['x'],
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
          tools: ['x'],
          tts: { provider: 'CARTESIA', voiceId: 'x', model: 'x' },
          voice: 'x',
        },
      ],
      prune: true,
      saveAsDraft: true,
      source: {
        agents: [
          {
            name: 'name',
            file: 'roark/agents/lobby.yaml',
            project: 'project',
            valueFiles: [{ at: 'at', file: 'file' }],
          },
        ],
        branch: 'branch',
        commitSha: 'commitSha',
        origin: 'GITHUB_ACTIONS',
        repository: 'acme/voice-agents',
        repositoryHost: 'github.com',
        root: 'roark',
        whenUnchanged: 'SAVE_BRANCH',
      },
    });
  });
});
