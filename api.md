# Health

Types:

- <code><a href="./src/resources/health.ts">HealthGetResponse</a></code>

Methods:

- <code title="get /health">client.health.<a href="./src/resources/health.ts">get</a>() -> HealthGetResponse</code>

# Me

Types:

- <code><a href="./src/resources/me.ts">MeCreateAPIKeyResponse</a></code>
- <code><a href="./src/resources/me.ts">MeGetResponse</a></code>
- <code><a href="./src/resources/me.ts">MeListAPIKeysResponse</a></code>
- <code><a href="./src/resources/me.ts">MeRevokeAPIKeyResponse</a></code>

Methods:

- <code title="post /v1/me/api-keys">client.me.<a href="./src/resources/me.ts">createAPIKey</a>({ ...params }) -> MeCreateAPIKeyResponse</code>
- <code title="get /v1/me">client.me.<a href="./src/resources/me.ts">get</a>() -> MeGetResponse</code>
- <code title="get /v1/me/api-keys">client.me.<a href="./src/resources/me.ts">listAPIKeys</a>({ ...params }) -> MeListAPIKeysResponse</code>
- <code title="delete /v1/me/api-keys/{id}">client.me.<a href="./src/resources/me.ts">revokeAPIKey</a>(id) -> MeRevokeAPIKeyResponse</code>

# Project

Types:

- <code><a href="./src/resources/project.ts">ProjectListResponse</a></code>

Methods:

- <code title="get /v1/projects">client.project.<a href="./src/resources/project.ts">list</a>() -> ProjectListResponse</code>

# Usage

Types:

- <code><a href="./src/resources/usage.ts">UsageGetResponse</a></code>

Methods:

- <code title="get /v1/usage">client.usage.<a href="./src/resources/usage.ts">get</a>({ ...params }) -> UsageGetResponse</code>

# Conversation

Types:

- <code><a href="./src/resources/conversation.ts">ConversationGetByIDResponse</a></code>

Methods:

- <code title="get /v1/conversation/{conversationId}">client.conversation.<a href="./src/resources/conversation.ts">getByID</a>(conversationID) -> ConversationGetByIDResponse</code>

# Call

Types:

- <code><a href="./src/resources/call.ts">CallCreateResponse</a></code>
- <code><a href="./src/resources/call.ts">CallListResponse</a></code>
- <code><a href="./src/resources/call.ts">CallDeleteResponse</a></code>
- <code><a href="./src/resources/call.ts">CallAppendToolInvocationsResponse</a></code>
- <code><a href="./src/resources/call.ts">CallBatchDeleteResponse</a></code>
- <code><a href="./src/resources/call.ts">CallGetByIDResponse</a></code>
- <code><a href="./src/resources/call.ts">CallGetCostResponse</a></code>
- <code><a href="./src/resources/call.ts">CallGetTranscriptResponse</a></code>
- <code><a href="./src/resources/call.ts">CallListMetricsResponse</a></code>
- <code><a href="./src/resources/call.ts">CallListSentimentRunsResponse</a></code>
- <code><a href="./src/resources/call.ts">CallUpdatePropertiesResponse</a></code>

Methods:

- <code title="post /v1/call">client.call.<a href="./src/resources/call.ts">create</a>({ ...params }) -> CallCreateResponse</code>
- <code title="get /v1/call">client.call.<a href="./src/resources/call.ts">list</a>({ ...params }) -> CallListResponse</code>
- <code title="delete /v1/call/{callId}">client.call.<a href="./src/resources/call.ts">delete</a>(callID) -> CallDeleteResponse</code>
- <code title="post /v1/call/{callId}/tool-invocations">client.call.<a href="./src/resources/call.ts">appendToolInvocations</a>(callID, { ...params }) -> CallAppendToolInvocationsResponse</code>
- <code title="post /v1/call/batch-delete">client.call.<a href="./src/resources/call.ts">batchDelete</a>({ ...params }) -> CallBatchDeleteResponse</code>
- <code title="get /v1/call/{callId}">client.call.<a href="./src/resources/call.ts">getByID</a>(callID) -> CallGetByIDResponse</code>
- <code title="get /v1/call/{callId}/cost">client.call.<a href="./src/resources/call.ts">getCost</a>(callID) -> CallGetCostResponse</code>
- <code title="get /v1/call/{callId}/transcript">client.call.<a href="./src/resources/call.ts">getTranscript</a>(callID, { ...params }) -> CallGetTranscriptResponse</code>
- <code title="get /v1/call/{callId}/metrics">client.call.<a href="./src/resources/call.ts">listMetrics</a>(callID, { ...params }) -> CallListMetricsResponse</code>
- <code title="get /v1/call/{callId}/sentiment-run">client.call.<a href="./src/resources/call.ts">listSentimentRuns</a>(callID) -> CallListSentimentRunsResponse</code>
- <code title="patch /v1/call/{callId}/properties">client.call.<a href="./src/resources/call.ts">updateProperties</a>(callID, { ...params }) -> CallUpdatePropertiesResponse</code>

# Analytics

Types:

- <code><a href="./src/resources/analytics.ts">AnalyticsGetSchemaResponse</a></code>
- <code><a href="./src/resources/analytics.ts">AnalyticsQueryResponse</a></code>

Methods:

- <code title="get /v1/analytics/schema">client.analytics.<a href="./src/resources/analytics.ts">getSchema</a>() -> AnalyticsGetSchemaResponse</code>
- <code title="post /v1/analytics/query">client.analytics.<a href="./src/resources/analytics.ts">query</a>({ ...params }) -> AnalyticsQueryResponse</code>

# Dashboard

Types:

- <code><a href="./src/resources/dashboard.ts">DashboardCreateResponse</a></code>
- <code><a href="./src/resources/dashboard.ts">DashboardUpdateResponse</a></code>
- <code><a href="./src/resources/dashboard.ts">DashboardListResponse</a></code>
- <code><a href="./src/resources/dashboard.ts">DashboardDeleteResponse</a></code>
- <code><a href="./src/resources/dashboard.ts">DashboardCreateWidgetResponse</a></code>
- <code><a href="./src/resources/dashboard.ts">DashboardDeleteWidgetResponse</a></code>
- <code><a href="./src/resources/dashboard.ts">DashboardGetByIDResponse</a></code>
- <code><a href="./src/resources/dashboard.ts">DashboardGetDataResponse</a></code>
- <code><a href="./src/resources/dashboard.ts">DashboardGetWidgetDataResponse</a></code>
- <code><a href="./src/resources/dashboard.ts">DashboardUpdateWidgetResponse</a></code>

Methods:

- <code title="post /v1/dashboard">client.dashboard.<a href="./src/resources/dashboard.ts">create</a>({ ...params }) -> DashboardCreateResponse</code>
- <code title="put /v1/dashboard/{dashboardId}">client.dashboard.<a href="./src/resources/dashboard.ts">update</a>(dashboardID, { ...params }) -> DashboardUpdateResponse</code>
- <code title="get /v1/dashboard">client.dashboard.<a href="./src/resources/dashboard.ts">list</a>() -> DashboardListResponse</code>
- <code title="delete /v1/dashboard/{dashboardId}">client.dashboard.<a href="./src/resources/dashboard.ts">delete</a>(dashboardID) -> DashboardDeleteResponse</code>
- <code title="post /v1/dashboard/{dashboardId}/widget">client.dashboard.<a href="./src/resources/dashboard.ts">createWidget</a>(dashboardID, { ...params }) -> DashboardCreateWidgetResponse</code>
- <code title="delete /v1/dashboard/{dashboardId}/widget/{widgetId}">client.dashboard.<a href="./src/resources/dashboard.ts">deleteWidget</a>(widgetID, { ...params }) -> DashboardDeleteWidgetResponse</code>
- <code title="get /v1/dashboard/{dashboardId}">client.dashboard.<a href="./src/resources/dashboard.ts">getByID</a>(dashboardID) -> DashboardGetByIDResponse</code>
- <code title="get /v1/dashboard/{dashboardId}/data">client.dashboard.<a href="./src/resources/dashboard.ts">getData</a>(dashboardID, { ...params }) -> DashboardGetDataResponse</code>
- <code title="get /v1/dashboard/{dashboardId}/widget/{widgetId}/data">client.dashboard.<a href="./src/resources/dashboard.ts">getWidgetData</a>(widgetID, { ...params }) -> DashboardGetWidgetDataResponse</code>
- <code title="put /v1/dashboard/{dashboardId}/widget/{widgetId}">client.dashboard.<a href="./src/resources/dashboard.ts">updateWidget</a>(widgetID, { ...params }) -> DashboardUpdateWidgetResponse</code>

# LiveReport

Types:

- <code><a href="./src/resources/live-report.ts">LiveReportDocumentDetail</a></code>
- <code><a href="./src/resources/live-report.ts">LiveReportCreateResponse</a></code>
- <code><a href="./src/resources/live-report.ts">LiveReportUpdateResponse</a></code>
- <code><a href="./src/resources/live-report.ts">LiveReportListResponse</a></code>
- <code><a href="./src/resources/live-report.ts">LiveReportDeleteResponse</a></code>
- <code><a href="./src/resources/live-report.ts">LiveReportGetByIDResponse</a></code>
- <code><a href="./src/resources/live-report.ts">LiveReportGetDocumentResponse</a></code>
- <code><a href="./src/resources/live-report.ts">LiveReportListDocumentsResponse</a></code>
- <code><a href="./src/resources/live-report.ts">LiveReportRunResponse</a></code>

Methods:

- <code title="post /v1/live-report">client.liveReport.<a href="./src/resources/live-report.ts">create</a>({ ...params }) -> LiveReportCreateResponse</code>
- <code title="patch /v1/live-report/{reportId}">client.liveReport.<a href="./src/resources/live-report.ts">update</a>(reportID, { ...params }) -> LiveReportUpdateResponse</code>
- <code title="get /v1/live-report">client.liveReport.<a href="./src/resources/live-report.ts">list</a>({ ...params }) -> LiveReportListResponse</code>
- <code title="delete /v1/live-report/{reportId}">client.liveReport.<a href="./src/resources/live-report.ts">delete</a>(reportID) -> LiveReportDeleteResponse</code>
- <code title="get /v1/live-report/{reportId}">client.liveReport.<a href="./src/resources/live-report.ts">getByID</a>(reportID) -> LiveReportGetByIDResponse</code>
- <code title="get /v1/live-report/{reportId}/document/{documentId}">client.liveReport.<a href="./src/resources/live-report.ts">getDocument</a>(documentID, { ...params }) -> LiveReportGetDocumentResponse</code>
- <code title="get /v1/live-report/{reportId}/document">client.liveReport.<a href="./src/resources/live-report.ts">listDocuments</a>(reportID, { ...params }) -> LiveReportListDocumentsResponse</code>
- <code title="post /v1/live-report/{reportId}/generate">client.liveReport.<a href="./src/resources/live-report.ts">run</a>(reportID, { ...params }) -> LiveReportRunResponse</code>

