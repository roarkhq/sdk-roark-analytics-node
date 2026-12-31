// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { RequestInit, RequestInfo, BodyInit } from './internal/builtin-types';
import type { HTTPMethod, PromiseOrValue, MergedRequestInit, FinalizedRequestInit } from './internal/types';
import { uuid4 } from './internal/utils/uuid';
import { validatePositiveInteger, isAbsoluteURL, safeJSON } from './internal/utils/values';
import { sleep } from './internal/utils/sleep';
export type { Logger, LogLevel } from './internal/utils/log';
import { castToError, isAbortError } from './internal/errors';
import type { APIResponseProps } from './internal/parse';
import { getPlatformHeaders } from './internal/detect-platform';
import * as Shims from './internal/shims';
import * as Opts from './internal/request-options';
import { stringifyQuery } from './internal/utils/query';
import { VERSION } from './version';
import * as Errors from './core/error';
import * as Uploads from './core/uploads';
import * as API from './resources/index';
import { APIPromise } from './core/api-promise';
import {
  Agent,
  AgentCreateParams,
  AgentCreateResponse,
  AgentDeleteResponse,
  AgentGetByIDResponse,
  AgentListOptionsResponse,
  AgentListParams,
  AgentListResponse,
  AgentUpdateParams,
  AgentUpdateResponse,
} from './resources/agent';
import { AgentAutoimproveSuite, AgentAutoimproveSuiteGetResponse } from './resources/agent-autoimprove-suite';
import {
  AgentConfig,
  AgentConfigDeleteStagingResponse,
  AgentConfigGetByIDResponse,
  AgentConfigListResponse,
  AgentConfigPromoteResponse,
  AgentConfigResolveParams,
  AgentConfigResolveResponse,
  AgentConfigUpdateParams,
  AgentConfigUpdateResponse,
  ManagedAgentConfigRevision,
} from './resources/agent-config';
import {
  AgentConnection,
  AgentConnectionCancelBackfillParams,
  AgentConnectionCancelBackfillResponse,
  AgentConnectionCreateBackfillParams,
  AgentConnectionCreateBackfillResponse,
  AgentConnectionCreateParams,
  AgentConnectionCreateResponse,
  AgentConnectionDeleteResponse,
  AgentConnectionDiscoverParams,
  AgentConnectionDiscoverResponse,
  AgentConnectionGetByIDResponse,
  AgentConnectionListBackfillsResponse,
  AgentConnectionListParams,
  AgentConnectionListProvidersResponse,
  AgentConnectionListResponse,
  AgentConnectionUpdateParams,
  AgentConnectionUpdateResponse,
} from './resources/agent-connection';
import {
  AgentConversation,
  AgentConversationCreateParams,
  AgentConversationCreateResponse,
} from './resources/agent-conversation';
import {
  AgentDeviceToolList,
  AgentDeviceToolListDeleteResponse,
  AgentDeviceToolListGetResponse,
  AgentDeviceToolListUpdateParams,
  AgentDeviceToolListUpdateResponse,
} from './resources/agent-device-tool-list';
import {
  AgentDraft,
  AgentDraftCreateParams,
  AgentDraftCreateResponse,
  AgentDraftDeleteResponse,
  AgentDraftGetResponse,
  AgentDraftPublishParams,
  AgentDraftPublishResponse,
  AgentDraftUpdateParams,
  AgentDraftUpdateResponse,
} from './resources/agent-draft';
import {
  AgentEndpoint,
  AgentEndpointCreateParams,
  AgentEndpointCreateResponse,
  AgentEndpointDeleteResponse,
  AgentEndpointGetByIDResponse,
  AgentEndpointListParams,
  AgentEndpointListResponse,
  AgentEndpointUpdateParams,
  AgentEndpointUpdateResponse,
} from './resources/agent-endpoint';
import {
  AgentPrompt,
  AgentPromptListResponse,
  AgentPromptListVersionsParams,
  AgentPromptListVersionsResponse,
  AgentPromptUpdateParams,
  AgentPromptUpdateResponse,
} from './resources/agent-prompt';
import { AgentTimeline, AgentTimelineGetParams, AgentTimelineGetResponse } from './resources/agent-timeline';
import {
  AgentVersion,
  AgentVersionGetByIDParams,
  AgentVersionGetByIDResponse,
  AgentVersionListParams,
  AgentVersionListResponse,
  AgentVersionRollbackParams,
  AgentVersionRollbackResponse,
} from './resources/agent-version';
import {
  Analytics,
  AnalyticsGetSchemaResponse,
  AnalyticsQueryParams,
  AnalyticsQueryResponse,
} from './resources/analytics';
import {
  AutoimproveJob,
  AutoimproveJobAnswerQuestionParams,
  AutoimproveJobAnswerQuestionResponse,
  AutoimproveJobCancelResponse,
  AutoimproveJobCreateParams,
  AutoimproveJobCreatePullRequestResponse,
  AutoimproveJobCreateResponse,
  AutoimproveJobDismissParams,
  AutoimproveJobDismissResponse,
  AutoimproveJobEffect,
  AutoimproveJobGetByIDResponse,
  AutoimproveJobListResponse,
  AutoimproveJobPromoteResponse,
  AutoimproveJobPullRequest,
  AutoimproveJobRollbackParams,
  AutoimproveJobRollbackResponse,
  AutoimproveJobSendGuidanceParams,
  AutoimproveJobSendGuidanceResponse,
  AutoimproveLogEntry,
} from './resources/autoimprove-job';
import {
  Benchmark,
  BenchmarkGetLeaderboardParams,
  BenchmarkGetLeaderboardResponse,
  BenchmarkGetTargetParams,
  BenchmarkGetTargetResponse,
  BenchmarkListMetricsParams,
  BenchmarkListMetricsResponse,
  BenchmarkListSuitesResponse,
  BenchmarkListTargetHistoryParams,
  BenchmarkListTargetHistoryResponse,
  BenchmarkListTargetScoreSamplesParams,
  BenchmarkListTargetScoreSamplesResponse,
} from './resources/benchmark';
import {
  CalendarConnection,
  CalendarConnectionCheckResponse,
  CalendarConnectionCreateParams,
  CalendarConnectionCreateResponse,
  CalendarConnectionCreateTargetParams,
  CalendarConnectionCreateTargetResponse,
  CalendarConnectionDeleteResponse,
  CalendarConnectionDeleteTargetParams,
  CalendarConnectionDeleteTargetResponse,
  CalendarConnectionGetByIDResponse,
  CalendarConnectionGetTargetParams,
  CalendarConnectionGetTargetResponse,
  CalendarConnectionListCalendarsResponse,
  CalendarConnectionListParams,
  CalendarConnectionListResponse,
  CalendarConnectionListTargetsResponse,
  CalendarConnectionStartCalendlyOauthParams,
  CalendarConnectionStartCalendlyOauthResponse,
  CalendarConnectionStartGoogleOauthParams,
  CalendarConnectionStartGoogleOauthResponse,
  CalendarConnectionUpdateParams,
  CalendarConnectionUpdateResponse,
  CalendarConnectionUpdateTargetParams,
  CalendarConnectionUpdateTargetResponse,
} from './resources/calendar-connection';
import {
  Call,
  CallAppendToolInvocationsParams,
  CallAppendToolInvocationsResponse,
  CallBatchDeleteParams,
  CallBatchDeleteResponse,
  CallCreateParams,
  CallCreateResponse,
  CallDeleteResponse,
  CallGetByIDResponse,
  CallGetCostResponse,
  CallGetTranscriptParams,
  CallGetTranscriptResponse,
  CallListMetricsParams,
  CallListMetricsResponse,
  CallListParams,
  CallListResponse,
  CallListSentimentRunsResponse,
  CallUpdatePropertiesParams,
  CallUpdatePropertiesResponse,
} from './resources/call';
import {
  Bundle,
  Config,
  ConfigApplyParams,
  ConfigApplyResponse,
  ConfigDiffParams,
  ConfigDiffResponse,
  ConfigFlowStep,
} from './resources/config';
import { Conversation, ConversationGetByIDResponse } from './resources/conversation';
import {
  Customer,
  CustomerClearAttributeParams,
  CustomerClearAttributeResponse,
  CustomerCreateFieldParams,
  CustomerCreateFieldResponse,
  CustomerDeleteFieldResponse,
  CustomerDeleteResponse,
  CustomerGetByIDResponse,
  CustomerListConversationsParams,
  CustomerListConversationsResponse,
  CustomerListFieldsResponse,
  CustomerListParams,
  CustomerListResponse,
  CustomerSetAttributeParams,
  CustomerSetAttributeResponse,
  CustomerUnlockAttributeParams,
  CustomerUnlockAttributeResponse,
  CustomerUpdateFieldParams,
  CustomerUpdateFieldResponse,
  CustomerUpdateNotesParams,
  CustomerUpdateNotesResponse,
} from './resources/customer';
import {
  CustomerFlow,
  CustomerFlowCreateParams,
  CustomerFlowCreateResponse,
  CustomerFlowDeleteResponse,
  CustomerFlowDuplicateParams,
  CustomerFlowDuplicateResponse,
  CustomerFlowGetByIDResponse,
  CustomerFlowListParams,
  CustomerFlowListResponse,
  CustomerFlowReplaceGraphParams,
  CustomerFlowReplaceGraphResponse,
  CustomerFlowUpdateHappyPathParams,
  CustomerFlowUpdateHappyPathResponse,
  CustomerFlowUpdateParams,
  CustomerFlowUpdateResponse,
  FlowStep,
} from './resources/customer-flow';
import {
  CustomerFlowEdgeCase,
  CustomerFlowEdgeCaseAddParams,
  CustomerFlowEdgeCaseAddResponse,
  CustomerFlowEdgeCasePromoteParams,
  CustomerFlowEdgeCasePromoteResponse,
  CustomerFlowEdgeCaseRemoveParams,
  CustomerFlowEdgeCaseRemoveResponse,
  CustomerFlowEdgeCaseUpdateParams,
  CustomerFlowEdgeCaseUpdateResponse,
} from './resources/customer-flow-edge-case';
import {
  CustomerFlowFolder,
  CustomerFlowFolderCreateParams,
  CustomerFlowFolderCreateResponse,
  CustomerFlowFolderDeleteResponse,
  CustomerFlowFolderListResponse,
  CustomerFlowFolderUpdateParams,
  CustomerFlowFolderUpdateResponse,
} from './resources/customer-flow-folder';
import {
  Dashboard,
  DashboardCreateParams,
  DashboardCreateResponse,
  DashboardCreateWidgetParams,
  DashboardCreateWidgetResponse,
  DashboardDeleteResponse,
  DashboardDeleteWidgetParams,
  DashboardDeleteWidgetResponse,
  DashboardGetByIDResponse,
  DashboardGetDataParams,
  DashboardGetDataResponse,
  DashboardGetWidgetDataParams,
  DashboardGetWidgetDataResponse,
  DashboardListResponse,
  DashboardUpdateParams,
  DashboardUpdateResponse,
  DashboardUpdateWidgetParams,
  DashboardUpdateWidgetResponse,
} from './resources/dashboard';
import { Health, HealthGetResponse } from './resources/health';
import {
  HTTPRequestDefinition,
  HTTPRequestDefinitionCreateParams,
  HTTPRequestDefinitionCreateResponse,
  HTTPRequestDefinitionGetByIDResponse,
  HTTPRequestDefinitionListParams,
  HTTPRequestDefinitionListResponse,
  HTTPRequestDefinitionUpdateParams,
  HTTPRequestDefinitionUpdateResponse,
} from './resources/http-request-definition';
import {
  KnowledgeBase,
  KnowledgeBaseCreateParams,
  KnowledgeBaseCreateResponse,
  KnowledgeBaseDeleteResponse,
  KnowledgeBaseGetByIDResponse,
  KnowledgeBaseListParams,
  KnowledgeBaseListResponse,
  KnowledgeBaseUpdateParams,
  KnowledgeBaseUpdateResponse,
} from './resources/knowledge-base';
import {
  LiveReport,
  LiveReportCreateParams,
  LiveReportCreateResponse,
  LiveReportDeleteResponse,
  LiveReportDocumentDetail,
  LiveReportGetByIDResponse,
  LiveReportGetDocumentParams,
  LiveReportGetDocumentResponse,
  LiveReportListDocumentsParams,
  LiveReportListDocumentsResponse,
  LiveReportListParams,
  LiveReportListResponse,
  LiveReportRunParams,
  LiveReportRunResponse,
  LiveReportUpdateParams,
  LiveReportUpdateResponse,
} from './resources/live-report';
import {
  McpServer,
  McpServerCreateParams,
  McpServerCreateResponse,
  McpServerDeleteResponse,
  McpServerDiscoverParams,
  McpServerDiscoverResponse,
  McpServerGetByIDResponse,
  McpServerListResponse,
  McpServerRefreshResponse,
  McpServerUpdateParams,
  McpServerUpdateResponse,
} from './resources/mcp-server';
import {
  Me,
  MeCreateAPIKeyParams,
  MeCreateAPIKeyResponse,
  MeGetResponse,
  MeListAPIKeysParams,
  MeListAPIKeysResponse,
  MeRevokeAPIKeyResponse,
} from './resources/me';
import {
  Metric,
  MetricCreateDefinitionParams,
  MetricCreateDefinitionResponse,
  MetricCreatePronunciationListParams,
  MetricCreatePronunciationListResponse,
  MetricDeletePronunciationListResponse,
  MetricGetPronunciationListResponse,
  MetricListDefinitionsParams,
  MetricListDefinitionsResponse,
  MetricListPronunciationListsParams,
  MetricListPronunciationListsResponse,
  MetricReplacePronunciationListEntriesParams,
  MetricReplacePronunciationListEntriesResponse,
  MetricUpdateDefinitionParams,
  MetricUpdateDefinitionResponse,
  MetricUpdatePronunciationListParams,
  MetricUpdatePronunciationListResponse,
} from './resources/metric';
import {
  MetricCollectionJob,
  MetricCollectionJobCancelResponse,
  MetricCollectionJobCreateParams,
  MetricCollectionJobCreateResponse,
  MetricCollectionJobEstimateParams,
  MetricCollectionJobEstimateResponse,
  MetricCollectionJobGetByIDResponse,
  MetricCollectionJobListParams,
  MetricCollectionJobListResponse,
} from './resources/metric-collection-job';
import {
  MetricPolicy,
  MetricPolicyCreateParams,
  MetricPolicyCreateResponse,
  MetricPolicyDeleteResponse,
  MetricPolicyGetByIDResponse,
  MetricPolicyListParams,
  MetricPolicyListResponse,
  MetricPolicyUpdateParams,
  MetricPolicyUpdateResponse,
} from './resources/metric-policy';
import {
  MetricVariant,
  MetricVariantCreateParams,
  MetricVariantCreateResponse,
  MetricVariantDeleteParams,
  MetricVariantDeleteResponse,
  MetricVariantGetByIDParams,
  MetricVariantGetByIDResponse,
  MetricVariantListResponse,
  MetricVariantUpdateParams,
  MetricVariantUpdateResponse,
} from './resources/metric-variant';
import {
  ModelMigration,
  ModelMigrationAnswerQuestionParams,
  ModelMigrationAnswerQuestionResponse,
  ModelMigrationCancelResponse,
  ModelMigrationClearAnswerParams,
  ModelMigrationClearAnswerResponse,
  ModelMigrationContinueRunParams,
  ModelMigrationContinueRunResponse,
  ModelMigrationCreateParams,
  ModelMigrationCreateResponse,
  ModelMigrationEstimateParams,
  ModelMigrationEstimateResponse,
  ModelMigrationFinishResponse,
  ModelMigrationGetByIDResponse,
  ModelMigrationGetDownloadParams,
  ModelMigrationGetDownloadResponse,
  ModelMigrationListModelsResponse,
  ModelMigrationListParams,
  ModelMigrationListResponse,
  ModelMigrationUpdateSpendCapParams,
  ModelMigrationUpdateSpendCapResponse,
} from './resources/model-migration';
import {
  ModelMigrationReplaySet,
  ModelMigrationReplaySetCreateParams,
  ModelMigrationReplaySetCreateResponse,
  ModelMigrationReplaySetGetByIDResponse,
  ModelMigrationReplaySetListResponse,
  ModelMigrationReplaySetSubmitResponse,
} from './resources/model-migration-replay-set';
import {
  PhoneNumber,
  PhoneNumberCreateParams,
  PhoneNumberCreateResponse,
  PhoneNumberDeleteResponse,
  PhoneNumberGetAllowanceParams,
  PhoneNumberGetAllowanceResponse,
  PhoneNumberListAvailableParams,
  PhoneNumberListAvailableResponse,
  PhoneNumberListParams,
  PhoneNumberListResponse,
  PhoneNumberRefreshVerificationResponse,
  PhoneNumberUpdateParams,
  PhoneNumberUpdateResponse,
} from './resources/phone-number';
import {
  PhoneNumberEndUser,
  PhoneNumberEndUserCreateDocumentUploadParams,
  PhoneNumberEndUserCreateDocumentUploadResponse,
  PhoneNumberEndUserCreateParams,
  PhoneNumberEndUserCreateResponse,
  PhoneNumberEndUserGetParams,
  PhoneNumberEndUserGetResponse,
} from './resources/phone-number-end-user';
import { Project, ProjectListResponse } from './resources/project';
import {
  Simulation,
  SimulationAnswerResourceGenerationParams,
  SimulationAnswerResourceGenerationResponse,
  SimulationCancelResourceGenerationResponse,
  SimulationGenerateResourcesParams,
  SimulationGenerateResourcesResponse,
  SimulationGetResourceGenerationResponse,
  SimulationGuideResourceGenerationParams,
  SimulationGuideResourceGenerationResponse,
  SimulationListResourceGenerationsParams,
  SimulationListResourceGenerationsResponse,
  SimulationMockToolParams,
  SimulationMockToolResponse,
  SimulationRunParams,
  SimulationRunResponse,
} from './resources/simulation';
import { SimulationAudioClip, SimulationAudioClipListResponse } from './resources/simulation-audio-clip';
import {
  SimulationAutoOptimization,
  SimulationAutoOptimizationCancelResponse,
  SimulationAutoOptimizationGetByIDResponse,
  SimulationAutoOptimizationListParams,
  SimulationAutoOptimizationListResponse,
  SimulationAutoOptimizationStartParams,
  SimulationAutoOptimizationStartResponse,
} from './resources/simulation-auto-optimization';
import {
  SimulationEnvironment,
  SimulationEnvironmentCreateParams,
  SimulationEnvironmentCreateResponse,
  SimulationEnvironmentDeleteResponse,
  SimulationEnvironmentGetByIDResponse,
  SimulationEnvironmentListParams,
  SimulationEnvironmentListResponse,
  SimulationEnvironmentUpdateParams,
  SimulationEnvironmentUpdateResponse,
} from './resources/simulation-environment';
import {
  SimulationGroup,
  SimulationGroupCreateParams,
  SimulationGroupCreateResponse,
  SimulationGroupDeleteResponse,
  SimulationGroupGetByIDResponse,
  SimulationGroupListParams,
  SimulationGroupListResponse,
  SimulationGroupRunResponse,
  SimulationGroupUpdateParams,
  SimulationGroupUpdateResponse,
} from './resources/simulation-group';
import {
  SimulationJob,
  SimulationJobGetByIDResponse,
  SimulationJobLookupParams,
  SimulationJobLookupResponse,
} from './resources/simulation-job';
import {
  SimulationJobToolMock,
  SimulationJobToolMockListResponse,
} from './resources/simulation-job-tool-mock';
import {
  SimulationPersona,
  SimulationPersonaCreateParams,
  SimulationPersonaCreateResponse,
  SimulationPersonaGetByIDResponse,
  SimulationPersonaListParams,
  SimulationPersonaListResponse,
  SimulationPersonaUpdateParams,
  SimulationPersonaUpdateResponse,
} from './resources/simulation-persona';
import {
  SimulationPhoneNumber,
  SimulationPhoneNumberListResponse,
} from './resources/simulation-phone-number';
import {
  SimulationRunGroup,
  SimulationRunGroupCreateParams,
  SimulationRunGroupCreateResponse,
  SimulationRunGroupDeleteResponse,
  SimulationRunGroupGetByIDResponse,
  SimulationRunGroupListParams,
  SimulationRunGroupListResponse,
  SimulationRunGroupRegenerateReportResponse,
} from './resources/simulation-run-group';
import {
  SimulationRunPlan,
  SimulationRunPlanCreateParams,
  SimulationRunPlanCreateResponse,
  SimulationRunPlanDeleteResponse,
  SimulationRunPlanGetByIDResponse,
  SimulationRunPlanListParams,
  SimulationRunPlanListResponse,
  SimulationRunPlanUpdateParams,
  SimulationRunPlanUpdateResponse,
} from './resources/simulation-run-plan';
import {
  SimulationRunPlanJob,
  SimulationRunPlanJobCancelResponse,
  SimulationRunPlanJobCreateDebriefParams,
  SimulationRunPlanJobCreateDebriefResponse,
  SimulationRunPlanJobDeleteResponse,
  SimulationRunPlanJobGetByIDResponse,
  SimulationRunPlanJobGetCostResponse,
  SimulationRunPlanJobGetRescoreResponse,
  SimulationRunPlanJobGetResultsParams,
  SimulationRunPlanJobGetResultsResponse,
  SimulationRunPlanJobListParams,
  SimulationRunPlanJobListResponse,
  SimulationRunPlanJobRescoreResponse,
  SimulationRunPlanJobStartParams,
  SimulationRunPlanJobStartResponse,
} from './resources/simulation-run-plan-job';
import { SimulationTemplate, SimulationTemplateListResponse } from './resources/simulation-template';
import {
  SimulationToolFixture,
  SimulationToolFixtureCreateParams,
  SimulationToolFixtureCreateResponse,
  SimulationToolFixtureDeleteResponse,
  SimulationToolFixtureListParams,
  SimulationToolFixtureListResponse,
  SimulationToolFixtureUpdateParams,
  SimulationToolFixtureUpdateResponse,
} from './resources/simulation-tool-fixture';
import {
  Tool,
  ToolCreateParams,
  ToolCreateResponse,
  ToolDeleteResponse,
  ToolGetByIDResponse,
  ToolListParams,
  ToolListResponse,
  ToolUpdateParams,
  ToolUpdateResponse,
} from './resources/tool';
import { Usage, UsageGetParams, UsageGetResponse } from './resources/usage';
import {
  VoiceCompliance,
  VoiceComplianceGetResponse,
  VoiceComplianceUpdateParams,
  VoiceComplianceUpdateResponse,
} from './resources/voice-compliance';
import {
  Webhook,
  WebhookCreateParams,
  WebhookCreateResponse,
  WebhookDeleteResponse,
  WebhookGetByIDResponse,
  WebhookListParams,
  WebhookListResponse,
} from './resources/webhook';
import { type Fetch } from './internal/builtin-types';
import { HeadersLike, NullableHeaders, buildHeaders } from './internal/headers';
import { FinalRequestOptions, RequestOptions } from './internal/request-options';
import { readEnv } from './internal/utils/env';
import {
  type LogLevel,
  type Logger,
  formatRequestDetails,
  loggerFor,
  parseLogLevel,
} from './internal/utils/log';
import { isEmptyObj } from './internal/utils/values';

