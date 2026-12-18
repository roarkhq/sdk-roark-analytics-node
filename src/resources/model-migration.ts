// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class ModelMigration extends APIResource {
  /**
   * Starts a model migration: Roark replays a READY set of recorded requests on the
   * model in use and on each candidate, compares what they do, and writes a result.
   * It costs money: model cost plus Roark's charge, never more than the cap.
   *
   * Before it: list the models (`GET /v1/model-migration/models`), upload and submit
   * a set until it is READY, and estimate (`POST /v1/model-migration/estimate`) with
   * the same choices. A start is refused for whatever the estimate lists in
   * `problems`.
   *
   * The migration is PENDING, then RUNNING; read it with
   * `GET /v1/model-migration/{migrationId}` for its stage, calls and spend, and
   * again until it ends. A project has one migration running at a time; when another
   * has not ended, the refusal names it in `details.migrationId`.
   *
   * Needs a credential that acts as a person: a personal API key with write access,
   * made in Settings, or the key an MCP connector received when someone signed it
   * in. Any other project API key is refused with
   * `model_migration_personal_credential_required`, and so is a person who may no
   * longer change agents in the project. The migration records that person as the
   * one who confirmed that the file holds no caller details.
   *
   * @example
   * ```ts
   * const modelMigration = await client.modelMigration.create({
   *   candidates: [{ model: 'gpt-5.1' }],
   *   currentModel: 'gpt-4.1',
   *   name: 'Move the payments agent',
   *   noCallerDetailsConfirmed: true,
   *   platformAnswers: {
   *     apiFamilyMayChange: 'YES',
   *     reasoningEffortPerPrompt: 'YES',
   *   },
   *   replaySetId: 'replaySetId',
   *   spendCapUsdMicros: 120000000,
   * });
   * ```
   */
  create(
    body: ModelMigrationCreateParams,
    options?: RequestOptions,
  ): APIPromise<ModelMigrationCreateResponse> {
    return this._client.post('/v1/model-migration', { body, ...options });
  }

  /**
   * The project's model migrations, newest first: those Roark ran and results it
   * imported. Each has its status, the models compared and its verdict once it has
   * one. Pass the previous page's `nextCursor` as `after` for the next page. Read
   * one with `GET /v1/model-migration/{migrationId}` for its progress and result.
   *
   * @example
   * ```ts
   * const modelMigrations = await client.modelMigration.list();
   * ```
   */
  list(
    query: ModelMigrationListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ModelMigrationListResponse> {
    return this._client.get('/v1/model-migration', { query, ...options });
  }

  /**
   * Stops a model migration Roark is running. No further call is paid for once this
   * returns. It can be continued later (`run.canContinue`), or finished with what it
   * has (`run.canFinish`). A migration that has already ended is returned as it is.
   *
   * @example
   * ```ts
   * const response =
   *   await client.modelMigration.cancel('migrationId');
   * ```
   */
  cancel(migrationID: string, options?: RequestOptions): APIPromise<ModelMigrationCancelResponse> {
    return this._client.post(path`/v1/model-migration/${migrationID}/cancel`, options);
  }

  /**
   * Carries on a migration that stopped at its spending cap or after 9 hours, that
   * was stopped, or that failed, when `run.canContinue` is true. What it has done is
   * kept and not paid for twice. Send the cap: the same, or higher to carry on one
   * that stopped at its cap.
   *
   * Needs a credential that acts as a person: a personal API key with write access,
   * made in Settings, or the key an MCP connector received when someone signed it
   * in. Any other project API key is refused with
   * `model_migration_personal_credential_required`, and so is a person who may no
   * longer change agents in the project.
   *
   * @example
   * ```ts
   * const response = await client.modelMigration.continueRun(
   *   'migrationId',
   *   { spendCapUsdMicros: 150000000 },
   * );
   * ```
   */
  continueRun(
    migrationID: string,
    body: ModelMigrationContinueRunParams,
    options?: RequestOptions,
  ): APIPromise<ModelMigrationContinueRunResponse> {
    return this._client.post(path`/v1/model-migration/${migrationID}/continue`, { body, ...options });
  }

  /**
   * What a model migration would cost with these choices, and what would stop its
   * start. Takes the same choices as a start, minus the name, the confirmation and
   * the cap. Reads what the check of the set kept: no model is called and nothing is
   * stored.
   *
   * `problems` lists what stops a start; empty means it can start. Use
   * `totalHighUsdMicros`, the most the run can be charged, as the spending cap
   * unless you want it to stop sooner.
   *
   * @example
   * ```ts
   * const response = await client.modelMigration.estimate({
   *   candidates: [{ model: 'gpt-5.1' }],
   *   currentModel: 'gpt-4.1',
   *   platformAnswers: {
   *     apiFamilyMayChange: 'YES',
   *     reasoningEffortPerPrompt: 'YES',
   *   },
   *   replaySetId: 'replaySetId',
   * });
   * ```
   */
  estimate(
    body: ModelMigrationEstimateParams,
    options?: RequestOptions,
  ): APIPromise<ModelMigrationEstimateResponse> {
    return this._client.post('/v1/model-migration/estimate', { body, ...options });
  }

  /**
   * Writes the result of a stopped migration from what it has done, when
   * `run.canFinish` is true, and makes no more calls: it charges nothing. The
   * migration ends COMPLETED; a setting that did not answer every request is shown
   * as not run. Read it until its status is COMPLETED.
   *
   * @example
   * ```ts
   * const response =
   *   await client.modelMigration.finish('migrationId');
   * ```
   */
  finish(migrationID: string, options?: RequestOptions): APIPromise<ModelMigrationFinishResponse> {
    return this._client.post(path`/v1/model-migration/${migrationID}/finish`, options);
  }

  /**
   * One model migration with its run and its result.
   *
   * While the status is PENDING or RUNNING, `run` says where it is: its `stage`,
   * calls started and ended per stage and per model, what it has spent against
   * `spendCapUsdMicros`, and the sides that stopped on a prompt (`stops`). Ask again
   * every minute or so until it ends.
   *
   * Once COMPLETED, `result` has the verdict, each part of the pipeline with its
   * figures, and the open questions only you can answer. A run that stopped at its
   * cap or after 9 hours can be continued (`run.canContinue`) or finished with what
   * it has (`run.canFinish`). An imported result has `run` null.
   *
   * @example
   * ```ts
   * const response =
   *   await client.modelMigration.getByID('migrationId');
   * ```
   */
  getByID(migrationID: string, options?: RequestOptions): APIPromise<ModelMigrationGetByIDResponse> {
    return this._client.get(path`/v1/model-migration/${migrationID}`, options);
  }

  /**
   * The models a model migration can be started with. Needs no uploaded file: read
   * it first.
   *
   * Name the model in use from those with `canBeCurrent`, and the models to compare
   * from those with `canBeTested`, at most `maxSettingCount` of them. Send `model`
   * (the provider name), never `name`. A reasoning effort is one of the model's
   * `reasoningEfforts`.
   *
   * @example
   * ```ts
   * const response = await client.modelMigration.listModels();
   * ```
   */
  listModels(options?: RequestOptions): APIPromise<ModelMigrationListModelsResponse> {
    return this._client.get('/v1/model-migration/models', options);
  }

  /**
   * Changes the cap of a migration that has not ended, up or down. The next call it
   * makes is held to the new cap. To carry on one that stopped at its cap, continue
   * it with a higher cap instead. Needs a credential that acts as a person: a
   * personal API key with write access, made in Settings, or the key an MCP
   * connector received when someone signed it in. Any other project API key is
   * refused with `model_migration_personal_credential_required`, and so is a person
   * who may no longer change agents in the project.
   *
   * @example
   * ```ts
   * const response = await client.modelMigration.updateSpendCap(
   *   'migrationId',
   *   { spendCapUsdMicros: 150000000 },
   * );
   * ```
   */
  updateSpendCap(
    migrationID: string,
    body: ModelMigrationUpdateSpendCapParams,
    options?: RequestOptions,
  ): APIPromise<ModelMigrationUpdateSpendCapResponse> {
    return this._client.put(path`/v1/model-migration/${migrationID}/spend-cap`, { body, ...options });
  }
}

export interface ModelMigrationCreateResponse {
  /**
   * One model migration with its run and its result
   */
  data: ModelMigrationCreateResponse.Data;
}

export namespace ModelMigrationCreateResponse {
  /**
   * One model migration with its run and its result
   */
  export interface Data {
    id: string;

    /**
     * The settings compared with the model in use.
     */
    comparedSettings: Array<Data.ComparedSetting>;

    conversationCount: number;

    /**
     * When it was started or imported (ISO 8601).
     */
    createdAt: string;

    /**
     * The provider's name for the model in use.
     */
    currentModel: string;

    currentModelLabel: string;

    /**
     * What the result rests on. RECORDED_REQUESTS_ONLY: replayed recorded requests,
     * and no model is recommended. Null while there is no result, and for an imported
     * one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. Null while there is no result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model the result points to. Null when it names none, and while there is no
     * result.
     */
    recommendedModelLabel: string | null;

    requestCount: number;

    /**
     * The result of a model migration
     */
    result: Data.Result | null;

    /**
     * A run Roark makes: what was asked for, where it is and what it has spent.
     */
    run: Data.Run | null;

    /**
     * ROARK: a run Roark made. IMPORTED: a result Roark brought in from a run made
     * elsewhere.
     */
    source: 'IMPORTED' | 'ROARK';

    /**
     * PENDING and RUNNING: under way, ask again. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it.
     * CANCELLED: stopped by a person. COMPLETED: it has a result. FAILED: see
     * `run.failure`.
     */
    status:
      | 'PENDING'
      | 'RUNNING'
      | 'COMPLETED'
      | 'STOPPED_AT_SPEND_CAP'
      | 'STOPPED_AT_TIME_LIMIT'
      | 'CANCELLED'
      | 'FAILED';

    /**
     * When it last changed (ISO 8601).
     */
    updatedAt: string;

    /**
     * Null while there is no result.
     */
    verdict: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE' | null;

    /**
     * RESULT: the verdict is the result's own. ANSWERS: it follows the answers given
     * to the result's questions. WAITING_ON_RERUN: an answer needs a new run, so it is
     * not known yet.
     */
    verdictBasis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';
  }

  export namespace Data {
    export interface ComparedSetting {
      /**
       * The effort for router, guard, signal and filler prompts. Null: the same as
       * `reasoningEffort`.
       */
      helperReasoningEffort: string | null;

      model: string;

      reasoningEffort: string | null;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      currentModel: Result.CurrentModel;

      /**
       * Null for an imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface Candidate {
        id: string;

        changeCount: number | null;

        label: string;

        model: string;

        outcome:
          | 'SAFE'
          | 'SAFE_WITH_CHANGES'
          | 'NEEDS_CHANGES'
          | 'NEEDS_DECISION'
          | 'NOT_SAFE'
          | 'TOO_SLOW'
          | 'COULD_NOT_BE_CALLED'
          | 'NOT_FINISHED';

        outcomeLabel: string;

        platformChanges: Array<Candidate.PlatformChange>;

        role: 'RECOMMENDED' | 'RUNNER_UP' | 'OTHER';

        settingsByPrompt: Array<Candidate.SettingsByPrompt>;

        reason?: string;

        reasonSummary?: string;

        settings?: string;
      }

      export namespace Candidate {
        export interface PlatformChange {
          detail: string;

          title: string;

          summary?: string;
        }

        export interface SettingsByPrompt {
          label: string;

          promptIds: Array<string>;

          settings: string;

          measuredAsCandidateId?: string;
        }
      }

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      export interface Comparison {
        current: Comparison.Current;

        prompts: Array<Comparison.Prompt>;

        settings: Array<Comparison.Setting>;
      }

      export namespace Comparison {
        export interface Current {
          always: number;

          never: number;

          notRun: number;

          sometimes: number;
        }

        export interface Prompt {
          current: Prompt.Current;

          promptId: string;

          settings: Array<Prompt.Setting>;
        }

        export namespace Prompt {
          export interface Current {
            always: number;

            never: number;

            notRun: number;

            sometimes: number;
          }

          export interface Setting {
            candidateId: string;

            cutByTestCount: number;

            level: 'OK' | 'LOW' | 'BAD' | null;

            notRunCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CurrentModel {
        label: string;

        model: string;
      }

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      export interface LevelRule {
        shortByAtLeast: number;

        shortByAtMostShare: number;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM';

        question: string;

        relatedPartIds: Array<string>;

        requests: Array<OpenQuestion.Request>;

        partId?: string;

        syntheticSetId?: string;
      }

      export namespace OpenQuestion {
        export interface Answer {
          answer: string;

          change: string;

          id?: string;

          basis?: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN';

          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          export interface Rerun {
            estimate: Rerun.Estimate;
          }

          export namespace Rerun {
            export interface Estimate {
              minutes: number;

              requestCount: number;

              usdMicros: number;
            }
          }
        }

        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Part {
        id: string;

        basis: 'RECORDED' | 'SYNTHETIC';

        checks: Array<Part.Check>;

        indicative: boolean;

        label: string;

        promptIds: Array<string>;

        requestCount: number;

        settledCount: number;

        verdict: Part.Verdict;

        detail?: string;
      }

      export namespace Part {
        export interface Check {
          id: string;

          current: Check.Current;

          label: string;

          noisy: boolean;

          scores: Array<Check.Score>;

          tolerance: number;

          detail?: string;

          note?: string;
        }

        export namespace Check {
          export interface Current {
            always: number;

            never: number;

            notRun: number;

            sometimes: number;
          }

          export interface Score {
            candidateId: string | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            of: number | null;

            same: number | null;

            variant: 'UNCHANGED' | 'WITH_CHANGES';
          }
        }

        export interface Verdict {
          label: string;

          outcome:
            | 'SAFE'
            | 'SAFE_WITH_CHANGES'
            | 'NEEDS_CHANGES'
            | 'NOT_SAFE'
            | 'NOT_FINISHED'
            | 'TOO_FEW'
            | 'NOT_CHECKED'
            | 'NEEDS_DECISION';

          note?: string;
        }
      }

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      export interface Verdict {
        headline: string;

        indicative: boolean;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine?: string;
      }
    }

    /**
     * A run Roark makes: what was asked for, where it is and what it has spent.
     */
    export interface Run {
      /**
       * Whether `POST /v1/model-migration/{migrationId}/continue` carries the run on.
       */
      canContinue: boolean;