# Metric

Types:

- <code><a href="./src/resources/metric.ts">MetricCreateDefinitionResponse</a></code>
- <code><a href="./src/resources/metric.ts">MetricCreatePronunciationListResponse</a></code>
- <code><a href="./src/resources/metric.ts">MetricDeletePronunciationListResponse</a></code>
- <code><a href="./src/resources/metric.ts">MetricGetPronunciationListResponse</a></code>
- <code><a href="./src/resources/metric.ts">MetricListDefinitionsResponse</a></code>
- <code><a href="./src/resources/metric.ts">MetricListPronunciationListsResponse</a></code>
- <code><a href="./src/resources/metric.ts">MetricReplacePronunciationListEntriesResponse</a></code>
- <code><a href="./src/resources/metric.ts">MetricUpdateDefinitionResponse</a></code>
- <code><a href="./src/resources/metric.ts">MetricUpdatePronunciationListResponse</a></code>

Methods:

- <code title="post /v1/metric/definitions">client.metric.<a href="./src/resources/metric.ts">createDefinition</a>({ ...params }) -> MetricCreateDefinitionResponse</code>
- <code title="post /v1/metric/pronunciation-lists">client.metric.<a href="./src/resources/metric.ts">createPronunciationList</a>({ ...params }) -> MetricCreatePronunciationListResponse</code>
- <code title="delete /v1/metric/pronunciation-lists/{listId}">client.metric.<a href="./src/resources/metric.ts">deletePronunciationList</a>(listID) -> MetricDeletePronunciationListResponse</code>
- <code title="get /v1/metric/pronunciation-lists/{listId}">client.metric.<a href="./src/resources/metric.ts">getPronunciationList</a>(listID) -> MetricGetPronunciationListResponse</code>
- <code title="get /v1/metric/definitions">client.metric.<a href="./src/resources/metric.ts">listDefinitions</a>({ ...params }) -> MetricListDefinitionsResponse</code>
- <code title="get /v1/metric/pronunciation-lists">client.metric.<a href="./src/resources/metric.ts">listPronunciationLists</a>({ ...params }) -> MetricListPronunciationListsResponse</code>
- <code title="put /v1/metric/pronunciation-lists/{listId}/entries">client.metric.<a href="./src/resources/metric.ts">replacePronunciationListEntries</a>(listID, { ...params }) -> MetricReplacePronunciationListEntriesResponse</code>
- <code title="put /v1/metric/definitions/{idOrSlug}">client.metric.<a href="./src/resources/metric.ts">updateDefinition</a>(idOrSlug, { ...params }) -> MetricUpdateDefinitionResponse</code>
- <code title="put /v1/metric/pronunciation-lists/{listId}">client.metric.<a href="./src/resources/metric.ts">updatePronunciationList</a>(listID, { ...params }) -> MetricUpdatePronunciationListResponse</code>

# MetricPolicy

Types:

- <code><a href="./src/resources/metric-policy.ts">MetricPolicyCreateResponse</a></code>
- <code><a href="./src/resources/metric-policy.ts">MetricPolicyUpdateResponse</a></code>
- <code><a href="./src/resources/metric-policy.ts">MetricPolicyListResponse</a></code>
- <code><a href="./src/resources/metric-policy.ts">MetricPolicyDeleteResponse</a></code>
- <code><a href="./src/resources/metric-policy.ts">MetricPolicyGetByIDResponse</a></code>

Methods:

- <code title="post /v1/metric/policies">client.metricPolicy.<a href="./src/resources/metric-policy.ts">create</a>({ ...params }) -> MetricPolicyCreateResponse</code>
- <code title="put /v1/metric/policies/{policyId}">client.metricPolicy.<a href="./src/resources/metric-policy.ts">update</a>(policyID, { ...params }) -> MetricPolicyUpdateResponse</code>
- <code title="get /v1/metric/policies">client.metricPolicy.<a href="./src/resources/metric-policy.ts">list</a>({ ...params }) -> MetricPolicyListResponse</code>
- <code title="delete /v1/metric/policies/{policyId}">client.metricPolicy.<a href="./src/resources/metric-policy.ts">delete</a>(policyID) -> MetricPolicyDeleteResponse</code>
- <code title="get /v1/metric/policies/{policyId}">client.metricPolicy.<a href="./src/resources/metric-policy.ts">getByID</a>(policyID) -> MetricPolicyGetByIDResponse</code>

# VoiceCompliance

Types:

- <code><a href="./src/resources/voice-compliance.ts">VoiceComplianceUpdateResponse</a></code>
- <code><a href="./src/resources/voice-compliance.ts">VoiceComplianceGetResponse</a></code>

Methods:

- <code title="put /v1/voice-compliance">client.voiceCompliance.<a href="./src/resources/voice-compliance.ts">update</a>({ ...params }) -> VoiceComplianceUpdateResponse</code>
- <code title="get /v1/voice-compliance">client.voiceCompliance.<a href="./src/resources/voice-compliance.ts">get</a>() -> VoiceComplianceGetResponse</code>

# MetricCollectionJob

Types:

- <code><a href="./src/resources/metric-collection-job.ts">MetricCollectionJobCreateResponse</a></code>
- <code><a href="./src/resources/metric-collection-job.ts">MetricCollectionJobListResponse</a></code>
- <code><a href="./src/resources/metric-collection-job.ts">MetricCollectionJobCancelResponse</a></code>
- <code><a href="./src/resources/metric-collection-job.ts">MetricCollectionJobEstimateResponse</a></code>
- <code><a href="./src/resources/metric-collection-job.ts">MetricCollectionJobGetByIDResponse</a></code>

Methods:

- <code title="post /v1/metric/collection-jobs">client.metricCollectionJob.<a href="./src/resources/metric-collection-job.ts">create</a>({ ...params }) -> MetricCollectionJobCreateResponse</code>
- <code title="get /v1/metric/collection-jobs">client.metricCollectionJob.<a href="./src/resources/metric-collection-job.ts">list</a>({ ...params }) -> MetricCollectionJobListResponse</code>
- <code title="post /v1/metric/collection-jobs/{jobId}/cancel">client.metricCollectionJob.<a href="./src/resources/metric-collection-job.ts">cancel</a>(jobID) -> MetricCollectionJobCancelResponse</code>
- <code title="post /v1/metric/collection-jobs/estimate">client.metricCollectionJob.<a href="./src/resources/metric-collection-job.ts">estimate</a>({ ...params }) -> MetricCollectionJobEstimateResponse</code>
- <code title="get /v1/metric/collection-jobs/{jobId}">client.metricCollectionJob.<a href="./src/resources/metric-collection-job.ts">getByID</a>(jobID) -> MetricCollectionJobGetByIDResponse</code>

# MetricVariant

Types:

- <code><a href="./src/resources/metric-variant.ts">MetricVariantCreateResponse</a></code>
- <code><a href="./src/resources/metric-variant.ts">MetricVariantUpdateResponse</a></code>
- <code><a href="./src/resources/metric-variant.ts">MetricVariantListResponse</a></code>
- <code><a href="./src/resources/metric-variant.ts">MetricVariantDeleteResponse</a></code>
- <code><a href="./src/resources/metric-variant.ts">MetricVariantGetByIDResponse</a></code>

Methods:

- <code title="post /v1/metric/definitions/{idOrSlug}/variants">client.metricVariant.<a href="./src/resources/metric-variant.ts">create</a>(idOrSlug, { ...params }) -> MetricVariantCreateResponse</code>
- <code title="put /v1/metric/definitions/{idOrSlug}/variants/{variantId}">client.metricVariant.<a href="./src/resources/metric-variant.ts">update</a>(variantID, { ...params }) -> MetricVariantUpdateResponse</code>
- <code title="get /v1/metric/definitions/{idOrSlug}/variants">client.metricVariant.<a href="./src/resources/metric-variant.ts">list</a>(idOrSlug) -> MetricVariantListResponse</code>
- <code title="delete /v1/metric/definitions/{idOrSlug}/variants/{variantId}">client.metricVariant.<a href="./src/resources/metric-variant.ts">delete</a>(variantID, { ...params }) -> MetricVariantDeleteResponse</code>
- <code title="get /v1/metric/definitions/{idOrSlug}/variants/{variantId}">client.metricVariant.<a href="./src/resources/metric-variant.ts">getByID</a>(variantID, { ...params }) -> MetricVariantGetByIDResponse</code>

# Simulation

Types:

- <code><a href="./src/resources/simulation.ts">SimulationAnswerResourceGenerationResponse</a></code>
- <code><a href="./src/resources/simulation.ts">SimulationCancelResourceGenerationResponse</a></code>
- <code><a href="./src/resources/simulation.ts">SimulationGenerateResourcesResponse</a></code>
- <code><a href="./src/resources/simulation.ts">SimulationGetResourceGenerationResponse</a></code>
- <code><a href="./src/resources/simulation.ts">SimulationGuideResourceGenerationResponse</a></code>
- <code><a href="./src/resources/simulation.ts">SimulationListResourceGenerationsResponse</a></code>
- <code><a href="./src/resources/simulation.ts">SimulationMockToolResponse</a></code>
- <code><a href="./src/resources/simulation.ts">SimulationRunResponse</a></code>

Methods:

- <code title="post /v1/simulation/generations/resources/{generationId}/answer">client.simulation.<a href="./src/resources/simulation.ts">answerResourceGeneration</a>(generationID, { ...params }) -> SimulationAnswerResourceGenerationResponse</code>
- <code title="post /v1/simulation/generations/resources/{generationId}/cancel">client.simulation.<a href="./src/resources/simulation.ts">cancelResourceGeneration</a>(generationID) -> SimulationCancelResourceGenerationResponse</code>
- <code title="post /v1/simulation/generations/resources">client.simulation.<a href="./src/resources/simulation.ts">generateResources</a>({ ...params }) -> SimulationGenerateResourcesResponse</code>
- <code title="get /v1/simulation/generations/resources/{generationId}">client.simulation.<a href="./src/resources/simulation.ts">getResourceGeneration</a>(generationID) -> SimulationGetResourceGenerationResponse</code>
- <code title="post /v1/simulation/generations/resources/{generationId}/guidance">client.simulation.<a href="./src/resources/simulation.ts">guideResourceGeneration</a>(generationID, { ...params }) -> SimulationGuideResourceGenerationResponse</code>
- <code title="get /v1/simulation/generations/resources">client.simulation.<a href="./src/resources/simulation.ts">listResourceGenerations</a>({ ...params }) -> SimulationListResourceGenerationsResponse</code>
- <code title="post /v1/simulation/tool-mock">client.simulation.<a href="./src/resources/simulation.ts">mockTool</a>({ ...params }) -> SimulationMockToolResponse</code>
- <code title="post /v1/simulation/run">client.simulation.<a href="./src/resources/simulation.ts">run</a>({ ...params }) -> SimulationRunResponse</code>