export interface ClientOptions {
  /**
   * JWT token for authentication
   */
  bearerToken?: string | undefined;

  /**
   * The project every request acts on, sent as `X-Roark-Project-Id`.
   *
   * Only a user credential needs this: it reaches every project its holder belongs to, so each
   * request has to name one. A project API key names its own project and ignores this.
   *
   * Defaults to process.env['ROARK_PROJECT_ID']. Pass `null` to opt out of an inherited one, or
   * `client.withOptions({ project })` for a per-project client.
   */
  project?: string | null | undefined;

  /**
   * Override the default base URL for the API, e.g., "https://api.example.com/v2/"
   *
   * Defaults to process.env['ROARK_BASE_URL'].
   */
  baseURL?: string | null | undefined;

  /**
   * The maximum amount of time (in milliseconds) that the client should wait for a response
   * from the server before timing out a single request.
   *
   * Note that request timeouts are retried by default, so in a worst-case scenario you may wait
   * much longer than this timeout before the promise succeeds or fails.
   *
   * @unit milliseconds
   */
  timeout?: number | undefined;
  /**
   * Additional `RequestInit` options to be passed to `fetch` calls.
   * Properties will be overridden by per-request `fetchOptions`.
   */
  fetchOptions?: MergedRequestInit | undefined;