      /**
       * Whether `POST /v1/model-migration/{migrationId}/finish` writes a result from
       * what the run has done, with no more calls.
       */
      canFinish: boolean;

      /**
       * The settings every prompt is compared with, with the API family Roark chose for
       * each.
       */
      candidates: Array<Run.Candidate>;

      /**
       * Why a stopped run cannot be finished with what it has yet. Continue it instead.
       */
      cannotFinishReason: 'CONTROL_NOT_COMPLETE' | 'NO_SETTING_COMPLETE' | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of spentUsdMicros that is an estimate. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries.
       * RESULT_NOT_WRITTEN: every call was made and the result could not be written;
       * finish it. RUN_NOT_ENABLED: starting migrations was switched off for the project
       * while it ran. INTERNAL: a fault of Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * When it was confirmed that the recorded requests hold no caller details (ISO
       * 8601).
       */
      noCallerDetailsConfirmedAt: string | null;

      /**
       * Who confirmed it. Null when that person no longer exists.
       */
      noCallerDetailsConfirmedBy: Run.NoCallerDetailsConfirmedBy | null;

      /**
       * Calls planned per side over every stage. Empty until the plan is made.
       */
      plannedCalls: Array<Run.PlannedCall>;

      platformAnswers: Run.PlatformAnswers | null;

      /**
       * Per prompt, the model it is compared against, fixed when the run started.
       */
      prompts: Array<Run.Prompt>;

      replaySetId: string | null;

      /**
       * Set when continue and finish only write the result from the answers the run has:
       * no call, no charge, and the cap kept.
       */
      resultOnlyFrom:
        | 'STOPPED_AT_SPEND_CAP'
        | 'STOPPED_AT_TIME_LIMIT'
        | 'CANCELLED'
        | 'RESULT_NOT_WRITTEN'
        | null;

      /**
       * The same calls per model and settings. The model in use has entries of its own.
       * A setting with a second effort for router, guard, signal and filler prompts has
       * an entry for each effort, and two settings that send the same model and effort
       * share one. Roark's own scenario writer, simulated caller and grader are counted
       * in stages and in the run's spend, not here.
       */
      sides: Array<Run.Side>;

      /**
       * When the cap was last changed after the start (ISO 8601).
       */
      spendCapChangedAt: string | null;

      /**
       * The cap. The run stops at it with what it has. In millionths of a dollar.
       */
      spendCapUsdMicros: number | null;

      /**
       * What the run has cost you so far. In millionths of a dollar.
       */
      spentUsdMicros: number;

      /**
       * Where the run is. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures.
       */
      stageResults: Array<Run.StageResult>;

      /**
       * One entry per kind of call the run has made so far.
       */
      stages: Array<Run.Stage>;

      /**
       * The sides that send no more requests of a prompt, and why. Their other prompts
       * carry on.
       */
      stops: Array<Run.Stop>;
    }

    export namespace Run {
      export interface Candidate {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES' | null;

        apiFamilyNotConfirmed: boolean;

        model: string;

        notRunReason: 'NEEDS_OTHER_API' | null;

        reasoningEffort: string | null;

        serviceTier: string | null;

        verbosity: string | null;

        helperReasoningEffort?: string | null;
      }

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;
      }

      export namespace EstimateAtStart {
        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries.
       * RESULT_NOT_WRITTEN: every call was made and the result could not be written;
       * finish it. RUN_NOT_ENABLED: starting migrations was switched off for the project
       * while it ran. INTERNAL: a fault of Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';
      }

      /**
       * Who confirmed it. Null when that person no longer exists.
       */
      export interface NoCallerDetailsConfirmedBy {
        id: string;

        name: string | null;
      }

      export interface PlannedCall {
        callCount: number;

        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;
      }

      export interface PlatformAnswers {
        apiFamilyMayChange: 'YES' | 'NO' | 'NOT_KNOWN';

        handoverToSelf: 'CARRIES_ON' | 'REFUSED' | 'NOT_KNOWN';

        reasoningEffortPerPrompt: 'YES' | 'NO' | 'NOT_KNOWN';

        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | null;

        promptKey: string;
      }

      export interface Side {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES';

        /**
         * Calls started so far.
         */
        callCount: number;

        /**
         * Calls that have ended, answered or not.
         */
        endedCallCount: number;

        /**
         * The part of spentUsdMicros that is an estimate: calls whose cost could not be
         * known, charged at the most they could have cost. In millionths of a dollar.
         */
        estimatedSpentUsdMicros: number;

        /**
         * Calls that still had an error after their retries.
         */
        failedCallCount: number;

        model: string;

        reasoningEffort: string | null;

        /**
         * Calls the model refused as they were sent.
         */
        rejectedCallCount: number;

        /**
         * What these calls cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;
      }

      export interface StageResult {
        figures: Array<StageResult.Figure>;

        notRun: Array<StageResult.NotRun>;

        stage:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';
      }

      export namespace StageResult {
        export interface Figure {
          candidateIndex: number | null;

          key:
            | 'SETTINGS_ANSWERING'
            | 'SETTINGS_NOT_ANSWERING'
            | 'REQUESTS_SETTLED'
            | 'REQUESTS_NOT_SETTLED'
            | 'REQUESTS_SAME'
            | 'REQUESTS_DIFFERENT'
            | 'MEDIAN_TIME_TO_FIRST_TOKEN_MS'
            | 'TIMED_REQUEST_COUNT'
            | 'SCENARIOS'
            | 'CONVERSATIONS_FINISHED'
            | 'CONVERSATIONS_NOT_FINISHED'
            | 'CONVERSATIONS_GRADED'
            | 'CONVERSATIONS_FAILED'
            | 'CONVERSATIONS_NOT_GRADED'
            | 'SCENARIOS_WRITTEN'
            | 'SCENARIOS_DROPPED_UNUSABLE'
            | 'SCENARIOS_DROPPED_DRY_RUN'
            | 'PROMPTS_WITHOUT_SCENARIOS'
            | 'CHANGES_TRIED'
            | 'CHANGES_KEPT'
            | 'CHANGES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;
        }
      }

      export interface Stage {
        /**
         * Calls started so far.
         */
        callCount: number;

        /**
         * Calls that have ended, answered or not.
         */
        endedCallCount: number;

        /**
         * The part of spentUsdMicros that is an estimate: calls whose cost could not be
         * known, charged at the most they could have cost. In millionths of a dollar.
         */
        estimatedSpentUsdMicros: number;

        /**
         * Calls that still had an error after their retries.
         */
        failedCallCount: number;

        /**
         * What these calls cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stage:
          | 'ACCESS_CHECK'
          | 'CONTROL'
          | 'SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGE'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'CHANGE_PROPOSAL'
          | 'CHANGE_GATE';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal. Never its message.
         */
        errorClass: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }
    }
  }
}

/**
 * A page of model migrations, newest first
 */
export interface ModelMigrationListResponse {
  data: Array<ModelMigrationListResponse.Data>;

  pagination: ModelMigrationListResponse.Pagination;
}

export namespace ModelMigrationListResponse {
  /**
   * A check of whether an agent can move to other models
   */
  export interface Data {
    id: string;

    /**
     * The settings compared with the model in use.
     */
    comparedSettings: Array<Data.ComparedSetting>;

    conversationCount: number;

    /**
     * When it was started or imported (ISO 8601).
     */
    createdAt: string;

    /**
     * The provider's name for the model in use.
     */
    currentModel: string;

    currentModelLabel: string;

    /**
     * What the result rests on. RECORDED_REQUESTS_ONLY: replayed recorded requests,
     * and no model is recommended. Null while there is no result, and for an imported
     * one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. Null while there is no result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model the result points to. Null when it names none, and while there is no
     * result.
     */
    recommendedModelLabel: string | null;

    requestCount: number;

    /**
     * ROARK: a run Roark made. IMPORTED: a result Roark brought in from a run made
     * elsewhere.
     */
    source: 'IMPORTED' | 'ROARK';

    /**
     * PENDING and RUNNING: under way, ask again. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it.
     * CANCELLED: stopped by a person. COMPLETED: it has a result. FAILED: see
     * `run.failure`.
     */
    status:
      | 'PENDING'
      | 'RUNNING'
      | 'COMPLETED'
      | 'STOPPED_AT_SPEND_CAP'
      | 'STOPPED_AT_TIME_LIMIT'
      | 'CANCELLED'
      | 'FAILED';

    /**
     * When it last changed (ISO 8601).
     */
    updatedAt: string;

    /**
     * Null while there is no result.
     */
    verdict: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE' | null;

    /**
     * RESULT: the verdict is the result's own. ANSWERS: it follows the answers given
     * to the result's questions. WAITING_ON_RERUN: an answer needs a new run, so it is
     * not known yet.
     */
    verdictBasis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';
  }

  export namespace Data {
    export interface ComparedSetting {
      /**
       * The effort for router, guard, signal and filler prompts. Null: the same as
       * `reasoningEffort`.
       */
      helperReasoningEffort: string | null;

      model: string;

      reasoningEffort: string | null;
    }
  }

  export interface Pagination {
    /**
     * Whether there are more items to fetch
     */
    hasMore: boolean;

    /**
     * Cursor for the next page of items
     */
    nextCursor: string | null;

    /**
     * Total number of items
     */
    total: number;
  }
}

export interface ModelMigrationCancelResponse {
  /**
   * One model migration with its run and its result
   */
  data: ModelMigrationCancelResponse.Data;
}

export namespace ModelMigrationCancelResponse {
  /**
   * One model migration with its run and its result
   */
  export interface Data {
    id: string;

    /**
     * The settings compared with the model in use.
     */
    comparedSettings: Array<Data.ComparedSetting>;

    conversationCount: number;

    /**
     * When it was started or imported (ISO 8601).
     */
    createdAt: string;

    /**
     * The provider's name for the model in use.
     */
    currentModel: string;

    currentModelLabel: string;

    /**
     * What the result rests on. RECORDED_REQUESTS_ONLY: replayed recorded requests,
     * and no model is recommended. Null while there is no result, and for an imported
     * one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. Null while there is no result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model the result points to. Null when it names none, and while there is no
     * result.
     */
    recommendedModelLabel: string | null;

    requestCount: number;

    /**
     * The result of a model migration
     */
    result: Data.Result | null;

    /**
     * A run Roark makes: what was asked for, where it is and what it has spent.
     */
    run: Data.Run | null;

    /**
     * ROARK: a run Roark made. IMPORTED: a result Roark brought in from a run made
     * elsewhere.
     */
    source: 'IMPORTED' | 'ROARK';

    /**
     * PENDING and RUNNING: under way, ask again. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it.
     * CANCELLED: stopped by a person. COMPLETED: it has a result. FAILED: see
     * `run.failure`.
     */
    status:
      | 'PENDING'
      | 'RUNNING'
      | 'COMPLETED'
      | 'STOPPED_AT_SPEND_CAP'
      | 'STOPPED_AT_TIME_LIMIT'
      | 'CANCELLED'
      | 'FAILED';

    /**
     * When it last changed (ISO 8601).
     */
    updatedAt: string;

    /**
     * Null while there is no result.
     */
    verdict: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE' | null;

    /**
     * RESULT: the verdict is the result's own. ANSWERS: it follows the answers given
     * to the result's questions. WAITING_ON_RERUN: an answer needs a new run, so it is
     * not known yet.
     */
    verdictBasis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';
  }

  export namespace Data {
    export interface ComparedSetting {
      /**
       * The effort for router, guard, signal and filler prompts. Null: the same as
       * `reasoningEffort`.
       */
      helperReasoningEffort: string | null;

      model: string;

      reasoningEffort: string | null;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      currentModel: Result.CurrentModel;