# SimulationJob

Types:

- <code><a href="./src/resources/simulation-job.ts">SimulationJobGetByIDResponse</a></code>
- <code><a href="./src/resources/simulation-job.ts">SimulationJobLookupResponse</a></code>

Methods:

- <code title="get /v1/simulation/job/{jobId}">client.simulationJob.<a href="./src/resources/simulation-job.ts">getByID</a>(jobID) -> SimulationJobGetByIDResponse</code>
- <code title="get /v1/simulation/job/lookup">client.simulationJob.<a href="./src/resources/simulation-job.ts">lookup</a>({ ...params }) -> SimulationJobLookupResponse</code>

# SimulationJobToolMock

Types:

- <code><a href="./src/resources/simulation-job-tool-mock.ts">SimulationJobToolMockListResponse</a></code>

Methods:

- <code title="get /v1/simulation/job/{jobId}/tool-mock">client.simulationJobToolMock.<a href="./src/resources/simulation-job-tool-mock.ts">list</a>(jobID) -> SimulationJobToolMockListResponse</code>

# SimulationAudioClip

Types:

- <code><a href="./src/resources/simulation-audio-clip.ts">SimulationAudioClipListResponse</a></code>

Methods:

- <code title="get /v1/simulation/audio-clip">client.simulationAudioClip.<a href="./src/resources/simulation-audio-clip.ts">list</a>() -> SimulationAudioClipListResponse</code>

# SimulationPhoneNumber

Types:

- <code><a href="./src/resources/simulation-phone-number.ts">SimulationPhoneNumberListResponse</a></code>

Methods:

- <code title="get /v1/simulation/phone-number">client.simulationPhoneNumber.<a href="./src/resources/simulation-phone-number.ts">list</a>() -> SimulationPhoneNumberListResponse</code>

# SimulationToolFixture

Types:

- <code><a href="./src/resources/simulation-tool-fixture.ts">SimulationToolFixtureCreateResponse</a></code>
- <code><a href="./src/resources/simulation-tool-fixture.ts">SimulationToolFixtureUpdateResponse</a></code>
- <code><a href="./src/resources/simulation-tool-fixture.ts">SimulationToolFixtureListResponse</a></code>
- <code><a href="./src/resources/simulation-tool-fixture.ts">SimulationToolFixtureDeleteResponse</a></code>

Methods:

- <code title="post /v1/simulation/tool-fixture">client.simulationToolFixture.<a href="./src/resources/simulation-tool-fixture.ts">create</a>({ ...params }) -> SimulationToolFixtureCreateResponse</code>
- <code title="put /v1/simulation/tool-fixture/{fixtureId}">client.simulationToolFixture.<a href="./src/resources/simulation-tool-fixture.ts">update</a>(fixtureID, { ...params }) -> SimulationToolFixtureUpdateResponse</code>
- <code title="get /v1/simulation/tool-fixture">client.simulationToolFixture.<a href="./src/resources/simulation-tool-fixture.ts">list</a>({ ...params }) -> SimulationToolFixtureListResponse</code>
- <code title="delete /v1/simulation/tool-fixture/{fixtureId}">client.simulationToolFixture.<a href="./src/resources/simulation-tool-fixture.ts">delete</a>(fixtureID) -> SimulationToolFixtureDeleteResponse</code>

# SimulationGroup

Types:

- <code><a href="./src/resources/simulation-group.ts">SimulationGroupCreateResponse</a></code>
- <code><a href="./src/resources/simulation-group.ts">SimulationGroupUpdateResponse</a></code>
- <code><a href="./src/resources/simulation-group.ts">SimulationGroupListResponse</a></code>
- <code><a href="./src/resources/simulation-group.ts">SimulationGroupDeleteResponse</a></code>
- <code><a href="./src/resources/simulation-group.ts">SimulationGroupGetByIDResponse</a></code>
- <code><a href="./src/resources/simulation-group.ts">SimulationGroupRunResponse</a></code>

Methods:

- <code title="post /v1/simulation/group">client.simulationGroup.<a href="./src/resources/simulation-group.ts">create</a>({ ...params }) -> SimulationGroupCreateResponse</code>
- <code title="put /v1/simulation/group/{groupId}">client.simulationGroup.<a href="./src/resources/simulation-group.ts">update</a>(groupID, { ...params }) -> SimulationGroupUpdateResponse</code>
- <code title="get /v1/simulation/group">client.simulationGroup.<a href="./src/resources/simulation-group.ts">list</a>({ ...params }) -> SimulationGroupListResponse</code>
- <code title="delete /v1/simulation/group/{groupId}">client.simulationGroup.<a href="./src/resources/simulation-group.ts">delete</a>(groupID) -> SimulationGroupDeleteResponse</code>
- <code title="get /v1/simulation/group/{groupId}">client.simulationGroup.<a href="./src/resources/simulation-group.ts">getByID</a>(groupID) -> SimulationGroupGetByIDResponse</code>
- <code title="post /v1/simulation/group/{groupId}/run">client.simulationGroup.<a href="./src/resources/simulation-group.ts">run</a>(groupID) -> SimulationGroupRunResponse</code>

# SimulationRunGroup

Types:

- <code><a href="./src/resources/simulation-run-group.ts">SimulationRunGroupCreateResponse</a></code>
- <code><a href="./src/resources/simulation-run-group.ts">SimulationRunGroupListResponse</a></code>
- <code><a href="./src/resources/simulation-run-group.ts">SimulationRunGroupDeleteResponse</a></code>
- <code><a href="./src/resources/simulation-run-group.ts">SimulationRunGroupGetByIDResponse</a></code>
- <code><a href="./src/resources/simulation-run-group.ts">SimulationRunGroupRegenerateReportResponse</a></code>

Methods:

- <code title="post /v1/simulation/run-group">client.simulationRunGroup.<a href="./src/resources/simulation-run-group.ts">create</a>({ ...params }) -> SimulationRunGroupCreateResponse</code>
- <code title="get /v1/simulation/run-group">client.simulationRunGroup.<a href="./src/resources/simulation-run-group.ts">list</a>({ ...params }) -> SimulationRunGroupListResponse</code>
- <code title="delete /v1/simulation/run-group/{groupId}">client.simulationRunGroup.<a href="./src/resources/simulation-run-group.ts">delete</a>(groupID) -> SimulationRunGroupDeleteResponse</code>
- <code title="get /v1/simulation/run-group/{groupId}">client.simulationRunGroup.<a href="./src/resources/simulation-run-group.ts">getByID</a>(groupID) -> SimulationRunGroupGetByIDResponse</code>
- <code title="post /v1/simulation/run-group/{groupId}/report">client.simulationRunGroup.<a href="./src/resources/simulation-run-group.ts">regenerateReport</a>(groupID) -> SimulationRunGroupRegenerateReportResponse</code>

# SimulationRunPlan

Types:

- <code><a href="./src/resources/simulation-run-plan.ts">SimulationRunPlanCreateResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan.ts">SimulationRunPlanUpdateResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan.ts">SimulationRunPlanListResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan.ts">SimulationRunPlanDeleteResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan.ts">SimulationRunPlanGetByIDResponse</a></code>

Methods:

- <code title="post /v1/simulation/plan">client.simulationRunPlan.<a href="./src/resources/simulation-run-plan.ts">create</a>({ ...params }) -> SimulationRunPlanCreateResponse</code>
- <code title="put /v1/simulation/plan/{planId}">client.simulationRunPlan.<a href="./src/resources/simulation-run-plan.ts">update</a>(planID, { ...params }) -> SimulationRunPlanUpdateResponse</code>
- <code title="get /v1/simulation/plan">client.simulationRunPlan.<a href="./src/resources/simulation-run-plan.ts">list</a>({ ...params }) -> SimulationRunPlanListResponse</code>
- <code title="delete /v1/simulation/plan/{planId}">client.simulationRunPlan.<a href="./src/resources/simulation-run-plan.ts">delete</a>(planID) -> SimulationRunPlanDeleteResponse</code>
- <code title="get /v1/simulation/plan/{planId}">client.simulationRunPlan.<a href="./src/resources/simulation-run-plan.ts">getByID</a>(planID) -> SimulationRunPlanGetByIDResponse</code>

# SimulationRunPlanJob

Types:

- <code><a href="./src/resources/simulation-run-plan-job.ts">SimulationRunPlanJobListResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan-job.ts">SimulationRunPlanJobDeleteResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan-job.ts">SimulationRunPlanJobCancelResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan-job.ts">SimulationRunPlanJobCreateDebriefResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan-job.ts">SimulationRunPlanJobGetByIDResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan-job.ts">SimulationRunPlanJobGetCostResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan-job.ts">SimulationRunPlanJobGetRescoreResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan-job.ts">SimulationRunPlanJobGetResultsResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan-job.ts">SimulationRunPlanJobRescoreResponse</a></code>
- <code><a href="./src/resources/simulation-run-plan-job.ts">SimulationRunPlanJobStartResponse</a></code>

Methods:

- <code title="get /v1/simulation/plan/jobs">client.simulationRunPlanJob.<a href="./src/resources/simulation-run-plan-job.ts">list</a>({ ...params }) -> SimulationRunPlanJobListResponse</code>
- <code title="delete /v1/simulation/plan/job/{jobId}">client.simulationRunPlanJob.<a href="./src/resources/simulation-run-plan-job.ts">delete</a>(jobID) -> SimulationRunPlanJobDeleteResponse</code>
- <code title="post /v1/simulation/plan/job/{jobId}/cancel">client.simulationRunPlanJob.<a href="./src/resources/simulation-run-plan-job.ts">cancel</a>(jobID) -> SimulationRunPlanJobCancelResponse</code>
- <code title="post /v1/simulation/plan/job/{jobId}/debrief">client.simulationRunPlanJob.<a href="./src/resources/simulation-run-plan-job.ts">createDebrief</a>(jobID, { ...params }) -> SimulationRunPlanJobCreateDebriefResponse</code>
- <code title="get /v1/simulation/plan/job/{jobId}">client.simulationRunPlanJob.<a href="./src/resources/simulation-run-plan-job.ts">getByID</a>(jobID) -> SimulationRunPlanJobGetByIDResponse</code>
- <code title="get /v1/simulation/plan/job/{jobId}/cost">client.simulationRunPlanJob.<a href="./src/resources/simulation-run-plan-job.ts">getCost</a>(jobID) -> SimulationRunPlanJobGetCostResponse</code>
- <code title="get /v1/simulation/plan/job/{jobId}/rescore">client.simulationRunPlanJob.<a href="./src/resources/simulation-run-plan-job.ts">getRescore</a>(jobID) -> SimulationRunPlanJobGetRescoreResponse</code>
- <code title="get /v1/simulation/plan/job/{jobId}/results">client.simulationRunPlanJob.<a href="./src/resources/simulation-run-plan-job.ts">getResults</a>(jobID, { ...params }) -> SimulationRunPlanJobGetResultsResponse</code>
- <code title="post /v1/simulation/plan/job/{jobId}/rescore">client.simulationRunPlanJob.<a href="./src/resources/simulation-run-plan-job.ts">rescore</a>(jobID) -> SimulationRunPlanJobRescoreResponse</code>
- <code title="post /v1/simulation/plan/{planId}/job">client.simulationRunPlanJob.<a href="./src/resources/simulation-run-plan-job.ts">start</a>(planID, { ...params }) -> SimulationRunPlanJobStartResponse</code>