  /**
   * Specify a custom `fetch` function implementation.
   *
   * If not provided, we expect that `fetch` is defined globally.
   */
  fetch?: Fetch | undefined;

  /**
   * The maximum number of times that the client will retry a request in case of a
   * temporary failure, like a network error or a 5XX error from the server.
   *
   * @default 2
   */
  maxRetries?: number | undefined;

  /**
   * Default headers to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * header to `null` in request options.
   */
  defaultHeaders?: HeadersLike | undefined;

  /**
   * Default query parameters to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * param to `undefined` in request options.
   */
  defaultQuery?: Record<string, string | undefined> | undefined;

  /**
   * Set the log level.
   *
   * Defaults to process.env['ROARK_LOG'] or 'warn' if it isn't set.
   */
  logLevel?: LogLevel | undefined;

  /**
   * Set the logger.
   *
   * Defaults to globalThis.console.
   */
  logger?: Logger | undefined;
}

/**
 * API Client for interfacing with the Roark API.
 */
export class Roark {
  bearerToken: string;

  baseURL: string;
  maxRetries: number;
  timeout: number;
  logger: Logger;
  logLevel: LogLevel | undefined;
  fetchOptions: MergedRequestInit | undefined;

  private fetch: Fetch;
  #encoder: Opts.RequestEncoder;
  protected idempotencyHeader?: string;
  private _options: ClientOptions;

  /**
   * API Client for interfacing with the Roark API.
   *
   * @param {string | undefined} [opts.bearerToken=process.env['ROARK_API_BEARER_TOKEN'] ?? undefined]
   * @param {string} [opts.baseURL=process.env['ROARK_BASE_URL'] ?? https://api.roark.ai] - Override the default base URL for the API.
   * @param {number} [opts.timeout=1 minute] - The maximum amount of time (in milliseconds) the client will wait for a response before timing out.
   * @param {MergedRequestInit} [opts.fetchOptions] - Additional `RequestInit` options to be passed to `fetch` calls.
   * @param {Fetch} [opts.fetch] - Specify a custom `fetch` function implementation.
   * @param {number} [opts.maxRetries=2] - The maximum number of times the client will retry a request.
   * @param {HeadersLike} opts.defaultHeaders - Default headers to include with every request to the API.
   * @param {Record<string, string | undefined>} opts.defaultQuery - Default query parameters to include with every request to the API.
   * @param {string | null | undefined} [opts.project=process.env['ROARK_PROJECT_ID'] ?? undefined] - The project every request acts on, sent as `X-Roark-Project-Id`.
   */
  constructor({
    baseURL = readEnv('ROARK_BASE_URL'),
    bearerToken = readEnv('ROARK_API_BEARER_TOKEN'),
    project = readEnv('ROARK_PROJECT_ID'),
    ...opts
  }: ClientOptions = {}) {
    if (bearerToken === undefined) {
      throw new Errors.RoarkError(
        "The ROARK_API_BEARER_TOKEN environment variable is missing or empty; either provide it, or instantiate the Roark client with an bearerToken option, like new Roark({ bearerToken: 'My Bearer Token' }).",
      );
    }

    const options: ClientOptions = {
      bearerToken,
      project,
      ...opts,
      baseURL: baseURL || `https://api.roark.ai`,
    };

    this.baseURL = options.baseURL!;
    this.timeout = options.timeout ?? Roark.DEFAULT_TIMEOUT /* 1 minute */;
    this.logger = options.logger ?? console;
    const defaultLogLevel = 'warn';
    // Set default logLevel early so that we can log a warning in parseLogLevel.
    this.logLevel = defaultLogLevel;
    this.logLevel =
      parseLogLevel(options.logLevel, 'ClientOptions.logLevel', this) ??
      parseLogLevel(readEnv('ROARK_LOG'), "process.env['ROARK_LOG']", this) ??
      defaultLogLevel;
    this.fetchOptions = options.fetchOptions;
    this.maxRetries = options.maxRetries ?? 2;
    this.fetch = options.fetch ?? Shims.getDefaultFetch();
    this.#encoder = Opts.FallbackEncoder;
    // Every non-GET request carries one key, kept across its retries, so a POST retried after a
    // timeout or 5xx is answered from the first attempt instead of starting the work again.
    this.idempotencyHeader = 'Idempotency-Key';

    const customHeadersEnv = readEnv('ROARK_CUSTOM_HEADERS');
    if (customHeadersEnv) {
      const parsed: Record<string, string> = {};
      for (const line of customHeadersEnv.split('\n')) {
        const colon = line.indexOf(':');
        if (colon >= 0) {
          parsed[line.substring(0, colon).trim()] = line.substring(colon + 1).trim();
        }
      }
      options.defaultHeaders = { ...parsed, ...options.defaultHeaders };
    }

    this._options = options;

    this.bearerToken = bearerToken;
  }

  /**
   * Create a new client instance re-using the same options given to the current client with optional overriding.
   */
  withOptions(options: Partial<ClientOptions>): this {
    const client = new (this.constructor as any as new (props: ClientOptions) => typeof this)({
      ...this._options,
      baseURL: this.baseURL,
      maxRetries: this.maxRetries,
      timeout: this.timeout,
      logger: this.logger,
      logLevel: this.logLevel,
      fetch: this.fetch,
      fetchOptions: this.fetchOptions,
      bearerToken: this.bearerToken,
      ...options,
    });
    return client;
  }