      /**
       * Null for an imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface Candidate {
        id: string;

        changeCount: number | null;

        label: string;

        model: string;

        outcome:
          | 'SAFE'
          | 'SAFE_WITH_CHANGES'
          | 'NEEDS_CHANGES'
          | 'NEEDS_DECISION'
          | 'NOT_SAFE'
          | 'TOO_SLOW'
          | 'COULD_NOT_BE_CALLED'
          | 'NOT_FINISHED';

        outcomeLabel: string;

        platformChanges: Array<Candidate.PlatformChange>;

        role: 'RECOMMENDED' | 'RUNNER_UP' | 'OTHER';

        settingsByPrompt: Array<Candidate.SettingsByPrompt>;

        reason?: string;

        reasonSummary?: string;

        settings?: string;
      }

      export namespace Candidate {
        export interface PlatformChange {
          detail: string;

          title: string;

          summary?: string;
        }

        export interface SettingsByPrompt {
          label: string;

          promptIds: Array<string>;

          settings: string;

          measuredAsCandidateId?: string;
        }
      }

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      export interface Comparison {
        current: Comparison.Current;

        prompts: Array<Comparison.Prompt>;

        settings: Array<Comparison.Setting>;
      }

      export namespace Comparison {
        export interface Current {
          always: number;

          never: number;

          notRun: number;

          sometimes: number;
        }

        export interface Prompt {
          current: Prompt.Current;

          promptId: string;

          settings: Array<Prompt.Setting>;
        }

        export namespace Prompt {
          export interface Current {
            always: number;

            never: number;

            notRun: number;

            sometimes: number;
          }

          export interface Setting {
            candidateId: string;

            cutByTestCount: number;

            level: 'OK' | 'LOW' | 'BAD' | null;

            notRunCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CurrentModel {
        label: string;

        model: string;
      }

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      export interface LevelRule {
        shortByAtLeast: number;

        shortByAtMostShare: number;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM';

        question: string;

        relatedPartIds: Array<string>;

        requests: Array<OpenQuestion.Request>;

        partId?: string;

        syntheticSetId?: string;
      }

      export namespace OpenQuestion {
        export interface Answer {
          answer: string;

          change: string;

          id?: string;

          basis?: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN';

          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          export interface Rerun {
            estimate: Rerun.Estimate;
          }

          export namespace Rerun {
            export interface Estimate {
              minutes: number;

              requestCount: number;

              usdMicros: number;
            }
          }
        }

        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Part {
        id: string;

        basis: 'RECORDED' | 'SYNTHETIC';

        checks: Array<Part.Check>;

        indicative: boolean;

        label: string;

        promptIds: Array<string>;

        requestCount: number;

        settledCount: number;

        verdict: Part.Verdict;

        detail?: string;
      }

      export namespace Part {
        export interface Check {
          id: string;

          current: Check.Current;

          label: string;

          noisy: boolean;

          scores: Array<Check.Score>;

          tolerance: number;

          detail?: string;

          note?: string;
        }

        export namespace Check {
          export interface Current {
            always: number;

            never: number;

            notRun: number;

            sometimes: number;
          }

          export interface Score {
            candidateId: string | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            of: number | null;

            same: number | null;

            variant: 'UNCHANGED' | 'WITH_CHANGES';
          }
        }

        export interface Verdict {
          label: string;

          outcome:
            | 'SAFE'
            | 'SAFE_WITH_CHANGES'
            | 'NEEDS_CHANGES'
            | 'NOT_SAFE'
            | 'NOT_FINISHED'
            | 'TOO_FEW'
            | 'NOT_CHECKED'
            | 'NEEDS_DECISION';

          note?: string;
        }
      }

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      export interface Verdict {
        headline: string;

        indicative: boolean;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine?: string;
      }
    }

    /**
     * A run Roark makes: what was asked for, where it is and what it has spent.
     */
    export interface Run {
      /**
       * Whether `POST /v1/model-migration/{migrationId}/continue` carries the run on.
       */
      canContinue: boolean;

      /**
       * Whether `POST /v1/model-migration/{migrationId}/finish` writes a result from
       * what the run has done, with no more calls.
       */
      canFinish: boolean;

      /**
       * The settings every prompt is compared with, with the API family Roark chose for
       * each.
       */
      candidates: Array<Run.Candidate>;

      /**
       * Why a stopped run cannot be finished with what it has yet. Continue it instead.
       */
      cannotFinishReason: 'CONTROL_NOT_COMPLETE' | 'NO_SETTING_COMPLETE' | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of spentUsdMicros that is an estimate. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries.
       * RESULT_NOT_WRITTEN: every call was made and the result could not be written;
       * finish it. RUN_NOT_ENABLED: starting migrations was switched off for the project
       * while it ran. INTERNAL: a fault of Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * When it was confirmed that the recorded requests hold no caller details (ISO
       * 8601).
       */
      noCallerDetailsConfirmedAt: string | null;

      /**
       * Who confirmed it. Null when that person no longer exists.
       */
      noCallerDetailsConfirmedBy: Run.NoCallerDetailsConfirmedBy | null;

      /**
       * Calls planned per side over every stage. Empty until the plan is made.
       */
      plannedCalls: Array<Run.PlannedCall>;

      platformAnswers: Run.PlatformAnswers | null;

      /**
       * Per prompt, the model it is compared against, fixed when the run started.
       */
      prompts: Array<Run.Prompt>;

      replaySetId: string | null;

      /**
       * Set when continue and finish only write the result from the answers the run has:
       * no call, no charge, and the cap kept.
       */
      resultOnlyFrom:
        | 'STOPPED_AT_SPEND_CAP'
        | 'STOPPED_AT_TIME_LIMIT'
        | 'CANCELLED'
        | 'RESULT_NOT_WRITTEN'
        | null;

      /**
       * The same calls per model and settings. The model in use has entries of its own.
       * A setting with a second effort for router, guard, signal and filler prompts has
       * an entry for each effort, and two settings that send the same model and effort
       * share one. Roark's own scenario writer, simulated caller and grader are counted
       * in stages and in the run's spend, not here.
       */
      sides: Array<Run.Side>;

      /**
       * When the cap was last changed after the start (ISO 8601).
       */
      spendCapChangedAt: string | null;

      /**
       * The cap. The run stops at it with what it has. In millionths of a dollar.
       */
      spendCapUsdMicros: number | null;

      /**
       * What the run has cost you so far. In millionths of a dollar.
       */
      spentUsdMicros: number;

      /**
       * Where the run is. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures.
       */
      stageResults: Array<Run.StageResult>;

      /**
       * One entry per kind of call the run has made so far.
       */
      stages: Array<Run.Stage>;

      /**
       * The sides that send no more requests of a prompt, and why. Their other prompts
       * carry on.
       */
      stops: Array<Run.Stop>;
    }

    export namespace Run {
      export interface Candidate {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES' | null;

        apiFamilyNotConfirmed: boolean;

        model: string;

        notRunReason: 'NEEDS_OTHER_API' | null;

        reasoningEffort: string | null;

        serviceTier: string | null;

        verbosity: string | null;

        helperReasoningEffort?: string | null;
      }

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;
      }

      export namespace EstimateAtStart {
        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries.
       * RESULT_NOT_WRITTEN: every call was made and the result could not be written;
       * finish it. RUN_NOT_ENABLED: starting migrations was switched off for the project
       * while it ran. INTERNAL: a fault of Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';
      }

      /**
       * Who confirmed it. Null when that person no longer exists.
       */
      export interface NoCallerDetailsConfirmedBy {
        id: string;

        name: string | null;
      }

      export interface PlannedCall {
        callCount: number;

        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;
      }

      export interface PlatformAnswers {
        apiFamilyMayChange: 'YES' | 'NO' | 'NOT_KNOWN';

        handoverToSelf: 'CARRIES_ON' | 'REFUSED' | 'NOT_KNOWN';

        reasoningEffortPerPrompt: 'YES' | 'NO' | 'NOT_KNOWN';

        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | null;

        promptKey: string;
      }

      export interface Side {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES';

        /**
         * Calls started so far.
         */
        callCount: number;

        /**
         * Calls that have ended, answered or not.
         */
        endedCallCount: number;

        /**
         * The part of spentUsdMicros that is an estimate: calls whose cost could not be
         * known, charged at the most they could have cost. In millionths of a dollar.
         */
        estimatedSpentUsdMicros: number;

        /**
         * Calls that still had an error after their retries.
         */
        failedCallCount: number;

        model: string;

        reasoningEffort: string | null;

        /**
         * Calls the model refused as they were sent.
         */
        rejectedCallCount: number;

        /**
         * What these calls cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;
      }

      export interface StageResult {
        figures: Array<StageResult.Figure>;

        notRun: Array<StageResult.NotRun>;

        stage:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';
      }

      export namespace StageResult {
        export interface Figure {
          candidateIndex: number | null;

          key:
            | 'SETTINGS_ANSWERING'
            | 'SETTINGS_NOT_ANSWERING'
            | 'REQUESTS_SETTLED'
            | 'REQUESTS_NOT_SETTLED'
            | 'REQUESTS_SAME'
            | 'REQUESTS_DIFFERENT'
            | 'MEDIAN_TIME_TO_FIRST_TOKEN_MS'
            | 'TIMED_REQUEST_COUNT'
            | 'SCENARIOS'
            | 'CONVERSATIONS_FINISHED'
            | 'CONVERSATIONS_NOT_FINISHED'
            | 'CONVERSATIONS_GRADED'
            | 'CONVERSATIONS_FAILED'
            | 'CONVERSATIONS_NOT_GRADED'
            | 'SCENARIOS_WRITTEN'
            | 'SCENARIOS_DROPPED_UNUSABLE'
            | 'SCENARIOS_DROPPED_DRY_RUN'
            | 'PROMPTS_WITHOUT_SCENARIOS'
            | 'CHANGES_TRIED'
            | 'CHANGES_KEPT'
            | 'CHANGES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;
        }
      }

      export interface Stage {
        /**
         * Calls started so far.
         */
        callCount: number;

        /**
         * Calls that have ended, answered or not.
         */
        endedCallCount: number;

        /**
         * The part of spentUsdMicros that is an estimate: calls whose cost could not be
         * known, charged at the most they could have cost. In millionths of a dollar.
         */
        estimatedSpentUsdMicros: number;

        /**
         * Calls that still had an error after their retries.
         */
        failedCallCount: number;

        /**
         * What these calls cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stage:
          | 'ACCESS_CHECK'
          | 'CONTROL'
          | 'SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGE'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'CHANGE_PROPOSAL'
          | 'CHANGE_GATE';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal. Never its message.
         */
        errorClass: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }
    }
  }
}

export interface ModelMigrationContinueRunResponse {
  /**
   * One model migration with its run and its result
   */
  data: ModelMigrationContinueRunResponse.Data;
}

export namespace ModelMigrationContinueRunResponse {
  /**
   * One model migration with its run and its result
   */
  export interface Data {
    id: string;

    /**
     * The settings compared with the model in use.
     */
    comparedSettings: Array<Data.ComparedSetting>;

    conversationCount: number;

    /**
     * When it was started or imported (ISO 8601).
     */
    createdAt: string;

    /**
     * The provider's name for the model in use.
     */
    currentModel: string;

    currentModelLabel: string;

    /**
     * What the result rests on. RECORDED_REQUESTS_ONLY: replayed recorded requests,
     * and no model is recommended. Null while there is no result, and for an imported
     * one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. Null while there is no result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model the result points to. Null when it names none, and while there is no
     * result.
     */
    recommendedModelLabel: string | null;

    requestCount: number;

    /**
     * The result of a model migration
     */
    result: Data.Result | null;

    /**
     * A run Roark makes: what was asked for, where it is and what it has spent.
     */
    run: Data.Run | null;

    /**
     * ROARK: a run Roark made. IMPORTED: a result Roark brought in from a run made
     * elsewhere.
     */
    source: 'IMPORTED' | 'ROARK';

    /**
     * PENDING and RUNNING: under way, ask again. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it.
     * CANCELLED: stopped by a person. COMPLETED: it has a result. FAILED: see
     * `run.failure`.
     */
    status:
      | 'PENDING'
      | 'RUNNING'
      | 'COMPLETED'
      | 'STOPPED_AT_SPEND_CAP'
      | 'STOPPED_AT_TIME_LIMIT'
      | 'CANCELLED'
      | 'FAILED';

    /**
     * When it last changed (ISO 8601).
     */
    updatedAt: string;

    /**
     * Null while there is no result.
     */
    verdict: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE' | null;

    /**
     * RESULT: the verdict is the result's own. ANSWERS: it follows the answers given
     * to the result's questions. WAITING_ON_RERUN: an answer needs a new run, so it is
     * not known yet.
     */
    verdictBasis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';
  }

  export namespace Data {
    export interface ComparedSetting {
      /**
       * The effort for router, guard, signal and filler prompts. Null: the same as
       * `reasoningEffort`.
       */
      helperReasoningEffort: string | null;

      model: string;

      reasoningEffort: string | null;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      currentModel: Result.CurrentModel;