# SimulationAutoOptimization

Types:

- <code><a href="./src/resources/simulation-auto-optimization.ts">SimulationAutoOptimizationListResponse</a></code>
- <code><a href="./src/resources/simulation-auto-optimization.ts">SimulationAutoOptimizationCancelResponse</a></code>
- <code><a href="./src/resources/simulation-auto-optimization.ts">SimulationAutoOptimizationGetByIDResponse</a></code>
- <code><a href="./src/resources/simulation-auto-optimization.ts">SimulationAutoOptimizationStartResponse</a></code>

Methods:

- <code title="get /v1/simulation/auto-optimization">client.simulationAutoOptimization.<a href="./src/resources/simulation-auto-optimization.ts">list</a>({ ...params }) -> SimulationAutoOptimizationListResponse</code>
- <code title="post /v1/simulation/auto-optimization/{autoOptimizationId}/cancel">client.simulationAutoOptimization.<a href="./src/resources/simulation-auto-optimization.ts">cancel</a>(autoOptimizationID) -> SimulationAutoOptimizationCancelResponse</code>
- <code title="get /v1/simulation/auto-optimization/{autoOptimizationId}">client.simulationAutoOptimization.<a href="./src/resources/simulation-auto-optimization.ts">getByID</a>(autoOptimizationID) -> SimulationAutoOptimizationGetByIDResponse</code>
- <code title="post /v1/simulation/auto-optimization">client.simulationAutoOptimization.<a href="./src/resources/simulation-auto-optimization.ts">start</a>({ ...params }) -> SimulationAutoOptimizationStartResponse</code>

# SimulationPersona

Types:

- <code><a href="./src/resources/simulation-persona.ts">SimulationPersonaCreateResponse</a></code>
- <code><a href="./src/resources/simulation-persona.ts">SimulationPersonaUpdateResponse</a></code>
- <code><a href="./src/resources/simulation-persona.ts">SimulationPersonaListResponse</a></code>
- <code><a href="./src/resources/simulation-persona.ts">SimulationPersonaGetByIDResponse</a></code>

Methods:

- <code title="post /v1/persona">client.simulationPersona.<a href="./src/resources/simulation-persona.ts">create</a>({ ...params }) -> SimulationPersonaCreateResponse</code>
- <code title="put /v1/persona/{personaId}">client.simulationPersona.<a href="./src/resources/simulation-persona.ts">update</a>(personaID, { ...params }) -> SimulationPersonaUpdateResponse</code>
- <code title="get /v1/persona">client.simulationPersona.<a href="./src/resources/simulation-persona.ts">list</a>({ ...params }) -> SimulationPersonaListResponse</code>
- <code title="get /v1/persona/{personaId}">client.simulationPersona.<a href="./src/resources/simulation-persona.ts">getByID</a>(personaID) -> SimulationPersonaGetByIDResponse</code>

# Customer

Types:

- <code><a href="./src/resources/customer.ts">CustomerListResponse</a></code>
- <code><a href="./src/resources/customer.ts">CustomerDeleteResponse</a></code>
- <code><a href="./src/resources/customer.ts">CustomerClearAttributeResponse</a></code>
- <code><a href="./src/resources/customer.ts">CustomerCreateFieldResponse</a></code>
- <code><a href="./src/resources/customer.ts">CustomerDeleteFieldResponse</a></code>
- <code><a href="./src/resources/customer.ts">CustomerGetByIDResponse</a></code>
- <code><a href="./src/resources/customer.ts">CustomerListConversationsResponse</a></code>
- <code><a href="./src/resources/customer.ts">CustomerListFieldsResponse</a></code>
- <code><a href="./src/resources/customer.ts">CustomerSetAttributeResponse</a></code>
- <code><a href="./src/resources/customer.ts">CustomerUnlockAttributeResponse</a></code>
- <code><a href="./src/resources/customer.ts">CustomerUpdateFieldResponse</a></code>
- <code><a href="./src/resources/customer.ts">CustomerUpdateNotesResponse</a></code>

Methods:

- <code title="get /v1/customer">client.customer.<a href="./src/resources/customer.ts">list</a>({ ...params }) -> CustomerListResponse</code>
- <code title="delete /v1/customer/{customerProfileId}">client.customer.<a href="./src/resources/customer.ts">delete</a>(customerProfileID) -> CustomerDeleteResponse</code>
- <code title="delete /v1/customer/{customerProfileId}/attributes/{key}">client.customer.<a href="./src/resources/customer.ts">clearAttribute</a>(key, { ...params }) -> CustomerClearAttributeResponse</code>
- <code title="post /v1/customer/fields">client.customer.<a href="./src/resources/customer.ts">createField</a>({ ...params }) -> CustomerCreateFieldResponse</code>
- <code title="delete /v1/customer/fields/{key}">client.customer.<a href="./src/resources/customer.ts">deleteField</a>(key) -> CustomerDeleteFieldResponse</code>
- <code title="get /v1/customer/{customerProfileId}">client.customer.<a href="./src/resources/customer.ts">getByID</a>(customerProfileID) -> CustomerGetByIDResponse</code>
- <code title="get /v1/customer/{customerProfileId}/conversations">client.customer.<a href="./src/resources/customer.ts">listConversations</a>(customerProfileID, { ...params }) -> CustomerListConversationsResponse</code>
- <code title="get /v1/customer/fields">client.customer.<a href="./src/resources/customer.ts">listFields</a>() -> CustomerListFieldsResponse</code>
- <code title="put /v1/customer/{customerProfileId}/attributes/{key}">client.customer.<a href="./src/resources/customer.ts">setAttribute</a>(key, { ...params }) -> CustomerSetAttributeResponse</code>
- <code title="post /v1/customer/{customerProfileId}/attributes/{key}/unlock">client.customer.<a href="./src/resources/customer.ts">unlockAttribute</a>(key, { ...params }) -> CustomerUnlockAttributeResponse</code>
- <code title="patch /v1/customer/fields/{key}">client.customer.<a href="./src/resources/customer.ts">updateField</a>(key, { ...params }) -> CustomerUpdateFieldResponse</code>
- <code title="put /v1/customer/{customerProfileId}/notes">client.customer.<a href="./src/resources/customer.ts">updateNotes</a>(customerProfileID, { ...params }) -> CustomerUpdateNotesResponse</code>

# SimulationEnvironment

Types:

- <code><a href="./src/resources/simulation-environment.ts">SimulationEnvironmentCreateResponse</a></code>
- <code><a href="./src/resources/simulation-environment.ts">SimulationEnvironmentUpdateResponse</a></code>
- <code><a href="./src/resources/simulation-environment.ts">SimulationEnvironmentListResponse</a></code>
- <code><a href="./src/resources/simulation-environment.ts">SimulationEnvironmentDeleteResponse</a></code>
- <code><a href="./src/resources/simulation-environment.ts">SimulationEnvironmentGetByIDResponse</a></code>

Methods:

- <code title="post /v1/simulation/environment">client.simulationEnvironment.<a href="./src/resources/simulation-environment.ts">create</a>({ ...params }) -> SimulationEnvironmentCreateResponse</code>
- <code title="put /v1/simulation/environment/{environmentId}">client.simulationEnvironment.<a href="./src/resources/simulation-environment.ts">update</a>(environmentID, { ...params }) -> SimulationEnvironmentUpdateResponse</code>
- <code title="get /v1/simulation/environment">client.simulationEnvironment.<a href="./src/resources/simulation-environment.ts">list</a>({ ...params }) -> SimulationEnvironmentListResponse</code>
- <code title="delete /v1/simulation/environment/{environmentId}">client.simulationEnvironment.<a href="./src/resources/simulation-environment.ts">delete</a>(environmentID) -> SimulationEnvironmentDeleteResponse</code>
- <code title="get /v1/simulation/environment/{environmentId}">client.simulationEnvironment.<a href="./src/resources/simulation-environment.ts">getByID</a>(environmentID) -> SimulationEnvironmentGetByIDResponse</code>

# SimulationTemplate

Types:

- <code><a href="./src/resources/simulation-template.ts">SimulationTemplateListResponse</a></code>

Methods:

- <code title="get /v1/simulation/template">client.simulationTemplate.<a href="./src/resources/simulation-template.ts">list</a>() -> SimulationTemplateListResponse</code>

# AgentConfig

Types:

- <code><a href="./src/resources/agent-config.ts">ManagedAgentConfigRevision</a></code>
- <code><a href="./src/resources/agent-config.ts">AgentConfigUpdateResponse</a></code>
- <code><a href="./src/resources/agent-config.ts">AgentConfigListResponse</a></code>
- <code><a href="./src/resources/agent-config.ts">AgentConfigDeleteStagingResponse</a></code>
- <code><a href="./src/resources/agent-config.ts">AgentConfigGetByIDResponse</a></code>
- <code><a href="./src/resources/agent-config.ts">AgentConfigPromoteResponse</a></code>
- <code><a href="./src/resources/agent-config.ts">AgentConfigResolveResponse</a></code>

Methods:

- <code title="put /v1/agent-config/{key}">client.agentConfig.<a href="./src/resources/agent-config.ts">update</a>(key, { ...params }) -> AgentConfigUpdateResponse</code>
- <code title="get /v1/agent-config">client.agentConfig.<a href="./src/resources/agent-config.ts">list</a>() -> AgentConfigListResponse</code>
- <code title="delete /v1/agent-config/{key}/staging">client.agentConfig.<a href="./src/resources/agent-config.ts">deleteStaging</a>(key) -> AgentConfigDeleteStagingResponse</code>
- <code title="get /v1/agent-config/{key}">client.agentConfig.<a href="./src/resources/agent-config.ts">getByID</a>(key) -> AgentConfigGetByIDResponse</code>
- <code title="post /v1/agent-config/{key}/promote">client.agentConfig.<a href="./src/resources/agent-config.ts">promote</a>(key) -> AgentConfigPromoteResponse</code>
- <code title="post /v1/agent-config/{key}/resolve">client.agentConfig.<a href="./src/resources/agent-config.ts">resolve</a>(key, { ...params }) -> AgentConfigResolveResponse</code>