  /**
   * Check whether the base URL is set to its default.
   */
  #baseURLOverridden(): boolean {
    return this.baseURL !== 'https://api.roark.ai';
  }

  protected defaultQuery(): Record<string, string | undefined> | undefined {
    return this._options.defaultQuery;
  }

  protected validateHeaders({ values, nulls }: NullableHeaders) {
    return;
  }

  protected async authHeaders(opts: FinalRequestOptions): Promise<NullableHeaders | undefined> {
    return buildHeaders([{ Authorization: `Bearer ${this.bearerToken}` }]);
  }

  /**
   * The project header, when the client was given a project.
   *
   * Read from `_options` rather than a `project` field: that name is the `/v1/projects` resource
   * accessor. Nothing to send (unset, `null`, or blank) means no header at all, because the API
   * answers an empty `X-Roark-Project-Id` with a 400 rather than ignoring it.
   */
  protected projectHeaders(): NullableHeaders | undefined {
    const project = this._options.project?.trim();
    if (!project) return undefined;
    return buildHeaders([{ 'X-Roark-Project-Id': project }]);
  }

  protected stringifyQuery(query: object | Record<string, unknown>): string {
    return stringifyQuery(query);
  }

  private getUserAgent(): string {
    return `${this.constructor.name}/JS ${VERSION}`;
  }

  protected defaultIdempotencyKey(): string {
    return `stainless-node-retry-${uuid4()}`;
  }

  protected makeStatusError(
    status: number,
    error: Object,
    message: string | undefined,
    headers: Headers,
  ): Errors.APIError {
    return Errors.APIError.generate(status, error, message, headers);
  }

  buildURL(
    path: string,
    query: Record<string, unknown> | null | undefined,
    defaultBaseURL?: string | undefined,
  ): string {
    const baseURL = (!this.#baseURLOverridden() && defaultBaseURL) || this.baseURL;
    const url =
      isAbsoluteURL(path) ?
        new URL(path)
      : new URL(baseURL + (baseURL.endsWith('/') && path.startsWith('/') ? path.slice(1) : path));

    const defaultQuery = this.defaultQuery();
    const pathQuery = Object.fromEntries(url.searchParams);
    if (!isEmptyObj(defaultQuery) || !isEmptyObj(pathQuery)) {
      query = { ...pathQuery, ...defaultQuery, ...query };
    }

    if (typeof query === 'object' && query && !Array.isArray(query)) {
      url.search = this.stringifyQuery(query);
    }

    return url.toString();
  }

  /**
   * Used as a callback for mutating the given `FinalRequestOptions` object.
   */
  protected async prepareOptions(options: FinalRequestOptions): Promise<void> {}

  /**
   * Used as a callback for mutating the given `RequestInit` object.
   *
   * This is useful for cases where you want to add certain headers based off of
   * the request properties, e.g. `method` or `url`.
   */
  protected async prepareRequest(
    request: RequestInit,
    { url, options }: { url: string; options: FinalRequestOptions },
  ): Promise<void> {}

  get<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('get', path, opts);
  }

  post<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('post', path, opts);
  }

  patch<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('patch', path, opts);
  }

  put<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('put', path, opts);
  }

  delete<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('delete', path, opts);
  }

  private methodRequest<Rsp>(
    method: HTTPMethod,
    path: string,
    opts?: PromiseOrValue<RequestOptions>,
  ): APIPromise<Rsp> {
    return this.request(
      Promise.resolve(opts).then((opts) => {
        return { method, path, ...opts };
      }),
    );
  }

  request<Rsp>(
    options: PromiseOrValue<FinalRequestOptions>,
    remainingRetries: number | null = null,
  ): APIPromise<Rsp> {
    return new APIPromise(this, this.makeRequest(options, remainingRetries, undefined));
  }

  private async makeRequest(
    optionsInput: PromiseOrValue<FinalRequestOptions>,
    retriesRemaining: number | null,
    retryOfRequestLogID: string | undefined,
  ): Promise<APIResponseProps> {
    const options = await optionsInput;
    const maxRetries = options.maxRetries ?? this.maxRetries;
    if (retriesRemaining == null) {
      retriesRemaining = maxRetries;
    }

    await this.prepareOptions(options);

    const { req, url, timeout } = await this.buildRequest(options, {
      retryCount: maxRetries - retriesRemaining,
    });

    await this.prepareRequest(req, { url, options });

    /** Not an API request ID, just for correlating local log entries. */
    const requestLogID = 'log_' + ((Math.random() * (1 << 24)) | 0).toString(16).padStart(6, '0');
    const retryLogStr = retryOfRequestLogID === undefined ? '' : `, retryOf: ${retryOfRequestLogID}`;
    const startTime = Date.now();

    loggerFor(this).debug(
      `[${requestLogID}] sending request`,
      formatRequestDetails({
        retryOfRequestLogID,
        method: options.method,
        url,
        options,
        headers: req.headers,
      }),
    );

    if (options.signal?.aborted) {
      throw new Errors.APIUserAbortError();
    }

    const controller = new AbortController();
    const response = await this.fetchWithTimeout(url, req, timeout, controller).catch(castToError);
    const headersTime = Date.now();

    if (response instanceof globalThis.Error) {
      const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;
      if (options.signal?.aborted) {
        throw new Errors.APIUserAbortError();
      }
      // detect native connection timeout errors
      // deno throws "TypeError: error sending request for url (https://example/): client error (Connect): tcp connect error: Operation timed out (os error 60): Operation timed out (os error 60)"
      // undici throws "TypeError: fetch failed" with cause "ConnectTimeoutError: Connect Timeout Error (attempted address: example:443, timeout: 1ms)"
      // others do not provide enough information to distinguish timeouts from other connection errors
      const isTimeout =
        isAbortError(response) ||
        /timed? ?out/i.test(String(response) + ('cause' in response ? String(response.cause) : ''));
      if (retriesRemaining) {
        loggerFor(this).info(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - ${retryMessage}`,
        );
        loggerFor(this).debug(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url,
            durationMs: headersTime - startTime,
            message: response.message,
          }),
        );
        return this.retryRequest(options, retriesRemaining, retryOfRequestLogID ?? requestLogID);
      }
      loggerFor(this).info(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - error; no more retries left`,
      );
      loggerFor(this).debug(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (error; no more retries left)`,
        formatRequestDetails({
          retryOfRequestLogID,
          url,
          durationMs: headersTime - startTime,
          message: response.message,
        }),
      );
      if (isTimeout) {
        throw new Errors.APIConnectionTimeoutError();
      }
      throw new Errors.APIConnectionError({ cause: response });
    }

    const responseInfo = `[${requestLogID}${retryLogStr}] ${req.method} ${url} ${
      response.ok ? 'succeeded' : 'failed'
    } with status ${response.status} in ${headersTime - startTime}ms`;

    if (!response.ok) {
      const shouldRetry = await this.shouldRetry(response);
      if (retriesRemaining && shouldRetry) {
        const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;

        // We don't need the body of this response.
        await Shims.CancelReadableStream(response.body);
        loggerFor(this).info(`${responseInfo} - ${retryMessage}`);
        loggerFor(this).debug(
          `[${requestLogID}] response error (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url: response.url,
            status: response.status,
            headers: response.headers,
            durationMs: headersTime - startTime,
          }),
        );
        return this.retryRequest(
          options,
          retriesRemaining,
          retryOfRequestLogID ?? requestLogID,
          response.headers,
        );
      }

      const retryMessage = shouldRetry ? `error; no more retries left` : `error; not retryable`;

      loggerFor(this).info(`${responseInfo} - ${retryMessage}`);

      const errText = await response.text().catch((err: any) => castToError(err).message);
      const errJSON = safeJSON(errText) as any;
      const errMessage = errJSON ? undefined : errText;

      loggerFor(this).debug(
        `[${requestLogID}] response error (${retryMessage})`,
        formatRequestDetails({
          retryOfRequestLogID,
          url: response.url,
          status: response.status,
          headers: response.headers,
          message: errMessage,
          durationMs: Date.now() - startTime,
        }),
      );

      const err = this.makeStatusError(response.status, errJSON, errMessage, response.headers);
      throw err;
    }

    loggerFor(this).info(responseInfo);
    loggerFor(this).debug(
      `[${requestLogID}] response start`,
      formatRequestDetails({
        retryOfRequestLogID,
        url: response.url,
        status: response.status,
        headers: response.headers,
        durationMs: headersTime - startTime,
      }),
    );

    return { response, options, controller, requestLogID, retryOfRequestLogID, startTime };
  }

  async fetchWithTimeout(
    url: RequestInfo,
    init: RequestInit | undefined,
    ms: number,
    controller: AbortController,
  ): Promise<Response> {
    const { signal, method, ...options } = init || {};
    const abort = this._makeAbort(controller);
    if (signal) signal.addEventListener('abort', abort, { once: true });

    const timeout = setTimeout(abort, ms);

    const isReadableBody =
      ((globalThis as any).ReadableStream && options.body instanceof (globalThis as any).ReadableStream) ||
      (typeof options.body === 'object' && options.body !== null && Symbol.asyncIterator in options.body);

    const fetchOptions: RequestInit = {
      signal: controller.signal as any,
      ...(isReadableBody ? { duplex: 'half' } : {}),
      method: 'GET',
      ...options,
    };
    if (method) {
      // Custom methods like 'patch' need to be uppercased
      // See https://github.com/nodejs/undici/issues/2294
      fetchOptions.method = method.toUpperCase();
    }

    try {
      // use undefined this binding; fetch errors if bound to something else in browser/cloudflare
      return await this.fetch.call(undefined, url, fetchOptions);
    } finally {
      clearTimeout(timeout);
    }
  }

  private async shouldRetry(response: Response): Promise<boolean> {
    // Note this is not a standard header.
    const shouldRetryHeader = response.headers.get('x-should-retry');

    // If the server explicitly says whether or not to retry, obey.
    if (shouldRetryHeader === 'true') return true;
    if (shouldRetryHeader === 'false') return false;

    // Retry on request timeouts.
    if (response.status === 408) return true;

    // Retry on lock timeouts.
    if (response.status === 409) return true;

    // Retry on rate limits.
    if (response.status === 429) return true;

    // Retry internal errors.
    if (response.status >= 500) return true;

    return false;
  }

  private async retryRequest(
    options: FinalRequestOptions,
    retriesRemaining: number,
    requestLogID: string,
    responseHeaders?: Headers | undefined,
  ): Promise<APIResponseProps> {
    let timeoutMillis: number | undefined;

    // Note the `retry-after-ms` header may not be standard, but is a good idea and we'd like proactive support for it.
    const retryAfterMillisHeader = responseHeaders?.get('retry-after-ms');
    if (retryAfterMillisHeader) {
      const timeoutMs = parseFloat(retryAfterMillisHeader);
      if (!Number.isNaN(timeoutMs)) {
        timeoutMillis = timeoutMs;
      }
    }

    // About the Retry-After header: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After
    const retryAfterHeader = responseHeaders?.get('retry-after');
    if (retryAfterHeader && !timeoutMillis) {
      const timeoutSeconds = parseFloat(retryAfterHeader);
      if (!Number.isNaN(timeoutSeconds)) {
        timeoutMillis = timeoutSeconds * 1000;
      } else {
        timeoutMillis = Date.parse(retryAfterHeader) - Date.now();
      }
    }

    // If the API asks us to wait a certain amount of time, just do what it
    // says, but otherwise calculate a default
    if (timeoutMillis === undefined) {
      const maxRetries = options.maxRetries ?? this.maxRetries;
      timeoutMillis = this.calculateDefaultRetryTimeoutMillis(retriesRemaining, maxRetries);
    }
    await sleep(timeoutMillis);

    return this.makeRequest(options, retriesRemaining - 1, requestLogID);
  }

  private calculateDefaultRetryTimeoutMillis(retriesRemaining: number, maxRetries: number): number {
    const initialRetryDelay = 0.5;
    const maxRetryDelay = 8.0;

    const numRetries = maxRetries - retriesRemaining;

    // Apply exponential backoff, but not more than the max.
    const sleepSeconds = Math.min(initialRetryDelay * Math.pow(2, numRetries), maxRetryDelay);

    // Apply some jitter, take up to at most 25 percent of the retry time.
    const jitter = 1 - Math.random() * 0.25;

    return sleepSeconds * jitter * 1000;
  }

  async buildRequest(
    inputOptions: FinalRequestOptions,
    { retryCount = 0 }: { retryCount?: number } = {},
  ): Promise<{ req: FinalizedRequestInit; url: string; timeout: number }> {
    const options = { ...inputOptions };
    const { method, path, query, defaultBaseURL } = options;

    const url = this.buildURL(path!, query as Record<string, unknown>, defaultBaseURL);
    if ('timeout' in options) validatePositiveInteger('timeout', options.timeout);
    options.timeout = options.timeout ?? this.timeout;
    const { bodyHeaders, body } = this.buildBody({ options });
    const reqHeaders = await this.buildHeaders({ options: inputOptions, method, bodyHeaders, retryCount });

    const req: FinalizedRequestInit = {
      method,
      headers: reqHeaders,
      ...(options.signal && { signal: options.signal }),
      ...((globalThis as any).ReadableStream &&
        body instanceof (globalThis as any).ReadableStream && { duplex: 'half' }),
      ...(body && { body }),
      ...((this.fetchOptions as any) ?? {}),
      ...((options.fetchOptions as any) ?? {}),
    };

    return { req, url, timeout: options.timeout };
  }

  private async buildHeaders({
    options,
    method,
    bodyHeaders,
    retryCount,
  }: {
    options: FinalRequestOptions;
    method: HTTPMethod;
    bodyHeaders: HeadersLike;
    retryCount: number;
  }): Promise<Headers> {
    let idempotencyHeaders: HeadersLike = {};
    if (this.idempotencyHeader && method !== 'get') {
      if (!options.idempotencyKey) options.idempotencyKey = this.defaultIdempotencyKey();
      idempotencyHeaders[this.idempotencyHeader] = options.idempotencyKey;
    }

    const headers = buildHeaders([
      idempotencyHeaders,
      {
        Accept: 'application/json',
        'User-Agent': this.getUserAgent(),
        'X-Stainless-Retry-Count': String(retryCount),
        ...(options.timeout ? { 'X-Stainless-Timeout': String(Math.trunc(options.timeout / 1000)) } : {}),
        ...getPlatformHeaders(),
      },
      await this.authHeaders(options),
      // Ahead of `defaultHeaders` and `options.headers`, so a header written by hand still wins.
      this.projectHeaders(),
      this._options.defaultHeaders,
      bodyHeaders,
      options.headers,
    ]);

    this.validateHeaders(headers);

    return headers.values;
  }

  private _makeAbort(controller: AbortController) {
    // note: we can't just inline this method inside `fetchWithTimeout()` because then the closure
    //       would capture all request options, and cause a memory leak.
    return () => controller.abort();
  }

  private buildBody({ options }: { options: FinalRequestOptions }): {
    bodyHeaders: HeadersLike;
    body: BodyInit | undefined;
  } {
    const { body, headers: rawHeaders } = options;
    if (!body) {
      // A resource method always passes a `body` key when its operation defines a
      // request body, even if the caller omitted an optional body param. Keep the
      // content-type for those, and only elide it for operations with no body at
      // all (e.g. GET/DELETE).
      if (body == null && 'body' in options) {
        return this.#encoder({ body, headers: buildHeaders([rawHeaders]) });
      }
      return { bodyHeaders: undefined, body: undefined };
    }
    const headers = buildHeaders([rawHeaders]);
    if (
      // Pass raw type verbatim
      ArrayBuffer.isView(body) ||
      body instanceof ArrayBuffer ||
      body instanceof DataView ||
      (typeof body === 'string' &&
        // Preserve legacy string encoding behavior for now
        headers.values.has('content-type')) ||
      // `Blob` is superset of `File`
      ((globalThis as any).Blob && body instanceof (globalThis as any).Blob) ||
      // `FormData` -> `multipart/form-data`
      body instanceof FormData ||
      // `URLSearchParams` -> `application/x-www-form-urlencoded`
      body instanceof URLSearchParams ||
      // Send chunked stream (each chunk has own `length`)
      ((globalThis as any).ReadableStream && body instanceof (globalThis as any).ReadableStream)
    ) {
      return { bodyHeaders: undefined, body: body as BodyInit };
    } else if (
      typeof body === 'object' &&
      (Symbol.asyncIterator in body ||
        (Symbol.iterator in body && 'next' in body && typeof body.next === 'function'))
    ) {
      return { bodyHeaders: undefined, body: Shims.ReadableStreamFrom(body as AsyncIterable<Uint8Array>) };
    } else if (
      typeof body === 'object' &&
      headers.values.get('content-type') === 'application/x-www-form-urlencoded'
    ) {
      return {
        bodyHeaders: { 'content-type': 'application/x-www-form-urlencoded' },
        body: this.stringifyQuery(body),
      };
    } else {
      return this.#encoder({ body, headers });
    }
  }

  static Roark = this;
  static DEFAULT_TIMEOUT = 60000; // 1 minute

  static RoarkError = Errors.RoarkError;
  static APIError = Errors.APIError;
  static APIConnectionError = Errors.APIConnectionError;
  static APIConnectionTimeoutError = Errors.APIConnectionTimeoutError;
  static APIUserAbortError = Errors.APIUserAbortError;
  static NotFoundError = Errors.NotFoundError;
  static ConflictError = Errors.ConflictError;
  static RateLimitError = Errors.RateLimitError;
  static BadRequestError = Errors.BadRequestError;
  static AuthenticationError = Errors.AuthenticationError;
  static InternalServerError = Errors.InternalServerError;
  static PermissionDeniedError = Errors.PermissionDeniedError;
  static UnprocessableEntityError = Errors.UnprocessableEntityError;

  static toFile = Uploads.toFile;

  health: API.Health = new API.Health(this);
  me: API.Me = new API.Me(this);
  project: API.Project = new API.Project(this);
  usage: API.Usage = new API.Usage(this);
  conversation: API.Conversation = new API.Conversation(this);
  call: API.Call = new API.Call(this);
  analytics: API.Analytics = new API.Analytics(this);
  dashboard: API.Dashboard = new API.Dashboard(this);
  liveReport: API.LiveReport = new API.LiveReport(this);
  metric: API.Metric = new API.Metric(this);
  metricPolicy: API.MetricPolicy = new API.MetricPolicy(this);
  voiceCompliance: API.VoiceCompliance = new API.VoiceCompliance(this);
  metricCollectionJob: API.MetricCollectionJob = new API.MetricCollectionJob(this);
  metricVariant: API.MetricVariant = new API.MetricVariant(this);
  simulation: API.Simulation = new API.Simulation(this);
  simulationJob: API.SimulationJob = new API.SimulationJob(this);
  simulationJobToolMock: API.SimulationJobToolMock = new API.SimulationJobToolMock(this);
  simulationAudioClip: API.SimulationAudioClip = new API.SimulationAudioClip(this);
  simulationPhoneNumber: API.SimulationPhoneNumber = new API.SimulationPhoneNumber(this);
  simulationToolFixture: API.SimulationToolFixture = new API.SimulationToolFixture(this);
  simulationGroup: API.SimulationGroup = new API.SimulationGroup(this);
  simulationRunGroup: API.SimulationRunGroup = new API.SimulationRunGroup(this);
  simulationRunPlan: API.SimulationRunPlan = new API.SimulationRunPlan(this);
  simulationRunPlanJob: API.SimulationRunPlanJob = new API.SimulationRunPlanJob(this);
  simulationAutoOptimization: API.SimulationAutoOptimization = new API.SimulationAutoOptimization(this);
  simulationPersona: API.SimulationPersona = new API.SimulationPersona(this);
  customer: API.Customer = new API.Customer(this);
  simulationEnvironment: API.SimulationEnvironment = new API.SimulationEnvironment(this);
  simulationTemplate: API.SimulationTemplate = new API.SimulationTemplate(this);
  agentConfig: API.AgentConfig = new API.AgentConfig(this);
  autoimproveJob: API.AutoimproveJob = new API.AutoimproveJob(this);
  modelMigration: API.ModelMigration = new API.ModelMigration(this);
  modelMigrationReplaySet: API.ModelMigrationReplaySet = new API.ModelMigrationReplaySet(this);
  customerFlow: API.CustomerFlow = new API.CustomerFlow(this);
  customerFlowFolder: API.CustomerFlowFolder = new API.CustomerFlowFolder(this);
  customerFlowEdgeCase: API.CustomerFlowEdgeCase = new API.CustomerFlowEdgeCase(this);
  agent: API.Agent = new API.Agent(this);
  agentEndpoint: API.AgentEndpoint = new API.AgentEndpoint(this);
  phoneNumber: API.PhoneNumber = new API.PhoneNumber(this);
  phoneNumberEndUser: API.PhoneNumberEndUser = new API.PhoneNumberEndUser(this);
  agentPrompt: API.AgentPrompt = new API.AgentPrompt(this);
  agentDeviceToolList: API.AgentDeviceToolList = new API.AgentDeviceToolList(this);
  agentTimeline: API.AgentTimeline = new API.AgentTimeline(this);
  agentAutoimproveSuite: API.AgentAutoimproveSuite = new API.AgentAutoimproveSuite(this);
  agentVersion: API.AgentVersion = new API.AgentVersion(this);
  agentDraft: API.AgentDraft = new API.AgentDraft(this);
  agentConversation: API.AgentConversation = new API.AgentConversation(this);
  tool: API.Tool = new API.Tool(this);
  httpRequestDefinition: API.HTTPRequestDefinition = new API.HTTPRequestDefinition(this);
  knowledgeBase: API.KnowledgeBase = new API.KnowledgeBase(this);
  calendarConnection: API.CalendarConnection = new API.CalendarConnection(this);
  mcpServer: API.McpServer = new API.McpServer(this);
  agentConnection: API.AgentConnection = new API.AgentConnection(this);
  webhook: API.Webhook = new API.Webhook(this);
  benchmark: API.Benchmark = new API.Benchmark(this);
  config: API.Config = new API.Config(this);
}