      /**
       * Null for an imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface Candidate {
        id: string;

        changeCount: number | null;

        label: string;

        model: string;

        outcome:
          | 'SAFE'
          | 'SAFE_WITH_CHANGES'
          | 'NEEDS_CHANGES'
          | 'NEEDS_DECISION'
          | 'NOT_SAFE'
          | 'TOO_SLOW'
          | 'COULD_NOT_BE_CALLED'
          | 'NOT_FINISHED';

        outcomeLabel: string;

        platformChanges: Array<Candidate.PlatformChange>;

        role: 'RECOMMENDED' | 'RUNNER_UP' | 'OTHER';

        settingsByPrompt: Array<Candidate.SettingsByPrompt>;

        reason?: string;

        reasonSummary?: string;

        settings?: string;
      }

      export namespace Candidate {
        export interface PlatformChange {
          detail: string;

          title: string;

          summary?: string;
        }

        export interface SettingsByPrompt {
          label: string;

          promptIds: Array<string>;

          settings: string;

          measuredAsCandidateId?: string;
        }
      }

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      export interface Comparison {
        current: Comparison.Current;

        prompts: Array<Comparison.Prompt>;

        settings: Array<Comparison.Setting>;
      }

      export namespace Comparison {
        export interface Current {
          always: number;

          never: number;

          notRun: number;

          sometimes: number;
        }

        export interface Prompt {
          current: Prompt.Current;

          promptId: string;

          settings: Array<Prompt.Setting>;
        }

        export namespace Prompt {
          export interface Current {
            always: number;

            never: number;

            notRun: number;

            sometimes: number;
          }

          export interface Setting {
            candidateId: string;

            cutByTestCount: number;

            level: 'OK' | 'LOW' | 'BAD' | null;

            notRunCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CurrentModel {
        label: string;

        model: string;
      }

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      export interface LevelRule {
        shortByAtLeast: number;

        shortByAtMostShare: number;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM';

        question: string;

        relatedPartIds: Array<string>;

        requests: Array<OpenQuestion.Request>;

        partId?: string;

        syntheticSetId?: string;
      }

      export namespace OpenQuestion {
        export interface Answer {
          answer: string;

          change: string;

          id?: string;

          basis?: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN';

          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          export interface Rerun {
            estimate: Rerun.Estimate;
          }

          export namespace Rerun {
            export interface Estimate {
              minutes: number;

              requestCount: number;

              usdMicros: number;
            }
          }
        }

        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Part {
        id: string;

        basis: 'RECORDED' | 'SYNTHETIC';

        checks: Array<Part.Check>;

        indicative: boolean;

        label: string;

        promptIds: Array<string>;

        requestCount: number;

        settledCount: number;

        verdict: Part.Verdict;

        detail?: string;
      }

      export namespace Part {
        export interface Check {
          id: string;

          current: Check.Current;

          label: string;

          noisy: boolean;

          scores: Array<Check.Score>;

          tolerance: number;

          detail?: string;

          note?: string;
        }

        export namespace Check {
          export interface Current {
            always: number;

            never: number;

            notRun: number;

            sometimes: number;
          }

          export interface Score {
            candidateId: string | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            of: number | null;

            same: number | null;

            variant: 'UNCHANGED' | 'WITH_CHANGES';
          }
        }

        export interface Verdict {
          label: string;

          outcome:
            | 'SAFE'
            | 'SAFE_WITH_CHANGES'
            | 'NEEDS_CHANGES'
            | 'NOT_SAFE'
            | 'NOT_FINISHED'
            | 'TOO_FEW'
            | 'NOT_CHECKED'
            | 'NEEDS_DECISION';

          note?: string;
        }
      }

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      export interface Verdict {
        headline: string;

        indicative: boolean;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine?: string;
      }
    }

    /**
     * A run Roark makes: what was asked for, where it is and what it has spent.
     */
    export interface Run {
      /**
       * Whether `POST /v1/model-migration/{migrationId}/continue` carries the run on.
       */
      canContinue: boolean;

      /**
       * Whether `POST /v1/model-migration/{migrationId}/finish` writes a result from
       * what the run has done, with no more calls.
       */
      canFinish: boolean;

      /**
       * The settings every prompt is compared with, with the API family Roark chose for
       * each.
       */
      candidates: Array<Run.Candidate>;

      /**
       * Why a stopped run cannot be finished with what it has yet. Continue it instead.
       */
      cannotFinishReason: 'CONTROL_NOT_COMPLETE' | 'NO_SETTING_COMPLETE' | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of spentUsdMicros that is an estimate. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries.
       * RESULT_NOT_WRITTEN: every call was made and the result could not be written;
       * finish it. RUN_NOT_ENABLED: starting migrations was switched off for the project
       * while it ran. INTERNAL: a fault of Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * When it was confirmed that the recorded requests hold no caller details (ISO
       * 8601).
       */
      noCallerDetailsConfirmedAt: string | null;

      /**
       * Who confirmed it. Null when that person no longer exists.
       */
      noCallerDetailsConfirmedBy: Run.NoCallerDetailsConfirmedBy | null;

      /**
       * Calls planned per side over every stage. Empty until the plan is made.
       */
      plannedCalls: Array<Run.PlannedCall>;

      platformAnswers: Run.PlatformAnswers | null;

      /**
       * Per prompt, the model it is compared against, fixed when the run started.
       */
      prompts: Array<Run.Prompt>;

      replaySetId: string | null;

      /**
       * Set when continue and finish only write the result from the answers the run has:
       * no call, no charge, and the cap kept.
       */
      resultOnlyFrom:
        | 'STOPPED_AT_SPEND_CAP'
        | 'STOPPED_AT_TIME_LIMIT'
        | 'CANCELLED'
        | 'RESULT_NOT_WRITTEN'
        | null;

      /**
       * The same calls per model and settings. The model in use has entries of its own.
       * A setting with a second effort for router, guard, signal and filler prompts has
       * an entry for each effort, and two settings that send the same model and effort
       * share one. Roark's own scenario writer, simulated caller and grader are counted
       * in stages and in the run's spend, not here.
       */
      sides: Array<Run.Side>;

      /**
       * When the cap was last changed after the start (ISO 8601).
       */
      spendCapChangedAt: string | null;

      /**
       * The cap. The run stops at it with what it has. In millionths of a dollar.
       */
      spendCapUsdMicros: number | null;

      /**
       * What the run has cost you so far. In millionths of a dollar.
       */
      spentUsdMicros: number;

      /**
       * Where the run is. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures.
       */
      stageResults: Array<Run.StageResult>;

      /**
       * One entry per kind of call the run has made so far.
       */
      stages: Array<Run.Stage>;

      /**
       * The sides that send no more requests of a prompt, and why. Their other prompts
       * carry on.
       */
      stops: Array<Run.Stop>;
    }

    export namespace Run {
      export interface Candidate {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES' | null;

        apiFamilyNotConfirmed: boolean;

        model: string;

        notRunReason: 'NEEDS_OTHER_API' | null;

        reasoningEffort: string | null;

        serviceTier: string | null;

        verbosity: string | null;

        helperReasoningEffort?: string | null;
      }

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;
      }

      export namespace EstimateAtStart {
        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries.
       * RESULT_NOT_WRITTEN: every call was made and the result could not be written;
       * finish it. RUN_NOT_ENABLED: starting migrations was switched off for the project
       * while it ran. INTERNAL: a fault of Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';
      }

      /**
       * Who confirmed it. Null when that person no longer exists.
       */
      export interface NoCallerDetailsConfirmedBy {
        id: string;

        name: string | null;
      }

      export interface PlannedCall {
        callCount: number;

        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;
      }

      export interface PlatformAnswers {
        apiFamilyMayChange: 'YES' | 'NO' | 'NOT_KNOWN';

        handoverToSelf: 'CARRIES_ON' | 'REFUSED' | 'NOT_KNOWN';

        reasoningEffortPerPrompt: 'YES' | 'NO' | 'NOT_KNOWN';

        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | null;

        promptKey: string;
      }

      export interface Side {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES';

        /**
         * Calls started so far.
         */
        callCount: number;

        /**
         * Calls that have ended, answered or not.
         */
        endedCallCount: number;

        /**
         * The part of spentUsdMicros that is an estimate: calls whose cost could not be
         * known, charged at the most they could have cost. In millionths of a dollar.
         */
        estimatedSpentUsdMicros: number;

        /**
         * Calls that still had an error after their retries.
         */
        failedCallCount: number;

        model: string;

        reasoningEffort: string | null;

        /**
         * Calls the model refused as they were sent.
         */
        rejectedCallCount: number;

        /**
         * What these calls cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;
      }

      export interface StageResult {
        figures: Array<StageResult.Figure>;

        notRun: Array<StageResult.NotRun>;

        stage:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';
      }

      export namespace StageResult {
        export interface Figure {
          candidateIndex: number | null;

          key:
            | 'SETTINGS_ANSWERING'
            | 'SETTINGS_NOT_ANSWERING'
            | 'REQUESTS_SETTLED'
            | 'REQUESTS_NOT_SETTLED'
            | 'REQUESTS_SAME'
            | 'REQUESTS_DIFFERENT'
            | 'MEDIAN_TIME_TO_FIRST_TOKEN_MS'
            | 'TIMED_REQUEST_COUNT'
            | 'SCENARIOS'
            | 'CONVERSATIONS_FINISHED'
            | 'CONVERSATIONS_NOT_FINISHED'
            | 'CONVERSATIONS_GRADED'
            | 'CONVERSATIONS_FAILED'
            | 'CONVERSATIONS_NOT_GRADED'
            | 'SCENARIOS_WRITTEN'
            | 'SCENARIOS_DROPPED_UNUSABLE'
            | 'SCENARIOS_DROPPED_DRY_RUN'
            | 'PROMPTS_WITHOUT_SCENARIOS'
            | 'CHANGES_TRIED'
            | 'CHANGES_KEPT'
            | 'CHANGES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;
        }
      }

      export interface Stage {
        /**
         * Calls started so far.
         */
        callCount: number;

        /**
         * Calls that have ended, answered or not.
         */
        endedCallCount: number;

        /**
         * The part of spentUsdMicros that is an estimate: calls whose cost could not be
         * known, charged at the most they could have cost. In millionths of a dollar.
         */
        estimatedSpentUsdMicros: number;

        /**
         * Calls that still had an error after their retries.
         */
        failedCallCount: number;

        /**
         * What these calls cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stage:
          | 'ACCESS_CHECK'
          | 'CONTROL'
          | 'SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGE'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'CHANGE_PROPOSAL'
          | 'CHANGE_GATE';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal. Never its message.
         */
        errorClass: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }
    }
  }
}

export interface ModelMigrationEstimateResponse {
  /**
   * What a model migration would cost with these choices, and what stops its start.
   * Worked out from the check of the set: no model is called.
   */
  data: ModelMigrationEstimateResponse.Data;
}

export namespace ModelMigrationEstimateResponse {
  /**
   * What a model migration would cost with these choices, and what stops its start.
   * Worked out from the check of the set: no model is called.
   */
  export interface Data {
    /**
     * Roark's charge on top of model cost, in hundredths of a percent.
     */
    chargeBps: number | null;

    /**
     * Roark's charge, high. In millionths of a dollar.
     */
    chargeHighUsdMicros: number | null;

    /**
     * Roark's charge, low. In millionths of a dollar.
     */
    chargeLowUsdMicros: number | null;

    /**
     * False while Roark's charge is not set: a start is refused.
     */
    chargeSet: boolean;

    /**
     * The organization's spendable credit. Null for a key without `billing:read`. In
     * millionths of a dollar.
     */
    creditBalanceUsdMicros: number | null;

    /**
     * Model cost of the whole run, high. In millionths of a dollar.
     */
    modelCostHighUsdMicros: number;

    /**
     * Model cost of the whole run, low. In millionths of a dollar.
     */
    modelCostLowUsdMicros: number;

    /**
     * The model in use, which every compared request is sent to as well.
     */
    modelInUse: Data.ModelInUse;

    /**
     * Why a run on this set plays no simulated conversations, as far as the set alone
     * tells. `HELPER_PROMPT`: a guard, signal, filler or other helper prompt takes
     * part. `SEVERAL_ROUTERS`: more than one router prompt takes part.
     * `ROUTER_ANSWERS_NOT_GIVEN`: some requests of the router do not say which agent
     * each answer leads to. `PROMPT_NOT_COMPARED`: a prompt is left out of the run.
     * `AGENTS_NOT_HANDED_OVER`: several agent prompts, no router, and no tool to hand
     * the conversation between them. Null when it may simulate, and for a project
     * whose runs do not simulate.
     */
    notSimulatedReason:
      | 'HELPER_PROMPT'
      | 'SEVERAL_ROUTERS'
      | 'ROUTER_ANSWERS_NOT_GIVEN'
      | 'PROMPT_NOT_COMPARED'
      | 'AGENTS_NOT_HANDED_OVER'
      | null;

    passes: Data.Passes;

    /**
     * What stops a start with these choices. Empty: it can start.
     */
    problems: Array<
      | 'REPLAY_SET_NEEDS_NEW_CHECK'
      | 'TOO_MANY_SETTINGS'
      | 'TOO_MANY_PROMPTS'
      | 'CURRENT_MODEL_NOT_OFFERED'
      | 'CURRENT_MODEL_NOT_IN_SET'
      | 'SETTING_NOT_OFFERED'
      | 'NO_SETTING_CAN_RUN'
      | 'MODEL_NOT_PRICED'
    >;

    /**
     * Prompts compared with the model they were recorded on, not the one named in use.
     */
    promptsOnOtherModel: Array<Data.PromptsOnOtherModel>;

    recordedModels: Array<Data.RecordedModel>;

    /**
     * Each candidate, in the order given.
     */
    settings: Array<Data.Setting>;

    /**
     * The run's simulated conversations, counted in `stages` and the totals: scenarios
     * written from the recorded conversations of each compared prompt, each one kept
     * after its dry run played three times on the model in use and on every setting,
     * and graded. Priced as a typical run makes them. Their budget is twice the
     * typical cost, fixed at the start, with grading's share kept for grading: once it
     * is spent, or what the cap leaves, they stop, the conversations played are still
     * graded, and the result reads each part with enough graded conversations. Null
     * for a project whose runs do not simulate, or when nothing of the set can be
     * simulated or priced.
     */
    simulation: Data.Simulation | null;

    /**
     * The cost per kind of call.
     */
    stages: Array<Data.Stage>;

    totalCallCount: number;

    /**
     * What you pay for the run, high: the most it can be charged, and the cap to start
     * with. In millionths of a dollar.
     */
    totalHighUsdMicros: number | null;