# AutoimproveJob

Types:

- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveLogEntry</a></code>
- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveJobEffect</a></code>
- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveJobPullRequest</a></code>
- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveJobCreateResponse</a></code>
- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveJobListResponse</a></code>
- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveJobAnswerQuestionResponse</a></code>
- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveJobCancelResponse</a></code>
- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveJobCreatePullRequestResponse</a></code>
- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveJobDismissResponse</a></code>
- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveJobGetByIDResponse</a></code>
- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveJobPromoteResponse</a></code>
- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveJobRollbackResponse</a></code>
- <code><a href="./src/resources/autoimprove-job.ts">AutoimproveJobSendGuidanceResponse</a></code>

Methods:

- <code title="post /v1/autoimprove/job">client.autoimproveJob.<a href="./src/resources/autoimprove-job.ts">create</a>({ ...params }) -> AutoimproveJobCreateResponse</code>
- <code title="get /v1/autoimprove/job">client.autoimproveJob.<a href="./src/resources/autoimprove-job.ts">list</a>() -> AutoimproveJobListResponse</code>
- <code title="post /v1/autoimprove/job/{jobId}/answer">client.autoimproveJob.<a href="./src/resources/autoimprove-job.ts">answerQuestion</a>(jobID, { ...params }) -> AutoimproveJobAnswerQuestionResponse</code>
- <code title="post /v1/autoimprove/job/{jobId}/cancel">client.autoimproveJob.<a href="./src/resources/autoimprove-job.ts">cancel</a>(jobID) -> AutoimproveJobCancelResponse</code>
- <code title="post /v1/autoimprove/job/{jobId}/pull-request">client.autoimproveJob.<a href="./src/resources/autoimprove-job.ts">createPullRequest</a>(jobID) -> AutoimproveJobCreatePullRequestResponse</code>
- <code title="post /v1/autoimprove/job/{jobId}/dismiss">client.autoimproveJob.<a href="./src/resources/autoimprove-job.ts">dismiss</a>(jobID, { ...params }) -> AutoimproveJobDismissResponse</code>
- <code title="get /v1/autoimprove/job/{jobId}">client.autoimproveJob.<a href="./src/resources/autoimprove-job.ts">getByID</a>(jobID) -> AutoimproveJobGetByIDResponse</code>
- <code title="post /v1/autoimprove/job/{jobId}/promote">client.autoimproveJob.<a href="./src/resources/autoimprove-job.ts">promote</a>(jobID) -> AutoimproveJobPromoteResponse</code>
- <code title="post /v1/autoimprove/job/{jobId}/rollback">client.autoimproveJob.<a href="./src/resources/autoimprove-job.ts">rollback</a>(jobID, { ...params }) -> AutoimproveJobRollbackResponse</code>
- <code title="post /v1/autoimprove/job/{jobId}/guidance">client.autoimproveJob.<a href="./src/resources/autoimprove-job.ts">sendGuidance</a>(jobID, { ...params }) -> AutoimproveJobSendGuidanceResponse</code>

# ModelMigration

Types:

- <code><a href="./src/resources/model-migration.ts">ModelMigrationCreateResponse</a></code>
- <code><a href="./src/resources/model-migration.ts">ModelMigrationListResponse</a></code>
- <code><a href="./src/resources/model-migration.ts">ModelMigrationAnswerQuestionResponse</a></code>
- <code><a href="./src/resources/model-migration.ts">ModelMigrationCancelResponse</a></code>
- <code><a href="./src/resources/model-migration.ts">ModelMigrationClearAnswerResponse</a></code>
- <code><a href="./src/resources/model-migration.ts">ModelMigrationContinueRunResponse</a></code>
- <code><a href="./src/resources/model-migration.ts">ModelMigrationEstimateResponse</a></code>
- <code><a href="./src/resources/model-migration.ts">ModelMigrationFinishResponse</a></code>
- <code><a href="./src/resources/model-migration.ts">ModelMigrationGetByIDResponse</a></code>
- <code><a href="./src/resources/model-migration.ts">ModelMigrationGetDownloadResponse</a></code>
- <code><a href="./src/resources/model-migration.ts">ModelMigrationListModelsResponse</a></code>
- <code><a href="./src/resources/model-migration.ts">ModelMigrationUpdateSpendCapResponse</a></code>

Methods:

- <code title="post /v1/model-migration">client.modelMigration.<a href="./src/resources/model-migration.ts">create</a>({ ...params }) -> ModelMigrationCreateResponse</code>
- <code title="get /v1/model-migration">client.modelMigration.<a href="./src/resources/model-migration.ts">list</a>({ ...params }) -> ModelMigrationListResponse</code>
- <code title="post /v1/model-migration/{migrationId}/question/{questionId}/answer">client.modelMigration.<a href="./src/resources/model-migration.ts">answerQuestion</a>(questionID, { ...params }) -> ModelMigrationAnswerQuestionResponse</code>
- <code title="post /v1/model-migration/{migrationId}/cancel">client.modelMigration.<a href="./src/resources/model-migration.ts">cancel</a>(migrationID) -> ModelMigrationCancelResponse</code>
- <code title="delete /v1/model-migration/{migrationId}/question/{questionId}/answer">client.modelMigration.<a href="./src/resources/model-migration.ts">clearAnswer</a>(questionID, { ...params }) -> ModelMigrationClearAnswerResponse</code>
- <code title="post /v1/model-migration/{migrationId}/continue">client.modelMigration.<a href="./src/resources/model-migration.ts">continueRun</a>(migrationID, { ...params }) -> ModelMigrationContinueRunResponse</code>
- <code title="post /v1/model-migration/estimate">client.modelMigration.<a href="./src/resources/model-migration.ts">estimate</a>({ ...params }) -> ModelMigrationEstimateResponse</code>
- <code title="post /v1/model-migration/{migrationId}/finish">client.modelMigration.<a href="./src/resources/model-migration.ts">finish</a>(migrationID) -> ModelMigrationFinishResponse</code>
- <code title="get /v1/model-migration/{migrationId}">client.modelMigration.<a href="./src/resources/model-migration.ts">getByID</a>(migrationID) -> ModelMigrationGetByIDResponse</code>
- <code title="get /v1/model-migration/{migrationId}/download/{kind}">client.modelMigration.<a href="./src/resources/model-migration.ts">getDownload</a>(kind, { ...params }) -> ModelMigrationGetDownloadResponse</code>
- <code title="get /v1/model-migration/models">client.modelMigration.<a href="./src/resources/model-migration.ts">listModels</a>() -> ModelMigrationListModelsResponse</code>
- <code title="put /v1/model-migration/{migrationId}/spend-cap">client.modelMigration.<a href="./src/resources/model-migration.ts">updateSpendCap</a>(migrationID, { ...params }) -> ModelMigrationUpdateSpendCapResponse</code>

# ModelMigrationReplaySet

Types:

- <code><a href="./src/resources/model-migration-replay-set.ts">ModelMigrationReplaySetCreateResponse</a></code>
- <code><a href="./src/resources/model-migration-replay-set.ts">ModelMigrationReplaySetListResponse</a></code>
- <code><a href="./src/resources/model-migration-replay-set.ts">ModelMigrationReplaySetGetByIDResponse</a></code>
- <code><a href="./src/resources/model-migration-replay-set.ts">ModelMigrationReplaySetSubmitResponse</a></code>

Methods:

- <code title="post /v1/model-migration/replay-set">client.modelMigrationReplaySet.<a href="./src/resources/model-migration-replay-set.ts">create</a>({ ...params }) -> ModelMigrationReplaySetCreateResponse</code>
- <code title="get /v1/model-migration/replay-set">client.modelMigrationReplaySet.<a href="./src/resources/model-migration-replay-set.ts">list</a>() -> ModelMigrationReplaySetListResponse</code>
- <code title="get /v1/model-migration/replay-set/{replaySetId}">client.modelMigrationReplaySet.<a href="./src/resources/model-migration-replay-set.ts">getByID</a>(replaySetID) -> ModelMigrationReplaySetGetByIDResponse</code>
- <code title="post /v1/model-migration/replay-set/{replaySetId}/submit">client.modelMigrationReplaySet.<a href="./src/resources/model-migration-replay-set.ts">submit</a>(replaySetID) -> ModelMigrationReplaySetSubmitResponse</code>

# CustomerFlow

Types:

- <code><a href="./src/resources/customer-flow.ts">FlowStep</a></code>
- <code><a href="./src/resources/customer-flow.ts">CustomerFlowCreateResponse</a></code>
- <code><a href="./src/resources/customer-flow.ts">CustomerFlowUpdateResponse</a></code>
- <code><a href="./src/resources/customer-flow.ts">CustomerFlowListResponse</a></code>
- <code><a href="./src/resources/customer-flow.ts">CustomerFlowDeleteResponse</a></code>
- <code><a href="./src/resources/customer-flow.ts">CustomerFlowDuplicateResponse</a></code>
- <code><a href="./src/resources/customer-flow.ts">CustomerFlowGetByIDResponse</a></code>
- <code><a href="./src/resources/customer-flow.ts">CustomerFlowReplaceGraphResponse</a></code>
- <code><a href="./src/resources/customer-flow.ts">CustomerFlowUpdateHappyPathResponse</a></code>

Methods:

- <code title="post /v1/customer-flow">client.customerFlow.<a href="./src/resources/customer-flow.ts">create</a>({ ...params }) -> CustomerFlowCreateResponse</code>
- <code title="put /v1/customer-flow/{flowId}">client.customerFlow.<a href="./src/resources/customer-flow.ts">update</a>(flowID, { ...params }) -> CustomerFlowUpdateResponse</code>
- <code title="get /v1/customer-flow">client.customerFlow.<a href="./src/resources/customer-flow.ts">list</a>({ ...params }) -> CustomerFlowListResponse</code>
- <code title="delete /v1/customer-flow/{flowId}">client.customerFlow.<a href="./src/resources/customer-flow.ts">delete</a>(flowID) -> CustomerFlowDeleteResponse</code>
- <code title="post /v1/customer-flow/{flowId}/duplicate">client.customerFlow.<a href="./src/resources/customer-flow.ts">duplicate</a>(flowID, { ...params }) -> CustomerFlowDuplicateResponse</code>
- <code title="get /v1/customer-flow/{flowId}">client.customerFlow.<a href="./src/resources/customer-flow.ts">getByID</a>(flowID) -> CustomerFlowGetByIDResponse</code>
- <code title="put /v1/customer-flow/{flowId}/graph">client.customerFlow.<a href="./src/resources/customer-flow.ts">replaceGraph</a>(flowID, { ...params }) -> CustomerFlowReplaceGraphResponse</code>
- <code title="put /v1/customer-flow/{flowId}/happy-path">client.customerFlow.<a href="./src/resources/customer-flow.ts">updateHappyPath</a>(flowID, { ...params }) -> CustomerFlowUpdateHappyPathResponse</code>