Roark.Health = Health;
Roark.Me = Me;
Roark.Project = Project;
Roark.Usage = Usage;
Roark.Conversation = Conversation;
Roark.Call = Call;
Roark.Analytics = Analytics;
Roark.Dashboard = Dashboard;
Roark.LiveReport = LiveReport;
Roark.Metric = Metric;
Roark.MetricPolicy = MetricPolicy;
Roark.VoiceCompliance = VoiceCompliance;
Roark.MetricCollectionJob = MetricCollectionJob;
Roark.MetricVariant = MetricVariant;
Roark.Simulation = Simulation;
Roark.SimulationJob = SimulationJob;
Roark.SimulationJobToolMock = SimulationJobToolMock;
Roark.SimulationAudioClip = SimulationAudioClip;
Roark.SimulationPhoneNumber = SimulationPhoneNumber;
Roark.SimulationToolFixture = SimulationToolFixture;
Roark.SimulationGroup = SimulationGroup;
Roark.SimulationRunGroup = SimulationRunGroup;
Roark.SimulationRunPlan = SimulationRunPlan;
Roark.SimulationRunPlanJob = SimulationRunPlanJob;
Roark.SimulationAutoOptimization = SimulationAutoOptimization;
Roark.SimulationPersona = SimulationPersona;
Roark.Customer = Customer;
Roark.SimulationEnvironment = SimulationEnvironment;
Roark.SimulationTemplate = SimulationTemplate;
Roark.AgentConfig = AgentConfig;
Roark.AutoimproveJob = AutoimproveJob;
Roark.ModelMigration = ModelMigration;
Roark.ModelMigrationReplaySet = ModelMigrationReplaySet;
Roark.CustomerFlow = CustomerFlow;
Roark.CustomerFlowFolder = CustomerFlowFolder;
Roark.CustomerFlowEdgeCase = CustomerFlowEdgeCase;
Roark.Agent = Agent;
Roark.AgentEndpoint = AgentEndpoint;
Roark.PhoneNumber = PhoneNumber;
Roark.PhoneNumberEndUser = PhoneNumberEndUser;
Roark.AgentPrompt = AgentPrompt;
Roark.AgentDeviceToolList = AgentDeviceToolList;
Roark.AgentTimeline = AgentTimeline;
Roark.AgentAutoimproveSuite = AgentAutoimproveSuite;
Roark.AgentVersion = AgentVersion;
Roark.AgentDraft = AgentDraft;
Roark.AgentConversation = AgentConversation;
Roark.Tool = Tool;
Roark.HTTPRequestDefinition = HTTPRequestDefinition;
Roark.KnowledgeBase = KnowledgeBase;
Roark.CalendarConnection = CalendarConnection;
Roark.McpServer = McpServer;
Roark.AgentConnection = AgentConnection;
Roark.Webhook = Webhook;
Roark.Benchmark = Benchmark;
Roark.Config = Config;

export declare namespace Roark {
  export type RequestOptions = Opts.RequestOptions;

  export { Health as Health, type HealthGetResponse as HealthGetResponse };

  export {
    Me as Me,
    type MeCreateAPIKeyResponse as MeCreateAPIKeyResponse,
    type MeGetResponse as MeGetResponse,
    type MeListAPIKeysResponse as MeListAPIKeysResponse,
    type MeRevokeAPIKeyResponse as MeRevokeAPIKeyResponse,
    type MeCreateAPIKeyParams as MeCreateAPIKeyParams,
    type MeListAPIKeysParams as MeListAPIKeysParams,
  };

  export { Project as Project, type ProjectListResponse as ProjectListResponse };

  export { Usage as Usage, type UsageGetResponse as UsageGetResponse, type UsageGetParams as UsageGetParams };

  export { Conversation as Conversation, type ConversationGetByIDResponse as ConversationGetByIDResponse };

  export {
    Call as Call,
    type CallCreateResponse as CallCreateResponse,
    type CallListResponse as CallListResponse,
    type CallDeleteResponse as CallDeleteResponse,
    type CallAppendToolInvocationsResponse as CallAppendToolInvocationsResponse,
    type CallBatchDeleteResponse as CallBatchDeleteResponse,
    type CallGetByIDResponse as CallGetByIDResponse,
    type CallGetCostResponse as CallGetCostResponse,
    type CallGetTranscriptResponse as CallGetTranscriptResponse,
    type CallListMetricsResponse as CallListMetricsResponse,
    type CallListSentimentRunsResponse as CallListSentimentRunsResponse,
    type CallUpdatePropertiesResponse as CallUpdatePropertiesResponse,
    type CallCreateParams as CallCreateParams,
    type CallListParams as CallListParams,
    type CallAppendToolInvocationsParams as CallAppendToolInvocationsParams,
    type CallBatchDeleteParams as CallBatchDeleteParams,
    type CallGetTranscriptParams as CallGetTranscriptParams,
    type CallListMetricsParams as CallListMetricsParams,
    type CallUpdatePropertiesParams as CallUpdatePropertiesParams,
  };

  export {
    Analytics as Analytics,
    type AnalyticsGetSchemaResponse as AnalyticsGetSchemaResponse,
    type AnalyticsQueryResponse as AnalyticsQueryResponse,
    type AnalyticsQueryParams as AnalyticsQueryParams,
  };

  export {
    Dashboard as Dashboard,
    type DashboardCreateResponse as DashboardCreateResponse,
    type DashboardUpdateResponse as DashboardUpdateResponse,
    type DashboardListResponse as DashboardListResponse,
    type DashboardDeleteResponse as DashboardDeleteResponse,
    type DashboardCreateWidgetResponse as DashboardCreateWidgetResponse,
    type DashboardDeleteWidgetResponse as DashboardDeleteWidgetResponse,
    type DashboardGetByIDResponse as DashboardGetByIDResponse,
    type DashboardGetDataResponse as DashboardGetDataResponse,
    type DashboardGetWidgetDataResponse as DashboardGetWidgetDataResponse,
    type DashboardUpdateWidgetResponse as DashboardUpdateWidgetResponse,
    type DashboardCreateParams as DashboardCreateParams,
    type DashboardUpdateParams as DashboardUpdateParams,
    type DashboardCreateWidgetParams as DashboardCreateWidgetParams,
    type DashboardDeleteWidgetParams as DashboardDeleteWidgetParams,
    type DashboardGetDataParams as DashboardGetDataParams,
    type DashboardGetWidgetDataParams as DashboardGetWidgetDataParams,
    type DashboardUpdateWidgetParams as DashboardUpdateWidgetParams,
  };