    /**
     * What you pay for the run, low. In millionths of a dollar.
     */
    totalLowUsdMicros: number | null;

    /**
     * Requests recorded under a name Roark does not know, run on the model named in
     * use.
     */
    unknownRecordedNames: Array<Data.UnknownRecordedName>;

    /**
     * Requests recorded on a model Roark has no price for. A start is refused.
     */
    unpricedRecordedModels: Array<Data.UnpricedRecordedModel>;
  }

  export namespace Data {
    /**
     * The model in use, which every compared request is sent to as well.
     */
    export interface ModelInUse {
      callCount: number;

      /**
       * What you pay, high: the most it can be charged. Null while Roark's charge is not
       * set. In millionths of a dollar.
       */
      highUsdMicros: number | null;

      /**
       * What you pay, low. Null while Roark's charge is not set. In millionths of a
       * dollar.
       */
      lowUsdMicros: number | null;

      /**
       * Model cost at the providers' prices, high. In millionths of a dollar.
       */
      modelCostHighUsdMicros: number;

      /**
       * Model cost at the providers' prices, low. In millionths of a dollar.
       */
      modelCostLowUsdMicros: number;

      notRun: Array<ModelInUse.NotRun>;

      requestCount: number;
    }

    export namespace ModelInUse {
      export interface NotRun {
        reason:
          | 'UNSUPPORTED_ITEM'
          | 'UNSUPPORTED_CONTENT'
          | 'UNSUPPORTED_TOOL'
          | 'NEEDS_OTHER_API'
          | 'INPUT_NOT_COUNTED'
          | 'TIER_NOT_PRICED'
          | 'TOO_LONG_TO_PRICE';

        requestCount: number;
      }
    }

    export interface Passes {
      /**
       * Times each request is sent to the model in use.
       */
      controlRunCount: number;

      /**
       * Times each request is sent to each setting.
       */
      settingRunCount: number;

      /**
       * Requests per prompt timed for speed, at most.
       */
      speedRequestCount: number;
    }

    export interface PromptsOnOtherModel {
      baselineModel: string;

      /**
       * Set when Roark cannot run that model: the prompt is left out of the run.
       */
      problem: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | null;

      promptKey: string;

      requestCount: number;
    }

    export interface RecordedModel {
      model: string;

      requestCount: number;
    }

    export interface Setting {
      /**
       * The family most of its requests run on. Null when it has a problem.
       */
      apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES' | null;

      /**
       * Its requests run on both families.
       */
      apiFamilyMixed: boolean;

      /**
       * Run on the Responses API although you did not know whether requests may move to
       * it. The result asks you.
       */
      apiFamilyNotConfirmed: boolean;

      callCount: number;

      /**
       * The effort for router, guard, signal and filler prompts. Null: the same as
       * `reasoningEffort`.
       */
      helperReasoningEffort: string | null;

      /**
       * What you pay, high: the most it can be charged. Null while Roark's charge is not
       * set. In millionths of a dollar.
       */
      highUsdMicros: number | null;

      /**
       * What you pay, low. Null while Roark's charge is not set. In millionths of a
       * dollar.
       */
      lowUsdMicros: number | null;

      model: string;

      /**
       * Model cost at the providers' prices, high. In millionths of a dollar.
       */
      modelCostHighUsdMicros: number;

      /**
       * Model cost at the providers' prices, low. In millionths of a dollar.
       */
      modelCostLowUsdMicros: number;

      notRun: Array<Setting.NotRun>;

      /**
       * Set for a setting that cannot be run. It costs nothing.
       */
      problem: 'NEEDS_OTHER_API' | 'NO_PRICE' | 'NO_ACCESS' | 'NOT_OFFERED' | null;

      reasoningEffort: string | null;

      requestCount: number;
    }

    export namespace Setting {
      export interface NotRun {
        reason:
          | 'UNSUPPORTED_ITEM'
          | 'UNSUPPORTED_CONTENT'
          | 'UNSUPPORTED_TOOL'
          | 'NEEDS_OTHER_API'
          | 'INPUT_NOT_COUNTED'
          | 'TIER_NOT_PRICED'
          | 'TOO_LONG_TO_PRICE';

        requestCount: number;
      }
    }

    /**
     * The run's simulated conversations, counted in `stages` and the totals: scenarios
     * written from the recorded conversations of each compared prompt, each one kept
     * after its dry run played three times on the model in use and on every setting,
     * and graded. Priced as a typical run makes them. Their budget is twice the
     * typical cost, fixed at the start, with grading's share kept for grading: once it
     * is spent, or what the cap leaves, they stop, the conversations played are still
     * graded, and the result reads each part with enough graded conversations. Null
     * for a project whose runs do not simulate, or when nothing of the set can be
     * simulated or priced.
     */
    export interface Simulation {
      /**
       * The most you pay for them. In millionths of a dollar.
       */
      budgetUsdMicros: number | null;

      /**
       * Calls a typical run makes for them.
       */
      callCount: number;

      /**
       * Conversations a typical run plays, over every side: the scenarios it keeps after
       * their dry runs, three times each, not counting the dry runs.
       */
      conversationCount: number;

      /**
       * Model cost of their budget. In millionths of a dollar.
       */
      modelCostBudgetUsdMicros: number;

      /**
       * Model cost of a typical run of them. In millionths of a dollar.
       */
      modelCostTypicalUsdMicros: number;

      /**
       * Scenarios asked for, ten per compared agent prompt. A router writes none.
       */
      scenarioCount: number;

      /**
       * What you pay for a typical run of them. In millionths of a dollar.
       */
      typicalUsdMicros: number | null;
    }

    export interface Stage {
      callCount: number;

      /**
       * True for a stage of the simulated conversations: the count is what a typical run
       * makes, the low its typical cost and the high twice that. Those stages share one
       * budget, their highs summed (`simulation.budgetUsdMicros`).
       */
      callCountIsTypical: boolean;

      callCountIsUpperBound: boolean;

      highUsdMicros: number | null;

      /**
       * False for a stage this version does not run.
       */
      included: boolean;

      lowUsdMicros: number | null;

      modelCostHighUsdMicros: number | null;

      modelCostLowUsdMicros: number | null;

      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL'
        | 'SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGE'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'CHANGE_PROPOSAL'
        | 'CHANGE_GATE';
    }

    export interface UnknownRecordedName {
      promptKey: string;

      recordedName: string;

      requestCount: number;
    }

    export interface UnpricedRecordedModel {
      promptKey: string;

      recordedName: string;

      requestCount: number;
    }
  }
}

export interface ModelMigrationFinishResponse {
  /**
   * One model migration with its run and its result
   */
  data: ModelMigrationFinishResponse.Data;
}

export namespace ModelMigrationFinishResponse {
  /**
   * One model migration with its run and its result
   */
  export interface Data {
    id: string;

    /**
     * The settings compared with the model in use.
     */
    comparedSettings: Array<Data.ComparedSetting>;

    conversationCount: number;

    /**
     * When it was started or imported (ISO 8601).
     */
    createdAt: string;

    /**
     * The provider's name for the model in use.
     */
    currentModel: string;

    currentModelLabel: string;

    /**
     * What the result rests on. RECORDED_REQUESTS_ONLY: replayed recorded requests,
     * and no model is recommended. Null while there is no result, and for an imported
     * one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. Null while there is no result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model the result points to. Null when it names none, and while there is no
     * result.
     */
    recommendedModelLabel: string | null;

    requestCount: number;

    /**
     * The result of a model migration
     */
    result: Data.Result | null;

    /**
     * A run Roark makes: what was asked for, where it is and what it has spent.
     */
    run: Data.Run | null;

    /**
     * ROARK: a run Roark made. IMPORTED: a result Roark brought in from a run made
     * elsewhere.
     */
    source: 'IMPORTED' | 'ROARK';

    /**
     * PENDING and RUNNING: under way, ask again. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it.
     * CANCELLED: stopped by a person. COMPLETED: it has a result. FAILED: see
     * `run.failure`.
     */
    status:
      | 'PENDING'
      | 'RUNNING'
      | 'COMPLETED'
      | 'STOPPED_AT_SPEND_CAP'
      | 'STOPPED_AT_TIME_LIMIT'
      | 'CANCELLED'
      | 'FAILED';

    /**
     * When it last changed (ISO 8601).
     */
    updatedAt: string;

    /**
     * Null while there is no result.
     */
    verdict: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE' | null;

    /**
     * RESULT: the verdict is the result's own. ANSWERS: it follows the answers given
     * to the result's questions. WAITING_ON_RERUN: an answer needs a new run, so it is
     * not known yet.
     */
    verdictBasis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';
  }

  export namespace Data {
    export interface ComparedSetting {
      /**
       * The effort for router, guard, signal and filler prompts. Null: the same as
       * `reasoningEffort`.
       */
      helperReasoningEffort: string | null;

      model: string;

      reasoningEffort: string | null;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      currentModel: Result.CurrentModel;

      /**
       * Null for an imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface Candidate {
        id: string;

        changeCount: number | null;

        label: string;

        model: string;

        outcome:
          | 'SAFE'
          | 'SAFE_WITH_CHANGES'
          | 'NEEDS_CHANGES'
          | 'NEEDS_DECISION'
          | 'NOT_SAFE'
          | 'TOO_SLOW'
          | 'COULD_NOT_BE_CALLED'
          | 'NOT_FINISHED';

        outcomeLabel: string;

        platformChanges: Array<Candidate.PlatformChange>;

        role: 'RECOMMENDED' | 'RUNNER_UP' | 'OTHER';

        settingsByPrompt: Array<Candidate.SettingsByPrompt>;

        reason?: string;

        reasonSummary?: string;

        settings?: string;
      }

      export namespace Candidate {
        export interface PlatformChange {
          detail: string;

          title: string;

          summary?: string;
        }

        export interface SettingsByPrompt {
          label: string;

          promptIds: Array<string>;

          settings: string;

          measuredAsCandidateId?: string;
        }
      }

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      export interface Comparison {
        current: Comparison.Current;

        prompts: Array<Comparison.Prompt>;

        settings: Array<Comparison.Setting>;
      }

      export namespace Comparison {
        export interface Current {
          always: number;

          never: number;

          notRun: number;

          sometimes: number;
        }

        export interface Prompt {
          current: Prompt.Current;

          promptId: string;

          settings: Array<Prompt.Setting>;
        }

        export namespace Prompt {
          export interface Current {
            always: number;

            never: number;

            notRun: number;

            sometimes: number;
          }

          export interface Setting {
            candidateId: string;

            cutByTestCount: number;

            level: 'OK' | 'LOW' | 'BAD' | null;

            notRunCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CurrentModel {
        label: string;

        model: string;
      }

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      export interface LevelRule {
        shortByAtLeast: number;

        shortByAtMostShare: number;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM';

        question: string;

        relatedPartIds: Array<string>;

        requests: Array<OpenQuestion.Request>;

        partId?: string;

        syntheticSetId?: string;
      }

      export namespace OpenQuestion {
        export interface Answer {
          answer: string;

          change: string;

          id?: string;

          basis?: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN';

          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          export interface Rerun {
            estimate: Rerun.Estimate;
          }

          export namespace Rerun {
            export interface Estimate {
              minutes: number;

              requestCount: number;

              usdMicros: number;
            }
          }
        }

        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Part {
        id: string;

        basis: 'RECORDED' | 'SYNTHETIC';

        checks: Array<Part.Check>;

        indicative: boolean;

        label: string;

        promptIds: Array<string>;

        requestCount: number;

        settledCount: number;

        verdict: Part.Verdict;

        detail?: string;
      }

      export namespace Part {
        export interface Check {
          id: string;

          current: Check.Current;

          label: string;

          noisy: boolean;

          scores: Array<Check.Score>;

          tolerance: number;

          detail?: string;

          note?: string;
        }

        export namespace Check {
          export interface Current {
            always: number;

            never: number;

            notRun: number;

            sometimes: number;
          }

          export interface Score {
            candidateId: string | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            of: number | null;

            same: number | null;

            variant: 'UNCHANGED' | 'WITH_CHANGES';
          }
        }

        export interface Verdict {
          label: string;

          outcome:
            | 'SAFE'
            | 'SAFE_WITH_CHANGES'
            | 'NEEDS_CHANGES'
            | 'NOT_SAFE'
            | 'NOT_FINISHED'
            | 'TOO_FEW'
            | 'NOT_CHECKED'
            | 'NEEDS_DECISION';

          note?: string;
        }
      }

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      export interface Verdict {
        headline: string;

        indicative: boolean;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine?: string;
      }
    }

    /**
     * A run Roark makes: what was asked for, where it is and what it has spent.
     */
    export interface Run {
      /**
       * Whether `POST /v1/model-migration/{migrationId}/continue` carries the run on.
       */
      canContinue: boolean;

      /**
       * Whether `POST /v1/model-migration/{migrationId}/finish` writes a result from
       * what the run has done, with no more calls.
       */
      canFinish: boolean;

      /**
       * The settings every prompt is compared with, with the API family Roark chose for
       * each.
       */
      candidates: Array<Run.Candidate>;

      /**
       * Why a stopped run cannot be finished with what it has yet. Continue it instead.
       */
      cannotFinishReason: 'CONTROL_NOT_COMPLETE' | 'NO_SETTING_COMPLETE' | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of spentUsdMicros that is an estimate. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries.
       * RESULT_NOT_WRITTEN: every call was made and the result could not be written;
       * finish it. RUN_NOT_ENABLED: starting migrations was switched off for the project
       * while it ran. INTERNAL: a fault of Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * When it was confirmed that the recorded requests hold no caller details (ISO
       * 8601).
       */
      noCallerDetailsConfirmedAt: string | null;