# CustomerFlowFolder

Types:

- <code><a href="./src/resources/customer-flow-folder.ts">CustomerFlowFolderCreateResponse</a></code>
- <code><a href="./src/resources/customer-flow-folder.ts">CustomerFlowFolderUpdateResponse</a></code>
- <code><a href="./src/resources/customer-flow-folder.ts">CustomerFlowFolderListResponse</a></code>
- <code><a href="./src/resources/customer-flow-folder.ts">CustomerFlowFolderDeleteResponse</a></code>

Methods:

- <code title="post /v1/customer-flow/folder">client.customerFlowFolder.<a href="./src/resources/customer-flow-folder.ts">create</a>({ ...params }) -> CustomerFlowFolderCreateResponse</code>
- <code title="put /v1/customer-flow/folder/{folderId}">client.customerFlowFolder.<a href="./src/resources/customer-flow-folder.ts">update</a>(folderID, { ...params }) -> CustomerFlowFolderUpdateResponse</code>
- <code title="get /v1/customer-flow/folder">client.customerFlowFolder.<a href="./src/resources/customer-flow-folder.ts">list</a>() -> CustomerFlowFolderListResponse</code>
- <code title="delete /v1/customer-flow/folder/{folderId}">client.customerFlowFolder.<a href="./src/resources/customer-flow-folder.ts">delete</a>(folderID) -> CustomerFlowFolderDeleteResponse</code>

# CustomerFlowEdgeCase

Types:

- <code><a href="./src/resources/customer-flow-edge-case.ts">CustomerFlowEdgeCaseUpdateResponse</a></code>
- <code><a href="./src/resources/customer-flow-edge-case.ts">CustomerFlowEdgeCaseAddResponse</a></code>
- <code><a href="./src/resources/customer-flow-edge-case.ts">CustomerFlowEdgeCasePromoteResponse</a></code>
- <code><a href="./src/resources/customer-flow-edge-case.ts">CustomerFlowEdgeCaseRemoveResponse</a></code>

Methods:

- <code title="put /v1/customer-flow/{flowId}/edge-case/{edgeCaseId}">client.customerFlowEdgeCase.<a href="./src/resources/customer-flow-edge-case.ts">update</a>(edgeCaseID, { ...params }) -> CustomerFlowEdgeCaseUpdateResponse</code>
- <code title="post /v1/customer-flow/{flowId}/edge-case">client.customerFlowEdgeCase.<a href="./src/resources/customer-flow-edge-case.ts">add</a>(flowID, { ...params }) -> CustomerFlowEdgeCaseAddResponse</code>
- <code title="post /v1/customer-flow/{flowId}/edge-case/{edgeCaseId}/promote">client.customerFlowEdgeCase.<a href="./src/resources/customer-flow-edge-case.ts">promote</a>(edgeCaseID, { ...params }) -> CustomerFlowEdgeCasePromoteResponse</code>
- <code title="delete /v1/customer-flow/{flowId}/edge-case/{edgeCaseId}">client.customerFlowEdgeCase.<a href="./src/resources/customer-flow-edge-case.ts">remove</a>(edgeCaseID, { ...params }) -> CustomerFlowEdgeCaseRemoveResponse</code>

# Agent

Types:

- <code><a href="./src/resources/agent.ts">AgentCreateResponse</a></code>
- <code><a href="./src/resources/agent.ts">AgentUpdateResponse</a></code>
- <code><a href="./src/resources/agent.ts">AgentListResponse</a></code>
- <code><a href="./src/resources/agent.ts">AgentDeleteResponse</a></code>
- <code><a href="./src/resources/agent.ts">AgentGetByIDResponse</a></code>
- <code><a href="./src/resources/agent.ts">AgentListOptionsResponse</a></code>

Methods:

- <code title="post /v1/agent">client.agent.<a href="./src/resources/agent.ts">create</a>({ ...params }) -> AgentCreateResponse</code>
- <code title="put /v1/agent/{agentId}">client.agent.<a href="./src/resources/agent.ts">update</a>(agentID, { ...params }) -> AgentUpdateResponse</code>
- <code title="get /v1/agent">client.agent.<a href="./src/resources/agent.ts">list</a>({ ...params }) -> AgentListResponse</code>
- <code title="delete /v1/agent/{agentId}">client.agent.<a href="./src/resources/agent.ts">delete</a>(agentID) -> AgentDeleteResponse</code>
- <code title="get /v1/agent/{agentId}">client.agent.<a href="./src/resources/agent.ts">getByID</a>(agentID) -> AgentGetByIDResponse</code>
- <code title="get /v1/agent/options">client.agent.<a href="./src/resources/agent.ts">listOptions</a>() -> AgentListOptionsResponse</code>

# AgentEndpoint

Types:

- <code><a href="./src/resources/agent-endpoint.ts">AgentEndpointCreateResponse</a></code>
- <code><a href="./src/resources/agent-endpoint.ts">AgentEndpointUpdateResponse</a></code>
- <code><a href="./src/resources/agent-endpoint.ts">AgentEndpointListResponse</a></code>
- <code><a href="./src/resources/agent-endpoint.ts">AgentEndpointDeleteResponse</a></code>
- <code><a href="./src/resources/agent-endpoint.ts">AgentEndpointGetByIDResponse</a></code>

Methods:

- <code title="post /v1/agent/endpoint">client.agentEndpoint.<a href="./src/resources/agent-endpoint.ts">create</a>({ ...params }) -> AgentEndpointCreateResponse</code>
- <code title="put /v1/agent/endpoint/{endpointId}">client.agentEndpoint.<a href="./src/resources/agent-endpoint.ts">update</a>(endpointID, { ...params }) -> AgentEndpointUpdateResponse</code>
- <code title="get /v1/agent/endpoint">client.agentEndpoint.<a href="./src/resources/agent-endpoint.ts">list</a>({ ...params }) -> AgentEndpointListResponse</code>
- <code title="delete /v1/agent/endpoint/{endpointId}">client.agentEndpoint.<a href="./src/resources/agent-endpoint.ts">delete</a>(endpointID) -> AgentEndpointDeleteResponse</code>
- <code title="get /v1/agent/endpoint/{endpointId}">client.agentEndpoint.<a href="./src/resources/agent-endpoint.ts">getByID</a>(endpointID) -> AgentEndpointGetByIDResponse</code>

# PhoneNumber

Types:

- <code><a href="./src/resources/phone-number.ts">PhoneNumberCreateResponse</a></code>
- <code><a href="./src/resources/phone-number.ts">PhoneNumberUpdateResponse</a></code>
- <code><a href="./src/resources/phone-number.ts">PhoneNumberListResponse</a></code>
- <code><a href="./src/resources/phone-number.ts">PhoneNumberDeleteResponse</a></code>
- <code><a href="./src/resources/phone-number.ts">PhoneNumberGetAllowanceResponse</a></code>
- <code><a href="./src/resources/phone-number.ts">PhoneNumberListAvailableResponse</a></code>
- <code><a href="./src/resources/phone-number.ts">PhoneNumberRefreshVerificationResponse</a></code>

Methods:

- <code title="post /v1/phone-number">client.phoneNumber.<a href="./src/resources/phone-number.ts">create</a>({ ...params }) -> PhoneNumberCreateResponse</code>
- <code title="put /v1/phone-number/{phoneNumberId}">client.phoneNumber.<a href="./src/resources/phone-number.ts">update</a>(phoneNumberID, { ...params }) -> PhoneNumberUpdateResponse</code>
- <code title="get /v1/phone-number">client.phoneNumber.<a href="./src/resources/phone-number.ts">list</a>({ ...params }) -> PhoneNumberListResponse</code>
- <code title="delete /v1/phone-number/{phoneNumberId}">client.phoneNumber.<a href="./src/resources/phone-number.ts">delete</a>(phoneNumberID) -> PhoneNumberDeleteResponse</code>
- <code title="get /v1/phone-number/allowance">client.phoneNumber.<a href="./src/resources/phone-number.ts">getAllowance</a>({ ...params }) -> PhoneNumberGetAllowanceResponse</code>
- <code title="get /v1/phone-number/available">client.phoneNumber.<a href="./src/resources/phone-number.ts">listAvailable</a>({ ...params }) -> PhoneNumberListAvailableResponse</code>
- <code title="post /v1/phone-number/{phoneNumberId}/refresh-verification">client.phoneNumber.<a href="./src/resources/phone-number.ts">refreshVerification</a>(phoneNumberID) -> PhoneNumberRefreshVerificationResponse</code>

# PhoneNumberEndUser

Types:

- <code><a href="./src/resources/phone-number-end-user.ts">PhoneNumberEndUserCreateResponse</a></code>
- <code><a href="./src/resources/phone-number-end-user.ts">PhoneNumberEndUserCreateDocumentUploadResponse</a></code>
- <code><a href="./src/resources/phone-number-end-user.ts">PhoneNumberEndUserGetResponse</a></code>

Methods:

- <code title="post /v1/phone-number/end-user">client.phoneNumberEndUser.<a href="./src/resources/phone-number-end-user.ts">create</a>({ ...params }) -> PhoneNumberEndUserCreateResponse</code>
- <code title="post /v1/phone-number/end-user/document-upload">client.phoneNumberEndUser.<a href="./src/resources/phone-number-end-user.ts">createDocumentUpload</a>({ ...params }) -> PhoneNumberEndUserCreateDocumentUploadResponse</code>
- <code title="get /v1/phone-number/end-user">client.phoneNumberEndUser.<a href="./src/resources/phone-number-end-user.ts">get</a>({ ...params }) -> PhoneNumberEndUserGetResponse</code>

# AgentPrompt

Types:

- <code><a href="./src/resources/agent-prompt.ts">AgentPromptUpdateResponse</a></code>
- <code><a href="./src/resources/agent-prompt.ts">AgentPromptListResponse</a></code>
- <code><a href="./src/resources/agent-prompt.ts">AgentPromptListVersionsResponse</a></code>

Methods:

- <code title="put /v1/agent/{agentId}/prompts">client.agentPrompt.<a href="./src/resources/agent-prompt.ts">update</a>(agentID, { ...params }) -> AgentPromptUpdateResponse</code>
- <code title="get /v1/agent/{agentId}/prompts">client.agentPrompt.<a href="./src/resources/agent-prompt.ts">list</a>(agentID) -> AgentPromptListResponse</code>
- <code title="get /v1/agent/{agentId}/prompts/{promptId}/versions">client.agentPrompt.<a href="./src/resources/agent-prompt.ts">listVersions</a>(promptID, { ...params }) -> AgentPromptListVersionsResponse</code>

# AgentDeviceToolList

Types:

- <code><a href="./src/resources/agent-device-tool-list.ts">AgentDeviceToolListUpdateResponse</a></code>
- <code><a href="./src/resources/agent-device-tool-list.ts">AgentDeviceToolListDeleteResponse</a></code>
- <code><a href="./src/resources/agent-device-tool-list.ts">AgentDeviceToolListGetResponse</a></code>

Methods:

- <code title="put /v1/agent/{agentId}/device-tool-list">client.agentDeviceToolList.<a href="./src/resources/agent-device-tool-list.ts">update</a>(agentID, { ...params }) -> AgentDeviceToolListUpdateResponse</code>
- <code title="delete /v1/agent/{agentId}/device-tool-list">client.agentDeviceToolList.<a href="./src/resources/agent-device-tool-list.ts">delete</a>(agentID) -> AgentDeviceToolListDeleteResponse</code>
- <code title="get /v1/agent/{agentId}/device-tool-list">client.agentDeviceToolList.<a href="./src/resources/agent-device-tool-list.ts">get</a>(agentID) -> AgentDeviceToolListGetResponse</code>

# AgentTimeline

Types:

- <code><a href="./src/resources/agent-timeline.ts">AgentTimelineGetResponse</a></code>

Methods:

- <code title="get /v1/agent/{agentId}/timeline">client.agentTimeline.<a href="./src/resources/agent-timeline.ts">get</a>(agentID, { ...params }) -> AgentTimelineGetResponse</code>

# AgentAutoimproveSuite

Types:

- <code><a href="./src/resources/agent-autoimprove-suite.ts">AgentAutoimproveSuiteGetResponse</a></code>

Methods:

- <code title="get /v1/agent/{agentId}/autoimprove-suite">client.agentAutoimproveSuite.<a href="./src/resources/agent-autoimprove-suite.ts">get</a>(agentID) -> AgentAutoimproveSuiteGetResponse</code>

# AgentVersion

Types:

- <code><a href="./src/resources/agent-version.ts">AgentVersionListResponse</a></code>
- <code><a href="./src/resources/agent-version.ts">AgentVersionGetByIDResponse</a></code>
- <code><a href="./src/resources/agent-version.ts">AgentVersionRollbackResponse</a></code>

Methods:

- <code title="get /v1/agent/{agentId}/versions">client.agentVersion.<a href="./src/resources/agent-version.ts">list</a>(agentID, { ...params }) -> AgentVersionListResponse</code>
- <code title="get /v1/agent/{agentId}/versions/{versionId}">client.agentVersion.<a href="./src/resources/agent-version.ts">getByID</a>(versionID, { ...params }) -> AgentVersionGetByIDResponse</code>
- <code title="post /v1/agent/{agentId}/versions/{versionId}/rollback">client.agentVersion.<a href="./src/resources/agent-version.ts">rollback</a>(versionID, { ...params }) -> AgentVersionRollbackResponse</code>

# AgentDraft

Types:

- <code><a href="./src/resources/agent-draft.ts">AgentDraftCreateResponse</a></code>
- <code><a href="./src/resources/agent-draft.ts">AgentDraftUpdateResponse</a></code>
- <code><a href="./src/resources/agent-draft.ts">AgentDraftDeleteResponse</a></code>
- <code><a href="./src/resources/agent-draft.ts">AgentDraftGetResponse</a></code>
- <code><a href="./src/resources/agent-draft.ts">AgentDraftPublishResponse</a></code>

Methods:

- <code title="post /v1/agent/{agentId}/draft">client.agentDraft.<a href="./src/resources/agent-draft.ts">create</a>(agentID, { ...params }) -> AgentDraftCreateResponse</code>
- <code title="put /v1/agent/{agentId}/draft">client.agentDraft.<a href="./src/resources/agent-draft.ts">update</a>(agentID, { ...params }) -> AgentDraftUpdateResponse</code>
- <code title="delete /v1/agent/{agentId}/draft">client.agentDraft.<a href="./src/resources/agent-draft.ts">delete</a>(agentID) -> AgentDraftDeleteResponse</code>
- <code title="get /v1/agent/{agentId}/draft">client.agentDraft.<a href="./src/resources/agent-draft.ts">get</a>(agentID) -> AgentDraftGetResponse</code>
- <code title="post /v1/agent/{agentId}/draft/publish">client.agentDraft.<a href="./src/resources/agent-draft.ts">publish</a>(agentID, { ...params }) -> AgentDraftPublishResponse</code>

# AgentConversation

Types:

- <code><a href="./src/resources/agent-conversation.ts">AgentConversationCreateResponse</a></code>

Methods:

- <code title="post /v1/agent/{agentId}/conversations">client.agentConversation.<a href="./src/resources/agent-conversation.ts">create</a>(agentID, { ...params }) -> AgentConversationCreateResponse</code>

# Tool

Types:

- <code><a href="./src/resources/tool.ts">ToolCreateResponse</a></code>
- <code><a href="./src/resources/tool.ts">ToolUpdateResponse</a></code>
- <code><a href="./src/resources/tool.ts">ToolListResponse</a></code>
- <code><a href="./src/resources/tool.ts">ToolDeleteResponse</a></code>
- <code><a href="./src/resources/tool.ts">ToolGetByIDResponse</a></code>

Methods:

- <code title="post /v1/tool">client.tool.<a href="./src/resources/tool.ts">create</a>({ ...params }) -> ToolCreateResponse</code>
- <code title="put /v1/tool/{toolId}">client.tool.<a href="./src/resources/tool.ts">update</a>(toolID, { ...params }) -> ToolUpdateResponse</code>
- <code title="get /v1/tool">client.tool.<a href="./src/resources/tool.ts">list</a>({ ...params }) -> ToolListResponse</code>
- <code title="delete /v1/tool/{toolId}">client.tool.<a href="./src/resources/tool.ts">delete</a>(toolID) -> ToolDeleteResponse</code>
- <code title="get /v1/tool/{toolId}">client.tool.<a href="./src/resources/tool.ts">getByID</a>(toolID) -> ToolGetByIDResponse</code>

# HTTPRequestDefinition

Types:

- <code><a href="./src/resources/http-request-definition.ts">HTTPRequestDefinitionCreateResponse</a></code>
- <code><a href="./src/resources/http-request-definition.ts">HTTPRequestDefinitionUpdateResponse</a></code>
- <code><a href="./src/resources/http-request-definition.ts">HTTPRequestDefinitionListResponse</a></code>
- <code><a href="./src/resources/http-request-definition.ts">HTTPRequestDefinitionGetByIDResponse</a></code>

Methods:

- <code title="post /v1/http-request-definition">client.httpRequestDefinition.<a href="./src/resources/http-request-definition.ts">create</a>({ ...params }) -> HTTPRequestDefinitionCreateResponse</code>
- <code title="put /v1/http-request-definition/{definitionId}">client.httpRequestDefinition.<a href="./src/resources/http-request-definition.ts">update</a>(definitionID, { ...params }) -> HTTPRequestDefinitionUpdateResponse</code>
- <code title="get /v1/http-request-definition">client.httpRequestDefinition.<a href="./src/resources/http-request-definition.ts">list</a>({ ...params }) -> HTTPRequestDefinitionListResponse</code>
- <code title="get /v1/http-request-definition/{definitionId}">client.httpRequestDefinition.<a href="./src/resources/http-request-definition.ts">getByID</a>(definitionID) -> HTTPRequestDefinitionGetByIDResponse</code>

# KnowledgeBase

Types:

- <code><a href="./src/resources/knowledge-base.ts">KnowledgeBaseCreateResponse</a></code>
- <code><a href="./src/resources/knowledge-base.ts">KnowledgeBaseUpdateResponse</a></code>
- <code><a href="./src/resources/knowledge-base.ts">KnowledgeBaseListResponse</a></code>
- <code><a href="./src/resources/knowledge-base.ts">KnowledgeBaseDeleteResponse</a></code>
- <code><a href="./src/resources/knowledge-base.ts">KnowledgeBaseGetByIDResponse</a></code>

Methods:

- <code title="post /v1/knowledge-base">client.knowledgeBase.<a href="./src/resources/knowledge-base.ts">create</a>({ ...params }) -> KnowledgeBaseCreateResponse</code>
- <code title="put /v1/knowledge-base/{id}">client.knowledgeBase.<a href="./src/resources/knowledge-base.ts">update</a>(id, { ...params }) -> KnowledgeBaseUpdateResponse</code>
- <code title="get /v1/knowledge-base">client.knowledgeBase.<a href="./src/resources/knowledge-base.ts">list</a>({ ...params }) -> KnowledgeBaseListResponse</code>
- <code title="delete /v1/knowledge-base/{id}">client.knowledgeBase.<a href="./src/resources/knowledge-base.ts">delete</a>(id) -> KnowledgeBaseDeleteResponse</code>
- <code title="get /v1/knowledge-base/{id}">client.knowledgeBase.<a href="./src/resources/knowledge-base.ts">getByID</a>(id) -> KnowledgeBaseGetByIDResponse</code>

# CalendarConnection

Types:

- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionCreateResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionUpdateResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionListResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionDeleteResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionCheckResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionCreateTargetResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionDeleteTargetResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionGetByIDResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionGetTargetResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionListCalendarsResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionListTargetsResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionStartCalendlyOauthResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionStartGoogleOauthResponse</a></code>
- <code><a href="./src/resources/calendar-connection.ts">CalendarConnectionUpdateTargetResponse</a></code>

Methods:

- <code title="post /v1/connections/calendar">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">create</a>({ ...params }) -> CalendarConnectionCreateResponse</code>
- <code title="patch /v1/connections/calendar/{connectionId}">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">update</a>(connectionID, { ...params }) -> CalendarConnectionUpdateResponse</code>
- <code title="get /v1/connections/calendar">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">list</a>({ ...params }) -> CalendarConnectionListResponse</code>
- <code title="delete /v1/connections/calendar/{connectionId}">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">delete</a>(connectionID) -> CalendarConnectionDeleteResponse</code>
- <code title="post /v1/connections/calendar/{connectionId}/check">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">check</a>(connectionID) -> CalendarConnectionCheckResponse</code>
- <code title="post /v1/connections/calendar/{connectionId}/targets">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">createTarget</a>(connectionID, { ...params }) -> CalendarConnectionCreateTargetResponse</code>
- <code title="delete /v1/connections/calendar/{connectionId}/targets/{targetId}">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">deleteTarget</a>(targetID, { ...params }) -> CalendarConnectionDeleteTargetResponse</code>
- <code title="get /v1/connections/calendar/{connectionId}">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">getByID</a>(connectionID) -> CalendarConnectionGetByIDResponse</code>
- <code title="get /v1/connections/calendar/{connectionId}/targets/{targetId}">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">getTarget</a>(targetID, { ...params }) -> CalendarConnectionGetTargetResponse</code>
- <code title="get /v1/connections/calendar/{connectionId}/calendars">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">listCalendars</a>(connectionID) -> CalendarConnectionListCalendarsResponse</code>
- <code title="get /v1/connections/calendar/{connectionId}/targets">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">listTargets</a>(connectionID) -> CalendarConnectionListTargetsResponse</code>
- <code title="post /v1/connections/calendar/calendly/authorize-url">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">startCalendlyOauth</a>({ ...params }) -> CalendarConnectionStartCalendlyOauthResponse</code>
- <code title="post /v1/connections/calendar/google/authorize-url">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">startGoogleOauth</a>({ ...params }) -> CalendarConnectionStartGoogleOauthResponse</code>
- <code title="put /v1/connections/calendar/{connectionId}/targets/{targetId}">client.calendarConnection.<a href="./src/resources/calendar-connection.ts">updateTarget</a>(targetID, { ...params }) -> CalendarConnectionUpdateTargetResponse</code>

# McpServer

Types:

- <code><a href="./src/resources/mcp-server.ts">McpServerCreateResponse</a></code>
- <code><a href="./src/resources/mcp-server.ts">McpServerUpdateResponse</a></code>
- <code><a href="./src/resources/mcp-server.ts">McpServerListResponse</a></code>
- <code><a href="./src/resources/mcp-server.ts">McpServerDeleteResponse</a></code>
- <code><a href="./src/resources/mcp-server.ts">McpServerDiscoverResponse</a></code>
- <code><a href="./src/resources/mcp-server.ts">McpServerGetByIDResponse</a></code>
- <code><a href="./src/resources/mcp-server.ts">McpServerRefreshResponse</a></code>

Methods:

- <code title="post /v1/connections/mcp-server">client.mcpServer.<a href="./src/resources/mcp-server.ts">create</a>({ ...params }) -> McpServerCreateResponse</code>
- <code title="patch /v1/connections/mcp-server/{serverId}">client.mcpServer.<a href="./src/resources/mcp-server.ts">update</a>(serverID, { ...params }) -> McpServerUpdateResponse</code>
- <code title="get /v1/connections/mcp-server">client.mcpServer.<a href="./src/resources/mcp-server.ts">list</a>() -> McpServerListResponse</code>
- <code title="delete /v1/connections/mcp-server/{serverId}">client.mcpServer.<a href="./src/resources/mcp-server.ts">delete</a>(serverID) -> McpServerDeleteResponse</code>
- <code title="post /v1/connections/mcp-server/discover">client.mcpServer.<a href="./src/resources/mcp-server.ts">discover</a>({ ...params }) -> McpServerDiscoverResponse</code>
- <code title="get /v1/connections/mcp-server/{serverId}">client.mcpServer.<a href="./src/resources/mcp-server.ts">getByID</a>(serverID) -> McpServerGetByIDResponse</code>
- <code title="post /v1/connections/mcp-server/{serverId}/refresh">client.mcpServer.<a href="./src/resources/mcp-server.ts">refresh</a>(serverID) -> McpServerRefreshResponse</code>

# AgentConnection

Types:

- <code><a href="./src/resources/agent-connection.ts">AgentConnectionCreateResponse</a></code>
- <code><a href="./src/resources/agent-connection.ts">AgentConnectionUpdateResponse</a></code>
- <code><a href="./src/resources/agent-connection.ts">AgentConnectionListResponse</a></code>
- <code><a href="./src/resources/agent-connection.ts">AgentConnectionDeleteResponse</a></code>
- <code><a href="./src/resources/agent-connection.ts">AgentConnectionCancelBackfillResponse</a></code>
- <code><a href="./src/resources/agent-connection.ts">AgentConnectionCreateBackfillResponse</a></code>
- <code><a href="./src/resources/agent-connection.ts">AgentConnectionDiscoverResponse</a></code>
- <code><a href="./src/resources/agent-connection.ts">AgentConnectionGetByIDResponse</a></code>
- <code><a href="./src/resources/agent-connection.ts">AgentConnectionListBackfillsResponse</a></code>
- <code><a href="./src/resources/agent-connection.ts">AgentConnectionListProvidersResponse</a></code>

Methods:

- <code title="post /v1/connections/agent">client.agentConnection.<a href="./src/resources/agent-connection.ts">create</a>({ ...params }) -> AgentConnectionCreateResponse</code>
- <code title="patch /v1/connections/agent/{connectionId}">client.agentConnection.<a href="./src/resources/agent-connection.ts">update</a>(connectionID, { ...params }) -> AgentConnectionUpdateResponse</code>
- <code title="get /v1/connections/agent">client.agentConnection.<a href="./src/resources/agent-connection.ts">list</a>({ ...params }) -> AgentConnectionListResponse</code>
- <code title="delete /v1/connections/agent/{connectionId}">client.agentConnection.<a href="./src/resources/agent-connection.ts">delete</a>(connectionID) -> AgentConnectionDeleteResponse</code>
- <code title="post /v1/connections/agent/{connectionId}/backfills/{backfillId}/cancel">client.agentConnection.<a href="./src/resources/agent-connection.ts">cancelBackfill</a>(backfillID, { ...params }) -> AgentConnectionCancelBackfillResponse</code>
- <code title="post /v1/connections/agent/{connectionId}/backfills">client.agentConnection.<a href="./src/resources/agent-connection.ts">createBackfill</a>(connectionID, { ...params }) -> AgentConnectionCreateBackfillResponse</code>
- <code title="post /v1/connections/agent/discover">client.agentConnection.<a href="./src/resources/agent-connection.ts">discover</a>({ ...params }) -> AgentConnectionDiscoverResponse</code>
- <code title="get /v1/connections/agent/{connectionId}">client.agentConnection.<a href="./src/resources/agent-connection.ts">getByID</a>(connectionID) -> AgentConnectionGetByIDResponse</code>
- <code title="get /v1/connections/agent/{connectionId}/backfills">client.agentConnection.<a href="./src/resources/agent-connection.ts">listBackfills</a>(connectionID) -> AgentConnectionListBackfillsResponse</code>
- <code title="get /v1/connections/agent/providers">client.agentConnection.<a href="./src/resources/agent-connection.ts">listProviders</a>() -> AgentConnectionListProvidersResponse</code>

# Webhook

Types:

- <code><a href="./src/resources/webhook.ts">WebhookCreateResponse</a></code>
- <code><a href="./src/resources/webhook.ts">WebhookListResponse</a></code>
- <code><a href="./src/resources/webhook.ts">WebhookDeleteResponse</a></code>
- <code><a href="./src/resources/webhook.ts">WebhookGetByIDResponse</a></code>

Methods:

- <code title="post /v1/webhook">client.webhook.<a href="./src/resources/webhook.ts">create</a>({ ...params }) -> WebhookCreateResponse</code>
- <code title="get /v1/webhook">client.webhook.<a href="./src/resources/webhook.ts">list</a>({ ...params }) -> WebhookListResponse</code>
- <code title="delete /v1/webhook/{webhookId}">client.webhook.<a href="./src/resources/webhook.ts">delete</a>(webhookID) -> WebhookDeleteResponse</code>
- <code title="get /v1/webhook/{webhookId}">client.webhook.<a href="./src/resources/webhook.ts">getByID</a>(webhookID) -> WebhookGetByIDResponse</code>

# Benchmark

Types:

- <code><a href="./src/resources/benchmark.ts">BenchmarkGetLeaderboardResponse</a></code>
- <code><a href="./src/resources/benchmark.ts">BenchmarkGetTargetResponse</a></code>
- <code><a href="./src/resources/benchmark.ts">BenchmarkListMetricsResponse</a></code>
- <code><a href="./src/resources/benchmark.ts">BenchmarkListSuitesResponse</a></code>
- <code><a href="./src/resources/benchmark.ts">BenchmarkListTargetHistoryResponse</a></code>
- <code><a href="./src/resources/benchmark.ts">BenchmarkListTargetScoreSamplesResponse</a></code>

Methods:

- <code title="get /v1/benchmark/leaderboard">client.benchmark.<a href="./src/resources/benchmark.ts">getLeaderboard</a>({ ...params }) -> BenchmarkGetLeaderboardResponse</code>
- <code title="get /v1/benchmark/target/{targetKey}">client.benchmark.<a href="./src/resources/benchmark.ts">getTarget</a>(targetKey, { ...params }) -> BenchmarkGetTargetResponse</code>
- <code title="get /v1/benchmark/metric">client.benchmark.<a href="./src/resources/benchmark.ts">listMetrics</a>({ ...params }) -> BenchmarkListMetricsResponse</code>
- <code title="get /v1/benchmark/suite">client.benchmark.<a href="./src/resources/benchmark.ts">listSuites</a>() -> BenchmarkListSuitesResponse</code>
- <code title="get /v1/benchmark/target/{targetKey}/history">client.benchmark.<a href="./src/resources/benchmark.ts">listTargetHistory</a>(targetKey, { ...params }) -> BenchmarkListTargetHistoryResponse</code>
- <code title="get /v1/benchmark/target/{targetKey}/score-sample">client.benchmark.<a href="./src/resources/benchmark.ts">listTargetScoreSamples</a>(targetKey, { ...params }) -> BenchmarkListTargetScoreSamplesResponse</code>

# Config

Types:

- <code><a href="./src/resources/config.ts">Bundle</a></code>
- <code><a href="./src/resources/config.ts">ConfigFlowStep</a></code>
- <code><a href="./src/resources/config.ts">ConfigApplyResponse</a></code>
- <code><a href="./src/resources/config.ts">ConfigDiffResponse</a></code>

Methods:

- <code title="post /v1/config/apply">client.config.<a href="./src/resources/config.ts">apply</a>({ ...params }) -> ConfigApplyResponse</code>
- <code title="post /v1/config/diff">client.config.<a href="./src/resources/config.ts">diff</a>({ ...params }) -> ConfigDiffResponse</code>