  export {
    LiveReport as LiveReport,
    type LiveReportDocumentDetail as LiveReportDocumentDetail,
    type LiveReportCreateResponse as LiveReportCreateResponse,
    type LiveReportUpdateResponse as LiveReportUpdateResponse,
    type LiveReportListResponse as LiveReportListResponse,
    type LiveReportDeleteResponse as LiveReportDeleteResponse,
    type LiveReportGetByIDResponse as LiveReportGetByIDResponse,
    type LiveReportGetDocumentResponse as LiveReportGetDocumentResponse,
    type LiveReportListDocumentsResponse as LiveReportListDocumentsResponse,
    type LiveReportRunResponse as LiveReportRunResponse,
    type LiveReportCreateParams as LiveReportCreateParams,
    type LiveReportUpdateParams as LiveReportUpdateParams,
    type LiveReportListParams as LiveReportListParams,
    type LiveReportGetDocumentParams as LiveReportGetDocumentParams,
    type LiveReportListDocumentsParams as LiveReportListDocumentsParams,
    type LiveReportRunParams as LiveReportRunParams,
  };

  export {
    Metric as Metric,
    type MetricCreateDefinitionResponse as MetricCreateDefinitionResponse,
    type MetricCreatePronunciationListResponse as MetricCreatePronunciationListResponse,
    type MetricDeletePronunciationListResponse as MetricDeletePronunciationListResponse,
    type MetricGetPronunciationListResponse as MetricGetPronunciationListResponse,
    type MetricListDefinitionsResponse as MetricListDefinitionsResponse,
    type MetricListPronunciationListsResponse as MetricListPronunciationListsResponse,
    type MetricReplacePronunciationListEntriesResponse as MetricReplacePronunciationListEntriesResponse,
    type MetricUpdateDefinitionResponse as MetricUpdateDefinitionResponse,
    type MetricUpdatePronunciationListResponse as MetricUpdatePronunciationListResponse,
    type MetricCreateDefinitionParams as MetricCreateDefinitionParams,
    type MetricCreatePronunciationListParams as MetricCreatePronunciationListParams,
    type MetricListDefinitionsParams as MetricListDefinitionsParams,
    type MetricListPronunciationListsParams as MetricListPronunciationListsParams,
    type MetricReplacePronunciationListEntriesParams as MetricReplacePronunciationListEntriesParams,
    type MetricUpdateDefinitionParams as MetricUpdateDefinitionParams,
    type MetricUpdatePronunciationListParams as MetricUpdatePronunciationListParams,
  };

  export {
    MetricPolicy as MetricPolicy,
    type MetricPolicyCreateResponse as MetricPolicyCreateResponse,
    type MetricPolicyUpdateResponse as MetricPolicyUpdateResponse,
    type MetricPolicyListResponse as MetricPolicyListResponse,
    type MetricPolicyDeleteResponse as MetricPolicyDeleteResponse,
    type MetricPolicyGetByIDResponse as MetricPolicyGetByIDResponse,
    type MetricPolicyCreateParams as MetricPolicyCreateParams,
    type MetricPolicyUpdateParams as MetricPolicyUpdateParams,
    type MetricPolicyListParams as MetricPolicyListParams,
  };

  export {
    VoiceCompliance as VoiceCompliance,
    type VoiceComplianceUpdateResponse as VoiceComplianceUpdateResponse,
    type VoiceComplianceGetResponse as VoiceComplianceGetResponse,
    type VoiceComplianceUpdateParams as VoiceComplianceUpdateParams,
  };

  export {
    MetricCollectionJob as MetricCollectionJob,
    type MetricCollectionJobCreateResponse as MetricCollectionJobCreateResponse,
    type MetricCollectionJobListResponse as MetricCollectionJobListResponse,
    type MetricCollectionJobCancelResponse as MetricCollectionJobCancelResponse,
    type MetricCollectionJobEstimateResponse as MetricCollectionJobEstimateResponse,
    type MetricCollectionJobGetByIDResponse as MetricCollectionJobGetByIDResponse,
    type MetricCollectionJobCreateParams as MetricCollectionJobCreateParams,
    type MetricCollectionJobListParams as MetricCollectionJobListParams,
    type MetricCollectionJobEstimateParams as MetricCollectionJobEstimateParams,
  };

  export {
    MetricVariant as MetricVariant,
    type MetricVariantCreateResponse as MetricVariantCreateResponse,
    type MetricVariantUpdateResponse as MetricVariantUpdateResponse,
    type MetricVariantListResponse as MetricVariantListResponse,
    type MetricVariantDeleteResponse as MetricVariantDeleteResponse,
    type MetricVariantGetByIDResponse as MetricVariantGetByIDResponse,
    type MetricVariantCreateParams as MetricVariantCreateParams,
    type MetricVariantUpdateParams as MetricVariantUpdateParams,
    type MetricVariantDeleteParams as MetricVariantDeleteParams,
    type MetricVariantGetByIDParams as MetricVariantGetByIDParams,
  };

  export {
    Simulation as Simulation,
    type SimulationAnswerResourceGenerationResponse as SimulationAnswerResourceGenerationResponse,
    type SimulationCancelResourceGenerationResponse as SimulationCancelResourceGenerationResponse,
    type SimulationGenerateResourcesResponse as SimulationGenerateResourcesResponse,
    type SimulationGetResourceGenerationResponse as SimulationGetResourceGenerationResponse,
    type SimulationGuideResourceGenerationResponse as SimulationGuideResourceGenerationResponse,
    type SimulationListResourceGenerationsResponse as SimulationListResourceGenerationsResponse,
    type SimulationMockToolResponse as SimulationMockToolResponse,
    type SimulationRunResponse as SimulationRunResponse,
    type SimulationAnswerResourceGenerationParams as SimulationAnswerResourceGenerationParams,
    type SimulationGenerateResourcesParams as SimulationGenerateResourcesParams,
    type SimulationGuideResourceGenerationParams as SimulationGuideResourceGenerationParams,
    type SimulationListResourceGenerationsParams as SimulationListResourceGenerationsParams,
    type SimulationMockToolParams as SimulationMockToolParams,
    type SimulationRunParams as SimulationRunParams,
  };

  export {
    SimulationJob as SimulationJob,
    type SimulationJobGetByIDResponse as SimulationJobGetByIDResponse,
    type SimulationJobLookupResponse as SimulationJobLookupResponse,
    type SimulationJobLookupParams as SimulationJobLookupParams,
  };

  export {
    SimulationJobToolMock as SimulationJobToolMock,
    type SimulationJobToolMockListResponse as SimulationJobToolMockListResponse,
  };

  export {
    SimulationAudioClip as SimulationAudioClip,
    type SimulationAudioClipListResponse as SimulationAudioClipListResponse,
  };

  export {
    SimulationPhoneNumber as SimulationPhoneNumber,
    type SimulationPhoneNumberListResponse as SimulationPhoneNumberListResponse,
  };

  export {
    SimulationToolFixture as SimulationToolFixture,
    type SimulationToolFixtureCreateResponse as SimulationToolFixtureCreateResponse,
    type SimulationToolFixtureUpdateResponse as SimulationToolFixtureUpdateResponse,
    type SimulationToolFixtureListResponse as SimulationToolFixtureListResponse,
    type SimulationToolFixtureDeleteResponse as SimulationToolFixtureDeleteResponse,
    type SimulationToolFixtureCreateParams as SimulationToolFixtureCreateParams,
    type SimulationToolFixtureUpdateParams as SimulationToolFixtureUpdateParams,
    type SimulationToolFixtureListParams as SimulationToolFixtureListParams,
  };

  export {
    SimulationGroup as SimulationGroup,
    type SimulationGroupCreateResponse as SimulationGroupCreateResponse,
    type SimulationGroupUpdateResponse as SimulationGroupUpdateResponse,
    type SimulationGroupListResponse as SimulationGroupListResponse,
    type SimulationGroupDeleteResponse as SimulationGroupDeleteResponse,
    type SimulationGroupGetByIDResponse as SimulationGroupGetByIDResponse,
    type SimulationGroupRunResponse as SimulationGroupRunResponse,
    type SimulationGroupCreateParams as SimulationGroupCreateParams,
    type SimulationGroupUpdateParams as SimulationGroupUpdateParams,
    type SimulationGroupListParams as SimulationGroupListParams,
  };

  export {
    SimulationRunGroup as SimulationRunGroup,
    type SimulationRunGroupCreateResponse as SimulationRunGroupCreateResponse,
    type SimulationRunGroupListResponse as SimulationRunGroupListResponse,
    type SimulationRunGroupDeleteResponse as SimulationRunGroupDeleteResponse,
    type SimulationRunGroupGetByIDResponse as SimulationRunGroupGetByIDResponse,
    type SimulationRunGroupRegenerateReportResponse as SimulationRunGroupRegenerateReportResponse,
    type SimulationRunGroupCreateParams as SimulationRunGroupCreateParams,
    type SimulationRunGroupListParams as SimulationRunGroupListParams,
  };

  export {
    SimulationRunPlan as SimulationRunPlan,
    type SimulationRunPlanCreateResponse as SimulationRunPlanCreateResponse,
    type SimulationRunPlanUpdateResponse as SimulationRunPlanUpdateResponse,
    type SimulationRunPlanListResponse as SimulationRunPlanListResponse,
    type SimulationRunPlanDeleteResponse as SimulationRunPlanDeleteResponse,
    type SimulationRunPlanGetByIDResponse as SimulationRunPlanGetByIDResponse,
    type SimulationRunPlanCreateParams as SimulationRunPlanCreateParams,
    type SimulationRunPlanUpdateParams as SimulationRunPlanUpdateParams,
    type SimulationRunPlanListParams as SimulationRunPlanListParams,
  };

  export {
    SimulationRunPlanJob as SimulationRunPlanJob,
    type SimulationRunPlanJobListResponse as SimulationRunPlanJobListResponse,
    type SimulationRunPlanJobDeleteResponse as SimulationRunPlanJobDeleteResponse,
    type SimulationRunPlanJobCancelResponse as SimulationRunPlanJobCancelResponse,
    type SimulationRunPlanJobCreateDebriefResponse as SimulationRunPlanJobCreateDebriefResponse,
    type SimulationRunPlanJobGetByIDResponse as SimulationRunPlanJobGetByIDResponse,
    type SimulationRunPlanJobGetCostResponse as SimulationRunPlanJobGetCostResponse,
    type SimulationRunPlanJobGetRescoreResponse as SimulationRunPlanJobGetRescoreResponse,
    type SimulationRunPlanJobGetResultsResponse as SimulationRunPlanJobGetResultsResponse,
    type SimulationRunPlanJobRescoreResponse as SimulationRunPlanJobRescoreResponse,
    type SimulationRunPlanJobStartResponse as SimulationRunPlanJobStartResponse,
    type SimulationRunPlanJobListParams as SimulationRunPlanJobListParams,
    type SimulationRunPlanJobCreateDebriefParams as SimulationRunPlanJobCreateDebriefParams,
    type SimulationRunPlanJobGetResultsParams as SimulationRunPlanJobGetResultsParams,
    type SimulationRunPlanJobStartParams as SimulationRunPlanJobStartParams,
  };

  export {
    SimulationAutoOptimization as SimulationAutoOptimization,
    type SimulationAutoOptimizationListResponse as SimulationAutoOptimizationListResponse,
    type SimulationAutoOptimizationCancelResponse as SimulationAutoOptimizationCancelResponse,
    type SimulationAutoOptimizationGetByIDResponse as SimulationAutoOptimizationGetByIDResponse,
    type SimulationAutoOptimizationStartResponse as SimulationAutoOptimizationStartResponse,
    type SimulationAutoOptimizationListParams as SimulationAutoOptimizationListParams,
    type SimulationAutoOptimizationStartParams as SimulationAutoOptimizationStartParams,
  };

  export {
    SimulationPersona as SimulationPersona,
    type SimulationPersonaCreateResponse as SimulationPersonaCreateResponse,
    type SimulationPersonaUpdateResponse as SimulationPersonaUpdateResponse,
    type SimulationPersonaListResponse as SimulationPersonaListResponse,
    type SimulationPersonaGetByIDResponse as SimulationPersonaGetByIDResponse,
    type SimulationPersonaCreateParams as SimulationPersonaCreateParams,
    type SimulationPersonaUpdateParams as SimulationPersonaUpdateParams,
    type SimulationPersonaListParams as SimulationPersonaListParams,
  };