      /**
       * Who confirmed it. Null when that person no longer exists.
       */
      noCallerDetailsConfirmedBy: Run.NoCallerDetailsConfirmedBy | null;

      /**
       * Calls planned per side over every stage. Empty until the plan is made.
       */
      plannedCalls: Array<Run.PlannedCall>;

      platformAnswers: Run.PlatformAnswers | null;

      /**
       * Per prompt, the model it is compared against, fixed when the run started.
       */
      prompts: Array<Run.Prompt>;

      replaySetId: string | null;

      /**
       * Set when continue and finish only write the result from the answers the run has:
       * no call, no charge, and the cap kept.
       */
      resultOnlyFrom:
        | 'STOPPED_AT_SPEND_CAP'
        | 'STOPPED_AT_TIME_LIMIT'
        | 'CANCELLED'
        | 'RESULT_NOT_WRITTEN'
        | null;

      /**
       * The same calls per model and settings. The model in use has entries of its own.
       * A setting with a second effort for router, guard, signal and filler prompts has
       * an entry for each effort, and two settings that send the same model and effort
       * share one. Roark's own scenario writer, simulated caller and grader are counted
       * in stages and in the run's spend, not here.
       */
      sides: Array<Run.Side>;

      /**
       * When the cap was last changed after the start (ISO 8601).
       */
      spendCapChangedAt: string | null;

      /**
       * The cap. The run stops at it with what it has. In millionths of a dollar.
       */
      spendCapUsdMicros: number | null;

      /**
       * What the run has cost you so far. In millionths of a dollar.
       */
      spentUsdMicros: number;

      /**
       * Where the run is. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures.
       */
      stageResults: Array<Run.StageResult>;

      /**
       * One entry per kind of call the run has made so far.
       */
      stages: Array<Run.Stage>;

      /**
       * The sides that send no more requests of a prompt, and why. Their other prompts
       * carry on.
       */
      stops: Array<Run.Stop>;
    }

    export namespace Run {
      export interface Candidate {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES' | null;

        apiFamilyNotConfirmed: boolean;

        model: string;

        notRunReason: 'NEEDS_OTHER_API' | null;

        reasoningEffort: string | null;

        serviceTier: string | null;

        verbosity: string | null;

        helperReasoningEffort?: string | null;
      }

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;
      }

      export namespace EstimateAtStart {
        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries.
       * RESULT_NOT_WRITTEN: every call was made and the result could not be written;
       * finish it. RUN_NOT_ENABLED: starting migrations was switched off for the project
       * while it ran. INTERNAL: a fault of Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';
      }

      /**
       * Who confirmed it. Null when that person no longer exists.
       */
      export interface NoCallerDetailsConfirmedBy {
        id: string;

        name: string | null;
      }

      export interface PlannedCall {
        callCount: number;

        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;
      }

      export interface PlatformAnswers {
        apiFamilyMayChange: 'YES' | 'NO' | 'NOT_KNOWN';

        handoverToSelf: 'CARRIES_ON' | 'REFUSED' | 'NOT_KNOWN';

        reasoningEffortPerPrompt: 'YES' | 'NO' | 'NOT_KNOWN';

        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | null;

        promptKey: string;
      }

      export interface Side {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES';

        /**
         * Calls started so far.
         */
        callCount: number;

        /**
         * Calls that have ended, answered or not.
         */
        endedCallCount: number;

        /**
         * The part of spentUsdMicros that is an estimate: calls whose cost could not be
         * known, charged at the most they could have cost. In millionths of a dollar.
         */
        estimatedSpentUsdMicros: number;

        /**
         * Calls that still had an error after their retries.
         */
        failedCallCount: number;

        model: string;

        reasoningEffort: string | null;

        /**
         * Calls the model refused as they were sent.
         */
        rejectedCallCount: number;

        /**
         * What these calls cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;
      }

      export interface StageResult {
        figures: Array<StageResult.Figure>;

        notRun: Array<StageResult.NotRun>;

        stage:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';
      }

      export namespace StageResult {
        export interface Figure {
          candidateIndex: number | null;

          key:
            | 'SETTINGS_ANSWERING'
            | 'SETTINGS_NOT_ANSWERING'
            | 'REQUESTS_SETTLED'
            | 'REQUESTS_NOT_SETTLED'
            | 'REQUESTS_SAME'
            | 'REQUESTS_DIFFERENT'
            | 'MEDIAN_TIME_TO_FIRST_TOKEN_MS'
            | 'TIMED_REQUEST_COUNT'
            | 'SCENARIOS'
            | 'CONVERSATIONS_FINISHED'
            | 'CONVERSATIONS_NOT_FINISHED'
            | 'CONVERSATIONS_GRADED'
            | 'CONVERSATIONS_FAILED'
            | 'CONVERSATIONS_NOT_GRADED'
            | 'SCENARIOS_WRITTEN'
            | 'SCENARIOS_DROPPED_UNUSABLE'
            | 'SCENARIOS_DROPPED_DRY_RUN'
            | 'PROMPTS_WITHOUT_SCENARIOS'
            | 'CHANGES_TRIED'
            | 'CHANGES_KEPT'
            | 'CHANGES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;
        }
      }

      export interface Stage {
        /**
         * Calls started so far.
         */
        callCount: number;

        /**
         * Calls that have ended, answered or not.
         */
        endedCallCount: number;

        /**
         * The part of spentUsdMicros that is an estimate: calls whose cost could not be
         * known, charged at the most they could have cost. In millionths of a dollar.
         */
        estimatedSpentUsdMicros: number;

        /**
         * Calls that still had an error after their retries.
         */
        failedCallCount: number;

        /**
         * What these calls cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stage:
          | 'ACCESS_CHECK'
          | 'CONTROL'
          | 'SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGE'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'CHANGE_PROPOSAL'
          | 'CHANGE_GATE';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal. Never its message.
         */
        errorClass: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }
    }
  }
}

export interface ModelMigrationGetByIDResponse {
  /**
   * One model migration with its run and its result
   */
  data: ModelMigrationGetByIDResponse.Data;
}

export namespace ModelMigrationGetByIDResponse {
  /**
   * One model migration with its run and its result
   */
  export interface Data {
    id: string;

    /**
     * The settings compared with the model in use.
     */
    comparedSettings: Array<Data.ComparedSetting>;

    conversationCount: number;

    /**
     * When it was started or imported (ISO 8601).
     */
    createdAt: string;

    /**
     * The provider's name for the model in use.
     */
    currentModel: string;

    currentModelLabel: string;

    /**
     * What the result rests on. RECORDED_REQUESTS_ONLY: replayed recorded requests,
     * and no model is recommended. Null while there is no result, and for an imported
     * one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. Null while there is no result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model the result points to. Null when it names none, and while there is no
     * result.
     */
    recommendedModelLabel: string | null;

    requestCount: number;

    /**
     * The result of a model migration
     */
    result: Data.Result | null;

    /**
     * A run Roark makes: what was asked for, where it is and what it has spent.
     */
    run: Data.Run | null;

    /**
     * ROARK: a run Roark made. IMPORTED: a result Roark brought in from a run made
     * elsewhere.
     */
    source: 'IMPORTED' | 'ROARK';

    /**
     * PENDING and RUNNING: under way, ask again. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it.
     * CANCELLED: stopped by a person. COMPLETED: it has a result. FAILED: see
     * `run.failure`.
     */
    status:
      | 'PENDING'
      | 'RUNNING'
      | 'COMPLETED'
      | 'STOPPED_AT_SPEND_CAP'
      | 'STOPPED_AT_TIME_LIMIT'
      | 'CANCELLED'
      | 'FAILED';

    /**
     * When it last changed (ISO 8601).
     */
    updatedAt: string;

    /**
     * Null while there is no result.
     */
    verdict: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE' | null;

    /**
     * RESULT: the verdict is the result's own. ANSWERS: it follows the answers given
     * to the result's questions. WAITING_ON_RERUN: an answer needs a new run, so it is
     * not known yet.
     */
    verdictBasis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';
  }

  export namespace Data {
    export interface ComparedSetting {
      /**
       * The effort for router, guard, signal and filler prompts. Null: the same as
       * `reasoningEffort`.
       */
      helperReasoningEffort: string | null;

      model: string;

      reasoningEffort: string | null;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      currentModel: Result.CurrentModel;

      /**
       * Null for an imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface Candidate {
        id: string;

        changeCount: number | null;

        label: string;

        model: string;

        outcome:
          | 'SAFE'
          | 'SAFE_WITH_CHANGES'
          | 'NEEDS_CHANGES'
          | 'NEEDS_DECISION'
          | 'NOT_SAFE'
          | 'TOO_SLOW'
          | 'COULD_NOT_BE_CALLED'
          | 'NOT_FINISHED';

        outcomeLabel: string;

        platformChanges: Array<Candidate.PlatformChange>;

        role: 'RECOMMENDED' | 'RUNNER_UP' | 'OTHER';

        settingsByPrompt: Array<Candidate.SettingsByPrompt>;

        reason?: string;

        reasonSummary?: string;

        settings?: string;
      }

      export namespace Candidate {
        export interface PlatformChange {
          detail: string;

          title: string;

          summary?: string;
        }

        export interface SettingsByPrompt {
          label: string;

          promptIds: Array<string>;

          settings: string;

          measuredAsCandidateId?: string;
        }
      }

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      export interface Comparison {
        current: Comparison.Current;

        prompts: Array<Comparison.Prompt>;

        settings: Array<Comparison.Setting>;
      }

      export namespace Comparison {
        export interface Current {
          always: number;

          never: number;

          notRun: number;

          sometimes: number;
        }

        export interface Prompt {
          current: Prompt.Current;

          promptId: string;

          settings: Array<Prompt.Setting>;
        }

        export namespace Prompt {
          export interface Current {
            always: number;

            never: number;

            notRun: number;

            sometimes: number;
          }

          export interface Setting {
            candidateId: string;

            cutByTestCount: number;

            level: 'OK' | 'LOW' | 'BAD' | null;

            notRunCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CurrentModel {
        label: string;

        model: string;
      }

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      export interface LevelRule {
        shortByAtLeast: number;

        shortByAtMostShare: number;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM';

        question: string;

        relatedPartIds: Array<string>;

        requests: Array<OpenQuestion.Request>;

        partId?: string;

        syntheticSetId?: string;
      }

      export namespace OpenQuestion {
        export interface Answer {
          answer: string;

          change: string;

          id?: string;

          basis?: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN';

          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          export interface Rerun {
            estimate: Rerun.Estimate;
          }

          export namespace Rerun {
            export interface Estimate {
              minutes: number;

              requestCount: number;

              usdMicros: number;
            }
          }
        }

        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Part {
        id: string;

        basis: 'RECORDED' | 'SYNTHETIC';

        checks: Array<Part.Check>;

        indicative: boolean;

        label: string;

        promptIds: Array<string>;

        requestCount: number;

        settledCount: number;

        verdict: Part.Verdict;

        detail?: string;
      }

      export namespace Part {
        export interface Check {
          id: string;

          current: Check.Current;

          label: string;

          noisy: boolean;

          scores: Array<Check.Score>;

          tolerance: number;

          detail?: string;

          note?: string;
        }

        export namespace Check {
          export interface Current {
            always: number;

            never: number;

            notRun: number;

            sometimes: number;
          }

          export interface Score {
            candidateId: string | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            of: number | null;

            same: number | null;

            variant: 'UNCHANGED' | 'WITH_CHANGES';
          }
        }

        export interface Verdict {
          label: string;

          outcome:
            | 'SAFE'
            | 'SAFE_WITH_CHANGES'
            | 'NEEDS_CHANGES'
            | 'NOT_SAFE'
            | 'NOT_FINISHED'
            | 'TOO_FEW'
            | 'NOT_CHECKED'
            | 'NEEDS_DECISION';

          note?: string;
        }
      }

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      export interface Verdict {
        headline: string;

        indicative: boolean;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine?: string;
      }
    }

    /**
     * A run Roark makes: what was asked for, where it is and what it has spent.
     */
    export interface Run {
      /**
       * Whether `POST /v1/model-migration/{migrationId}/continue` carries the run on.
       */
      canContinue: boolean;

      /**
       * Whether `POST /v1/model-migration/{migrationId}/finish` writes a result from
       * what the run has done, with no more calls.
       */
      canFinish: boolean;

      /**
       * The settings every prompt is compared with, with the API family Roark chose for
       * each.
       */
      candidates: Array<Run.Candidate>;

      /**
       * Why a stopped run cannot be finished with what it has yet. Continue it instead.
       */
      cannotFinishReason: 'CONTROL_NOT_COMPLETE' | 'NO_SETTING_COMPLETE' | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of spentUsdMicros that is an estimate. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries.
       * RESULT_NOT_WRITTEN: every call was made and the result could not be written;
       * finish it. RUN_NOT_ENABLED: starting migrations was switched off for the project
       * while it ran. INTERNAL: a fault of Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * When it was confirmed that the recorded requests hold no caller details (ISO
       * 8601).
       */
      noCallerDetailsConfirmedAt: string | null;

      /**
       * Who confirmed it. Null when that person no longer exists.
       */
      noCallerDetailsConfirmedBy: Run.NoCallerDetailsConfirmedBy | null;