  export {
    Customer as Customer,
    type CustomerListResponse as CustomerListResponse,
    type CustomerDeleteResponse as CustomerDeleteResponse,
    type CustomerClearAttributeResponse as CustomerClearAttributeResponse,
    type CustomerCreateFieldResponse as CustomerCreateFieldResponse,
    type CustomerDeleteFieldResponse as CustomerDeleteFieldResponse,
    type CustomerGetByIDResponse as CustomerGetByIDResponse,
    type CustomerListConversationsResponse as CustomerListConversationsResponse,
    type CustomerListFieldsResponse as CustomerListFieldsResponse,
    type CustomerSetAttributeResponse as CustomerSetAttributeResponse,
    type CustomerUnlockAttributeResponse as CustomerUnlockAttributeResponse,
    type CustomerUpdateFieldResponse as CustomerUpdateFieldResponse,
    type CustomerUpdateNotesResponse as CustomerUpdateNotesResponse,
    type CustomerListParams as CustomerListParams,
    type CustomerClearAttributeParams as CustomerClearAttributeParams,
    type CustomerCreateFieldParams as CustomerCreateFieldParams,
    type CustomerListConversationsParams as CustomerListConversationsParams,
    type CustomerSetAttributeParams as CustomerSetAttributeParams,
    type CustomerUnlockAttributeParams as CustomerUnlockAttributeParams,
    type CustomerUpdateFieldParams as CustomerUpdateFieldParams,
    type CustomerUpdateNotesParams as CustomerUpdateNotesParams,
  };

  export {
    SimulationEnvironment as SimulationEnvironment,
    type SimulationEnvironmentCreateResponse as SimulationEnvironmentCreateResponse,
    type SimulationEnvironmentUpdateResponse as SimulationEnvironmentUpdateResponse,
    type SimulationEnvironmentListResponse as SimulationEnvironmentListResponse,
    type SimulationEnvironmentDeleteResponse as SimulationEnvironmentDeleteResponse,
    type SimulationEnvironmentGetByIDResponse as SimulationEnvironmentGetByIDResponse,
    type SimulationEnvironmentCreateParams as SimulationEnvironmentCreateParams,
    type SimulationEnvironmentUpdateParams as SimulationEnvironmentUpdateParams,
    type SimulationEnvironmentListParams as SimulationEnvironmentListParams,
  };

  export {
    SimulationTemplate as SimulationTemplate,
    type SimulationTemplateListResponse as SimulationTemplateListResponse,
  };

  export {
    AgentConfig as AgentConfig,
    type ManagedAgentConfigRevision as ManagedAgentConfigRevision,
    type AgentConfigUpdateResponse as AgentConfigUpdateResponse,
    type AgentConfigListResponse as AgentConfigListResponse,
    type AgentConfigDeleteStagingResponse as AgentConfigDeleteStagingResponse,
    type AgentConfigGetByIDResponse as AgentConfigGetByIDResponse,
    type AgentConfigPromoteResponse as AgentConfigPromoteResponse,
    type AgentConfigResolveResponse as AgentConfigResolveResponse,
    type AgentConfigUpdateParams as AgentConfigUpdateParams,
    type AgentConfigResolveParams as AgentConfigResolveParams,
  };

  export {
    AutoimproveJob as AutoimproveJob,
    type AutoimproveLogEntry as AutoimproveLogEntry,
    type AutoimproveJobEffect as AutoimproveJobEffect,
    type AutoimproveJobPullRequest as AutoimproveJobPullRequest,
    type AutoimproveJobCreateResponse as AutoimproveJobCreateResponse,
    type AutoimproveJobListResponse as AutoimproveJobListResponse,
    type AutoimproveJobAnswerQuestionResponse as AutoimproveJobAnswerQuestionResponse,
    type AutoimproveJobCancelResponse as AutoimproveJobCancelResponse,
    type AutoimproveJobCreatePullRequestResponse as AutoimproveJobCreatePullRequestResponse,
    type AutoimproveJobDismissResponse as AutoimproveJobDismissResponse,
    type AutoimproveJobGetByIDResponse as AutoimproveJobGetByIDResponse,
    type AutoimproveJobPromoteResponse as AutoimproveJobPromoteResponse,
    type AutoimproveJobRollbackResponse as AutoimproveJobRollbackResponse,
    type AutoimproveJobSendGuidanceResponse as AutoimproveJobSendGuidanceResponse,
    type AutoimproveJobCreateParams as AutoimproveJobCreateParams,
    type AutoimproveJobAnswerQuestionParams as AutoimproveJobAnswerQuestionParams,
    type AutoimproveJobDismissParams as AutoimproveJobDismissParams,
    type AutoimproveJobRollbackParams as AutoimproveJobRollbackParams,
    type AutoimproveJobSendGuidanceParams as AutoimproveJobSendGuidanceParams,
  };

  export {
    ModelMigration as ModelMigration,
    type ModelMigrationCreateResponse as ModelMigrationCreateResponse,
    type ModelMigrationListResponse as ModelMigrationListResponse,
    type ModelMigrationAnswerQuestionResponse as ModelMigrationAnswerQuestionResponse,
    type ModelMigrationCancelResponse as ModelMigrationCancelResponse,
    type ModelMigrationClearAnswerResponse as ModelMigrationClearAnswerResponse,
    type ModelMigrationContinueRunResponse as ModelMigrationContinueRunResponse,
    type ModelMigrationEstimateResponse as ModelMigrationEstimateResponse,
    type ModelMigrationFinishResponse as ModelMigrationFinishResponse,
    type ModelMigrationGetByIDResponse as ModelMigrationGetByIDResponse,
    type ModelMigrationGetDownloadResponse as ModelMigrationGetDownloadResponse,
    type ModelMigrationListModelsResponse as ModelMigrationListModelsResponse,
    type ModelMigrationUpdateSpendCapResponse as ModelMigrationUpdateSpendCapResponse,
    type ModelMigrationCreateParams as ModelMigrationCreateParams,
    type ModelMigrationListParams as ModelMigrationListParams,
    type ModelMigrationAnswerQuestionParams as ModelMigrationAnswerQuestionParams,
    type ModelMigrationClearAnswerParams as ModelMigrationClearAnswerParams,
    type ModelMigrationContinueRunParams as ModelMigrationContinueRunParams,
    type ModelMigrationEstimateParams as ModelMigrationEstimateParams,
    type ModelMigrationGetDownloadParams as ModelMigrationGetDownloadParams,
    type ModelMigrationUpdateSpendCapParams as ModelMigrationUpdateSpendCapParams,
  };

  export {
    ModelMigrationReplaySet as ModelMigrationReplaySet,
    type ModelMigrationReplaySetCreateResponse as ModelMigrationReplaySetCreateResponse,
    type ModelMigrationReplaySetListResponse as ModelMigrationReplaySetListResponse,
    type ModelMigrationReplaySetGetByIDResponse as ModelMigrationReplaySetGetByIDResponse,
    type ModelMigrationReplaySetSubmitResponse as ModelMigrationReplaySetSubmitResponse,
    type ModelMigrationReplaySetCreateParams as ModelMigrationReplaySetCreateParams,
  };

  export {
    CustomerFlow as CustomerFlow,
    type FlowStep as FlowStep,
    type CustomerFlowCreateResponse as CustomerFlowCreateResponse,
    type CustomerFlowUpdateResponse as CustomerFlowUpdateResponse,
    type CustomerFlowListResponse as CustomerFlowListResponse,
    type CustomerFlowDeleteResponse as CustomerFlowDeleteResponse,
    type CustomerFlowDuplicateResponse as CustomerFlowDuplicateResponse,
    type CustomerFlowGetByIDResponse as CustomerFlowGetByIDResponse,
    type CustomerFlowReplaceGraphResponse as CustomerFlowReplaceGraphResponse,
    type CustomerFlowUpdateHappyPathResponse as CustomerFlowUpdateHappyPathResponse,
    type CustomerFlowCreateParams as CustomerFlowCreateParams,
    type CustomerFlowUpdateParams as CustomerFlowUpdateParams,
    type CustomerFlowListParams as CustomerFlowListParams,
    type CustomerFlowDuplicateParams as CustomerFlowDuplicateParams,
    type CustomerFlowReplaceGraphParams as CustomerFlowReplaceGraphParams,
    type CustomerFlowUpdateHappyPathParams as CustomerFlowUpdateHappyPathParams,
  };

  export {
    CustomerFlowFolder as CustomerFlowFolder,
    type CustomerFlowFolderCreateResponse as CustomerFlowFolderCreateResponse,
    type CustomerFlowFolderUpdateResponse as CustomerFlowFolderUpdateResponse,
    type CustomerFlowFolderListResponse as CustomerFlowFolderListResponse,
    type CustomerFlowFolderDeleteResponse as CustomerFlowFolderDeleteResponse,
    type CustomerFlowFolderCreateParams as CustomerFlowFolderCreateParams,
    type CustomerFlowFolderUpdateParams as CustomerFlowFolderUpdateParams,
  };

  export {
    CustomerFlowEdgeCase as CustomerFlowEdgeCase,
    type CustomerFlowEdgeCaseUpdateResponse as CustomerFlowEdgeCaseUpdateResponse,
    type CustomerFlowEdgeCaseAddResponse as CustomerFlowEdgeCaseAddResponse,
    type CustomerFlowEdgeCasePromoteResponse as CustomerFlowEdgeCasePromoteResponse,
    type CustomerFlowEdgeCaseRemoveResponse as CustomerFlowEdgeCaseRemoveResponse,
    type CustomerFlowEdgeCaseUpdateParams as CustomerFlowEdgeCaseUpdateParams,
    type CustomerFlowEdgeCaseAddParams as CustomerFlowEdgeCaseAddParams,
    type CustomerFlowEdgeCasePromoteParams as CustomerFlowEdgeCasePromoteParams,
    type CustomerFlowEdgeCaseRemoveParams as CustomerFlowEdgeCaseRemoveParams,
  };

  export {
    Agent as Agent,
    type AgentCreateResponse as AgentCreateResponse,
    type AgentUpdateResponse as AgentUpdateResponse,
    type AgentListResponse as AgentListResponse,
    type AgentDeleteResponse as AgentDeleteResponse,
    type AgentGetByIDResponse as AgentGetByIDResponse,
    type AgentListOptionsResponse as AgentListOptionsResponse,
    type AgentCreateParams as AgentCreateParams,
    type AgentUpdateParams as AgentUpdateParams,
    type AgentListParams as AgentListParams,
  };

  export {
    AgentEndpoint as AgentEndpoint,
    type AgentEndpointCreateResponse as AgentEndpointCreateResponse,
    type AgentEndpointUpdateResponse as AgentEndpointUpdateResponse,
    type AgentEndpointListResponse as AgentEndpointListResponse,
    type AgentEndpointDeleteResponse as AgentEndpointDeleteResponse,
    type AgentEndpointGetByIDResponse as AgentEndpointGetByIDResponse,
    type AgentEndpointCreateParams as AgentEndpointCreateParams,
    type AgentEndpointUpdateParams as AgentEndpointUpdateParams,
    type AgentEndpointListParams as AgentEndpointListParams,
  };