      /**
       * Calls planned per side over every stage. Empty until the plan is made.
       */
      plannedCalls: Array<Run.PlannedCall>;

      platformAnswers: Run.PlatformAnswers | null;

      /**
       * Per prompt, the model it is compared against, fixed when the run started.
       */
      prompts: Array<Run.Prompt>;

      replaySetId: string | null;

      /**
       * Set when continue and finish only write the result from the answers the run has:
       * no call, no charge, and the cap kept.
       */
      resultOnlyFrom:
        | 'STOPPED_AT_SPEND_CAP'
        | 'STOPPED_AT_TIME_LIMIT'
        | 'CANCELLED'
        | 'RESULT_NOT_WRITTEN'
        | null;

      /**
       * The same calls per model and settings. The model in use has entries of its own.
       * A setting with a second effort for router, guard, signal and filler prompts has
       * an entry for each effort, and two settings that send the same model and effort
       * share one. Roark's own scenario writer, simulated caller and grader are counted
       * in stages and in the run's spend, not here.
       */
      sides: Array<Run.Side>;

      /**
       * When the cap was last changed after the start (ISO 8601).
       */
      spendCapChangedAt: string | null;

      /**
       * The cap. The run stops at it with what it has. In millionths of a dollar.
       */
      spendCapUsdMicros: number | null;

      /**
       * What the run has cost you so far. In millionths of a dollar.
       */
      spentUsdMicros: number;

      /**
       * Where the run is. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures.
       */
      stageResults: Array<Run.StageResult>;

      /**
       * One entry per kind of call the run has made so far.
       */
      stages: Array<Run.Stage>;

      /**
       * The sides that send no more requests of a prompt, and why. Their other prompts
       * carry on.
       */
      stops: Array<Run.Stop>;
    }

    export namespace Run {
      export interface Candidate {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES' | null;

        apiFamilyNotConfirmed: boolean;

        model: string;

        notRunReason: 'NEEDS_OTHER_API' | null;

        reasoningEffort: string | null;

        serviceTier: string | null;

        verbosity: string | null;

        helperReasoningEffort?: string | null;
      }

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;
      }

      export namespace EstimateAtStart {
        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries.
       * RESULT_NOT_WRITTEN: every call was made and the result could not be written;
       * finish it. RUN_NOT_ENABLED: starting migrations was switched off for the project
       * while it ran. INTERNAL: a fault of Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';
      }

      /**
       * Who confirmed it. Null when that person no longer exists.
       */
      export interface NoCallerDetailsConfirmedBy {
        id: string;

        name: string | null;
      }

      export interface PlannedCall {
        callCount: number;

        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;
      }

      export interface PlatformAnswers {
        apiFamilyMayChange: 'YES' | 'NO' | 'NOT_KNOWN';

        handoverToSelf: 'CARRIES_ON' | 'REFUSED' | 'NOT_KNOWN';

        reasoningEffortPerPrompt: 'YES' | 'NO' | 'NOT_KNOWN';

        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | null;

        promptKey: string;
      }

      export interface Side {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES';

        /**
         * Calls started so far.
         */
        callCount: number;

        /**
         * Calls that have ended, answered or not.
         */
        endedCallCount: number;

        /**
         * The part of spentUsdMicros that is an estimate: calls whose cost could not be
         * known, charged at the most they could have cost. In millionths of a dollar.
         */
        estimatedSpentUsdMicros: number;

        /**
         * Calls that still had an error after their retries.
         */
        failedCallCount: number;

        model: string;

        reasoningEffort: string | null;

        /**
         * Calls the model refused as they were sent.
         */
        rejectedCallCount: number;

        /**
         * What these calls cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;
      }

      export interface StageResult {
        figures: Array<StageResult.Figure>;

        notRun: Array<StageResult.NotRun>;

        stage:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';
      }

      export namespace StageResult {
        export interface Figure {
          candidateIndex: number | null;

          key:
            | 'SETTINGS_ANSWERING'
            | 'SETTINGS_NOT_ANSWERING'
            | 'REQUESTS_SETTLED'
            | 'REQUESTS_NOT_SETTLED'
            | 'REQUESTS_SAME'
            | 'REQUESTS_DIFFERENT'
            | 'MEDIAN_TIME_TO_FIRST_TOKEN_MS'
            | 'TIMED_REQUEST_COUNT'
            | 'SCENARIOS'
            | 'CONVERSATIONS_FINISHED'
            | 'CONVERSATIONS_NOT_FINISHED'
            | 'CONVERSATIONS_GRADED'
            | 'CONVERSATIONS_FAILED'
            | 'CONVERSATIONS_NOT_GRADED'
            | 'SCENARIOS_WRITTEN'
            | 'SCENARIOS_DROPPED_UNUSABLE'
            | 'SCENARIOS_DROPPED_DRY_RUN'
            | 'PROMPTS_WITHOUT_SCENARIOS'
            | 'CHANGES_TRIED'
            | 'CHANGES_KEPT'
            | 'CHANGES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;
        }
      }

      export interface Stage {
        /**
         * Calls started so far.
         */
        callCount: number;

        /**
         * Calls that have ended, answered or not.
         */
        endedCallCount: number;

        /**
         * The part of spentUsdMicros that is an estimate: calls whose cost could not be
         * known, charged at the most they could have cost. In millionths of a dollar.
         */
        estimatedSpentUsdMicros: number;

        /**
         * Calls that still had an error after their retries.
         */
        failedCallCount: number;

        /**
         * What these calls cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stage:
          | 'ACCESS_CHECK'
          | 'CONTROL'
          | 'SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGE'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'CHANGE_PROPOSAL'
          | 'CHANGE_GATE';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal. Never its message.
         */
        errorClass: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }
    }
  }
}

export interface ModelMigrationListModelsResponse {
  /**
   * The models a migration can be started with. `canBeCurrent`: can be named as the
   * model in use. `canBeTested`: can be a candidate. A model with either false is
   * listed with its `blockedReason`. A reasoning effort with `needsResponsesApi` can
   * only be asked for on the Responses API.
   */
  data: ModelMigrationListModelsResponse.Data;
}

export namespace ModelMigrationListModelsResponse {
  /**
   * The models a migration can be started with. `canBeCurrent`: can be named as the
   * model in use. `canBeTested`: can be a candidate. A model with either false is
   * listed with its `blockedReason`. A reasoning effort with `needsResponsesApi` can
   * only be asked for on the Responses API.
   */
  export interface Data {
    maxSettingCount: number;

    models: Array<Data.Model>;
  }

  export namespace Data {
    export interface Model {
      apiFamilies: Array<'CHAT_COMPLETIONS' | 'RESPONSES'>;

      blockedReason: 'NO_PRICE' | 'NO_ACCESS' | null;

      canBeCurrent: boolean;

      canBeTested: boolean;

      chatCompletionsTools: 'ANY' | 'ONLY_WITHOUT_REASONING' | 'NONE';

      defaultReasoningEffort: string | null;

      deprecated: boolean;

      model: string;

      name: string;

      reasoningEfforts: Array<Model.ReasoningEffort>;
    }

    export namespace Model {
      export interface ReasoningEffort {
        needsResponsesApi: boolean;

        reasoningEffort: string;
      }
    }
  }
}

export interface ModelMigrationUpdateSpendCapResponse {
  /**
   * One model migration with its run and its result
   */
  data: ModelMigrationUpdateSpendCapResponse.Data;
}

export namespace ModelMigrationUpdateSpendCapResponse {
  /**
   * One model migration with its run and its result
   */
  export interface Data {
    id: string;

    /**
     * The settings compared with the model in use.
     */
    comparedSettings: Array<Data.ComparedSetting>;

    conversationCount: number;

    /**
     * When it was started or imported (ISO 8601).
     */
    createdAt: string;

    /**
     * The provider's name for the model in use.
     */
    currentModel: string;

    currentModelLabel: string;

    /**
     * What the result rests on. RECORDED_REQUESTS_ONLY: replayed recorded requests,
     * and no model is recommended. Null while there is no result, and for an imported
     * one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. Null while there is no result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model the result points to. Null when it names none, and while there is no
     * result.
     */
    recommendedModelLabel: string | null;

    requestCount: number;

    /**
     * The result of a model migration
     */
    result: Data.Result | null;

    /**
     * A run Roark makes: what was asked for, where it is and what it has spent.
     */
    run: Data.Run | null;

    /**
     * ROARK: a run Roark made. IMPORTED: a result Roark brought in from a run made
     * elsewhere.
     */
    source: 'IMPORTED' | 'ROARK';

    /**
     * PENDING and RUNNING: under way, ask again. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it.
     * CANCELLED: stopped by a person. COMPLETED: it has a result. FAILED: see
     * `run.failure`.
     */
    status:
      | 'PENDING'
      | 'RUNNING'
      | 'COMPLETED'
      | 'STOPPED_AT_SPEND_CAP'
      | 'STOPPED_AT_TIME_LIMIT'
      | 'CANCELLED'
      | 'FAILED';

    /**
     * When it last changed (ISO 8601).
     */
    updatedAt: string;

    /**
     * Null while there is no result.
     */
    verdict: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE' | null;

    /**
     * RESULT: the verdict is the result's own. ANSWERS: it follows the answers given
     * to the result's questions. WAITING_ON_RERUN: an answer needs a new run, so it is
     * not known yet.
     */
    verdictBasis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';
  }

  export namespace Data {
    export interface ComparedSetting {
      /**
       * The effort for router, guard, signal and filler prompts. Null: the same as
       * `reasoningEffort`.
       */
      helperReasoningEffort: string | null;

      model: string;

      reasoningEffort: string | null;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      currentModel: Result.CurrentModel;

      /**
       * Null for an imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface Candidate {
        id: string;

        changeCount: number | null;

        label: string;

        model: string;

        outcome:
          | 'SAFE'
          | 'SAFE_WITH_CHANGES'
          | 'NEEDS_CHANGES'
          | 'NEEDS_DECISION'
          | 'NOT_SAFE'
          | 'TOO_SLOW'
          | 'COULD_NOT_BE_CALLED'
          | 'NOT_FINISHED';

        outcomeLabel: string;

        platformChanges: Array<Candidate.PlatformChange>;

        role: 'RECOMMENDED' | 'RUNNER_UP' | 'OTHER';

        settingsByPrompt: Array<Candidate.SettingsByPrompt>;

        reason?: string;

        reasonSummary?: string;

        settings?: string;
      }

      export namespace Candidate {
        export interface PlatformChange {
          detail: string;

          title: string;

          summary?: string;
        }

        export interface SettingsByPrompt {
          label: string;

          promptIds: Array<string>;

          settings: string;

          measuredAsCandidateId?: string;
        }
      }

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      export interface Comparison {
        current: Comparison.Current;

        prompts: Array<Comparison.Prompt>;

        settings: Array<Comparison.Setting>;
      }

      export namespace Comparison {
        export interface Current {
          always: number;

          never: number;

          notRun: number;

          sometimes: number;
        }

        export interface Prompt {
          current: Prompt.Current;

          promptId: string;

          settings: Array<Prompt.Setting>;
        }

        export namespace Prompt {
          export interface Current {
            always: number;

            never: number;

            notRun: number;

            sometimes: number;
          }

          export interface Setting {
            candidateId: string;

            cutByTestCount: number;

            level: 'OK' | 'LOW' | 'BAD' | null;

            notRunCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CurrentModel {
        label: string;

        model: string;
      }

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      export interface LevelRule {
        shortByAtLeast: number;

        shortByAtMostShare: number;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM';

        question: string;

        relatedPartIds: Array<string>;

        requests: Array<OpenQuestion.Request>;

        partId?: string;

        syntheticSetId?: string;
      }

      export namespace OpenQuestion {
        export interface Answer {
          answer: string;

          change: string;

          id?: string;

          basis?: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN';

          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          export interface Rerun {
            estimate: Rerun.Estimate;
          }

          export namespace Rerun {
            export interface Estimate {
              minutes: number;

              requestCount: number;

              usdMicros: number;
            }
          }
        }

        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Part {
        id: string;

        basis: 'RECORDED' | 'SYNTHETIC';

        checks: Array<Part.Check>;

        indicative: boolean;

        label: string;

        promptIds: Array<string>;

        requestCount: number;

        settledCount: number;

        verdict: Part.Verdict;

        detail?: string;
      }

      export namespace Part {
        export interface Check {
          id: string;

          current: Check.Current;

          label: string;

          noisy: boolean;

          scores: Array<Check.Score>;

          tolerance: number;

          detail?: string;

          note?: string;
        }

        export namespace Check {
          export interface Current {
            always: number;

            never: number;

            notRun: number;

            sometimes: number;
          }

          export interface Score {
            candidateId: string | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            of: number | null;

            same: number | null;

            variant: 'UNCHANGED' | 'WITH_CHANGES';
          }
        }

        export interface Verdict {
          label: string;

          outcome:
            | 'SAFE'
            | 'SAFE_WITH_CHANGES'
            | 'NEEDS_CHANGES'
            | 'NOT_SAFE'
            | 'NOT_FINISHED'
            | 'TOO_FEW'
            | 'NOT_CHECKED'
            | 'NEEDS_DECISION';

          note?: string;
        }
      }

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      export interface Verdict {
        headline: string;

        indicative: boolean;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine?: string;
      }
    }

    /**
     * A run Roark makes: what was asked for, where it is and what it has spent.
     */
    export interface Run {
      /**
       * Whether `POST /v1/model-migration/{migrationId}/continue` carries the run on.
       */
      canContinue: boolean;