  export {
    PhoneNumber as PhoneNumber,
    type PhoneNumberCreateResponse as PhoneNumberCreateResponse,
    type PhoneNumberUpdateResponse as PhoneNumberUpdateResponse,
    type PhoneNumberListResponse as PhoneNumberListResponse,
    type PhoneNumberDeleteResponse as PhoneNumberDeleteResponse,
    type PhoneNumberGetAllowanceResponse as PhoneNumberGetAllowanceResponse,
    type PhoneNumberListAvailableResponse as PhoneNumberListAvailableResponse,
    type PhoneNumberRefreshVerificationResponse as PhoneNumberRefreshVerificationResponse,
    type PhoneNumberCreateParams as PhoneNumberCreateParams,
    type PhoneNumberUpdateParams as PhoneNumberUpdateParams,
    type PhoneNumberListParams as PhoneNumberListParams,
    type PhoneNumberGetAllowanceParams as PhoneNumberGetAllowanceParams,
    type PhoneNumberListAvailableParams as PhoneNumberListAvailableParams,
  };

  export {
    PhoneNumberEndUser as PhoneNumberEndUser,
    type PhoneNumberEndUserCreateResponse as PhoneNumberEndUserCreateResponse,
    type PhoneNumberEndUserCreateDocumentUploadResponse as PhoneNumberEndUserCreateDocumentUploadResponse,
    type PhoneNumberEndUserGetResponse as PhoneNumberEndUserGetResponse,
    type PhoneNumberEndUserCreateParams as PhoneNumberEndUserCreateParams,
    type PhoneNumberEndUserCreateDocumentUploadParams as PhoneNumberEndUserCreateDocumentUploadParams,
    type PhoneNumberEndUserGetParams as PhoneNumberEndUserGetParams,
  };

  export {
    AgentPrompt as AgentPrompt,
    type AgentPromptUpdateResponse as AgentPromptUpdateResponse,
    type AgentPromptListResponse as AgentPromptListResponse,
    type AgentPromptListVersionsResponse as AgentPromptListVersionsResponse,
    type AgentPromptUpdateParams as AgentPromptUpdateParams,
    type AgentPromptListVersionsParams as AgentPromptListVersionsParams,
  };

  export {
    AgentDeviceToolList as AgentDeviceToolList,
    type AgentDeviceToolListUpdateResponse as AgentDeviceToolListUpdateResponse,
    type AgentDeviceToolListDeleteResponse as AgentDeviceToolListDeleteResponse,
    type AgentDeviceToolListGetResponse as AgentDeviceToolListGetResponse,
    type AgentDeviceToolListUpdateParams as AgentDeviceToolListUpdateParams,
  };

  export {
    AgentTimeline as AgentTimeline,
    type AgentTimelineGetResponse as AgentTimelineGetResponse,
    type AgentTimelineGetParams as AgentTimelineGetParams,
  };

  export {
    AgentAutoimproveSuite as AgentAutoimproveSuite,
    type AgentAutoimproveSuiteGetResponse as AgentAutoimproveSuiteGetResponse,
  };

  export {
    AgentVersion as AgentVersion,
    type AgentVersionListResponse as AgentVersionListResponse,
    type AgentVersionGetByIDResponse as AgentVersionGetByIDResponse,
    type AgentVersionRollbackResponse as AgentVersionRollbackResponse,
    type AgentVersionListParams as AgentVersionListParams,
    type AgentVersionGetByIDParams as AgentVersionGetByIDParams,
    type AgentVersionRollbackParams as AgentVersionRollbackParams,
  };

  export {
    AgentDraft as AgentDraft,
    type AgentDraftCreateResponse as AgentDraftCreateResponse,
    type AgentDraftUpdateResponse as AgentDraftUpdateResponse,
    type AgentDraftDeleteResponse as AgentDraftDeleteResponse,
    type AgentDraftGetResponse as AgentDraftGetResponse,
    type AgentDraftPublishResponse as AgentDraftPublishResponse,
    type AgentDraftCreateParams as AgentDraftCreateParams,
    type AgentDraftUpdateParams as AgentDraftUpdateParams,
    type AgentDraftPublishParams as AgentDraftPublishParams,
  };

  export {
    AgentConversation as AgentConversation,
    type AgentConversationCreateResponse as AgentConversationCreateResponse,
    type AgentConversationCreateParams as AgentConversationCreateParams,
  };

  export {
    Tool as Tool,
    type ToolCreateResponse as ToolCreateResponse,
    type ToolUpdateResponse as ToolUpdateResponse,
    type ToolListResponse as ToolListResponse,
    type ToolDeleteResponse as ToolDeleteResponse,
    type ToolGetByIDResponse as ToolGetByIDResponse,
    type ToolCreateParams as ToolCreateParams,
    type ToolUpdateParams as ToolUpdateParams,
    type ToolListParams as ToolListParams,
  };

  export {
    HTTPRequestDefinition as HTTPRequestDefinition,
    type HTTPRequestDefinitionCreateResponse as HTTPRequestDefinitionCreateResponse,
    type HTTPRequestDefinitionUpdateResponse as HTTPRequestDefinitionUpdateResponse,
    type HTTPRequestDefinitionListResponse as HTTPRequestDefinitionListResponse,
    type HTTPRequestDefinitionGetByIDResponse as HTTPRequestDefinitionGetByIDResponse,
    type HTTPRequestDefinitionCreateParams as HTTPRequestDefinitionCreateParams,
    type HTTPRequestDefinitionUpdateParams as HTTPRequestDefinitionUpdateParams,
    type HTTPRequestDefinitionListParams as HTTPRequestDefinitionListParams,
  };

  export {
    KnowledgeBase as KnowledgeBase,
    type KnowledgeBaseCreateResponse as KnowledgeBaseCreateResponse,
    type KnowledgeBaseUpdateResponse as KnowledgeBaseUpdateResponse,
    type KnowledgeBaseListResponse as KnowledgeBaseListResponse,
    type KnowledgeBaseDeleteResponse as KnowledgeBaseDeleteResponse,
    type KnowledgeBaseGetByIDResponse as KnowledgeBaseGetByIDResponse,
    type KnowledgeBaseCreateParams as KnowledgeBaseCreateParams,
    type KnowledgeBaseUpdateParams as KnowledgeBaseUpdateParams,
    type KnowledgeBaseListParams as KnowledgeBaseListParams,
  };

  export {
    CalendarConnection as CalendarConnection,
    type CalendarConnectionCreateResponse as CalendarConnectionCreateResponse,
    type CalendarConnectionUpdateResponse as CalendarConnectionUpdateResponse,
    type CalendarConnectionListResponse as CalendarConnectionListResponse,
    type CalendarConnectionDeleteResponse as CalendarConnectionDeleteResponse,
    type CalendarConnectionCheckResponse as CalendarConnectionCheckResponse,
    type CalendarConnectionCreateTargetResponse as CalendarConnectionCreateTargetResponse,
    type CalendarConnectionDeleteTargetResponse as CalendarConnectionDeleteTargetResponse,
    type CalendarConnectionGetByIDResponse as CalendarConnectionGetByIDResponse,
    type CalendarConnectionGetTargetResponse as CalendarConnectionGetTargetResponse,
    type CalendarConnectionListCalendarsResponse as CalendarConnectionListCalendarsResponse,
    type CalendarConnectionListTargetsResponse as CalendarConnectionListTargetsResponse,
    type CalendarConnectionStartCalendlyOauthResponse as CalendarConnectionStartCalendlyOauthResponse,
    type CalendarConnectionStartGoogleOauthResponse as CalendarConnectionStartGoogleOauthResponse,
    type CalendarConnectionUpdateTargetResponse as CalendarConnectionUpdateTargetResponse,
    type CalendarConnectionCreateParams as CalendarConnectionCreateParams,
    type CalendarConnectionUpdateParams as CalendarConnectionUpdateParams,
    type CalendarConnectionListParams as CalendarConnectionListParams,
    type CalendarConnectionCreateTargetParams as CalendarConnectionCreateTargetParams,
    type CalendarConnectionDeleteTargetParams as CalendarConnectionDeleteTargetParams,
    type CalendarConnectionGetTargetParams as CalendarConnectionGetTargetParams,
    type CalendarConnectionStartCalendlyOauthParams as CalendarConnectionStartCalendlyOauthParams,
    type CalendarConnectionStartGoogleOauthParams as CalendarConnectionStartGoogleOauthParams,
    type CalendarConnectionUpdateTargetParams as CalendarConnectionUpdateTargetParams,
  };

  export {
    McpServer as McpServer,
    type McpServerCreateResponse as McpServerCreateResponse,
    type McpServerUpdateResponse as McpServerUpdateResponse,
    type McpServerListResponse as McpServerListResponse,
    type McpServerDeleteResponse as McpServerDeleteResponse,
    type McpServerDiscoverResponse as McpServerDiscoverResponse,
    type McpServerGetByIDResponse as McpServerGetByIDResponse,
    type McpServerRefreshResponse as McpServerRefreshResponse,
    type McpServerCreateParams as McpServerCreateParams,
    type McpServerUpdateParams as McpServerUpdateParams,
    type McpServerDiscoverParams as McpServerDiscoverParams,
  };

  export {
    AgentConnection as AgentConnection,
    type AgentConnectionCreateResponse as AgentConnectionCreateResponse,
    type AgentConnectionUpdateResponse as AgentConnectionUpdateResponse,
    type AgentConnectionListResponse as AgentConnectionListResponse,
    type AgentConnectionDeleteResponse as AgentConnectionDeleteResponse,
    type AgentConnectionCancelBackfillResponse as AgentConnectionCancelBackfillResponse,
    type AgentConnectionCreateBackfillResponse as AgentConnectionCreateBackfillResponse,
    type AgentConnectionDiscoverResponse as AgentConnectionDiscoverResponse,
    type AgentConnectionGetByIDResponse as AgentConnectionGetByIDResponse,
    type AgentConnectionListBackfillsResponse as AgentConnectionListBackfillsResponse,
    type AgentConnectionListProvidersResponse as AgentConnectionListProvidersResponse,
    type AgentConnectionCreateParams as AgentConnectionCreateParams,
    type AgentConnectionUpdateParams as AgentConnectionUpdateParams,
    type AgentConnectionListParams as AgentConnectionListParams,
    type AgentConnectionCancelBackfillParams as AgentConnectionCancelBackfillParams,
    type AgentConnectionCreateBackfillParams as AgentConnectionCreateBackfillParams,
    type AgentConnectionDiscoverParams as AgentConnectionDiscoverParams,
  };

  export {
    Webhook as Webhook,
    type WebhookCreateResponse as WebhookCreateResponse,
    type WebhookListResponse as WebhookListResponse,
    type WebhookDeleteResponse as WebhookDeleteResponse,
    type WebhookGetByIDResponse as WebhookGetByIDResponse,
    type WebhookCreateParams as WebhookCreateParams,
    type WebhookListParams as WebhookListParams,
  };

  export {
    Benchmark as Benchmark,
    type BenchmarkGetLeaderboardResponse as BenchmarkGetLeaderboardResponse,
    type BenchmarkGetTargetResponse as BenchmarkGetTargetResponse,
    type BenchmarkListMetricsResponse as BenchmarkListMetricsResponse,
    type BenchmarkListSuitesResponse as BenchmarkListSuitesResponse,
    type BenchmarkListTargetHistoryResponse as BenchmarkListTargetHistoryResponse,
    type BenchmarkListTargetScoreSamplesResponse as BenchmarkListTargetScoreSamplesResponse,
    type BenchmarkGetLeaderboardParams as BenchmarkGetLeaderboardParams,
    type BenchmarkGetTargetParams as BenchmarkGetTargetParams,
    type BenchmarkListMetricsParams as BenchmarkListMetricsParams,
    type BenchmarkListTargetHistoryParams as BenchmarkListTargetHistoryParams,
    type BenchmarkListTargetScoreSamplesParams as BenchmarkListTargetScoreSamplesParams,
  };

  export {
    Config as Config,
    type Bundle as Bundle,
    type ConfigFlowStep as ConfigFlowStep,
    type ConfigApplyResponse as ConfigApplyResponse,
    type ConfigDiffResponse as ConfigDiffResponse,
    type ConfigApplyParams as ConfigApplyParams,
    type ConfigDiffParams as ConfigDiffParams,
  };
}