      /**
       * Whether `POST /v1/model-migration/{migrationId}/finish` writes a result from
       * what the run has done, with no more calls.
       */
      canFinish: boolean;

      /**
       * The settings every prompt is compared with, with the API family Roark chose for
       * each.
       */
      candidates: Array<Run.Candidate>;

      /**
       * Why a stopped run cannot be finished with what it has yet. Continue it instead.
       */
      cannotFinishReason: 'CONTROL_NOT_COMPLETE' | 'NO_SETTING_COMPLETE' | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of spentUsdMicros that is an estimate. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries.
       * RESULT_NOT_WRITTEN: every call was made and the result could not be written;
       * finish it. RUN_NOT_ENABLED: starting migrations was switched off for the project
       * while it ran. INTERNAL: a fault of Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * When it was confirmed that the recorded requests hold no caller details (ISO
       * 8601).
       */
      noCallerDetailsConfirmedAt: string | null;

      /**
       * Who confirmed it. Null when that person no longer exists.
       */
      noCallerDetailsConfirmedBy: Run.NoCallerDetailsConfirmedBy | null;

      /**
       * Calls planned per side over every stage. Empty until the plan is made.
       */
      plannedCalls: Array<Run.PlannedCall>;

      platformAnswers: Run.PlatformAnswers | null;

      /**
       * Per prompt, the model it is compared against, fixed when the run started.
       */
      prompts: Array<Run.Prompt>;

      replaySetId: string | null;

      /**
       * Set when continue and finish only write the result from the answers the run has:
       * no call, no charge, and the cap kept.
       */
      resultOnlyFrom:
        | 'STOPPED_AT_SPEND_CAP'
        | 'STOPPED_AT_TIME_LIMIT'
        | 'CANCELLED'
        | 'RESULT_NOT_WRITTEN'
        | null;

      /**
       * The same calls per model and settings. The model in use has entries of its own.
       * A setting with a second effort for router, guard, signal and filler prompts has
       * an entry for each effort, and two settings that send the same model and effort
       * share one. Roark's own scenario writer, simulated caller and grader are counted
       * in stages and in the run's spend, not here.
       */
      sides: Array<Run.Side>;

      /**
       * When the cap was last changed after the start (ISO 8601).
       */
      spendCapChangedAt: string | null;

      /**
       * The cap. The run stops at it with what it has. In millionths of a dollar.
       */
      spendCapUsdMicros: number | null;

      /**
       * What the run has cost you so far. In millionths of a dollar.
       */
      spentUsdMicros: number;

      /**
       * Where the run is. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures.
       */
      stageResults: Array<Run.StageResult>;

      /**
       * One entry per kind of call the run has made so far.
       */
      stages: Array<Run.Stage>;

      /**
       * The sides that send no more requests of a prompt, and why. Their other prompts
       * carry on.
       */
      stops: Array<Run.Stop>;
    }

    export namespace Run {
      export interface Candidate {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES' | null;

        apiFamilyNotConfirmed: boolean;

        model: string;

        notRunReason: 'NEEDS_OTHER_API' | null;

        reasoningEffort: string | null;

        serviceTier: string | null;

        verbosity: string | null;

        helperReasoningEffort?: string | null;
      }

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;
      }

      export namespace EstimateAtStart {
        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries.
       * RESULT_NOT_WRITTEN: every call was made and the result could not be written;
       * finish it. RUN_NOT_ENABLED: starting migrations was switched off for the project
       * while it ran. INTERNAL: a fault of Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';
      }

      /**
       * Who confirmed it. Null when that person no longer exists.
       */
      export interface NoCallerDetailsConfirmedBy {
        id: string;

        name: string | null;
      }

      export interface PlannedCall {
        callCount: number;

        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;
      }

      export interface PlatformAnswers {
        apiFamilyMayChange: 'YES' | 'NO' | 'NOT_KNOWN';

        handoverToSelf: 'CARRIES_ON' | 'REFUSED' | 'NOT_KNOWN';

        reasoningEffortPerPrompt: 'YES' | 'NO' | 'NOT_KNOWN';

        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | null;

        promptKey: string;
      }

      export interface Side {
        apiFamily: 'CHAT_COMPLETIONS' | 'RESPONSES';

        /**
         * Calls started so far.
         */
        callCount: number;

        /**
         * Calls that have ended, answered or not.
         */
        endedCallCount: number;

        /**
         * The part of spentUsdMicros that is an estimate: calls whose cost could not be
         * known, charged at the most they could have cost. In millionths of a dollar.
         */
        estimatedSpentUsdMicros: number;

        /**
         * Calls that still had an error after their retries.
         */
        failedCallCount: number;

        model: string;

        reasoningEffort: string | null;

        /**
         * Calls the model refused as they were sent.
         */
        rejectedCallCount: number;

        /**
         * What these calls cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;
      }

      export interface StageResult {
        figures: Array<StageResult.Figure>;

        notRun: Array<StageResult.NotRun>;

        stage:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';
      }

      export namespace StageResult {
        export interface Figure {
          candidateIndex: number | null;

          key:
            | 'SETTINGS_ANSWERING'
            | 'SETTINGS_NOT_ANSWERING'
            | 'REQUESTS_SETTLED'
            | 'REQUESTS_NOT_SETTLED'
            | 'REQUESTS_SAME'
            | 'REQUESTS_DIFFERENT'
            | 'MEDIAN_TIME_TO_FIRST_TOKEN_MS'
            | 'TIMED_REQUEST_COUNT'
            | 'SCENARIOS'
            | 'CONVERSATIONS_FINISHED'
            | 'CONVERSATIONS_NOT_FINISHED'
            | 'CONVERSATIONS_GRADED'
            | 'CONVERSATIONS_FAILED'
            | 'CONVERSATIONS_NOT_GRADED'
            | 'SCENARIOS_WRITTEN'
            | 'SCENARIOS_DROPPED_UNUSABLE'
            | 'SCENARIOS_DROPPED_DRY_RUN'
            | 'PROMPTS_WITHOUT_SCENARIOS'
            | 'CHANGES_TRIED'
            | 'CHANGES_KEPT'
            | 'CHANGES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;
        }
      }

      export interface Stage {
        /**
         * Calls started so far.
         */
        callCount: number;

        /**
         * Calls that have ended, answered or not.
         */
        endedCallCount: number;

        /**
         * The part of spentUsdMicros that is an estimate: calls whose cost could not be
         * known, charged at the most they could have cost. In millionths of a dollar.
         */
        estimatedSpentUsdMicros: number;

        /**
         * Calls that still had an error after their retries.
         */
        failedCallCount: number;

        /**
         * What these calls cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stage:
          | 'ACCESS_CHECK'
          | 'CONTROL'
          | 'SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGE'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'CHANGE_PROPOSAL'
          | 'CHANGE_GATE';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal. Never its message.
         */
        errorClass: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }
    }
  }
}

export interface ModelMigrationCreateParams {
  /**
   * One to six settings, each a different model or a different reasoning effort.
   */
  candidates: Array<ModelMigrationCreateParams.Candidate>;

  /**
   * The provider's name for the model in use, one the models list says
   * `canBeCurrent`. Each prompt is compared with the model its requests were
   * recorded on; this one stands in where they name none Roark knows.
   */
  currentModel: string;

  /**
   * Up to 200 characters.
   */
  name: string;

  /**
   * You confirm that the recorded requests hold no caller details. They are sent to
   * the models exactly as uploaded. Must be true: refused with
   * `model_migration_caller_details_not_confirmed` otherwise.
   */
  noCallerDetailsConfirmed: boolean;

  /**
   * What you know about the platform your agents run on. NOT_KNOWN is an answer: a
   * finding that rests on it becomes an open question of the result.
   */
  platformAnswers: ModelMigrationCreateParams.PlatformAnswers;

  /**
   * A set of recorded requests whose status is READY.
   */
  replaySetId: string;

  /**
   * The most the migration may cost you, in millionths of a dollar: a whole number
   * above zero and at most 10,000 dollars. The migration stops at it with what it
   * has. Take it from the estimate: `totalHighUsdMicros` is the most the run can be
   * charged.
   */
  spendCapUsdMicros: number;
}

export namespace ModelMigrationCreateParams {
  /**
   * One setting to compare with the model in use: a model and, where it takes one, a
   * reasoning effort. The API family is chosen by Roark.
   */
  export interface Candidate {
    /**
     * The provider's name for the model, as `GET /v1/model-migration/models` lists it.
     */
    model: string;

    /**
     * The effort for router, guard, signal and filler prompts, from the same
     * `reasoningEfforts`. Only where effort can be set for each prompt on its own
     * (`platformAnswers.reasoningEffortPerPrompt` is `YES`). Left out: the same as
     * `reasoningEffort`.
     */
    helperReasoningEffort?: string | null;

    /**
     * As the provider spells it, such as `low`, from the model's `reasoningEfforts`.
     * Left out: the model's own default, or none for a model that takes none.
     */
    reasoningEffort?: string | null;
  }

  /**
   * What you know about the platform your agents run on. NOT_KNOWN is an answer: a
   * finding that rests on it becomes an open question of the result.
   */
  export interface PlatformAnswers {
    /**
     * May requests move between Chat Completions and Responses?
     */
    apiFamilyMayChange: 'YES' | 'NO' | 'NOT_KNOWN';

    /**
     * Can reasoning effort be set for each prompt on its own?
     */
    reasoningEffortPerPrompt: 'YES' | 'NO' | 'NOT_KNOWN';
  }
}

export interface ModelMigrationListParams {
  /**
   * The `nextCursor` of the previous page. A cursor whose migration has since been
   * deleted gives an empty page: list again from the first page.
   */
  after?: string;

  /**
   * How many migrations to return (default 20, at most 50).
   */
  limit?: number;
}

export interface ModelMigrationContinueRunParams {
  /**
   * The cap in millionths of a dollar: a whole number above zero and at most 10,000
   * dollars.
   */
  spendCapUsdMicros: number;
}

export interface ModelMigrationEstimateParams {
  /**
   * One to six settings, each a different model or a different reasoning effort.
   */
  candidates: Array<ModelMigrationEstimateParams.Candidate>;

  /**
   * The provider's name for the model in use, one the models list says
   * `canBeCurrent`. Each prompt is compared with the model its requests were
   * recorded on; this one stands in where they name none Roark knows.
   */
  currentModel: string;

  /**
   * What you know about the platform your agents run on. NOT_KNOWN is an answer: a
   * finding that rests on it becomes an open question of the result.
   */
  platformAnswers: ModelMigrationEstimateParams.PlatformAnswers;

  /**
   * A set of recorded requests whose status is READY.
   */
  replaySetId: string;
}

export namespace ModelMigrationEstimateParams {
  /**
   * One setting to compare with the model in use: a model and, where it takes one, a
   * reasoning effort. The API family is chosen by Roark.
   */
  export interface Candidate {
    /**
     * The provider's name for the model, as `GET /v1/model-migration/models` lists it.
     */
    model: string;

    /**
     * The effort for router, guard, signal and filler prompts, from the same
     * `reasoningEfforts`. Only where effort can be set for each prompt on its own
     * (`platformAnswers.reasoningEffortPerPrompt` is `YES`). Left out: the same as
     * `reasoningEffort`.
     */
    helperReasoningEffort?: string | null;

    /**
     * As the provider spells it, such as `low`, from the model's `reasoningEfforts`.
     * Left out: the model's own default, or none for a model that takes none.
     */
    reasoningEffort?: string | null;
  }

  /**
   * What you know about the platform your agents run on. NOT_KNOWN is an answer: a
   * finding that rests on it becomes an open question of the result.
   */
  export interface PlatformAnswers {
    /**
     * May requests move between Chat Completions and Responses?
     */
    apiFamilyMayChange: 'YES' | 'NO' | 'NOT_KNOWN';

    /**
     * Can reasoning effort be set for each prompt on its own?
     */
    reasoningEffortPerPrompt: 'YES' | 'NO' | 'NOT_KNOWN';
  }
}

export interface ModelMigrationUpdateSpendCapParams {
  /**
   * The cap in millionths of a dollar: a whole number above zero and at most 10,000
   * dollars.
   */
  spendCapUsdMicros: number;
}

export declare namespace ModelMigration {
  export {
    type ModelMigrationCreateResponse as ModelMigrationCreateResponse,
    type ModelMigrationListResponse as ModelMigrationListResponse,
    type ModelMigrationCancelResponse as ModelMigrationCancelResponse,
    type ModelMigrationContinueRunResponse as ModelMigrationContinueRunResponse,
    type ModelMigrationEstimateResponse as ModelMigrationEstimateResponse,
    type ModelMigrationFinishResponse as ModelMigrationFinishResponse,
    type ModelMigrationGetByIDResponse as ModelMigrationGetByIDResponse,
    type ModelMigrationListModelsResponse as ModelMigrationListModelsResponse,
    type ModelMigrationUpdateSpendCapResponse as ModelMigrationUpdateSpendCapResponse,
    type ModelMigrationCreateParams as ModelMigrationCreateParams,
    type ModelMigrationListParams as ModelMigrationListParams,
    type ModelMigrationContinueRunParams as ModelMigrationContinueRunParams,
    type ModelMigrationEstimateParams as ModelMigrationEstimateParams,
    type ModelMigrationUpdateSpendCapParams as ModelMigrationUpdateSpendCapParams,
  };
}
