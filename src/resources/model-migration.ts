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
   * Saves an answer to one of `result.openQuestions` as the current one; the one
   * before it stays in `decisions.questions[].history`. Send one of the question's
   * `answers[].id`, or leave `answerId` out and say what instead in `note`. Send the
   * `result.resultVersion` the answer was chosen on.
   *
   * An answer the result has measured changes `decisions.effectiveVerdict` at once.
   * One that needs new runs waits on a re-run: without a cost Roark re-runs it by
   * hand. For an answer in `run.answerRerunAnswers`, send its `rerun.highUsdMicros`
   * as `confirmedRerunUsdMicros` to start the re-run now. Credit is held for it as
   * for a start, it is charged like a run, and its result replaces this one when it
   * finishes. Read the migration until its status is COMPLETED again, then check
   * `result.resultVersion`: a new version is the result of the re-run. If it is
   * unchanged and `decisions.questions[].answer.rerun.notKeptReason` is set, the
   * result of the re-run was not kept and the earlier result stands.
   *
   * Needs a credential that acts as a person: a personal API key with write access,
   * made in Settings, or the key an MCP connector received when someone signed it
   * in. Any other project API key is refused with
   * `model_migration_personal_credential_required`, and so is a person who may no
   * longer change agents in the project.
   *
   * @example
   * ```ts
   * const response = await client.modelMigration.answerQuestion(
   *   'questionId',
   *   {
   *     migrationId: 'migrationId',
   *     resultVersion: 'resultVersion',
   *   },
   * );
   * ```
   */
  answerQuestion(
    questionID: string,
    params: ModelMigrationAnswerQuestionParams,
    options?: RequestOptions,
  ): APIPromise<ModelMigrationAnswerQuestionResponse> {
    const { migrationId, ...body } = params;
    return this._client.post(path`/v1/model-migration/${migrationId}/question/${questionID}/answer`, {
      body,
      ...options,
    });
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
   * Takes back the current answer to one of `result.openQuestions`. It stays in
   * `decisions.questions[].history`. Changes nothing when the question has no
   * current answer. A re-run already started with the answer carries on.
   *
   * Needs a credential that acts as a person: a personal API key with write access,
   * made in Settings, or the key an MCP connector received when someone signed it
   * in. Any other project API key is refused with
   * `model_migration_personal_credential_required`, and so is a person who may no
   * longer change agents in the project.
   *
   * @example
   * ```ts
   * const response = await client.modelMigration.clearAnswer(
   *   'questionId',
   *   { migrationId: 'migrationId' },
   * );
   * ```
   */
  clearAnswer(
    questionID: string,
    params: ModelMigrationClearAnswerParams,
    options?: RequestOptions,
  ): APIPromise<ModelMigrationClearAnswerResponse> {
    const { migrationId } = params;
    return this._client.delete(
      path`/v1/model-migration/${migrationId}/question/${questionID}/answer`,
      options,
    );
  }

  /**
   * Carries on a migration that stopped at its spending cap or at its time limit,
   * that was stopped, or that failed, when `run.canContinue` is true. What it has
   * done is kept: calls that had answered are not sent again, only calls the
   * provider had failed. Send the cap: the same, or higher to carry on one that
   * stopped at its cap.
   *
   * When `run.resultOnlyFrom` is set, the run only writes its result again from the
   * answers it has: it makes no call, charges nothing and keeps its cap, so send no
   * cap. `POST /v1/model-migration/{migrationId}/finish` does the same.
   *
   * Needs a credential that acts as a person: a personal API key with write access,
   * made in Settings, or the key an MCP connector received when someone signed it
   * in. Any other project API key is refused with
   * `model_migration_personal_credential_required`, and so is a person who may no
   * longer change agents in the project.
   *
   * @example
   * ```ts
   * const response =
   *   await client.modelMigration.continueRun('migrationId');
   * ```
   */
  continueRun(
    migrationID: string,
    body: ModelMigrationContinueRunParams | null | undefined = {},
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
   * `totalHighUsdMicros`, the top of the estimate, as the spending cap unless you
   * want it to stop sooner. A run never spends more than its cap: one that reaches
   * it stops as `STOPPED_AT_SPEND_CAP`, and carries on from where it stopped when
   * the cap is raised.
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
   * A RUNNING migration is finished as soon as it can be. Once the model in use has
   * answered every request, it stops sending at once and writes its result, as one a
   * member stopped. Before that, it keeps running until the model in use has
   * answered (spending under its cap meanwhile) and `run.finishRequestedAt` says it
   * was asked; it then writes its result, or stops as CANCELLED when no setting has
   * answered every request.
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
   * Once COMPLETED, `result` is the whole report the result page shows: the verdict
   * and the question it answers, the takeaways and highlights, each part of the
   * pipeline and each prompt with its figures, speed, simulated conversations,
   * prompt changes, coverage gaps, next steps, method notes, spend, and the open
   * questions only you can answer. The requests one by one are on the result page. A
   * run goes on by itself after each 9-hour stretch, with the same cap. A run that
   * stopped at its cap or at its time limit can be continued (`run.canContinue`) or
   * finished with what it has (`run.canFinish`); for the time limit,
   * `run.timeLimitStop` says why it stopped, what is done and what continuing costs
   * at most. An imported result has `run` null.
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
   * A link to one of the files the result offers, as `result.downloads` lists them:
   * the rewritten prompts, the list of prompt changes, the kit to run it again, or
   * the simulated conversations. Each download's `url` is this route.
   *
   * The link needs no credential and works for five minutes, so ask for it when the
   * file is wanted.
   *
   * @example
   * ```ts
   * const response = await client.modelMigration.getDownload(
   *   'PROMPTS',
   *   { migrationId: 'migrationId' },
   * );
   * ```
   */
  getDownload(
    kind: 'PROMPTS' | 'CHANGE_LIST' | 'RERUN_KIT' | 'TRANSCRIPTS',
    params: ModelMigrationGetDownloadParams,
    options?: RequestOptions,
  ): APIPromise<ModelMigrationGetDownloadResponse> {
    const { migrationId } = params;
    return this._client.get(path`/v1/model-migration/${migrationId}/download/${kind}`, options);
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
     * The answers given to a result's open questions, and what they make of it
     */
    decisions: Data.Decisions | null;

    /**
     * What the verdict rests on, which is not always all that ran.
     * RECORDED_REQUESTS_ONLY: replayed recorded requests, and no model is recommended;
     * simulated conversations may still have been played and graded, and when they
     * were, the verdict summary says why none could be counted.
     * RECORDED_REQUESTS_AND_SIMULATION: simulated conversations count too. Null while
     * there is no result, and for an imported one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. While a re-run you started plays the answer the
     * verdict waits on, it reads "Re-running with your answer." Null while there is no
     * result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model each recorded name Roark does not know was run as, where one was named
     * at the start.
     */
    namedModels: Array<Data.NamedModel>;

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
     * PENDING and RUNNING: under way, ask again. A run goes on by itself after each
     * 9-hour stretch, with the same cap. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it. For
     * STOPPED_AT_TIME_LIMIT, `run.timeLimitStop` says why, what is done and what
     * continuing costs at most. CANCELLED: stopped by a person. COMPLETED: it has a
     * result. FAILED: see `run.failure`.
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
     * The answers given to a result's open questions, and what they make of it
     */
    export interface Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      effectiveVerdict: Decisions.EffectiveVerdict;

      progress: Decisions.Progress;

      /**
       * One per open question, in the result's order.
       */
      questions: Array<Decisions.Question>;
    }

    export namespace Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      export interface EffectiveVerdict {
        basis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';

        decisionOutcome: EffectiveVerdict.DecisionOutcome | null;

        headline: string;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine: string | null;

        waitingQuestionIds: Array<string>;
      }

      export namespace EffectiveVerdict {
        export interface DecisionOutcome {
          partVerdicts: Array<DecisionOutcome.PartVerdict>;

          syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

          verdict: DecisionOutcome.Verdict;

          when: { [key: string]: string };

          changeIds?: Array<string>;

          highlightIds?: Array<string>;

          takeaways?: Array<DecisionOutcome.Takeaway>;
        }

        export namespace DecisionOutcome {
          export interface PartVerdict {
            partId: string;

            verdict: PartVerdict.Verdict;
          }

          export namespace PartVerdict {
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

          export interface SyntheticOverride {
            candidateId: string | null;

            metRunCount: number;

            runCount: number;

            syntheticSetId: string;

            variant: 'UNCHANGED' | 'WITH_CHANGES';

            promptSet?: string;
          }

          export interface Verdict {
            headline: string;

            indicative: boolean;

            outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

            recommendedCandidateId: string | null;

            summary: string;

            summaryLine?: string;
          }

          export interface Takeaway {
            group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

            statement: string;

            evidence?: Takeaway.Evidence;

            figure?: string;
          }

          export namespace Takeaway {
            export interface Evidence {
              kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

              id?: string;
            }
          }
        }
      }

      export interface Progress {
        answered: number;

        total: number;

        waitingOnRerun: number;
      }

      export interface Question {
        /**
         * The current answer. Null: open.
         */
        answer: Question.Answer | null;

        answerable: boolean;

        /**
         * Every answer the question has had, newest first, the current one included.
         */
        history: Array<Question.History>;

        questionId: string;

        resultAnswerId: string | null;
      }

      export namespace Question {
        /**
         * The current answer. Null: open.
         */
        export interface Answer {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: Answer.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace Answer {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }

        export interface History {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: History.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace History {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }
      }
    }

    export interface NamedModel {
      model: string;

      recordedName: string;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * The answers given on an earlier result that this one was run with.
       */
      answersApplied: Array<Result.AnswersApplied>;

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      brief: Result.Brief | null;

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      callerDetails: Result.CallerDetails | null;

      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * Prompt changes written in the run: those kept, in order, then those dropped,
       * each with why.
       */
      changes: Array<Result.Change>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      /**
       * What the run could not test, and why.
       */
      coverageGaps: Array<Result.CoverageGap>;

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      currentModel: Result.CurrentModel;

      /**
       * The result for each combination of answers to the open questions that is already
       * known.
       */
      decisionOutcomes: Array<Result.DecisionOutcome>;

      /**
       * The files the result page offers to download, each with where to get its link.
       */
      downloads: Array<Result.Download>;

      /**
       * What the verdict rests on, which is not always all that ran: under
       * RECORDED_REQUESTS_ONLY, simulated conversations may still have been played and
       * graded, and `verdict.summary` then says why none could be counted. Null for an
       * imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * When the result was written (ISO 8601).
       */
      finishedAt: string;

      /**
       * Findings worth reading first, each with the part, the setting and the requests
       * it rests on.
       */
      highlights: Array<Result.Highlight>;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What to do next, each marked when it is to do before the move.
       */
      nextSteps: Array<Result.NextStep>;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page or with POST
       * /v1/model-migration/{migrationId}/question/{questionId}/answer.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * The same counts for the other settings, when the result counts them one by one.
       */
      otherRequestCounts: Array<Result.OtherRequestCount>;

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      outputLimit: Result.OutputLimit | null;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * MEASURED: the settings were compared as they are. REWRITTEN: prompt changes were
       * written and tested too, and at least one was kept. Roark tries prompt changes on
       * every run of a project where they are on, without being asked, and the settings
       * are still also compared as they are.
       */
      phase: 'MEASURED' | 'REWRITTEN';

      /**
       * Each prompt in the recordings, with its kind, its request counts and its
       * verdict.
       */
      prompts: Array<Result.Prompt>;

      /**
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      requestCounts: Result.RequestCounts;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      run: Result.Run;

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      speed: Result.Speed | null;

      /**
       * What the run cost you, in total and per stage.
       */
      spend: Result.Spend;

      /**
       * When the run started. Null when the result does not say (ISO 8601).
       */
      startedAt: string | null;

      /**
       * Who started the run. Null when the result does not say.
       */
      startedByName: string | null;

      /**
       * COMPLETED: every planned call was made. Otherwise the run stopped before that
       * and the result was written from what it had: STOPPED_AT_SPEND_CAP at its
       * spending cap, STOPPED_AT_TIME_LIMIT at its time limit, STOPPED_BY_MEMBER because
       * a member stopped it. `statusNote` says how it stopped, and whether it was
       * continued.
       */
      status: 'COMPLETED' | 'STOPPED_AT_SPEND_CAP' | 'STOPPED_AT_TIME_LIMIT' | 'STOPPED_BY_MEMBER';

      /**
       * The setting `requestCounts` is counted for. Null: the result names none. A run
       * Roark made then counts a request as the same only when every setting was; an
       * imported result may count one setting without saying which.
       */
      statusCandidateId: string | null;

      /**
       * How a run that stopped short stopped, and whether it went on past a stop:
       * carried itself on at its time limit, or was continued by a member. Null when it
       * did neither.
       */
      statusNote: string | null;

      /**
       * Made-up evidence beside the recorded requests, such as simulated conversations,
       * each case with its outcome per setting. Never counted with the recorded
       * requests.
       */
      syntheticSets: Array<Result.SyntheticSet>;

      /**
       * What you get from the move, in four groups: what stays comparable, what is
       * better, the speed and what is worse. Each with the figure it rests on and where
       * its evidence is.
       */
      takeaways: Array<Result.Takeaway>;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface AnswersApplied {
        answerId: string;

        questionId: string;
      }

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      export interface Brief {
        question: string;

        ran: Array<Brief.Ran>;
      }

      export namespace Brief {
        export interface Ran {
          statement: string;

          figure?: string;
        }
      }

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      export interface CallerDetails {
        kinds: Array<CallerDetails.Kind>;

        replacedValueCount: number;
      }

      export namespace CallerDetails {
        export interface Kind {
          count: number;

          label: string;
        }
      }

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

        costPer1000RequestsUsdMicros?: number;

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

      export interface Change {
        id: string;

        alsoPromptIds: Array<string>;

        brokenRequestCount: number;

        diff: Array<Change.Diff>;

        fixedRequestCount: number;

        number: number | null;

        partId: string;

        promptId: string;

        reason: string;

        requestIds: Array<string>;

        status: 'KEPT' | 'DISCARDED';

        title: string;

        candidateId?: string;

        effect?: Change.Effect;

        example?: Change.Example;

        summary?: string;

        syntheticEffect?: Change.SyntheticEffect;
      }

      export namespace Change {
        export interface Diff {
          kind: 'SKIP' | 'CONTEXT' | 'ADD' | 'REMOVE';

          text: string;
        }

        export interface Effect {
          after: number;

          before: number;

          checkId: string;

          of: number;
        }

        export interface Example {
          after: string;

          before: string;

          caseId?: string;

          conversationNumber?: number;

          requestId?: string;

          syntheticSetId?: string;

          turnNumber?: number;
        }

        export interface SyntheticEffect {
          after: number;

          before: number;

          of: number;

          syntheticSetId: string;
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

            notSettledCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          notSettledCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CoverageGap {
        detail: string;

        title: string;
      }

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      export interface CurrentModel {
        label: string;

        model: string;

        costCoverage?: CurrentModel.CostCoverage;

        costPer1000RequestsUsdMicros?: number;
      }

      export namespace CurrentModel {
        export interface CostCoverage {
          ofPromptCount: number;

          promptCount: number;
        }
      }

      export interface DecisionOutcome {
        partVerdicts: Array<DecisionOutcome.PartVerdict>;

        syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

        verdict: DecisionOutcome.Verdict;

        when: { [key: string]: string };

        changeIds?: Array<string>;

        highlightIds?: Array<string>;

        takeaways?: Array<DecisionOutcome.Takeaway>;
      }

      export namespace DecisionOutcome {
        export interface PartVerdict {
          partId: string;

          verdict: PartVerdict.Verdict;
        }

        export namespace PartVerdict {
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

        export interface SyntheticOverride {
          candidateId: string | null;

          metRunCount: number;

          runCount: number;

          syntheticSetId: string;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          promptSet?: string;
        }

        export interface Verdict {
          headline: string;

          indicative: boolean;

          outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

          recommendedCandidateId: string | null;

          summary: string;

          summaryLine?: string;
        }

        export interface Takeaway {
          group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

          statement: string;

          evidence?: Takeaway.Evidence;

          figure?: string;
        }

        export namespace Takeaway {
          export interface Evidence {
            kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

            id?: string;
          }
        }
      }

      export interface Download {
        description: string | null;

        fileName: string;

        kind: 'PROMPTS' | 'CHANGE_LIST' | 'RERUN_KIT' | 'TRANSCRIPTS';

        label: string;

        /**
         * GET it with your API key for a link to the file, as
         * `GET /v1/model-migration/{migrationId}/download/{kind}` returns it.
         */
        url: string;
      }

      export interface Highlight {
        detail: string;

        requests: Array<Highlight.Request>;

        syntheticSetIds: Array<string>;

        title: string;

        id?: string;

        candidateId?: string;

        kind?: 'WORSE' | 'TO_KNOW';

        partId?: string;
      }

      export namespace Highlight {
        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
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

      export interface NextStep {
        detail: string;

        title: string;

        beforeMove?: boolean;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM' | 'AMBIGUOUS';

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

          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          export interface Rerun {
            estimate: Rerun.Estimate;

            /**
             * The most the re-run may cost. Send it as `confirmedRerunUsdMicros` to start the
             * re-run with the answer. In millionths of a dollar.
             */
            highUsdMicros: number;

            /**
             * What the re-run is expected to cost: what the conversations it plays again cost
             * the first time. In millionths of a dollar.
             */
            lowUsdMicros: number;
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

      export interface OtherRequestCount {
        candidateId: string;

        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      export interface OutputLimit {
        engineTokens: number;

        recordedLimits: Array<OutputLimit.RecordedLimit>;

        settings: Array<OutputLimit.Setting>;
      }

      export namespace OutputLimit {
        export interface RecordedLimit {
          requestCount: number;

          tokens: number;
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          endedAtRecordedLimitCount: number;

          raisedRequestCount: number;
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

        probeNote?: string;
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

      export interface Prompt {
        id: string;

        changeCount: number;

        indicative: boolean;

        kind: 'AGENT' | 'ROUTER' | 'SHARED' | 'GUARD' | 'SIGNAL' | 'OTHER' | 'FILLER';

        name: string;

        requestCount: number;

        settledCount: number;

        verdict: Prompt.Verdict;

        after?: string;

        before?: string;

        description?: string;

        sharedByCount?: number;

        speedIndicative?: boolean;

        speedTimedRequestCount?: number;
      }

      export namespace Prompt {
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
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      export interface RequestCounts {
        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      export interface Run {
        candidateRunCount: number;

        controlRunCount: number;

        mayChange: Array<'AGENT_PROMPTS' | 'SHARED_RULES' | 'SURROUNDING_PROMPTS' | 'TOOL_DESCRIPTIONS'>;

        recordings: Run.Recordings;

        speedBudgetRatio: number;

        candidateSettings?: string;

        judge?: Run.Judge;

        methodNotes?: Array<Run.MethodNote>;

        simulatedConversations?: Run.SimulatedConversations;
      }

      export namespace Run {
        export interface Recordings {
          conversationCount: number;

          requestCount: number;

          source: 'TRACES' | 'UPLOAD' | 'HOSTED_AGENT';

          firstRecordedOn?: string;

          lastRecordedOn?: string;

          modality?: 'VOICE' | 'CHAT';
        }

        export interface Judge {
          label: string;

          model: string;

          settings?: string;
        }

        export interface MethodNote {
          detail: string;

          title: string;
        }

        export interface SimulatedConversations {
          gradedCount: number;

          notPlayedReason: 'SPEND_LIMIT' | 'OTHER' | null;

          plannedCount: number;

          playedCount: number;
        }
      }

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      export interface Speed {
        budgetRatio: number;

        measures: Array<Speed.Measure>;

        notes: Array<string>;

        primaryMeasureId: string;

        rows: Array<Speed.Row>;

        verdict: Speed.Verdict;
      }

      export namespace Speed {
        export interface Measure {
          id: string;

          currentColdSeconds: number | null;

          currentWarmSeconds: number | null;

          label: string;

          detail?: string;
        }

        export interface Row {
          cachedInputShare: number | null;

          candidateId: string | null;

          overBudget: boolean;

          roundTrips: number | null;

          roundTripsLevel: 'OK' | 'LOW' | 'BAD' | null;

          timings: Array<Row.Timing>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';
        }

        export namespace Row {
          export interface Timing {
            cold: Timing.Cold | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            measureId: string;

            warm: Timing.Warm | null;

            baseColdSeconds?: number;

            baseWarmSeconds?: number;

            coldTimedRequestCount?: number;

            timedRequestCount?: number;
          }

          export namespace Timing {
            export interface Cold {
              median: number;

              p10: number;

              p90: number;
            }

            export interface Warm {
              median: number;

              p10: number;

              p90: number;
            }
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
       * What the run cost you, in total and per stage.
       */
      export interface Spend {
        /**
         * The spending cap. Null when the run had none. In millionths of a dollar.
         */
        capUsdMicros: number | null;

        /**
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. Not a forecast; `spentUsdMicros` already includes it. In millionths
         * of a dollar. Null when the result does not say.
         */
        estimatedSpentUsdMicros: number | null;

        modelCallCount: number;

        /**
         * What the run cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stages: Array<Spend.Stage>;
      }

      export namespace Spend {
        export interface Stage {
          /**
           * The part of this stage's `spentUsdMicros` charged at what was held for a call,
           * because the provider returned no usage or price for it. 0 when every call
           * reported its usage, which is the usual case. Null when the result does not say.
           */
          estimatedSpentUsdMicros: number | null;

          label: string;

          modelCallCount: number;

          /**
           * What this stage cost you. In millionths of a dollar.
           */
          spentUsdMicros: number;
        }
      }

      export interface SyntheticSet {
        id: string;

        cases: Array<SyntheticSet.Case>;

        detail: string;

        kind: 'PROBE' | 'SIMULATION';

        partIds: Array<string>;

        promptIds: Array<string>;

        results: Array<SyntheticSet.Result>;

        title: string;

        basedOn?: SyntheticSet.BasedOn;
      }

      export namespace SyntheticSet {
        export interface Case {
          id: string;

          expected: string;

          title: string;

          group?: string;
        }

        export interface Result {
          candidateId: string | null;

          outcomes: Array<Result.Outcome>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          otherModel?: Result.OtherModel;

          promptSet?: string;
        }

        export namespace Result {
          export interface Outcome {
            caseId: string;

            met: boolean | null;

            did?: string;

            metRunCount?: number;

            runCount?: number;
          }

          export interface OtherModel {
            label: string;

            model: string;

            settings?: string;
          }
        }

        export interface BasedOn {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Takeaway {
        group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

        statement: string;

        evidence?: Takeaway.Evidence;

        figure?: string;
      }

      export namespace Takeaway {
        export interface Evidence {
          kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

          id?: string;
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
       * The answers whose re-run a confirmed cost starts now: send one with
       * `confirmedRerunUsdMicros`. Empty while the run cannot take a re-run, or the
       * project cannot start one from an answer.
       */
      answerRerunAnswers: Array<Run.AnswerRerunAnswer>;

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
       * Set after a continue while the run goes back through the stages it had already
       * done, up to the stage it was in when it was continued: the stage named here,
       * which `stage` reads too. Those stages send again only the calls that had not
       * answered, so the run is catching up on finished work for some minutes, not
       * starting over. Null otherwise.
       */
      catchingUpTo:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of `spentUsdMicros` charged at what was held for a call, because the
       * provider returned no usage or price for it: its answer broke off or went silent,
       * or came back without them. 0 when every call reported its usage, which is the
       * usual case. It is not a forecast of the spend, which is `estimateAtStart`, and
       * `spentUsdMicros` already includes it. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * Set while RUNNING when a member asked it to finish before the model in use had
       * answered every request: it writes its result as soon as that stage ends (ISO
       * 8601).
       */
      finishRequestedAt: string | null;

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
       * Where the run is. After a continue, while it goes back through the stages it had
       * already done, the stage it was in when it was continued, which `catchingUpTo`
       * also names. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures. A speed stage gives each
       * side's median time to its first token on agent turns, and how many timed
       * requests that median is of. The time limit is judged on each request's time
       * against the model in use's on the same request, so the result's speed figures
       * can differ from a ratio of two of these medians.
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

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      timeLimitStop: Run.TimeLimitStop | null;
    }

    export namespace Run {
      export interface AnswerRerunAnswer {
        answerId: string;

        questionId: string;
      }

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
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        promptChanges: EstimateAtStart.PromptChanges | null;

        questions: EstimateAtStart.Questions | null;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;

        judge?: EstimateAtStart.Judge | null;

        notSimulatedReason?:
          | 'HELPER_PROMPT'
          | 'SEVERAL_ROUTERS'
          | 'ROUTER_ANSWERS_NOT_GIVEN'
          | 'PROMPT_NOT_COMPARED'
          | 'AGENTS_NOT_HANDED_OVER'
          | 'TOO_MANY_GUESSES'
          | 'DOCUMENTED_PROMPT_NOT_BUILT'
          | null;

        probes?: EstimateAtStart.Probes | null;

        recordedHighUsdMicros?: number | null;
      }

      export namespace EstimateAtStart {
        export interface PromptChanges {
          budgetUsdMicros: number;

          checkBudgetUsdMicros: number | null;
        }

        export interface Questions {
          highUsdMicros: number;

          lowUsdMicros: number;
        }

        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }

        export interface Judge {
          budgetUsdMicros: number;

          model: string;

          reasoningEffort: string | null;
        }

        export interface Probes {
          budgetUsdMicros: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'PROVIDER_OUT_OF_CREDIT'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';

        /**
         * What happened, in plain words to show as it is: the cause where the run knows
         * it, else a general sentence.
         */
        headline: string;

        /**
         * What to do next, in plain words to show as it is: how continuing picks the run
         * up where it stopped, or why it cannot be continued.
         */
        nextStep: string;

        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        resultCause: Failure.ResultCause | null;
      }

      export namespace Failure {
        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        export interface ResultCause {
          /**
           * When it failed, as an ISO 8601 time.
           */
          at: string;

          /**
           * `RESULT_CHECK_FAILED`: the result it built does not pass its own check; `issues`
           * say where. `SCORES_MISSING`: a prompt's scores were not where scoring kept them.
           * `RUN_FILES_MISSING`: the run's plan, its index of requests or its set of
           * recorded requests is gone. `STORAGE_UNAVAILABLE`: the database or the file store
           * did not answer; continuing it usually writes the result. `OTHER`: any other
           * fault of our own.
           */
          cause:
            | 'RESULT_CHECK_FAILED'
            | 'SCORES_MISSING'
            | 'RUN_FILES_MISSING'
            | 'STORAGE_UNAVAILABLE'
            | 'OTHER';

          /**
           * `RESULT_CHECK_FAILED`: how many problems the check found. 0 otherwise.
           */
          issueCount: number;

          /**
           * `RESULT_CHECK_FAILED`: the first 20 problems, as the file and the place in it.
           * Never what the file says. Empty otherwise.
           */
          issues: Array<ResultCause.Issue>;

          /**
           * `SCORING`: scoring each answer against its recording. `WRITING_RESULT`: writing
           * the result.
           */
          stage: 'SCORING' | 'WRITING_RESULT';
        }

        export namespace ResultCause {
          export interface Issue {
            file: string;

            path: string;
          }
        }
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

        /**
         * Whether the platform has a fallback when the agent says nothing. Not asked, and
         * always `NOT_KNOWN`: nothing in a run uses it.
         */
        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';

        confirmedGuessIds?: Array<string>;
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | 'NOT_RECORDED' | null;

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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';

        /**
         * Scenario writing only: per agent prompt, the scenarios Roark wrote and dropped,
         * by reason. Absent in other stages, and on a run written before drops were kept.
         */
        drops?: Array<StageResult.Drop>;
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
            | 'CHANGES_DROPPED'
            | 'PROBE_SETS'
            | 'PROBES_WRITTEN'
            | 'PROBES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;

          promptKey?: string;
        }

        export interface Drop {
          /**
           * Scenarios dropped for this reason.
           */
          count: number;

          /**
           * A code that says more, such as how a play ended or why a request got no answer.
           */
          detail: string | null;

          /**
           * The agent prompt the scenarios were written for.
           */
          promptKey: string;

          /**
           * `NOT_A_SCENARIO`: not the shape asked for, or longer than a scenario may be.
           * `NOTHING_TO_GRADE`: no tool check and no expectation. `REPEATS_CALLER_DETAIL`:
           * it repeated a caller detail from the recorded conversations.
           * `OVER_PROMPT_LIMIT`: it came after the scenarios asked for per agent prompt.
           * `DRY_RUN_NOT_PLAYED`: its play on the model in use could not be kept after a
           * retry. `DRY_RUN_NOT_FINISHED`: a request of that play got no answer.
           * `DRY_RUN_NO_AGENT_TURN`: that play ended before any agent spoke.
           * `MISSING_FIXTURE`: that play still met a tool call with no answer after it was
           * repaired. `REPAIR_NOT_ANSWERED`: the request to repair it got no answer.
           * `REPAIR_UNUSABLE`: its repaired version did not read as a scenario.
           */
          reason:
            | 'NOT_A_SCENARIO'
            | 'NOTHING_TO_GRADE'
            | 'REPEATS_CALLER_DETAIL'
            | 'OVER_PROMPT_LIMIT'
            | 'DRY_RUN_NOT_PLAYED'
            | 'DRY_RUN_NOT_FINISHED'
            | 'DRY_RUN_NO_AGENT_TURN'
            | 'MISSING_FIXTURE'
            | 'START_AGENT_NOT_REACHED'
            | 'REPAIR_NOT_ANSWERED'
            | 'REPAIR_UNUSABLE';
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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'CHANGE_GATE'
          | 'PROBE_WRITING'
          | 'PROBE'
          | 'QUESTION_FINDING';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal.
         */
        errorClass: string | null;

        /**
         * The provider's message about the refusal, with every value it quoted from the
         * request but the parameter, and every link, taken out.
         */
        message: string | null;

        /**
         * The request parameter the provider names in its refusal.
         */
        param: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        /**
         * The prompt's key, as `prompts` has it.
         */
        promptKey: string;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      export interface TimeLimitStop {
        /**
         * How many times the run has gone on by itself after a stretch.
         */
        automaticContinueCount: number;

        /**
         * The most times a run goes on by itself before it stops for you.
         */
        automaticContinuesMax: number;

        /**
         * The most continuing with the same cap costs: the cap less what the run has
         * spent. Null for a run with no cap. In millionths of a dollar.
         */
        continueAtMostUsdMicros: number | null;

        /**
         * The stages it finished, in the order it ran them. What they found is kept.
         */
        doneStages: Array<
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
        >;

        /**
         * All of this in plain words, to show as it is: where and why it stopped, what is
         * done, what continuing costs at most, and what finishing now gives.
         */
        message: string;

        /**
         * Why it did not go on by itself. CONTINUED_MOST_TIMES: it had already gone on by
         * itself `automaticContinuesMax` times. FINISH_REQUESTED: a member asked it to
         * finish. RUNS_PAUSED: Roark paused runs for maintenance. CREDIT_NOT_HELD: the
         * credit for the rest of its cap could not be held. BILLING_NOT_SETTLED: what it
         * had spent could not be charged yet. Null when no reason was kept: a run from
         * before runs went on by themselves, a re-run, a run with nothing left under its
         * cap, or one whose carry-on did not complete.
         */
        reason:
          | 'CONTINUED_MOST_TIMES'
          | 'FINISH_REQUESTED'
          | 'RUNS_PAUSED'
          | 'CREDIT_NOT_HELD'
          | 'BILLING_NOT_SETTLED'
          | null;

        /**
         * How long one stretch of a run lasts: 9 hours.
         */
        segmentHours: number;

        /**
         * The stage it stopped in.
         */
        stoppedIn:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
          | null;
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
     * What the verdict rests on, which is not always all that ran.
     * RECORDED_REQUESTS_ONLY: replayed recorded requests, and no model is recommended;
     * simulated conversations may still have been played and graded, and when they
     * were, the verdict summary says why none could be counted.
     * RECORDED_REQUESTS_AND_SIMULATION: simulated conversations count too. Null while
     * there is no result, and for an imported one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. While a re-run you started plays the answer the
     * verdict waits on, it reads "Re-running with your answer." Null while there is no
     * result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model each recorded name Roark does not know was run as, where one was named
     * at the start.
     */
    namedModels: Array<Data.NamedModel>;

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
     * PENDING and RUNNING: under way, ask again. A run goes on by itself after each
     * 9-hour stretch, with the same cap. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it. For
     * STOPPED_AT_TIME_LIMIT, `run.timeLimitStop` says why, what is done and what
     * continuing costs at most. CANCELLED: stopped by a person. COMPLETED: it has a
     * result. FAILED: see `run.failure`.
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

    export interface NamedModel {
      model: string;

      recordedName: string;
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

export interface ModelMigrationAnswerQuestionResponse {
  /**
   * One model migration with its run and its result
   */
  data: ModelMigrationAnswerQuestionResponse.Data;
}

export namespace ModelMigrationAnswerQuestionResponse {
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
     * The answers given to a result's open questions, and what they make of it
     */
    decisions: Data.Decisions | null;

    /**
     * What the verdict rests on, which is not always all that ran.
     * RECORDED_REQUESTS_ONLY: replayed recorded requests, and no model is recommended;
     * simulated conversations may still have been played and graded, and when they
     * were, the verdict summary says why none could be counted.
     * RECORDED_REQUESTS_AND_SIMULATION: simulated conversations count too. Null while
     * there is no result, and for an imported one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. While a re-run you started plays the answer the
     * verdict waits on, it reads "Re-running with your answer." Null while there is no
     * result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model each recorded name Roark does not know was run as, where one was named
     * at the start.
     */
    namedModels: Array<Data.NamedModel>;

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
     * PENDING and RUNNING: under way, ask again. A run goes on by itself after each
     * 9-hour stretch, with the same cap. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it. For
     * STOPPED_AT_TIME_LIMIT, `run.timeLimitStop` says why, what is done and what
     * continuing costs at most. CANCELLED: stopped by a person. COMPLETED: it has a
     * result. FAILED: see `run.failure`.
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
     * The answers given to a result's open questions, and what they make of it
     */
    export interface Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      effectiveVerdict: Decisions.EffectiveVerdict;

      progress: Decisions.Progress;

      /**
       * One per open question, in the result's order.
       */
      questions: Array<Decisions.Question>;
    }

    export namespace Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      export interface EffectiveVerdict {
        basis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';

        decisionOutcome: EffectiveVerdict.DecisionOutcome | null;

        headline: string;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine: string | null;

        waitingQuestionIds: Array<string>;
      }

      export namespace EffectiveVerdict {
        export interface DecisionOutcome {
          partVerdicts: Array<DecisionOutcome.PartVerdict>;

          syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

          verdict: DecisionOutcome.Verdict;

          when: { [key: string]: string };

          changeIds?: Array<string>;

          highlightIds?: Array<string>;

          takeaways?: Array<DecisionOutcome.Takeaway>;
        }

        export namespace DecisionOutcome {
          export interface PartVerdict {
            partId: string;

            verdict: PartVerdict.Verdict;
          }

          export namespace PartVerdict {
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

          export interface SyntheticOverride {
            candidateId: string | null;

            metRunCount: number;

            runCount: number;

            syntheticSetId: string;

            variant: 'UNCHANGED' | 'WITH_CHANGES';

            promptSet?: string;
          }

          export interface Verdict {
            headline: string;

            indicative: boolean;

            outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

            recommendedCandidateId: string | null;

            summary: string;

            summaryLine?: string;
          }

          export interface Takeaway {
            group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

            statement: string;

            evidence?: Takeaway.Evidence;

            figure?: string;
          }

          export namespace Takeaway {
            export interface Evidence {
              kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

              id?: string;
            }
          }
        }
      }

      export interface Progress {
        answered: number;

        total: number;

        waitingOnRerun: number;
      }

      export interface Question {
        /**
         * The current answer. Null: open.
         */
        answer: Question.Answer | null;

        answerable: boolean;

        /**
         * Every answer the question has had, newest first, the current one included.
         */
        history: Array<Question.History>;

        questionId: string;

        resultAnswerId: string | null;
      }

      export namespace Question {
        /**
         * The current answer. Null: open.
         */
        export interface Answer {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: Answer.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace Answer {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }

        export interface History {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: History.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace History {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }
      }
    }

    export interface NamedModel {
      model: string;

      recordedName: string;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * The answers given on an earlier result that this one was run with.
       */
      answersApplied: Array<Result.AnswersApplied>;

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      brief: Result.Brief | null;

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      callerDetails: Result.CallerDetails | null;

      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * Prompt changes written in the run: those kept, in order, then those dropped,
       * each with why.
       */
      changes: Array<Result.Change>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      /**
       * What the run could not test, and why.
       */
      coverageGaps: Array<Result.CoverageGap>;

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      currentModel: Result.CurrentModel;

      /**
       * The result for each combination of answers to the open questions that is already
       * known.
       */
      decisionOutcomes: Array<Result.DecisionOutcome>;

      /**
       * The files the result page offers to download, each with where to get its link.
       */
      downloads: Array<Result.Download>;

      /**
       * What the verdict rests on, which is not always all that ran: under
       * RECORDED_REQUESTS_ONLY, simulated conversations may still have been played and
       * graded, and `verdict.summary` then says why none could be counted. Null for an
       * imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * When the result was written (ISO 8601).
       */
      finishedAt: string;

      /**
       * Findings worth reading first, each with the part, the setting and the requests
       * it rests on.
       */
      highlights: Array<Result.Highlight>;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What to do next, each marked when it is to do before the move.
       */
      nextSteps: Array<Result.NextStep>;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page or with POST
       * /v1/model-migration/{migrationId}/question/{questionId}/answer.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * The same counts for the other settings, when the result counts them one by one.
       */
      otherRequestCounts: Array<Result.OtherRequestCount>;

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      outputLimit: Result.OutputLimit | null;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * MEASURED: the settings were compared as they are. REWRITTEN: prompt changes were
       * written and tested too, and at least one was kept. Roark tries prompt changes on
       * every run of a project where they are on, without being asked, and the settings
       * are still also compared as they are.
       */
      phase: 'MEASURED' | 'REWRITTEN';

      /**
       * Each prompt in the recordings, with its kind, its request counts and its
       * verdict.
       */
      prompts: Array<Result.Prompt>;

      /**
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      requestCounts: Result.RequestCounts;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      run: Result.Run;

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      speed: Result.Speed | null;

      /**
       * What the run cost you, in total and per stage.
       */
      spend: Result.Spend;

      /**
       * When the run started. Null when the result does not say (ISO 8601).
       */
      startedAt: string | null;

      /**
       * Who started the run. Null when the result does not say.
       */
      startedByName: string | null;

      /**
       * COMPLETED: every planned call was made. Otherwise the run stopped before that
       * and the result was written from what it had: STOPPED_AT_SPEND_CAP at its
       * spending cap, STOPPED_AT_TIME_LIMIT at its time limit, STOPPED_BY_MEMBER because
       * a member stopped it. `statusNote` says how it stopped, and whether it was
       * continued.
       */
      status: 'COMPLETED' | 'STOPPED_AT_SPEND_CAP' | 'STOPPED_AT_TIME_LIMIT' | 'STOPPED_BY_MEMBER';

      /**
       * The setting `requestCounts` is counted for. Null: the result names none. A run
       * Roark made then counts a request as the same only when every setting was; an
       * imported result may count one setting without saying which.
       */
      statusCandidateId: string | null;

      /**
       * How a run that stopped short stopped, and whether it went on past a stop:
       * carried itself on at its time limit, or was continued by a member. Null when it
       * did neither.
       */
      statusNote: string | null;

      /**
       * Made-up evidence beside the recorded requests, such as simulated conversations,
       * each case with its outcome per setting. Never counted with the recorded
       * requests.
       */
      syntheticSets: Array<Result.SyntheticSet>;

      /**
       * What you get from the move, in four groups: what stays comparable, what is
       * better, the speed and what is worse. Each with the figure it rests on and where
       * its evidence is.
       */
      takeaways: Array<Result.Takeaway>;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface AnswersApplied {
        answerId: string;

        questionId: string;
      }

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      export interface Brief {
        question: string;

        ran: Array<Brief.Ran>;
      }

      export namespace Brief {
        export interface Ran {
          statement: string;

          figure?: string;
        }
      }

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      export interface CallerDetails {
        kinds: Array<CallerDetails.Kind>;

        replacedValueCount: number;
      }

      export namespace CallerDetails {
        export interface Kind {
          count: number;

          label: string;
        }
      }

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

        costPer1000RequestsUsdMicros?: number;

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

      export interface Change {
        id: string;

        alsoPromptIds: Array<string>;

        brokenRequestCount: number;

        diff: Array<Change.Diff>;

        fixedRequestCount: number;

        number: number | null;

        partId: string;

        promptId: string;

        reason: string;

        requestIds: Array<string>;

        status: 'KEPT' | 'DISCARDED';

        title: string;

        candidateId?: string;

        effect?: Change.Effect;

        example?: Change.Example;

        summary?: string;

        syntheticEffect?: Change.SyntheticEffect;
      }

      export namespace Change {
        export interface Diff {
          kind: 'SKIP' | 'CONTEXT' | 'ADD' | 'REMOVE';

          text: string;
        }

        export interface Effect {
          after: number;

          before: number;

          checkId: string;

          of: number;
        }

        export interface Example {
          after: string;

          before: string;

          caseId?: string;

          conversationNumber?: number;

          requestId?: string;

          syntheticSetId?: string;

          turnNumber?: number;
        }

        export interface SyntheticEffect {
          after: number;

          before: number;

          of: number;

          syntheticSetId: string;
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

            notSettledCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          notSettledCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CoverageGap {
        detail: string;

        title: string;
      }

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      export interface CurrentModel {
        label: string;

        model: string;

        costCoverage?: CurrentModel.CostCoverage;

        costPer1000RequestsUsdMicros?: number;
      }

      export namespace CurrentModel {
        export interface CostCoverage {
          ofPromptCount: number;

          promptCount: number;
        }
      }

      export interface DecisionOutcome {
        partVerdicts: Array<DecisionOutcome.PartVerdict>;

        syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

        verdict: DecisionOutcome.Verdict;

        when: { [key: string]: string };

        changeIds?: Array<string>;

        highlightIds?: Array<string>;

        takeaways?: Array<DecisionOutcome.Takeaway>;
      }

      export namespace DecisionOutcome {
        export interface PartVerdict {
          partId: string;

          verdict: PartVerdict.Verdict;
        }

        export namespace PartVerdict {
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

        export interface SyntheticOverride {
          candidateId: string | null;

          metRunCount: number;

          runCount: number;

          syntheticSetId: string;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          promptSet?: string;
        }

        export interface Verdict {
          headline: string;

          indicative: boolean;

          outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

          recommendedCandidateId: string | null;

          summary: string;

          summaryLine?: string;
        }

        export interface Takeaway {
          group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

          statement: string;

          evidence?: Takeaway.Evidence;

          figure?: string;
        }

        export namespace Takeaway {
          export interface Evidence {
            kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

            id?: string;
          }
        }
      }

      export interface Download {
        description: string | null;

        fileName: string;

        kind: 'PROMPTS' | 'CHANGE_LIST' | 'RERUN_KIT' | 'TRANSCRIPTS';

        label: string;

        /**
         * GET it with your API key for a link to the file, as
         * `GET /v1/model-migration/{migrationId}/download/{kind}` returns it.
         */
        url: string;
      }

      export interface Highlight {
        detail: string;

        requests: Array<Highlight.Request>;

        syntheticSetIds: Array<string>;

        title: string;

        id?: string;

        candidateId?: string;

        kind?: 'WORSE' | 'TO_KNOW';

        partId?: string;
      }

      export namespace Highlight {
        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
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

      export interface NextStep {
        detail: string;

        title: string;

        beforeMove?: boolean;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM' | 'AMBIGUOUS';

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

          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          export interface Rerun {
            estimate: Rerun.Estimate;

            /**
             * The most the re-run may cost. Send it as `confirmedRerunUsdMicros` to start the
             * re-run with the answer. In millionths of a dollar.
             */
            highUsdMicros: number;

            /**
             * What the re-run is expected to cost: what the conversations it plays again cost
             * the first time. In millionths of a dollar.
             */
            lowUsdMicros: number;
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

      export interface OtherRequestCount {
        candidateId: string;

        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      export interface OutputLimit {
        engineTokens: number;

        recordedLimits: Array<OutputLimit.RecordedLimit>;

        settings: Array<OutputLimit.Setting>;
      }

      export namespace OutputLimit {
        export interface RecordedLimit {
          requestCount: number;

          tokens: number;
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          endedAtRecordedLimitCount: number;

          raisedRequestCount: number;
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

        probeNote?: string;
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

      export interface Prompt {
        id: string;

        changeCount: number;

        indicative: boolean;

        kind: 'AGENT' | 'ROUTER' | 'SHARED' | 'GUARD' | 'SIGNAL' | 'OTHER' | 'FILLER';

        name: string;

        requestCount: number;

        settledCount: number;

        verdict: Prompt.Verdict;

        after?: string;

        before?: string;

        description?: string;

        sharedByCount?: number;

        speedIndicative?: boolean;

        speedTimedRequestCount?: number;
      }

      export namespace Prompt {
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
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      export interface RequestCounts {
        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      export interface Run {
        candidateRunCount: number;

        controlRunCount: number;

        mayChange: Array<'AGENT_PROMPTS' | 'SHARED_RULES' | 'SURROUNDING_PROMPTS' | 'TOOL_DESCRIPTIONS'>;

        recordings: Run.Recordings;

        speedBudgetRatio: number;

        candidateSettings?: string;

        judge?: Run.Judge;

        methodNotes?: Array<Run.MethodNote>;

        simulatedConversations?: Run.SimulatedConversations;
      }

      export namespace Run {
        export interface Recordings {
          conversationCount: number;

          requestCount: number;

          source: 'TRACES' | 'UPLOAD' | 'HOSTED_AGENT';

          firstRecordedOn?: string;

          lastRecordedOn?: string;

          modality?: 'VOICE' | 'CHAT';
        }

        export interface Judge {
          label: string;

          model: string;

          settings?: string;
        }

        export interface MethodNote {
          detail: string;

          title: string;
        }

        export interface SimulatedConversations {
          gradedCount: number;

          notPlayedReason: 'SPEND_LIMIT' | 'OTHER' | null;

          plannedCount: number;

          playedCount: number;
        }
      }

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      export interface Speed {
        budgetRatio: number;

        measures: Array<Speed.Measure>;

        notes: Array<string>;

        primaryMeasureId: string;

        rows: Array<Speed.Row>;

        verdict: Speed.Verdict;
      }

      export namespace Speed {
        export interface Measure {
          id: string;

          currentColdSeconds: number | null;

          currentWarmSeconds: number | null;

          label: string;

          detail?: string;
        }

        export interface Row {
          cachedInputShare: number | null;

          candidateId: string | null;

          overBudget: boolean;

          roundTrips: number | null;

          roundTripsLevel: 'OK' | 'LOW' | 'BAD' | null;

          timings: Array<Row.Timing>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';
        }

        export namespace Row {
          export interface Timing {
            cold: Timing.Cold | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            measureId: string;

            warm: Timing.Warm | null;

            baseColdSeconds?: number;

            baseWarmSeconds?: number;

            coldTimedRequestCount?: number;

            timedRequestCount?: number;
          }

          export namespace Timing {
            export interface Cold {
              median: number;

              p10: number;

              p90: number;
            }

            export interface Warm {
              median: number;

              p10: number;

              p90: number;
            }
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
       * What the run cost you, in total and per stage.
       */
      export interface Spend {
        /**
         * The spending cap. Null when the run had none. In millionths of a dollar.
         */
        capUsdMicros: number | null;

        /**
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. Not a forecast; `spentUsdMicros` already includes it. In millionths
         * of a dollar. Null when the result does not say.
         */
        estimatedSpentUsdMicros: number | null;

        modelCallCount: number;

        /**
         * What the run cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stages: Array<Spend.Stage>;
      }

      export namespace Spend {
        export interface Stage {
          /**
           * The part of this stage's `spentUsdMicros` charged at what was held for a call,
           * because the provider returned no usage or price for it. 0 when every call
           * reported its usage, which is the usual case. Null when the result does not say.
           */
          estimatedSpentUsdMicros: number | null;

          label: string;

          modelCallCount: number;

          /**
           * What this stage cost you. In millionths of a dollar.
           */
          spentUsdMicros: number;
        }
      }

      export interface SyntheticSet {
        id: string;

        cases: Array<SyntheticSet.Case>;

        detail: string;

        kind: 'PROBE' | 'SIMULATION';

        partIds: Array<string>;

        promptIds: Array<string>;

        results: Array<SyntheticSet.Result>;

        title: string;

        basedOn?: SyntheticSet.BasedOn;
      }

      export namespace SyntheticSet {
        export interface Case {
          id: string;

          expected: string;

          title: string;

          group?: string;
        }

        export interface Result {
          candidateId: string | null;

          outcomes: Array<Result.Outcome>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          otherModel?: Result.OtherModel;

          promptSet?: string;
        }

        export namespace Result {
          export interface Outcome {
            caseId: string;

            met: boolean | null;

            did?: string;

            metRunCount?: number;

            runCount?: number;
          }

          export interface OtherModel {
            label: string;

            model: string;

            settings?: string;
          }
        }

        export interface BasedOn {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Takeaway {
        group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

        statement: string;

        evidence?: Takeaway.Evidence;

        figure?: string;
      }

      export namespace Takeaway {
        export interface Evidence {
          kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

          id?: string;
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
       * The answers whose re-run a confirmed cost starts now: send one with
       * `confirmedRerunUsdMicros`. Empty while the run cannot take a re-run, or the
       * project cannot start one from an answer.
       */
      answerRerunAnswers: Array<Run.AnswerRerunAnswer>;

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
       * Set after a continue while the run goes back through the stages it had already
       * done, up to the stage it was in when it was continued: the stage named here,
       * which `stage` reads too. Those stages send again only the calls that had not
       * answered, so the run is catching up on finished work for some minutes, not
       * starting over. Null otherwise.
       */
      catchingUpTo:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of `spentUsdMicros` charged at what was held for a call, because the
       * provider returned no usage or price for it: its answer broke off or went silent,
       * or came back without them. 0 when every call reported its usage, which is the
       * usual case. It is not a forecast of the spend, which is `estimateAtStart`, and
       * `spentUsdMicros` already includes it. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * Set while RUNNING when a member asked it to finish before the model in use had
       * answered every request: it writes its result as soon as that stage ends (ISO
       * 8601).
       */
      finishRequestedAt: string | null;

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
       * Where the run is. After a continue, while it goes back through the stages it had
       * already done, the stage it was in when it was continued, which `catchingUpTo`
       * also names. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures. A speed stage gives each
       * side's median time to its first token on agent turns, and how many timed
       * requests that median is of. The time limit is judged on each request's time
       * against the model in use's on the same request, so the result's speed figures
       * can differ from a ratio of two of these medians.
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

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      timeLimitStop: Run.TimeLimitStop | null;
    }

    export namespace Run {
      export interface AnswerRerunAnswer {
        answerId: string;

        questionId: string;
      }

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
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        promptChanges: EstimateAtStart.PromptChanges | null;

        questions: EstimateAtStart.Questions | null;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;

        judge?: EstimateAtStart.Judge | null;

        notSimulatedReason?:
          | 'HELPER_PROMPT'
          | 'SEVERAL_ROUTERS'
          | 'ROUTER_ANSWERS_NOT_GIVEN'
          | 'PROMPT_NOT_COMPARED'
          | 'AGENTS_NOT_HANDED_OVER'
          | 'TOO_MANY_GUESSES'
          | 'DOCUMENTED_PROMPT_NOT_BUILT'
          | null;

        probes?: EstimateAtStart.Probes | null;

        recordedHighUsdMicros?: number | null;
      }

      export namespace EstimateAtStart {
        export interface PromptChanges {
          budgetUsdMicros: number;

          checkBudgetUsdMicros: number | null;
        }

        export interface Questions {
          highUsdMicros: number;

          lowUsdMicros: number;
        }

        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }

        export interface Judge {
          budgetUsdMicros: number;

          model: string;

          reasoningEffort: string | null;
        }

        export interface Probes {
          budgetUsdMicros: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'PROVIDER_OUT_OF_CREDIT'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';

        /**
         * What happened, in plain words to show as it is: the cause where the run knows
         * it, else a general sentence.
         */
        headline: string;

        /**
         * What to do next, in plain words to show as it is: how continuing picks the run
         * up where it stopped, or why it cannot be continued.
         */
        nextStep: string;

        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        resultCause: Failure.ResultCause | null;
      }

      export namespace Failure {
        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        export interface ResultCause {
          /**
           * When it failed, as an ISO 8601 time.
           */
          at: string;

          /**
           * `RESULT_CHECK_FAILED`: the result it built does not pass its own check; `issues`
           * say where. `SCORES_MISSING`: a prompt's scores were not where scoring kept them.
           * `RUN_FILES_MISSING`: the run's plan, its index of requests or its set of
           * recorded requests is gone. `STORAGE_UNAVAILABLE`: the database or the file store
           * did not answer; continuing it usually writes the result. `OTHER`: any other
           * fault of our own.
           */
          cause:
            | 'RESULT_CHECK_FAILED'
            | 'SCORES_MISSING'
            | 'RUN_FILES_MISSING'
            | 'STORAGE_UNAVAILABLE'
            | 'OTHER';

          /**
           * `RESULT_CHECK_FAILED`: how many problems the check found. 0 otherwise.
           */
          issueCount: number;

          /**
           * `RESULT_CHECK_FAILED`: the first 20 problems, as the file and the place in it.
           * Never what the file says. Empty otherwise.
           */
          issues: Array<ResultCause.Issue>;

          /**
           * `SCORING`: scoring each answer against its recording. `WRITING_RESULT`: writing
           * the result.
           */
          stage: 'SCORING' | 'WRITING_RESULT';
        }

        export namespace ResultCause {
          export interface Issue {
            file: string;

            path: string;
          }
        }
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

        /**
         * Whether the platform has a fallback when the agent says nothing. Not asked, and
         * always `NOT_KNOWN`: nothing in a run uses it.
         */
        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';

        confirmedGuessIds?: Array<string>;
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | 'NOT_RECORDED' | null;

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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';

        /**
         * Scenario writing only: per agent prompt, the scenarios Roark wrote and dropped,
         * by reason. Absent in other stages, and on a run written before drops were kept.
         */
        drops?: Array<StageResult.Drop>;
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
            | 'CHANGES_DROPPED'
            | 'PROBE_SETS'
            | 'PROBES_WRITTEN'
            | 'PROBES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;

          promptKey?: string;
        }

        export interface Drop {
          /**
           * Scenarios dropped for this reason.
           */
          count: number;

          /**
           * A code that says more, such as how a play ended or why a request got no answer.
           */
          detail: string | null;

          /**
           * The agent prompt the scenarios were written for.
           */
          promptKey: string;

          /**
           * `NOT_A_SCENARIO`: not the shape asked for, or longer than a scenario may be.
           * `NOTHING_TO_GRADE`: no tool check and no expectation. `REPEATS_CALLER_DETAIL`:
           * it repeated a caller detail from the recorded conversations.
           * `OVER_PROMPT_LIMIT`: it came after the scenarios asked for per agent prompt.
           * `DRY_RUN_NOT_PLAYED`: its play on the model in use could not be kept after a
           * retry. `DRY_RUN_NOT_FINISHED`: a request of that play got no answer.
           * `DRY_RUN_NO_AGENT_TURN`: that play ended before any agent spoke.
           * `MISSING_FIXTURE`: that play still met a tool call with no answer after it was
           * repaired. `REPAIR_NOT_ANSWERED`: the request to repair it got no answer.
           * `REPAIR_UNUSABLE`: its repaired version did not read as a scenario.
           */
          reason:
            | 'NOT_A_SCENARIO'
            | 'NOTHING_TO_GRADE'
            | 'REPEATS_CALLER_DETAIL'
            | 'OVER_PROMPT_LIMIT'
            | 'DRY_RUN_NOT_PLAYED'
            | 'DRY_RUN_NOT_FINISHED'
            | 'DRY_RUN_NO_AGENT_TURN'
            | 'MISSING_FIXTURE'
            | 'START_AGENT_NOT_REACHED'
            | 'REPAIR_NOT_ANSWERED'
            | 'REPAIR_UNUSABLE';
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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'CHANGE_GATE'
          | 'PROBE_WRITING'
          | 'PROBE'
          | 'QUESTION_FINDING';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal.
         */
        errorClass: string | null;

        /**
         * The provider's message about the refusal, with every value it quoted from the
         * request but the parameter, and every link, taken out.
         */
        message: string | null;

        /**
         * The request parameter the provider names in its refusal.
         */
        param: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        /**
         * The prompt's key, as `prompts` has it.
         */
        promptKey: string;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      export interface TimeLimitStop {
        /**
         * How many times the run has gone on by itself after a stretch.
         */
        automaticContinueCount: number;

        /**
         * The most times a run goes on by itself before it stops for you.
         */
        automaticContinuesMax: number;

        /**
         * The most continuing with the same cap costs: the cap less what the run has
         * spent. Null for a run with no cap. In millionths of a dollar.
         */
        continueAtMostUsdMicros: number | null;

        /**
         * The stages it finished, in the order it ran them. What they found is kept.
         */
        doneStages: Array<
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
        >;

        /**
         * All of this in plain words, to show as it is: where and why it stopped, what is
         * done, what continuing costs at most, and what finishing now gives.
         */
        message: string;

        /**
         * Why it did not go on by itself. CONTINUED_MOST_TIMES: it had already gone on by
         * itself `automaticContinuesMax` times. FINISH_REQUESTED: a member asked it to
         * finish. RUNS_PAUSED: Roark paused runs for maintenance. CREDIT_NOT_HELD: the
         * credit for the rest of its cap could not be held. BILLING_NOT_SETTLED: what it
         * had spent could not be charged yet. Null when no reason was kept: a run from
         * before runs went on by themselves, a re-run, a run with nothing left under its
         * cap, or one whose carry-on did not complete.
         */
        reason:
          | 'CONTINUED_MOST_TIMES'
          | 'FINISH_REQUESTED'
          | 'RUNS_PAUSED'
          | 'CREDIT_NOT_HELD'
          | 'BILLING_NOT_SETTLED'
          | null;

        /**
         * How long one stretch of a run lasts: 9 hours.
         */
        segmentHours: number;

        /**
         * The stage it stopped in.
         */
        stoppedIn:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
          | null;
      }
    }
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
     * The answers given to a result's open questions, and what they make of it
     */
    decisions: Data.Decisions | null;

    /**
     * What the verdict rests on, which is not always all that ran.
     * RECORDED_REQUESTS_ONLY: replayed recorded requests, and no model is recommended;
     * simulated conversations may still have been played and graded, and when they
     * were, the verdict summary says why none could be counted.
     * RECORDED_REQUESTS_AND_SIMULATION: simulated conversations count too. Null while
     * there is no result, and for an imported one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. While a re-run you started plays the answer the
     * verdict waits on, it reads "Re-running with your answer." Null while there is no
     * result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model each recorded name Roark does not know was run as, where one was named
     * at the start.
     */
    namedModels: Array<Data.NamedModel>;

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
     * PENDING and RUNNING: under way, ask again. A run goes on by itself after each
     * 9-hour stretch, with the same cap. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it. For
     * STOPPED_AT_TIME_LIMIT, `run.timeLimitStop` says why, what is done and what
     * continuing costs at most. CANCELLED: stopped by a person. COMPLETED: it has a
     * result. FAILED: see `run.failure`.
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
     * The answers given to a result's open questions, and what they make of it
     */
    export interface Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      effectiveVerdict: Decisions.EffectiveVerdict;

      progress: Decisions.Progress;

      /**
       * One per open question, in the result's order.
       */
      questions: Array<Decisions.Question>;
    }

    export namespace Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      export interface EffectiveVerdict {
        basis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';

        decisionOutcome: EffectiveVerdict.DecisionOutcome | null;

        headline: string;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine: string | null;

        waitingQuestionIds: Array<string>;
      }

      export namespace EffectiveVerdict {
        export interface DecisionOutcome {
          partVerdicts: Array<DecisionOutcome.PartVerdict>;

          syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

          verdict: DecisionOutcome.Verdict;

          when: { [key: string]: string };

          changeIds?: Array<string>;

          highlightIds?: Array<string>;

          takeaways?: Array<DecisionOutcome.Takeaway>;
        }

        export namespace DecisionOutcome {
          export interface PartVerdict {
            partId: string;

            verdict: PartVerdict.Verdict;
          }

          export namespace PartVerdict {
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

          export interface SyntheticOverride {
            candidateId: string | null;

            metRunCount: number;

            runCount: number;

            syntheticSetId: string;

            variant: 'UNCHANGED' | 'WITH_CHANGES';

            promptSet?: string;
          }

          export interface Verdict {
            headline: string;

            indicative: boolean;

            outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

            recommendedCandidateId: string | null;

            summary: string;

            summaryLine?: string;
          }

          export interface Takeaway {
            group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

            statement: string;

            evidence?: Takeaway.Evidence;

            figure?: string;
          }

          export namespace Takeaway {
            export interface Evidence {
              kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

              id?: string;
            }
          }
        }
      }

      export interface Progress {
        answered: number;

        total: number;

        waitingOnRerun: number;
      }

      export interface Question {
        /**
         * The current answer. Null: open.
         */
        answer: Question.Answer | null;

        answerable: boolean;

        /**
         * Every answer the question has had, newest first, the current one included.
         */
        history: Array<Question.History>;

        questionId: string;

        resultAnswerId: string | null;
      }

      export namespace Question {
        /**
         * The current answer. Null: open.
         */
        export interface Answer {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: Answer.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace Answer {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }

        export interface History {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: History.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace History {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }
      }
    }

    export interface NamedModel {
      model: string;

      recordedName: string;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * The answers given on an earlier result that this one was run with.
       */
      answersApplied: Array<Result.AnswersApplied>;

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      brief: Result.Brief | null;

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      callerDetails: Result.CallerDetails | null;

      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * Prompt changes written in the run: those kept, in order, then those dropped,
       * each with why.
       */
      changes: Array<Result.Change>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      /**
       * What the run could not test, and why.
       */
      coverageGaps: Array<Result.CoverageGap>;

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      currentModel: Result.CurrentModel;

      /**
       * The result for each combination of answers to the open questions that is already
       * known.
       */
      decisionOutcomes: Array<Result.DecisionOutcome>;

      /**
       * The files the result page offers to download, each with where to get its link.
       */
      downloads: Array<Result.Download>;

      /**
       * What the verdict rests on, which is not always all that ran: under
       * RECORDED_REQUESTS_ONLY, simulated conversations may still have been played and
       * graded, and `verdict.summary` then says why none could be counted. Null for an
       * imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * When the result was written (ISO 8601).
       */
      finishedAt: string;

      /**
       * Findings worth reading first, each with the part, the setting and the requests
       * it rests on.
       */
      highlights: Array<Result.Highlight>;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What to do next, each marked when it is to do before the move.
       */
      nextSteps: Array<Result.NextStep>;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page or with POST
       * /v1/model-migration/{migrationId}/question/{questionId}/answer.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * The same counts for the other settings, when the result counts them one by one.
       */
      otherRequestCounts: Array<Result.OtherRequestCount>;

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      outputLimit: Result.OutputLimit | null;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * MEASURED: the settings were compared as they are. REWRITTEN: prompt changes were
       * written and tested too, and at least one was kept. Roark tries prompt changes on
       * every run of a project where they are on, without being asked, and the settings
       * are still also compared as they are.
       */
      phase: 'MEASURED' | 'REWRITTEN';

      /**
       * Each prompt in the recordings, with its kind, its request counts and its
       * verdict.
       */
      prompts: Array<Result.Prompt>;

      /**
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      requestCounts: Result.RequestCounts;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      run: Result.Run;

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      speed: Result.Speed | null;

      /**
       * What the run cost you, in total and per stage.
       */
      spend: Result.Spend;

      /**
       * When the run started. Null when the result does not say (ISO 8601).
       */
      startedAt: string | null;

      /**
       * Who started the run. Null when the result does not say.
       */
      startedByName: string | null;

      /**
       * COMPLETED: every planned call was made. Otherwise the run stopped before that
       * and the result was written from what it had: STOPPED_AT_SPEND_CAP at its
       * spending cap, STOPPED_AT_TIME_LIMIT at its time limit, STOPPED_BY_MEMBER because
       * a member stopped it. `statusNote` says how it stopped, and whether it was
       * continued.
       */
      status: 'COMPLETED' | 'STOPPED_AT_SPEND_CAP' | 'STOPPED_AT_TIME_LIMIT' | 'STOPPED_BY_MEMBER';

      /**
       * The setting `requestCounts` is counted for. Null: the result names none. A run
       * Roark made then counts a request as the same only when every setting was; an
       * imported result may count one setting without saying which.
       */
      statusCandidateId: string | null;

      /**
       * How a run that stopped short stopped, and whether it went on past a stop:
       * carried itself on at its time limit, or was continued by a member. Null when it
       * did neither.
       */
      statusNote: string | null;

      /**
       * Made-up evidence beside the recorded requests, such as simulated conversations,
       * each case with its outcome per setting. Never counted with the recorded
       * requests.
       */
      syntheticSets: Array<Result.SyntheticSet>;

      /**
       * What you get from the move, in four groups: what stays comparable, what is
       * better, the speed and what is worse. Each with the figure it rests on and where
       * its evidence is.
       */
      takeaways: Array<Result.Takeaway>;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface AnswersApplied {
        answerId: string;

        questionId: string;
      }

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      export interface Brief {
        question: string;

        ran: Array<Brief.Ran>;
      }

      export namespace Brief {
        export interface Ran {
          statement: string;

          figure?: string;
        }
      }

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      export interface CallerDetails {
        kinds: Array<CallerDetails.Kind>;

        replacedValueCount: number;
      }

      export namespace CallerDetails {
        export interface Kind {
          count: number;

          label: string;
        }
      }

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

        costPer1000RequestsUsdMicros?: number;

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

      export interface Change {
        id: string;

        alsoPromptIds: Array<string>;

        brokenRequestCount: number;

        diff: Array<Change.Diff>;

        fixedRequestCount: number;

        number: number | null;

        partId: string;

        promptId: string;

        reason: string;

        requestIds: Array<string>;

        status: 'KEPT' | 'DISCARDED';

        title: string;

        candidateId?: string;

        effect?: Change.Effect;

        example?: Change.Example;

        summary?: string;

        syntheticEffect?: Change.SyntheticEffect;
      }

      export namespace Change {
        export interface Diff {
          kind: 'SKIP' | 'CONTEXT' | 'ADD' | 'REMOVE';

          text: string;
        }

        export interface Effect {
          after: number;

          before: number;

          checkId: string;

          of: number;
        }

        export interface Example {
          after: string;

          before: string;

          caseId?: string;

          conversationNumber?: number;

          requestId?: string;

          syntheticSetId?: string;

          turnNumber?: number;
        }

        export interface SyntheticEffect {
          after: number;

          before: number;

          of: number;

          syntheticSetId: string;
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

            notSettledCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          notSettledCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CoverageGap {
        detail: string;

        title: string;
      }

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      export interface CurrentModel {
        label: string;

        model: string;

        costCoverage?: CurrentModel.CostCoverage;

        costPer1000RequestsUsdMicros?: number;
      }

      export namespace CurrentModel {
        export interface CostCoverage {
          ofPromptCount: number;

          promptCount: number;
        }
      }

      export interface DecisionOutcome {
        partVerdicts: Array<DecisionOutcome.PartVerdict>;

        syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

        verdict: DecisionOutcome.Verdict;

        when: { [key: string]: string };

        changeIds?: Array<string>;

        highlightIds?: Array<string>;

        takeaways?: Array<DecisionOutcome.Takeaway>;
      }

      export namespace DecisionOutcome {
        export interface PartVerdict {
          partId: string;

          verdict: PartVerdict.Verdict;
        }

        export namespace PartVerdict {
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

        export interface SyntheticOverride {
          candidateId: string | null;

          metRunCount: number;

          runCount: number;

          syntheticSetId: string;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          promptSet?: string;
        }

        export interface Verdict {
          headline: string;

          indicative: boolean;

          outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

          recommendedCandidateId: string | null;

          summary: string;

          summaryLine?: string;
        }

        export interface Takeaway {
          group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

          statement: string;

          evidence?: Takeaway.Evidence;

          figure?: string;
        }

        export namespace Takeaway {
          export interface Evidence {
            kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

            id?: string;
          }
        }
      }

      export interface Download {
        description: string | null;

        fileName: string;

        kind: 'PROMPTS' | 'CHANGE_LIST' | 'RERUN_KIT' | 'TRANSCRIPTS';

        label: string;

        /**
         * GET it with your API key for a link to the file, as
         * `GET /v1/model-migration/{migrationId}/download/{kind}` returns it.
         */
        url: string;
      }

      export interface Highlight {
        detail: string;

        requests: Array<Highlight.Request>;

        syntheticSetIds: Array<string>;

        title: string;

        id?: string;

        candidateId?: string;

        kind?: 'WORSE' | 'TO_KNOW';

        partId?: string;
      }

      export namespace Highlight {
        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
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

      export interface NextStep {
        detail: string;

        title: string;

        beforeMove?: boolean;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM' | 'AMBIGUOUS';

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

          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          export interface Rerun {
            estimate: Rerun.Estimate;

            /**
             * The most the re-run may cost. Send it as `confirmedRerunUsdMicros` to start the
             * re-run with the answer. In millionths of a dollar.
             */
            highUsdMicros: number;

            /**
             * What the re-run is expected to cost: what the conversations it plays again cost
             * the first time. In millionths of a dollar.
             */
            lowUsdMicros: number;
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

      export interface OtherRequestCount {
        candidateId: string;

        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      export interface OutputLimit {
        engineTokens: number;

        recordedLimits: Array<OutputLimit.RecordedLimit>;

        settings: Array<OutputLimit.Setting>;
      }

      export namespace OutputLimit {
        export interface RecordedLimit {
          requestCount: number;

          tokens: number;
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          endedAtRecordedLimitCount: number;

          raisedRequestCount: number;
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

        probeNote?: string;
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

      export interface Prompt {
        id: string;

        changeCount: number;

        indicative: boolean;

        kind: 'AGENT' | 'ROUTER' | 'SHARED' | 'GUARD' | 'SIGNAL' | 'OTHER' | 'FILLER';

        name: string;

        requestCount: number;

        settledCount: number;

        verdict: Prompt.Verdict;

        after?: string;

        before?: string;

        description?: string;

        sharedByCount?: number;

        speedIndicative?: boolean;

        speedTimedRequestCount?: number;
      }

      export namespace Prompt {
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
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      export interface RequestCounts {
        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      export interface Run {
        candidateRunCount: number;

        controlRunCount: number;

        mayChange: Array<'AGENT_PROMPTS' | 'SHARED_RULES' | 'SURROUNDING_PROMPTS' | 'TOOL_DESCRIPTIONS'>;

        recordings: Run.Recordings;

        speedBudgetRatio: number;

        candidateSettings?: string;

        judge?: Run.Judge;

        methodNotes?: Array<Run.MethodNote>;

        simulatedConversations?: Run.SimulatedConversations;
      }

      export namespace Run {
        export interface Recordings {
          conversationCount: number;

          requestCount: number;

          source: 'TRACES' | 'UPLOAD' | 'HOSTED_AGENT';

          firstRecordedOn?: string;

          lastRecordedOn?: string;

          modality?: 'VOICE' | 'CHAT';
        }

        export interface Judge {
          label: string;

          model: string;

          settings?: string;
        }

        export interface MethodNote {
          detail: string;

          title: string;
        }

        export interface SimulatedConversations {
          gradedCount: number;

          notPlayedReason: 'SPEND_LIMIT' | 'OTHER' | null;

          plannedCount: number;

          playedCount: number;
        }
      }

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      export interface Speed {
        budgetRatio: number;

        measures: Array<Speed.Measure>;

        notes: Array<string>;

        primaryMeasureId: string;

        rows: Array<Speed.Row>;

        verdict: Speed.Verdict;
      }

      export namespace Speed {
        export interface Measure {
          id: string;

          currentColdSeconds: number | null;

          currentWarmSeconds: number | null;

          label: string;

          detail?: string;
        }

        export interface Row {
          cachedInputShare: number | null;

          candidateId: string | null;

          overBudget: boolean;

          roundTrips: number | null;

          roundTripsLevel: 'OK' | 'LOW' | 'BAD' | null;

          timings: Array<Row.Timing>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';
        }

        export namespace Row {
          export interface Timing {
            cold: Timing.Cold | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            measureId: string;

            warm: Timing.Warm | null;

            baseColdSeconds?: number;

            baseWarmSeconds?: number;

            coldTimedRequestCount?: number;

            timedRequestCount?: number;
          }

          export namespace Timing {
            export interface Cold {
              median: number;

              p10: number;

              p90: number;
            }

            export interface Warm {
              median: number;

              p10: number;

              p90: number;
            }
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
       * What the run cost you, in total and per stage.
       */
      export interface Spend {
        /**
         * The spending cap. Null when the run had none. In millionths of a dollar.
         */
        capUsdMicros: number | null;

        /**
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. Not a forecast; `spentUsdMicros` already includes it. In millionths
         * of a dollar. Null when the result does not say.
         */
        estimatedSpentUsdMicros: number | null;

        modelCallCount: number;

        /**
         * What the run cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stages: Array<Spend.Stage>;
      }

      export namespace Spend {
        export interface Stage {
          /**
           * The part of this stage's `spentUsdMicros` charged at what was held for a call,
           * because the provider returned no usage or price for it. 0 when every call
           * reported its usage, which is the usual case. Null when the result does not say.
           */
          estimatedSpentUsdMicros: number | null;

          label: string;

          modelCallCount: number;

          /**
           * What this stage cost you. In millionths of a dollar.
           */
          spentUsdMicros: number;
        }
      }

      export interface SyntheticSet {
        id: string;

        cases: Array<SyntheticSet.Case>;

        detail: string;

        kind: 'PROBE' | 'SIMULATION';

        partIds: Array<string>;

        promptIds: Array<string>;

        results: Array<SyntheticSet.Result>;

        title: string;

        basedOn?: SyntheticSet.BasedOn;
      }

      export namespace SyntheticSet {
        export interface Case {
          id: string;

          expected: string;

          title: string;

          group?: string;
        }

        export interface Result {
          candidateId: string | null;

          outcomes: Array<Result.Outcome>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          otherModel?: Result.OtherModel;

          promptSet?: string;
        }

        export namespace Result {
          export interface Outcome {
            caseId: string;

            met: boolean | null;

            did?: string;

            metRunCount?: number;

            runCount?: number;
          }

          export interface OtherModel {
            label: string;

            model: string;

            settings?: string;
          }
        }

        export interface BasedOn {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Takeaway {
        group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

        statement: string;

        evidence?: Takeaway.Evidence;

        figure?: string;
      }

      export namespace Takeaway {
        export interface Evidence {
          kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

          id?: string;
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
       * The answers whose re-run a confirmed cost starts now: send one with
       * `confirmedRerunUsdMicros`. Empty while the run cannot take a re-run, or the
       * project cannot start one from an answer.
       */
      answerRerunAnswers: Array<Run.AnswerRerunAnswer>;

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
       * Set after a continue while the run goes back through the stages it had already
       * done, up to the stage it was in when it was continued: the stage named here,
       * which `stage` reads too. Those stages send again only the calls that had not
       * answered, so the run is catching up on finished work for some minutes, not
       * starting over. Null otherwise.
       */
      catchingUpTo:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of `spentUsdMicros` charged at what was held for a call, because the
       * provider returned no usage or price for it: its answer broke off or went silent,
       * or came back without them. 0 when every call reported its usage, which is the
       * usual case. It is not a forecast of the spend, which is `estimateAtStart`, and
       * `spentUsdMicros` already includes it. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * Set while RUNNING when a member asked it to finish before the model in use had
       * answered every request: it writes its result as soon as that stage ends (ISO
       * 8601).
       */
      finishRequestedAt: string | null;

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
       * Where the run is. After a continue, while it goes back through the stages it had
       * already done, the stage it was in when it was continued, which `catchingUpTo`
       * also names. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures. A speed stage gives each
       * side's median time to its first token on agent turns, and how many timed
       * requests that median is of. The time limit is judged on each request's time
       * against the model in use's on the same request, so the result's speed figures
       * can differ from a ratio of two of these medians.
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

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      timeLimitStop: Run.TimeLimitStop | null;
    }

    export namespace Run {
      export interface AnswerRerunAnswer {
        answerId: string;

        questionId: string;
      }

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
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        promptChanges: EstimateAtStart.PromptChanges | null;

        questions: EstimateAtStart.Questions | null;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;

        judge?: EstimateAtStart.Judge | null;

        notSimulatedReason?:
          | 'HELPER_PROMPT'
          | 'SEVERAL_ROUTERS'
          | 'ROUTER_ANSWERS_NOT_GIVEN'
          | 'PROMPT_NOT_COMPARED'
          | 'AGENTS_NOT_HANDED_OVER'
          | 'TOO_MANY_GUESSES'
          | 'DOCUMENTED_PROMPT_NOT_BUILT'
          | null;

        probes?: EstimateAtStart.Probes | null;

        recordedHighUsdMicros?: number | null;
      }

      export namespace EstimateAtStart {
        export interface PromptChanges {
          budgetUsdMicros: number;

          checkBudgetUsdMicros: number | null;
        }

        export interface Questions {
          highUsdMicros: number;

          lowUsdMicros: number;
        }

        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }

        export interface Judge {
          budgetUsdMicros: number;

          model: string;

          reasoningEffort: string | null;
        }

        export interface Probes {
          budgetUsdMicros: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'PROVIDER_OUT_OF_CREDIT'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';

        /**
         * What happened, in plain words to show as it is: the cause where the run knows
         * it, else a general sentence.
         */
        headline: string;

        /**
         * What to do next, in plain words to show as it is: how continuing picks the run
         * up where it stopped, or why it cannot be continued.
         */
        nextStep: string;

        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        resultCause: Failure.ResultCause | null;
      }

      export namespace Failure {
        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        export interface ResultCause {
          /**
           * When it failed, as an ISO 8601 time.
           */
          at: string;

          /**
           * `RESULT_CHECK_FAILED`: the result it built does not pass its own check; `issues`
           * say where. `SCORES_MISSING`: a prompt's scores were not where scoring kept them.
           * `RUN_FILES_MISSING`: the run's plan, its index of requests or its set of
           * recorded requests is gone. `STORAGE_UNAVAILABLE`: the database or the file store
           * did not answer; continuing it usually writes the result. `OTHER`: any other
           * fault of our own.
           */
          cause:
            | 'RESULT_CHECK_FAILED'
            | 'SCORES_MISSING'
            | 'RUN_FILES_MISSING'
            | 'STORAGE_UNAVAILABLE'
            | 'OTHER';

          /**
           * `RESULT_CHECK_FAILED`: how many problems the check found. 0 otherwise.
           */
          issueCount: number;

          /**
           * `RESULT_CHECK_FAILED`: the first 20 problems, as the file and the place in it.
           * Never what the file says. Empty otherwise.
           */
          issues: Array<ResultCause.Issue>;

          /**
           * `SCORING`: scoring each answer against its recording. `WRITING_RESULT`: writing
           * the result.
           */
          stage: 'SCORING' | 'WRITING_RESULT';
        }

        export namespace ResultCause {
          export interface Issue {
            file: string;

            path: string;
          }
        }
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

        /**
         * Whether the platform has a fallback when the agent says nothing. Not asked, and
         * always `NOT_KNOWN`: nothing in a run uses it.
         */
        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';

        confirmedGuessIds?: Array<string>;
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | 'NOT_RECORDED' | null;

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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';

        /**
         * Scenario writing only: per agent prompt, the scenarios Roark wrote and dropped,
         * by reason. Absent in other stages, and on a run written before drops were kept.
         */
        drops?: Array<StageResult.Drop>;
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
            | 'CHANGES_DROPPED'
            | 'PROBE_SETS'
            | 'PROBES_WRITTEN'
            | 'PROBES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;

          promptKey?: string;
        }

        export interface Drop {
          /**
           * Scenarios dropped for this reason.
           */
          count: number;

          /**
           * A code that says more, such as how a play ended or why a request got no answer.
           */
          detail: string | null;

          /**
           * The agent prompt the scenarios were written for.
           */
          promptKey: string;

          /**
           * `NOT_A_SCENARIO`: not the shape asked for, or longer than a scenario may be.
           * `NOTHING_TO_GRADE`: no tool check and no expectation. `REPEATS_CALLER_DETAIL`:
           * it repeated a caller detail from the recorded conversations.
           * `OVER_PROMPT_LIMIT`: it came after the scenarios asked for per agent prompt.
           * `DRY_RUN_NOT_PLAYED`: its play on the model in use could not be kept after a
           * retry. `DRY_RUN_NOT_FINISHED`: a request of that play got no answer.
           * `DRY_RUN_NO_AGENT_TURN`: that play ended before any agent spoke.
           * `MISSING_FIXTURE`: that play still met a tool call with no answer after it was
           * repaired. `REPAIR_NOT_ANSWERED`: the request to repair it got no answer.
           * `REPAIR_UNUSABLE`: its repaired version did not read as a scenario.
           */
          reason:
            | 'NOT_A_SCENARIO'
            | 'NOTHING_TO_GRADE'
            | 'REPEATS_CALLER_DETAIL'
            | 'OVER_PROMPT_LIMIT'
            | 'DRY_RUN_NOT_PLAYED'
            | 'DRY_RUN_NOT_FINISHED'
            | 'DRY_RUN_NO_AGENT_TURN'
            | 'MISSING_FIXTURE'
            | 'START_AGENT_NOT_REACHED'
            | 'REPAIR_NOT_ANSWERED'
            | 'REPAIR_UNUSABLE';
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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'CHANGE_GATE'
          | 'PROBE_WRITING'
          | 'PROBE'
          | 'QUESTION_FINDING';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal.
         */
        errorClass: string | null;

        /**
         * The provider's message about the refusal, with every value it quoted from the
         * request but the parameter, and every link, taken out.
         */
        message: string | null;

        /**
         * The request parameter the provider names in its refusal.
         */
        param: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        /**
         * The prompt's key, as `prompts` has it.
         */
        promptKey: string;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      export interface TimeLimitStop {
        /**
         * How many times the run has gone on by itself after a stretch.
         */
        automaticContinueCount: number;

        /**
         * The most times a run goes on by itself before it stops for you.
         */
        automaticContinuesMax: number;

        /**
         * The most continuing with the same cap costs: the cap less what the run has
         * spent. Null for a run with no cap. In millionths of a dollar.
         */
        continueAtMostUsdMicros: number | null;

        /**
         * The stages it finished, in the order it ran them. What they found is kept.
         */
        doneStages: Array<
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
        >;

        /**
         * All of this in plain words, to show as it is: where and why it stopped, what is
         * done, what continuing costs at most, and what finishing now gives.
         */
        message: string;

        /**
         * Why it did not go on by itself. CONTINUED_MOST_TIMES: it had already gone on by
         * itself `automaticContinuesMax` times. FINISH_REQUESTED: a member asked it to
         * finish. RUNS_PAUSED: Roark paused runs for maintenance. CREDIT_NOT_HELD: the
         * credit for the rest of its cap could not be held. BILLING_NOT_SETTLED: what it
         * had spent could not be charged yet. Null when no reason was kept: a run from
         * before runs went on by themselves, a re-run, a run with nothing left under its
         * cap, or one whose carry-on did not complete.
         */
        reason:
          | 'CONTINUED_MOST_TIMES'
          | 'FINISH_REQUESTED'
          | 'RUNS_PAUSED'
          | 'CREDIT_NOT_HELD'
          | 'BILLING_NOT_SETTLED'
          | null;

        /**
         * How long one stretch of a run lasts: 9 hours.
         */
        segmentHours: number;

        /**
         * The stage it stopped in.
         */
        stoppedIn:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
          | null;
      }
    }
  }
}

export interface ModelMigrationClearAnswerResponse {
  /**
   * One model migration with its run and its result
   */
  data: ModelMigrationClearAnswerResponse.Data;
}

export namespace ModelMigrationClearAnswerResponse {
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
     * The answers given to a result's open questions, and what they make of it
     */
    decisions: Data.Decisions | null;

    /**
     * What the verdict rests on, which is not always all that ran.
     * RECORDED_REQUESTS_ONLY: replayed recorded requests, and no model is recommended;
     * simulated conversations may still have been played and graded, and when they
     * were, the verdict summary says why none could be counted.
     * RECORDED_REQUESTS_AND_SIMULATION: simulated conversations count too. Null while
     * there is no result, and for an imported one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. While a re-run you started plays the answer the
     * verdict waits on, it reads "Re-running with your answer." Null while there is no
     * result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model each recorded name Roark does not know was run as, where one was named
     * at the start.
     */
    namedModels: Array<Data.NamedModel>;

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
     * PENDING and RUNNING: under way, ask again. A run goes on by itself after each
     * 9-hour stretch, with the same cap. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it. For
     * STOPPED_AT_TIME_LIMIT, `run.timeLimitStop` says why, what is done and what
     * continuing costs at most. CANCELLED: stopped by a person. COMPLETED: it has a
     * result. FAILED: see `run.failure`.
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
     * The answers given to a result's open questions, and what they make of it
     */
    export interface Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      effectiveVerdict: Decisions.EffectiveVerdict;

      progress: Decisions.Progress;

      /**
       * One per open question, in the result's order.
       */
      questions: Array<Decisions.Question>;
    }

    export namespace Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      export interface EffectiveVerdict {
        basis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';

        decisionOutcome: EffectiveVerdict.DecisionOutcome | null;

        headline: string;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine: string | null;

        waitingQuestionIds: Array<string>;
      }

      export namespace EffectiveVerdict {
        export interface DecisionOutcome {
          partVerdicts: Array<DecisionOutcome.PartVerdict>;

          syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

          verdict: DecisionOutcome.Verdict;

          when: { [key: string]: string };

          changeIds?: Array<string>;

          highlightIds?: Array<string>;

          takeaways?: Array<DecisionOutcome.Takeaway>;
        }

        export namespace DecisionOutcome {
          export interface PartVerdict {
            partId: string;

            verdict: PartVerdict.Verdict;
          }

          export namespace PartVerdict {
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

          export interface SyntheticOverride {
            candidateId: string | null;

            metRunCount: number;

            runCount: number;

            syntheticSetId: string;

            variant: 'UNCHANGED' | 'WITH_CHANGES';

            promptSet?: string;
          }

          export interface Verdict {
            headline: string;

            indicative: boolean;

            outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

            recommendedCandidateId: string | null;

            summary: string;

            summaryLine?: string;
          }

          export interface Takeaway {
            group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

            statement: string;

            evidence?: Takeaway.Evidence;

            figure?: string;
          }

          export namespace Takeaway {
            export interface Evidence {
              kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

              id?: string;
            }
          }
        }
      }

      export interface Progress {
        answered: number;

        total: number;

        waitingOnRerun: number;
      }

      export interface Question {
        /**
         * The current answer. Null: open.
         */
        answer: Question.Answer | null;

        answerable: boolean;

        /**
         * Every answer the question has had, newest first, the current one included.
         */
        history: Array<Question.History>;

        questionId: string;

        resultAnswerId: string | null;
      }

      export namespace Question {
        /**
         * The current answer. Null: open.
         */
        export interface Answer {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: Answer.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace Answer {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }

        export interface History {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: History.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace History {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }
      }
    }

    export interface NamedModel {
      model: string;

      recordedName: string;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * The answers given on an earlier result that this one was run with.
       */
      answersApplied: Array<Result.AnswersApplied>;

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      brief: Result.Brief | null;

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      callerDetails: Result.CallerDetails | null;

      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * Prompt changes written in the run: those kept, in order, then those dropped,
       * each with why.
       */
      changes: Array<Result.Change>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      /**
       * What the run could not test, and why.
       */
      coverageGaps: Array<Result.CoverageGap>;

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      currentModel: Result.CurrentModel;

      /**
       * The result for each combination of answers to the open questions that is already
       * known.
       */
      decisionOutcomes: Array<Result.DecisionOutcome>;

      /**
       * The files the result page offers to download, each with where to get its link.
       */
      downloads: Array<Result.Download>;

      /**
       * What the verdict rests on, which is not always all that ran: under
       * RECORDED_REQUESTS_ONLY, simulated conversations may still have been played and
       * graded, and `verdict.summary` then says why none could be counted. Null for an
       * imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * When the result was written (ISO 8601).
       */
      finishedAt: string;

      /**
       * Findings worth reading first, each with the part, the setting and the requests
       * it rests on.
       */
      highlights: Array<Result.Highlight>;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What to do next, each marked when it is to do before the move.
       */
      nextSteps: Array<Result.NextStep>;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page or with POST
       * /v1/model-migration/{migrationId}/question/{questionId}/answer.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * The same counts for the other settings, when the result counts them one by one.
       */
      otherRequestCounts: Array<Result.OtherRequestCount>;

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      outputLimit: Result.OutputLimit | null;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * MEASURED: the settings were compared as they are. REWRITTEN: prompt changes were
       * written and tested too, and at least one was kept. Roark tries prompt changes on
       * every run of a project where they are on, without being asked, and the settings
       * are still also compared as they are.
       */
      phase: 'MEASURED' | 'REWRITTEN';

      /**
       * Each prompt in the recordings, with its kind, its request counts and its
       * verdict.
       */
      prompts: Array<Result.Prompt>;

      /**
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      requestCounts: Result.RequestCounts;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      run: Result.Run;

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      speed: Result.Speed | null;

      /**
       * What the run cost you, in total and per stage.
       */
      spend: Result.Spend;

      /**
       * When the run started. Null when the result does not say (ISO 8601).
       */
      startedAt: string | null;

      /**
       * Who started the run. Null when the result does not say.
       */
      startedByName: string | null;

      /**
       * COMPLETED: every planned call was made. Otherwise the run stopped before that
       * and the result was written from what it had: STOPPED_AT_SPEND_CAP at its
       * spending cap, STOPPED_AT_TIME_LIMIT at its time limit, STOPPED_BY_MEMBER because
       * a member stopped it. `statusNote` says how it stopped, and whether it was
       * continued.
       */
      status: 'COMPLETED' | 'STOPPED_AT_SPEND_CAP' | 'STOPPED_AT_TIME_LIMIT' | 'STOPPED_BY_MEMBER';

      /**
       * The setting `requestCounts` is counted for. Null: the result names none. A run
       * Roark made then counts a request as the same only when every setting was; an
       * imported result may count one setting without saying which.
       */
      statusCandidateId: string | null;

      /**
       * How a run that stopped short stopped, and whether it went on past a stop:
       * carried itself on at its time limit, or was continued by a member. Null when it
       * did neither.
       */
      statusNote: string | null;

      /**
       * Made-up evidence beside the recorded requests, such as simulated conversations,
       * each case with its outcome per setting. Never counted with the recorded
       * requests.
       */
      syntheticSets: Array<Result.SyntheticSet>;

      /**
       * What you get from the move, in four groups: what stays comparable, what is
       * better, the speed and what is worse. Each with the figure it rests on and where
       * its evidence is.
       */
      takeaways: Array<Result.Takeaway>;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface AnswersApplied {
        answerId: string;

        questionId: string;
      }

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      export interface Brief {
        question: string;

        ran: Array<Brief.Ran>;
      }

      export namespace Brief {
        export interface Ran {
          statement: string;

          figure?: string;
        }
      }

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      export interface CallerDetails {
        kinds: Array<CallerDetails.Kind>;

        replacedValueCount: number;
      }

      export namespace CallerDetails {
        export interface Kind {
          count: number;

          label: string;
        }
      }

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

        costPer1000RequestsUsdMicros?: number;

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

      export interface Change {
        id: string;

        alsoPromptIds: Array<string>;

        brokenRequestCount: number;

        diff: Array<Change.Diff>;

        fixedRequestCount: number;

        number: number | null;

        partId: string;

        promptId: string;

        reason: string;

        requestIds: Array<string>;

        status: 'KEPT' | 'DISCARDED';

        title: string;

        candidateId?: string;

        effect?: Change.Effect;

        example?: Change.Example;

        summary?: string;

        syntheticEffect?: Change.SyntheticEffect;
      }

      export namespace Change {
        export interface Diff {
          kind: 'SKIP' | 'CONTEXT' | 'ADD' | 'REMOVE';

          text: string;
        }

        export interface Effect {
          after: number;

          before: number;

          checkId: string;

          of: number;
        }

        export interface Example {
          after: string;

          before: string;

          caseId?: string;

          conversationNumber?: number;

          requestId?: string;

          syntheticSetId?: string;

          turnNumber?: number;
        }

        export interface SyntheticEffect {
          after: number;

          before: number;

          of: number;

          syntheticSetId: string;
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

            notSettledCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          notSettledCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CoverageGap {
        detail: string;

        title: string;
      }

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      export interface CurrentModel {
        label: string;

        model: string;

        costCoverage?: CurrentModel.CostCoverage;

        costPer1000RequestsUsdMicros?: number;
      }

      export namespace CurrentModel {
        export interface CostCoverage {
          ofPromptCount: number;

          promptCount: number;
        }
      }

      export interface DecisionOutcome {
        partVerdicts: Array<DecisionOutcome.PartVerdict>;

        syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

        verdict: DecisionOutcome.Verdict;

        when: { [key: string]: string };

        changeIds?: Array<string>;

        highlightIds?: Array<string>;

        takeaways?: Array<DecisionOutcome.Takeaway>;
      }

      export namespace DecisionOutcome {
        export interface PartVerdict {
          partId: string;

          verdict: PartVerdict.Verdict;
        }

        export namespace PartVerdict {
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

        export interface SyntheticOverride {
          candidateId: string | null;

          metRunCount: number;

          runCount: number;

          syntheticSetId: string;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          promptSet?: string;
        }

        export interface Verdict {
          headline: string;

          indicative: boolean;

          outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

          recommendedCandidateId: string | null;

          summary: string;

          summaryLine?: string;
        }

        export interface Takeaway {
          group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

          statement: string;

          evidence?: Takeaway.Evidence;

          figure?: string;
        }

        export namespace Takeaway {
          export interface Evidence {
            kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

            id?: string;
          }
        }
      }

      export interface Download {
        description: string | null;

        fileName: string;

        kind: 'PROMPTS' | 'CHANGE_LIST' | 'RERUN_KIT' | 'TRANSCRIPTS';

        label: string;

        /**
         * GET it with your API key for a link to the file, as
         * `GET /v1/model-migration/{migrationId}/download/{kind}` returns it.
         */
        url: string;
      }

      export interface Highlight {
        detail: string;

        requests: Array<Highlight.Request>;

        syntheticSetIds: Array<string>;

        title: string;

        id?: string;

        candidateId?: string;

        kind?: 'WORSE' | 'TO_KNOW';

        partId?: string;
      }

      export namespace Highlight {
        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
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

      export interface NextStep {
        detail: string;

        title: string;

        beforeMove?: boolean;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM' | 'AMBIGUOUS';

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

          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          export interface Rerun {
            estimate: Rerun.Estimate;

            /**
             * The most the re-run may cost. Send it as `confirmedRerunUsdMicros` to start the
             * re-run with the answer. In millionths of a dollar.
             */
            highUsdMicros: number;

            /**
             * What the re-run is expected to cost: what the conversations it plays again cost
             * the first time. In millionths of a dollar.
             */
            lowUsdMicros: number;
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

      export interface OtherRequestCount {
        candidateId: string;

        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      export interface OutputLimit {
        engineTokens: number;

        recordedLimits: Array<OutputLimit.RecordedLimit>;

        settings: Array<OutputLimit.Setting>;
      }

      export namespace OutputLimit {
        export interface RecordedLimit {
          requestCount: number;

          tokens: number;
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          endedAtRecordedLimitCount: number;

          raisedRequestCount: number;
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

        probeNote?: string;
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

      export interface Prompt {
        id: string;

        changeCount: number;

        indicative: boolean;

        kind: 'AGENT' | 'ROUTER' | 'SHARED' | 'GUARD' | 'SIGNAL' | 'OTHER' | 'FILLER';

        name: string;

        requestCount: number;

        settledCount: number;

        verdict: Prompt.Verdict;

        after?: string;

        before?: string;

        description?: string;

        sharedByCount?: number;

        speedIndicative?: boolean;

        speedTimedRequestCount?: number;
      }

      export namespace Prompt {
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
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      export interface RequestCounts {
        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      export interface Run {
        candidateRunCount: number;

        controlRunCount: number;

        mayChange: Array<'AGENT_PROMPTS' | 'SHARED_RULES' | 'SURROUNDING_PROMPTS' | 'TOOL_DESCRIPTIONS'>;

        recordings: Run.Recordings;

        speedBudgetRatio: number;

        candidateSettings?: string;

        judge?: Run.Judge;

        methodNotes?: Array<Run.MethodNote>;

        simulatedConversations?: Run.SimulatedConversations;
      }

      export namespace Run {
        export interface Recordings {
          conversationCount: number;

          requestCount: number;

          source: 'TRACES' | 'UPLOAD' | 'HOSTED_AGENT';

          firstRecordedOn?: string;

          lastRecordedOn?: string;

          modality?: 'VOICE' | 'CHAT';
        }

        export interface Judge {
          label: string;

          model: string;

          settings?: string;
        }

        export interface MethodNote {
          detail: string;

          title: string;
        }

        export interface SimulatedConversations {
          gradedCount: number;

          notPlayedReason: 'SPEND_LIMIT' | 'OTHER' | null;

          plannedCount: number;

          playedCount: number;
        }
      }

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      export interface Speed {
        budgetRatio: number;

        measures: Array<Speed.Measure>;

        notes: Array<string>;

        primaryMeasureId: string;

        rows: Array<Speed.Row>;

        verdict: Speed.Verdict;
      }

      export namespace Speed {
        export interface Measure {
          id: string;

          currentColdSeconds: number | null;

          currentWarmSeconds: number | null;

          label: string;

          detail?: string;
        }

        export interface Row {
          cachedInputShare: number | null;

          candidateId: string | null;

          overBudget: boolean;

          roundTrips: number | null;

          roundTripsLevel: 'OK' | 'LOW' | 'BAD' | null;

          timings: Array<Row.Timing>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';
        }

        export namespace Row {
          export interface Timing {
            cold: Timing.Cold | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            measureId: string;

            warm: Timing.Warm | null;

            baseColdSeconds?: number;

            baseWarmSeconds?: number;

            coldTimedRequestCount?: number;

            timedRequestCount?: number;
          }

          export namespace Timing {
            export interface Cold {
              median: number;

              p10: number;

              p90: number;
            }

            export interface Warm {
              median: number;

              p10: number;

              p90: number;
            }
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
       * What the run cost you, in total and per stage.
       */
      export interface Spend {
        /**
         * The spending cap. Null when the run had none. In millionths of a dollar.
         */
        capUsdMicros: number | null;

        /**
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. Not a forecast; `spentUsdMicros` already includes it. In millionths
         * of a dollar. Null when the result does not say.
         */
        estimatedSpentUsdMicros: number | null;

        modelCallCount: number;

        /**
         * What the run cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stages: Array<Spend.Stage>;
      }

      export namespace Spend {
        export interface Stage {
          /**
           * The part of this stage's `spentUsdMicros` charged at what was held for a call,
           * because the provider returned no usage or price for it. 0 when every call
           * reported its usage, which is the usual case. Null when the result does not say.
           */
          estimatedSpentUsdMicros: number | null;

          label: string;

          modelCallCount: number;

          /**
           * What this stage cost you. In millionths of a dollar.
           */
          spentUsdMicros: number;
        }
      }

      export interface SyntheticSet {
        id: string;

        cases: Array<SyntheticSet.Case>;

        detail: string;

        kind: 'PROBE' | 'SIMULATION';

        partIds: Array<string>;

        promptIds: Array<string>;

        results: Array<SyntheticSet.Result>;

        title: string;

        basedOn?: SyntheticSet.BasedOn;
      }

      export namespace SyntheticSet {
        export interface Case {
          id: string;

          expected: string;

          title: string;

          group?: string;
        }

        export interface Result {
          candidateId: string | null;

          outcomes: Array<Result.Outcome>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          otherModel?: Result.OtherModel;

          promptSet?: string;
        }

        export namespace Result {
          export interface Outcome {
            caseId: string;

            met: boolean | null;

            did?: string;

            metRunCount?: number;

            runCount?: number;
          }

          export interface OtherModel {
            label: string;

            model: string;

            settings?: string;
          }
        }

        export interface BasedOn {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Takeaway {
        group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

        statement: string;

        evidence?: Takeaway.Evidence;

        figure?: string;
      }

      export namespace Takeaway {
        export interface Evidence {
          kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

          id?: string;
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
       * The answers whose re-run a confirmed cost starts now: send one with
       * `confirmedRerunUsdMicros`. Empty while the run cannot take a re-run, or the
       * project cannot start one from an answer.
       */
      answerRerunAnswers: Array<Run.AnswerRerunAnswer>;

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
       * Set after a continue while the run goes back through the stages it had already
       * done, up to the stage it was in when it was continued: the stage named here,
       * which `stage` reads too. Those stages send again only the calls that had not
       * answered, so the run is catching up on finished work for some minutes, not
       * starting over. Null otherwise.
       */
      catchingUpTo:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of `spentUsdMicros` charged at what was held for a call, because the
       * provider returned no usage or price for it: its answer broke off or went silent,
       * or came back without them. 0 when every call reported its usage, which is the
       * usual case. It is not a forecast of the spend, which is `estimateAtStart`, and
       * `spentUsdMicros` already includes it. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * Set while RUNNING when a member asked it to finish before the model in use had
       * answered every request: it writes its result as soon as that stage ends (ISO
       * 8601).
       */
      finishRequestedAt: string | null;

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
       * Where the run is. After a continue, while it goes back through the stages it had
       * already done, the stage it was in when it was continued, which `catchingUpTo`
       * also names. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures. A speed stage gives each
       * side's median time to its first token on agent turns, and how many timed
       * requests that median is of. The time limit is judged on each request's time
       * against the model in use's on the same request, so the result's speed figures
       * can differ from a ratio of two of these medians.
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

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      timeLimitStop: Run.TimeLimitStop | null;
    }

    export namespace Run {
      export interface AnswerRerunAnswer {
        answerId: string;

        questionId: string;
      }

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
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        promptChanges: EstimateAtStart.PromptChanges | null;

        questions: EstimateAtStart.Questions | null;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;

        judge?: EstimateAtStart.Judge | null;

        notSimulatedReason?:
          | 'HELPER_PROMPT'
          | 'SEVERAL_ROUTERS'
          | 'ROUTER_ANSWERS_NOT_GIVEN'
          | 'PROMPT_NOT_COMPARED'
          | 'AGENTS_NOT_HANDED_OVER'
          | 'TOO_MANY_GUESSES'
          | 'DOCUMENTED_PROMPT_NOT_BUILT'
          | null;

        probes?: EstimateAtStart.Probes | null;

        recordedHighUsdMicros?: number | null;
      }

      export namespace EstimateAtStart {
        export interface PromptChanges {
          budgetUsdMicros: number;

          checkBudgetUsdMicros: number | null;
        }

        export interface Questions {
          highUsdMicros: number;

          lowUsdMicros: number;
        }

        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }

        export interface Judge {
          budgetUsdMicros: number;

          model: string;

          reasoningEffort: string | null;
        }

        export interface Probes {
          budgetUsdMicros: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'PROVIDER_OUT_OF_CREDIT'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';

        /**
         * What happened, in plain words to show as it is: the cause where the run knows
         * it, else a general sentence.
         */
        headline: string;

        /**
         * What to do next, in plain words to show as it is: how continuing picks the run
         * up where it stopped, or why it cannot be continued.
         */
        nextStep: string;

        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        resultCause: Failure.ResultCause | null;
      }

      export namespace Failure {
        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        export interface ResultCause {
          /**
           * When it failed, as an ISO 8601 time.
           */
          at: string;

          /**
           * `RESULT_CHECK_FAILED`: the result it built does not pass its own check; `issues`
           * say where. `SCORES_MISSING`: a prompt's scores were not where scoring kept them.
           * `RUN_FILES_MISSING`: the run's plan, its index of requests or its set of
           * recorded requests is gone. `STORAGE_UNAVAILABLE`: the database or the file store
           * did not answer; continuing it usually writes the result. `OTHER`: any other
           * fault of our own.
           */
          cause:
            | 'RESULT_CHECK_FAILED'
            | 'SCORES_MISSING'
            | 'RUN_FILES_MISSING'
            | 'STORAGE_UNAVAILABLE'
            | 'OTHER';

          /**
           * `RESULT_CHECK_FAILED`: how many problems the check found. 0 otherwise.
           */
          issueCount: number;

          /**
           * `RESULT_CHECK_FAILED`: the first 20 problems, as the file and the place in it.
           * Never what the file says. Empty otherwise.
           */
          issues: Array<ResultCause.Issue>;

          /**
           * `SCORING`: scoring each answer against its recording. `WRITING_RESULT`: writing
           * the result.
           */
          stage: 'SCORING' | 'WRITING_RESULT';
        }

        export namespace ResultCause {
          export interface Issue {
            file: string;

            path: string;
          }
        }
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

        /**
         * Whether the platform has a fallback when the agent says nothing. Not asked, and
         * always `NOT_KNOWN`: nothing in a run uses it.
         */
        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';

        confirmedGuessIds?: Array<string>;
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | 'NOT_RECORDED' | null;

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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';

        /**
         * Scenario writing only: per agent prompt, the scenarios Roark wrote and dropped,
         * by reason. Absent in other stages, and on a run written before drops were kept.
         */
        drops?: Array<StageResult.Drop>;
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
            | 'CHANGES_DROPPED'
            | 'PROBE_SETS'
            | 'PROBES_WRITTEN'
            | 'PROBES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;

          promptKey?: string;
        }

        export interface Drop {
          /**
           * Scenarios dropped for this reason.
           */
          count: number;

          /**
           * A code that says more, such as how a play ended or why a request got no answer.
           */
          detail: string | null;

          /**
           * The agent prompt the scenarios were written for.
           */
          promptKey: string;

          /**
           * `NOT_A_SCENARIO`: not the shape asked for, or longer than a scenario may be.
           * `NOTHING_TO_GRADE`: no tool check and no expectation. `REPEATS_CALLER_DETAIL`:
           * it repeated a caller detail from the recorded conversations.
           * `OVER_PROMPT_LIMIT`: it came after the scenarios asked for per agent prompt.
           * `DRY_RUN_NOT_PLAYED`: its play on the model in use could not be kept after a
           * retry. `DRY_RUN_NOT_FINISHED`: a request of that play got no answer.
           * `DRY_RUN_NO_AGENT_TURN`: that play ended before any agent spoke.
           * `MISSING_FIXTURE`: that play still met a tool call with no answer after it was
           * repaired. `REPAIR_NOT_ANSWERED`: the request to repair it got no answer.
           * `REPAIR_UNUSABLE`: its repaired version did not read as a scenario.
           */
          reason:
            | 'NOT_A_SCENARIO'
            | 'NOTHING_TO_GRADE'
            | 'REPEATS_CALLER_DETAIL'
            | 'OVER_PROMPT_LIMIT'
            | 'DRY_RUN_NOT_PLAYED'
            | 'DRY_RUN_NOT_FINISHED'
            | 'DRY_RUN_NO_AGENT_TURN'
            | 'MISSING_FIXTURE'
            | 'START_AGENT_NOT_REACHED'
            | 'REPAIR_NOT_ANSWERED'
            | 'REPAIR_UNUSABLE';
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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'CHANGE_GATE'
          | 'PROBE_WRITING'
          | 'PROBE'
          | 'QUESTION_FINDING';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal.
         */
        errorClass: string | null;

        /**
         * The provider's message about the refusal, with every value it quoted from the
         * request but the parameter, and every link, taken out.
         */
        message: string | null;

        /**
         * The request parameter the provider names in its refusal.
         */
        param: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        /**
         * The prompt's key, as `prompts` has it.
         */
        promptKey: string;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      export interface TimeLimitStop {
        /**
         * How many times the run has gone on by itself after a stretch.
         */
        automaticContinueCount: number;

        /**
         * The most times a run goes on by itself before it stops for you.
         */
        automaticContinuesMax: number;

        /**
         * The most continuing with the same cap costs: the cap less what the run has
         * spent. Null for a run with no cap. In millionths of a dollar.
         */
        continueAtMostUsdMicros: number | null;

        /**
         * The stages it finished, in the order it ran them. What they found is kept.
         */
        doneStages: Array<
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
        >;

        /**
         * All of this in plain words, to show as it is: where and why it stopped, what is
         * done, what continuing costs at most, and what finishing now gives.
         */
        message: string;

        /**
         * Why it did not go on by itself. CONTINUED_MOST_TIMES: it had already gone on by
         * itself `automaticContinuesMax` times. FINISH_REQUESTED: a member asked it to
         * finish. RUNS_PAUSED: Roark paused runs for maintenance. CREDIT_NOT_HELD: the
         * credit for the rest of its cap could not be held. BILLING_NOT_SETTLED: what it
         * had spent could not be charged yet. Null when no reason was kept: a run from
         * before runs went on by themselves, a re-run, a run with nothing left under its
         * cap, or one whose carry-on did not complete.
         */
        reason:
          | 'CONTINUED_MOST_TIMES'
          | 'FINISH_REQUESTED'
          | 'RUNS_PAUSED'
          | 'CREDIT_NOT_HELD'
          | 'BILLING_NOT_SETTLED'
          | null;

        /**
         * How long one stretch of a run lasts: 9 hours.
         */
        segmentHours: number;

        /**
         * The stage it stopped in.
         */
        stoppedIn:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
          | null;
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
     * The answers given to a result's open questions, and what they make of it
     */
    decisions: Data.Decisions | null;

    /**
     * What the verdict rests on, which is not always all that ran.
     * RECORDED_REQUESTS_ONLY: replayed recorded requests, and no model is recommended;
     * simulated conversations may still have been played and graded, and when they
     * were, the verdict summary says why none could be counted.
     * RECORDED_REQUESTS_AND_SIMULATION: simulated conversations count too. Null while
     * there is no result, and for an imported one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. While a re-run you started plays the answer the
     * verdict waits on, it reads "Re-running with your answer." Null while there is no
     * result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model each recorded name Roark does not know was run as, where one was named
     * at the start.
     */
    namedModels: Array<Data.NamedModel>;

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
     * PENDING and RUNNING: under way, ask again. A run goes on by itself after each
     * 9-hour stretch, with the same cap. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it. For
     * STOPPED_AT_TIME_LIMIT, `run.timeLimitStop` says why, what is done and what
     * continuing costs at most. CANCELLED: stopped by a person. COMPLETED: it has a
     * result. FAILED: see `run.failure`.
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
     * The answers given to a result's open questions, and what they make of it
     */
    export interface Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      effectiveVerdict: Decisions.EffectiveVerdict;

      progress: Decisions.Progress;

      /**
       * One per open question, in the result's order.
       */
      questions: Array<Decisions.Question>;
    }

    export namespace Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      export interface EffectiveVerdict {
        basis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';

        decisionOutcome: EffectiveVerdict.DecisionOutcome | null;

        headline: string;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine: string | null;

        waitingQuestionIds: Array<string>;
      }

      export namespace EffectiveVerdict {
        export interface DecisionOutcome {
          partVerdicts: Array<DecisionOutcome.PartVerdict>;

          syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

          verdict: DecisionOutcome.Verdict;

          when: { [key: string]: string };

          changeIds?: Array<string>;

          highlightIds?: Array<string>;

          takeaways?: Array<DecisionOutcome.Takeaway>;
        }

        export namespace DecisionOutcome {
          export interface PartVerdict {
            partId: string;

            verdict: PartVerdict.Verdict;
          }

          export namespace PartVerdict {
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

          export interface SyntheticOverride {
            candidateId: string | null;

            metRunCount: number;

            runCount: number;

            syntheticSetId: string;

            variant: 'UNCHANGED' | 'WITH_CHANGES';

            promptSet?: string;
          }

          export interface Verdict {
            headline: string;

            indicative: boolean;

            outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

            recommendedCandidateId: string | null;

            summary: string;

            summaryLine?: string;
          }

          export interface Takeaway {
            group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

            statement: string;

            evidence?: Takeaway.Evidence;

            figure?: string;
          }

          export namespace Takeaway {
            export interface Evidence {
              kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

              id?: string;
            }
          }
        }
      }

      export interface Progress {
        answered: number;

        total: number;

        waitingOnRerun: number;
      }

      export interface Question {
        /**
         * The current answer. Null: open.
         */
        answer: Question.Answer | null;

        answerable: boolean;

        /**
         * Every answer the question has had, newest first, the current one included.
         */
        history: Array<Question.History>;

        questionId: string;

        resultAnswerId: string | null;
      }

      export namespace Question {
        /**
         * The current answer. Null: open.
         */
        export interface Answer {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: Answer.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace Answer {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }

        export interface History {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: History.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace History {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }
      }
    }

    export interface NamedModel {
      model: string;

      recordedName: string;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * The answers given on an earlier result that this one was run with.
       */
      answersApplied: Array<Result.AnswersApplied>;

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      brief: Result.Brief | null;

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      callerDetails: Result.CallerDetails | null;

      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * Prompt changes written in the run: those kept, in order, then those dropped,
       * each with why.
       */
      changes: Array<Result.Change>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      /**
       * What the run could not test, and why.
       */
      coverageGaps: Array<Result.CoverageGap>;

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      currentModel: Result.CurrentModel;

      /**
       * The result for each combination of answers to the open questions that is already
       * known.
       */
      decisionOutcomes: Array<Result.DecisionOutcome>;

      /**
       * The files the result page offers to download, each with where to get its link.
       */
      downloads: Array<Result.Download>;

      /**
       * What the verdict rests on, which is not always all that ran: under
       * RECORDED_REQUESTS_ONLY, simulated conversations may still have been played and
       * graded, and `verdict.summary` then says why none could be counted. Null for an
       * imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * When the result was written (ISO 8601).
       */
      finishedAt: string;

      /**
       * Findings worth reading first, each with the part, the setting and the requests
       * it rests on.
       */
      highlights: Array<Result.Highlight>;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What to do next, each marked when it is to do before the move.
       */
      nextSteps: Array<Result.NextStep>;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page or with POST
       * /v1/model-migration/{migrationId}/question/{questionId}/answer.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * The same counts for the other settings, when the result counts them one by one.
       */
      otherRequestCounts: Array<Result.OtherRequestCount>;

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      outputLimit: Result.OutputLimit | null;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * MEASURED: the settings were compared as they are. REWRITTEN: prompt changes were
       * written and tested too, and at least one was kept. Roark tries prompt changes on
       * every run of a project where they are on, without being asked, and the settings
       * are still also compared as they are.
       */
      phase: 'MEASURED' | 'REWRITTEN';

      /**
       * Each prompt in the recordings, with its kind, its request counts and its
       * verdict.
       */
      prompts: Array<Result.Prompt>;

      /**
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      requestCounts: Result.RequestCounts;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      run: Result.Run;

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      speed: Result.Speed | null;

      /**
       * What the run cost you, in total and per stage.
       */
      spend: Result.Spend;

      /**
       * When the run started. Null when the result does not say (ISO 8601).
       */
      startedAt: string | null;

      /**
       * Who started the run. Null when the result does not say.
       */
      startedByName: string | null;

      /**
       * COMPLETED: every planned call was made. Otherwise the run stopped before that
       * and the result was written from what it had: STOPPED_AT_SPEND_CAP at its
       * spending cap, STOPPED_AT_TIME_LIMIT at its time limit, STOPPED_BY_MEMBER because
       * a member stopped it. `statusNote` says how it stopped, and whether it was
       * continued.
       */
      status: 'COMPLETED' | 'STOPPED_AT_SPEND_CAP' | 'STOPPED_AT_TIME_LIMIT' | 'STOPPED_BY_MEMBER';

      /**
       * The setting `requestCounts` is counted for. Null: the result names none. A run
       * Roark made then counts a request as the same only when every setting was; an
       * imported result may count one setting without saying which.
       */
      statusCandidateId: string | null;

      /**
       * How a run that stopped short stopped, and whether it went on past a stop:
       * carried itself on at its time limit, or was continued by a member. Null when it
       * did neither.
       */
      statusNote: string | null;

      /**
       * Made-up evidence beside the recorded requests, such as simulated conversations,
       * each case with its outcome per setting. Never counted with the recorded
       * requests.
       */
      syntheticSets: Array<Result.SyntheticSet>;

      /**
       * What you get from the move, in four groups: what stays comparable, what is
       * better, the speed and what is worse. Each with the figure it rests on and where
       * its evidence is.
       */
      takeaways: Array<Result.Takeaway>;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface AnswersApplied {
        answerId: string;

        questionId: string;
      }

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      export interface Brief {
        question: string;

        ran: Array<Brief.Ran>;
      }

      export namespace Brief {
        export interface Ran {
          statement: string;

          figure?: string;
        }
      }

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      export interface CallerDetails {
        kinds: Array<CallerDetails.Kind>;

        replacedValueCount: number;
      }

      export namespace CallerDetails {
        export interface Kind {
          count: number;

          label: string;
        }
      }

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

        costPer1000RequestsUsdMicros?: number;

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

      export interface Change {
        id: string;

        alsoPromptIds: Array<string>;

        brokenRequestCount: number;

        diff: Array<Change.Diff>;

        fixedRequestCount: number;

        number: number | null;

        partId: string;

        promptId: string;

        reason: string;

        requestIds: Array<string>;

        status: 'KEPT' | 'DISCARDED';

        title: string;

        candidateId?: string;

        effect?: Change.Effect;

        example?: Change.Example;

        summary?: string;

        syntheticEffect?: Change.SyntheticEffect;
      }

      export namespace Change {
        export interface Diff {
          kind: 'SKIP' | 'CONTEXT' | 'ADD' | 'REMOVE';

          text: string;
        }

        export interface Effect {
          after: number;

          before: number;

          checkId: string;

          of: number;
        }

        export interface Example {
          after: string;

          before: string;

          caseId?: string;

          conversationNumber?: number;

          requestId?: string;

          syntheticSetId?: string;

          turnNumber?: number;
        }

        export interface SyntheticEffect {
          after: number;

          before: number;

          of: number;

          syntheticSetId: string;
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

            notSettledCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          notSettledCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CoverageGap {
        detail: string;

        title: string;
      }

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      export interface CurrentModel {
        label: string;

        model: string;

        costCoverage?: CurrentModel.CostCoverage;

        costPer1000RequestsUsdMicros?: number;
      }

      export namespace CurrentModel {
        export interface CostCoverage {
          ofPromptCount: number;

          promptCount: number;
        }
      }

      export interface DecisionOutcome {
        partVerdicts: Array<DecisionOutcome.PartVerdict>;

        syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

        verdict: DecisionOutcome.Verdict;

        when: { [key: string]: string };

        changeIds?: Array<string>;

        highlightIds?: Array<string>;

        takeaways?: Array<DecisionOutcome.Takeaway>;
      }

      export namespace DecisionOutcome {
        export interface PartVerdict {
          partId: string;

          verdict: PartVerdict.Verdict;
        }

        export namespace PartVerdict {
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

        export interface SyntheticOverride {
          candidateId: string | null;

          metRunCount: number;

          runCount: number;

          syntheticSetId: string;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          promptSet?: string;
        }

        export interface Verdict {
          headline: string;

          indicative: boolean;

          outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

          recommendedCandidateId: string | null;

          summary: string;

          summaryLine?: string;
        }

        export interface Takeaway {
          group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

          statement: string;

          evidence?: Takeaway.Evidence;

          figure?: string;
        }

        export namespace Takeaway {
          export interface Evidence {
            kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

            id?: string;
          }
        }
      }

      export interface Download {
        description: string | null;

        fileName: string;

        kind: 'PROMPTS' | 'CHANGE_LIST' | 'RERUN_KIT' | 'TRANSCRIPTS';

        label: string;

        /**
         * GET it with your API key for a link to the file, as
         * `GET /v1/model-migration/{migrationId}/download/{kind}` returns it.
         */
        url: string;
      }

      export interface Highlight {
        detail: string;

        requests: Array<Highlight.Request>;

        syntheticSetIds: Array<string>;

        title: string;

        id?: string;

        candidateId?: string;

        kind?: 'WORSE' | 'TO_KNOW';

        partId?: string;
      }

      export namespace Highlight {
        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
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

      export interface NextStep {
        detail: string;

        title: string;

        beforeMove?: boolean;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM' | 'AMBIGUOUS';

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

          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          export interface Rerun {
            estimate: Rerun.Estimate;

            /**
             * The most the re-run may cost. Send it as `confirmedRerunUsdMicros` to start the
             * re-run with the answer. In millionths of a dollar.
             */
            highUsdMicros: number;

            /**
             * What the re-run is expected to cost: what the conversations it plays again cost
             * the first time. In millionths of a dollar.
             */
            lowUsdMicros: number;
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

      export interface OtherRequestCount {
        candidateId: string;

        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      export interface OutputLimit {
        engineTokens: number;

        recordedLimits: Array<OutputLimit.RecordedLimit>;

        settings: Array<OutputLimit.Setting>;
      }

      export namespace OutputLimit {
        export interface RecordedLimit {
          requestCount: number;

          tokens: number;
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          endedAtRecordedLimitCount: number;

          raisedRequestCount: number;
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

        probeNote?: string;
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

      export interface Prompt {
        id: string;

        changeCount: number;

        indicative: boolean;

        kind: 'AGENT' | 'ROUTER' | 'SHARED' | 'GUARD' | 'SIGNAL' | 'OTHER' | 'FILLER';

        name: string;

        requestCount: number;

        settledCount: number;

        verdict: Prompt.Verdict;

        after?: string;

        before?: string;

        description?: string;

        sharedByCount?: number;

        speedIndicative?: boolean;

        speedTimedRequestCount?: number;
      }

      export namespace Prompt {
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
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      export interface RequestCounts {
        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      export interface Run {
        candidateRunCount: number;

        controlRunCount: number;

        mayChange: Array<'AGENT_PROMPTS' | 'SHARED_RULES' | 'SURROUNDING_PROMPTS' | 'TOOL_DESCRIPTIONS'>;

        recordings: Run.Recordings;

        speedBudgetRatio: number;

        candidateSettings?: string;

        judge?: Run.Judge;

        methodNotes?: Array<Run.MethodNote>;

        simulatedConversations?: Run.SimulatedConversations;
      }

      export namespace Run {
        export interface Recordings {
          conversationCount: number;

          requestCount: number;

          source: 'TRACES' | 'UPLOAD' | 'HOSTED_AGENT';

          firstRecordedOn?: string;

          lastRecordedOn?: string;

          modality?: 'VOICE' | 'CHAT';
        }

        export interface Judge {
          label: string;

          model: string;

          settings?: string;
        }

        export interface MethodNote {
          detail: string;

          title: string;
        }

        export interface SimulatedConversations {
          gradedCount: number;

          notPlayedReason: 'SPEND_LIMIT' | 'OTHER' | null;

          plannedCount: number;

          playedCount: number;
        }
      }

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      export interface Speed {
        budgetRatio: number;

        measures: Array<Speed.Measure>;

        notes: Array<string>;

        primaryMeasureId: string;

        rows: Array<Speed.Row>;

        verdict: Speed.Verdict;
      }

      export namespace Speed {
        export interface Measure {
          id: string;

          currentColdSeconds: number | null;

          currentWarmSeconds: number | null;

          label: string;

          detail?: string;
        }

        export interface Row {
          cachedInputShare: number | null;

          candidateId: string | null;

          overBudget: boolean;

          roundTrips: number | null;

          roundTripsLevel: 'OK' | 'LOW' | 'BAD' | null;

          timings: Array<Row.Timing>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';
        }

        export namespace Row {
          export interface Timing {
            cold: Timing.Cold | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            measureId: string;

            warm: Timing.Warm | null;

            baseColdSeconds?: number;

            baseWarmSeconds?: number;

            coldTimedRequestCount?: number;

            timedRequestCount?: number;
          }

          export namespace Timing {
            export interface Cold {
              median: number;

              p10: number;

              p90: number;
            }

            export interface Warm {
              median: number;

              p10: number;

              p90: number;
            }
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
       * What the run cost you, in total and per stage.
       */
      export interface Spend {
        /**
         * The spending cap. Null when the run had none. In millionths of a dollar.
         */
        capUsdMicros: number | null;

        /**
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. Not a forecast; `spentUsdMicros` already includes it. In millionths
         * of a dollar. Null when the result does not say.
         */
        estimatedSpentUsdMicros: number | null;

        modelCallCount: number;

        /**
         * What the run cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stages: Array<Spend.Stage>;
      }

      export namespace Spend {
        export interface Stage {
          /**
           * The part of this stage's `spentUsdMicros` charged at what was held for a call,
           * because the provider returned no usage or price for it. 0 when every call
           * reported its usage, which is the usual case. Null when the result does not say.
           */
          estimatedSpentUsdMicros: number | null;

          label: string;

          modelCallCount: number;

          /**
           * What this stage cost you. In millionths of a dollar.
           */
          spentUsdMicros: number;
        }
      }

      export interface SyntheticSet {
        id: string;

        cases: Array<SyntheticSet.Case>;

        detail: string;

        kind: 'PROBE' | 'SIMULATION';

        partIds: Array<string>;

        promptIds: Array<string>;

        results: Array<SyntheticSet.Result>;

        title: string;

        basedOn?: SyntheticSet.BasedOn;
      }

      export namespace SyntheticSet {
        export interface Case {
          id: string;

          expected: string;

          title: string;

          group?: string;
        }

        export interface Result {
          candidateId: string | null;

          outcomes: Array<Result.Outcome>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          otherModel?: Result.OtherModel;

          promptSet?: string;
        }

        export namespace Result {
          export interface Outcome {
            caseId: string;

            met: boolean | null;

            did?: string;

            metRunCount?: number;

            runCount?: number;
          }

          export interface OtherModel {
            label: string;

            model: string;

            settings?: string;
          }
        }

        export interface BasedOn {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Takeaway {
        group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

        statement: string;

        evidence?: Takeaway.Evidence;

        figure?: string;
      }

      export namespace Takeaway {
        export interface Evidence {
          kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

          id?: string;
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
       * The answers whose re-run a confirmed cost starts now: send one with
       * `confirmedRerunUsdMicros`. Empty while the run cannot take a re-run, or the
       * project cannot start one from an answer.
       */
      answerRerunAnswers: Array<Run.AnswerRerunAnswer>;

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
       * Set after a continue while the run goes back through the stages it had already
       * done, up to the stage it was in when it was continued: the stage named here,
       * which `stage` reads too. Those stages send again only the calls that had not
       * answered, so the run is catching up on finished work for some minutes, not
       * starting over. Null otherwise.
       */
      catchingUpTo:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of `spentUsdMicros` charged at what was held for a call, because the
       * provider returned no usage or price for it: its answer broke off or went silent,
       * or came back without them. 0 when every call reported its usage, which is the
       * usual case. It is not a forecast of the spend, which is `estimateAtStart`, and
       * `spentUsdMicros` already includes it. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * Set while RUNNING when a member asked it to finish before the model in use had
       * answered every request: it writes its result as soon as that stage ends (ISO
       * 8601).
       */
      finishRequestedAt: string | null;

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
       * Where the run is. After a continue, while it goes back through the stages it had
       * already done, the stage it was in when it was continued, which `catchingUpTo`
       * also names. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures. A speed stage gives each
       * side's median time to its first token on agent turns, and how many timed
       * requests that median is of. The time limit is judged on each request's time
       * against the model in use's on the same request, so the result's speed figures
       * can differ from a ratio of two of these medians.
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

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      timeLimitStop: Run.TimeLimitStop | null;
    }

    export namespace Run {
      export interface AnswerRerunAnswer {
        answerId: string;

        questionId: string;
      }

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
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        promptChanges: EstimateAtStart.PromptChanges | null;

        questions: EstimateAtStart.Questions | null;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;

        judge?: EstimateAtStart.Judge | null;

        notSimulatedReason?:
          | 'HELPER_PROMPT'
          | 'SEVERAL_ROUTERS'
          | 'ROUTER_ANSWERS_NOT_GIVEN'
          | 'PROMPT_NOT_COMPARED'
          | 'AGENTS_NOT_HANDED_OVER'
          | 'TOO_MANY_GUESSES'
          | 'DOCUMENTED_PROMPT_NOT_BUILT'
          | null;

        probes?: EstimateAtStart.Probes | null;

        recordedHighUsdMicros?: number | null;
      }

      export namespace EstimateAtStart {
        export interface PromptChanges {
          budgetUsdMicros: number;

          checkBudgetUsdMicros: number | null;
        }

        export interface Questions {
          highUsdMicros: number;

          lowUsdMicros: number;
        }

        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }

        export interface Judge {
          budgetUsdMicros: number;

          model: string;

          reasoningEffort: string | null;
        }

        export interface Probes {
          budgetUsdMicros: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'PROVIDER_OUT_OF_CREDIT'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';

        /**
         * What happened, in plain words to show as it is: the cause where the run knows
         * it, else a general sentence.
         */
        headline: string;

        /**
         * What to do next, in plain words to show as it is: how continuing picks the run
         * up where it stopped, or why it cannot be continued.
         */
        nextStep: string;

        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        resultCause: Failure.ResultCause | null;
      }

      export namespace Failure {
        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        export interface ResultCause {
          /**
           * When it failed, as an ISO 8601 time.
           */
          at: string;

          /**
           * `RESULT_CHECK_FAILED`: the result it built does not pass its own check; `issues`
           * say where. `SCORES_MISSING`: a prompt's scores were not where scoring kept them.
           * `RUN_FILES_MISSING`: the run's plan, its index of requests or its set of
           * recorded requests is gone. `STORAGE_UNAVAILABLE`: the database or the file store
           * did not answer; continuing it usually writes the result. `OTHER`: any other
           * fault of our own.
           */
          cause:
            | 'RESULT_CHECK_FAILED'
            | 'SCORES_MISSING'
            | 'RUN_FILES_MISSING'
            | 'STORAGE_UNAVAILABLE'
            | 'OTHER';

          /**
           * `RESULT_CHECK_FAILED`: how many problems the check found. 0 otherwise.
           */
          issueCount: number;

          /**
           * `RESULT_CHECK_FAILED`: the first 20 problems, as the file and the place in it.
           * Never what the file says. Empty otherwise.
           */
          issues: Array<ResultCause.Issue>;

          /**
           * `SCORING`: scoring each answer against its recording. `WRITING_RESULT`: writing
           * the result.
           */
          stage: 'SCORING' | 'WRITING_RESULT';
        }

        export namespace ResultCause {
          export interface Issue {
            file: string;

            path: string;
          }
        }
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

        /**
         * Whether the platform has a fallback when the agent says nothing. Not asked, and
         * always `NOT_KNOWN`: nothing in a run uses it.
         */
        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';

        confirmedGuessIds?: Array<string>;
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | 'NOT_RECORDED' | null;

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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';

        /**
         * Scenario writing only: per agent prompt, the scenarios Roark wrote and dropped,
         * by reason. Absent in other stages, and on a run written before drops were kept.
         */
        drops?: Array<StageResult.Drop>;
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
            | 'CHANGES_DROPPED'
            | 'PROBE_SETS'
            | 'PROBES_WRITTEN'
            | 'PROBES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;

          promptKey?: string;
        }

        export interface Drop {
          /**
           * Scenarios dropped for this reason.
           */
          count: number;

          /**
           * A code that says more, such as how a play ended or why a request got no answer.
           */
          detail: string | null;

          /**
           * The agent prompt the scenarios were written for.
           */
          promptKey: string;

          /**
           * `NOT_A_SCENARIO`: not the shape asked for, or longer than a scenario may be.
           * `NOTHING_TO_GRADE`: no tool check and no expectation. `REPEATS_CALLER_DETAIL`:
           * it repeated a caller detail from the recorded conversations.
           * `OVER_PROMPT_LIMIT`: it came after the scenarios asked for per agent prompt.
           * `DRY_RUN_NOT_PLAYED`: its play on the model in use could not be kept after a
           * retry. `DRY_RUN_NOT_FINISHED`: a request of that play got no answer.
           * `DRY_RUN_NO_AGENT_TURN`: that play ended before any agent spoke.
           * `MISSING_FIXTURE`: that play still met a tool call with no answer after it was
           * repaired. `REPAIR_NOT_ANSWERED`: the request to repair it got no answer.
           * `REPAIR_UNUSABLE`: its repaired version did not read as a scenario.
           */
          reason:
            | 'NOT_A_SCENARIO'
            | 'NOTHING_TO_GRADE'
            | 'REPEATS_CALLER_DETAIL'
            | 'OVER_PROMPT_LIMIT'
            | 'DRY_RUN_NOT_PLAYED'
            | 'DRY_RUN_NOT_FINISHED'
            | 'DRY_RUN_NO_AGENT_TURN'
            | 'MISSING_FIXTURE'
            | 'START_AGENT_NOT_REACHED'
            | 'REPAIR_NOT_ANSWERED'
            | 'REPAIR_UNUSABLE';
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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'CHANGE_GATE'
          | 'PROBE_WRITING'
          | 'PROBE'
          | 'QUESTION_FINDING';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal.
         */
        errorClass: string | null;

        /**
         * The provider's message about the refusal, with every value it quoted from the
         * request but the parameter, and every link, taken out.
         */
        message: string | null;

        /**
         * The request parameter the provider names in its refusal.
         */
        param: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        /**
         * The prompt's key, as `prompts` has it.
         */
        promptKey: string;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      export interface TimeLimitStop {
        /**
         * How many times the run has gone on by itself after a stretch.
         */
        automaticContinueCount: number;

        /**
         * The most times a run goes on by itself before it stops for you.
         */
        automaticContinuesMax: number;

        /**
         * The most continuing with the same cap costs: the cap less what the run has
         * spent. Null for a run with no cap. In millionths of a dollar.
         */
        continueAtMostUsdMicros: number | null;

        /**
         * The stages it finished, in the order it ran them. What they found is kept.
         */
        doneStages: Array<
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
        >;

        /**
         * All of this in plain words, to show as it is: where and why it stopped, what is
         * done, what continuing costs at most, and what finishing now gives.
         */
        message: string;

        /**
         * Why it did not go on by itself. CONTINUED_MOST_TIMES: it had already gone on by
         * itself `automaticContinuesMax` times. FINISH_REQUESTED: a member asked it to
         * finish. RUNS_PAUSED: Roark paused runs for maintenance. CREDIT_NOT_HELD: the
         * credit for the rest of its cap could not be held. BILLING_NOT_SETTLED: what it
         * had spent could not be charged yet. Null when no reason was kept: a run from
         * before runs went on by themselves, a re-run, a run with nothing left under its
         * cap, or one whose carry-on did not complete.
         */
        reason:
          | 'CONTINUED_MOST_TIMES'
          | 'FINISH_REQUESTED'
          | 'RUNS_PAUSED'
          | 'CREDIT_NOT_HELD'
          | 'BILLING_NOT_SETTLED'
          | null;

        /**
         * How long one stretch of a run lasts: 9 hours.
         */
        segmentHours: number;

        /**
         * The stage it stopped in.
         */
        stoppedIn:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
          | null;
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
     * The organization's spendable credit. Null for a key without `billing:read`;
     * `creditNotShownReason` then says so. In millionths of a dollar.
     */
    creditBalanceUsdMicros: number | null;

    /**
     * Set when `totalHighUsdMicros` is more than the organization's spendable credit.
     * Start holds the whole cap against credit, so a run started with a cap above the
     * credit is refused with `model_migration_insufficient_credits`. This is the
     * credit as the cap, with what it is likely to cover. Null while the credit holds
     * the top of the estimate, and while `creditBalanceUsdMicros` is null
     * (`creditNotShownReason` says why).
     */
    creditCap: Data.CreditCap | null;

    /**
     * Whether the organization's spendable credit holds `totalHighUsdMicros`, the top
     * of the estimate and the cap to start with. It does not answer for a lower cap
     * you choose: false means only that the top is more than the credit. Start holds
     * the whole cap against credit, so a run started with a cap the credit does not
     * hold is refused with `model_migration_insufficient_credits`. A yes or no with no
     * amount, for a credential that may start a run (`agent:update`, acting as a
     * person) or has `billing:read`; the balance itself, `creditBalanceUsdMicros`,
     * needs `billing:read`. Null for any other credential, and while Roark's charge is
     * not set (`chargeSet` false).
     */
    creditCoversCap: boolean | null;

    /**
     * Why `creditBalanceUsdMicros` and `creditCap` are null. `BILLING_READ_REQUIRED`:
     * this credential does not have `billing:read`, which `GET /v1/usage` also needs.
     * A credential that may start a run is still told, in `creditCoversCap`, whether
     * the credit holds the top of the estimate. The balance itself is on the Billing
     * page of the organization's settings in the Roark app, which the organization's
     * Owners and Admins, and members given billing access, can open. Null when they
     * are not withheld.
     */
    creditNotShownReason: 'BILLING_READ_REQUIRED' | null;

    /**
     * Set when `notSimulatedReason` is `DOCUMENTED_PROMPT_NOT_BUILT`: the agent prompt
     * that could not be built and the one reason. Null otherwise.
     */
    documentedNotBuilt: Data.DocumentedNotBuilt | null;

    /**
     * Roughly how long a run with these choices takes, from the calls each included
     * stage makes. A guide, not a limit: simulation and the stages counted at their
     * most vary from run to run. Null when the estimate counts no call.
     */
    duration: Data.Duration | null;

    /**
     * The agent prompts a simulation plays with a hand-over tool that can name the
     * agent already speaking. When it is not empty, ask what your platform does when
     * an agent hands the conversation over to itself, and send the answer on start as
     * `platformAnswers.handoverToSelf`. Left out, simulated conversations that hand
     * over to the same agent hold their setting back, and the result asks you. Empty
     * when the run would not simulate, and for a set checked before this was read.
     */
    handoverToSelfPromptKeys: Array<string>;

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
     * tells. `HELPER_PROMPT`: a helper prompt of a kind no simulated conversation
     * plays takes part, or the recorded requests of a signal do not show how it reads
     * the conversation or where its answers go; guards and fillers are left out of the
     * conversation. `SEVERAL_ROUTERS`: more than one router prompt takes part.
     * `ROUTER_ANSWERS_NOT_GIVEN`: some requests of the router do not say which agent
     * each answer leads to. `PROMPT_NOT_COMPARED`: a prompt is left out of the run.
     * `AGENTS_NOT_HANDED_OVER`: several agent prompts, no router, and no tool to hand
     * the conversation between them. `TOO_MANY_GUESSES`: the recordings leave more
     * points to confirm than a run takes answers for (50), so `simulationQuestions` is
     * empty and none can be confirmed. `DOCUMENTED_PROMPT_NOT_BUILT`: an agent prompt
     * has no recordings and its prompt could not be built from your documents;
     * `documentedNotBuilt` says which and why. Null when it may simulate, and for a
     * project whose runs do not simulate.
     */
    notSimulatedReason:
      | 'HELPER_PROMPT'
      | 'SEVERAL_ROUTERS'
      | 'ROUTER_ANSWERS_NOT_GIVEN'
      | 'PROMPT_NOT_COMPARED'
      | 'AGENTS_NOT_HANDED_OVER'
      | 'TOO_MANY_GUESSES'
      | 'DOCUMENTED_PROMPT_NOT_BUILT'
      | null;

    passes: Data.Passes;

    /**
     * The run's probes, counted in `stages` and the totals from nothing to their
     * budget: made-up requests written on one recorded turn where a setting differs on
     * only a few recorded requests, each run three times on the model in use and on
     * every setting. Their budget is fixed at the start. A run that finds no such
     * difference spends nothing on them. Null for a project whose runs write no
     * probes, or when they cannot be priced.
     */
    probes: Data.Probes | null;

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
     * The set was checked by an earlier version of the check and could not be checked
     * again: its file is gone, or a migration has used it. What this estimate counts
     * may be out of date; upload the file again for a current check.
     */
    replaySetCheckOutOfDate: boolean;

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
     * Best guesses about the recordings that a run simulates on only once you confirm
     * them: nothing in the recordings says otherwise, but they show it too few times
     * to be sure. Left unconfirmed, a `HANDOVER` or `SIGNAL_RECORD` guess means the
     * run plays no simulated conversations; a `SIGNAL_RECORD_TOOLS`, `ENDING_TOOL` or
     * `ROUTE` guess is left out and the run plays on without it. Answer them in
     * `simulationAnswers` when you start. Empty when the run would not simulate, and
     * for a project whose runs do not simulate.
     */
    simulationQuestions: Array<Data.SimulationQuestion>;

    /**
     * True when `simulation` is set but checking the set for simulated conversations
     * did not finish, so the estimate cannot say whether a run plays them: the run
     * decides when it starts, and its result says if it played none. False otherwise,
     * and for a project whose runs do not simulate.
     */
    simulationUnchecked: boolean;

    /**
     * The cost per kind of call.
     */
    stages: Array<Data.Stage>;

    /**
     * The model Roark guesses each recorded name it does not know stands for, in
     * alphabetical order of the name. A guess runs nothing: confirm it by sending it
     * in `namedModels`, or send the model the name really is.
     */
    suggestedNamedModels: Array<Data.SuggestedNamedModel>;

    totalCallCount: number;

    /**
     * What you pay for the run, high: twice the typical cost, more where a setting's
     * reasoning has not been measured, with room for the calls in flight, and the cap
     * to start with. A run that reaches its cap stops with what it has and can be
     * carried on at a higher one. In millionths of a dollar.
     */
    totalHighUsdMicros: number | null;

    /**
     * What you pay for the run, low. In millionths of a dollar.
     */
    totalLowUsdMicros: number | null;

    /**
     * Requests recorded under a name Roark does not know, run as the model
     * `namedModels` names for it, else as `currentModel`.
     */
    unknownRecordedNames: Array<Data.UnknownRecordedName>;

    /**
     * Recorded names Roark does not know that `namedModels` does not name, in
     * alphabetical order. Their requests run as `currentModel`: name them to run them
     * as another model.
     */
    unnamedRecordedNames: Array<string>;

    /**
     * Requests recorded on a model Roark has no price for. A start is refused.
     */
    unpricedRecordedModels: Array<Data.UnpricedRecordedModel>;
  }

  export namespace Data {
    /**
     * Set when `totalHighUsdMicros` is more than the organization's spendable credit.
     * Start holds the whole cap against credit, so a run started with a cap above the
     * credit is refused with `model_migration_insufficient_credits`. This is the
     * credit as the cap, with what it is likely to cover. Null while the credit holds
     * the top of the estimate, and while `creditBalanceUsdMicros` is null
     * (`creditNotShownReason` says why).
     */
    export interface CreditCap {
      /**
       * The organization's spendable credit, offered as the run's `spendCapUsdMicros`.
       * In millionths of a dollar.
       */
      capUsdMicros: number;

      /**
       * Each included stage, in the order of `stages`, with how far this cap is likely
       * to carry it.
       */
      stages: Array<CreditCap.Stage>;
    }

    export namespace CreditCap {
      export interface Stage {
        /**
         * `COVERED`: the cap holds this stage and every stage before it at their most.
         * `MAY_STOP_EARLY`: the cap may run out in this stage; the run stops there with
         * what it has, and its cap can be raised to carry on. `NOT_REACHED`: the stages
         * before it are likely to spend the cap.
         */
        coverage: 'COVERED' | 'MAY_STOP_EARLY' | 'NOT_REACHED';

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
          | 'CHANGE_GATE'
          | 'PROBE_WRITING'
          | 'PROBE'
          | 'QUESTION_FINDING';
      }
    }

    /**
     * Set when `notSimulatedReason` is `DOCUMENTED_PROMPT_NOT_BUILT`: the agent prompt
     * that could not be built and the one reason. Null otherwise.
     */
    export interface DocumentedNotBuilt {
      /**
       * `PROMPT_TEXT`: its prompt is not in your documents. `VALUES`: its prompt needs
       * values that none of your recorded requests gives.
       */
      missing: 'PROMPT_TEXT' | 'VALUES';

      /**
       * The agent prompt with no recordings.
       */
      promptKey: string;

      /**
       * `VALUES`: the values its prompt needs, at most five. Empty otherwise.
       */
      values: Array<string>;
    }

    /**
     * Roughly how long a run with these choices takes, from the calls each included
     * stage makes. A guide, not a limit: simulation and the stages counted at their
     * most vary from run to run. Null when the estimate counts no call.
     */
    export interface Duration {
      /**
       * The longer end of how long a run of this size takes.
       */
      highSeconds: number;

      /**
       * The shorter end of how long a run of this size takes.
       */
      lowSeconds: number;

      /**
       * How long one stretch of a run lasts (9 hours). A longer run goes on by itself
       * after each stretch, with the same cap, up to 3 times; see `run.timeLimitStop`.
       */
      segmentSeconds: number;
    }

    /**
     * The model in use, which every compared request is sent to as well.
     */
    export interface ModelInUse {
      callCount: number;

      /**
       * What you pay, high: twice the typical cost, more where a setting's reasoning has
       * not been measured, with room for the calls in flight. Null while Roark's charge
       * is not set. In millionths of a dollar.
       */
      highUsdMicros: number | null;

      /**
       * What you pay, low: the typical cost. Null while Roark's charge is not set. In
       * millionths of a dollar.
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

      /**
       * Times each timed request is sent warm to every side. A request's time is the
       * middle of its warm timings, so one slow answer does not decide the time limit.
       */
      speedWarmPassCount: number;
    }

    /**
     * The run's probes, counted in `stages` and the totals from nothing to their
     * budget: made-up requests written on one recorded turn where a setting differs on
     * only a few recorded requests, each run three times on the model in use and on
     * every setting. Their budget is fixed at the start. A run that finds no such
     * difference spends nothing on them. Null for a project whose runs write no
     * probes, or when they cannot be priced.
     */
    export interface Probes {
      /**
       * The most you pay for them. In millionths of a dollar.
       */
      budgetUsdMicros: number | null;

      /**
       * Calls a run makes for them at most.
       */
      callCount: number;

      /**
       * Probes a run writes at most, over every set.
       */
      caseCount: number;

      /**
       * Model cost of their budget. In millionths of a dollar.
       */
      modelCostBudgetUsdMicros: number;

      /**
       * Probe sets a run writes at most, one per difference.
       */
      setCount: number;
    }

    export interface PromptsOnOtherModel {
      baselineModel: string;

      /**
       * Set when Roark cannot run that model: the prompt is left out of the run.
       */
      problem: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | 'NOT_RECORDED' | null;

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
       * What you pay, high: twice the typical cost, more where a setting's reasoning has
       * not been measured, with room for the calls in flight. Null while Roark's charge
       * is not set. In millionths of a dollar.
       */
      highUsdMicros: number | null;

      /**
       * What you pay, low: the typical cost. Null while Roark's charge is not set. In
       * millionths of a dollar.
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

    export interface SimulationQuestion {
      /**
       * The same for the same guess about the same recordings.
       */
      id: string;

      /**
       * `HANDOVER`: the recorded calls of the tool made on its own, in an answer that
       * called no other tool that may hand over. `ENDING_TOOL`: the recorded calls of
       * the tool, after none of which the conversation went on. `ROUTE`: the recorded
       * times the router gave the answer. Null otherwise.
       */
      callCount: number | null;

      /**
       * `HANDOVER`: the recorded conversations those calls were made in. `ROUTE`: the
       * recorded conversations the router gave the answer in. Null otherwise.
       */
      conversationCount: number | null;

      /**
       * `HANDOVER`: a tool whose name names no agent hands the caller from one agent
       * prompt to another. `SIGNAL_RECORD`: a signal's note keeps a running record,
       * rebuilt from tool calls only. `SIGNAL_RECORD_TOOLS`: whether a signal's note
       * includes what the agent sends to tools no note in your recordings came after.
       * `ENDING_TOOL`: whether a tool ends the call that your recordings only ever call
       * beside another tool as the call ends. `ROUTE`: whether a router answer that
       * names no agent hands the caller to the agent your recordings show answering
       * after it.
       */
      kind: 'HANDOVER' | 'SIGNAL_RECORD' | 'SIGNAL_RECORD_TOOLS' | 'ENDING_TOOL' | 'ROUTE';

      /**
       * `SIGNAL_RECORD`: the notes Roark read from your recordings. Null otherwise.
       */
      noteCount: number | null;

      /**
       * `SIGNAL_RECORD_TOOLS`: the tools Roark guesses the signal's note leaves out.
       * Null otherwise.
       */
      otherToolNames: Array<string> | null;

      /**
       * `HANDOVER`: the agent prompt that calls the tool. `SIGNAL_RECORD` and
       * `SIGNAL_RECORD_TOOLS`: the signal prompt. `ENDING_TOOL`: the first agent prompt
       * that calls the tool. `ROUTE`: the router prompt.
       */
      promptKey: string;

      /**
       * The question in words, with what the recordings show.
       */
      question: string;

      /**
       * `SIGNAL_RECORD`: of the notes Roark read from your recordings, those the record
       * rebuilt from tool calls only matched. Null otherwise.
       */
      rebuiltNoteCount: number | null;

      /**
       * `ROUTE`: the router answer, as its map names it. Null otherwise.
       */
      routerAnswer: string | null;

      /**
       * `HANDOVER`: the agent prompt that answered next after every recorded call.
       * `ROUTE`: the agent prompt that answered the caller after every recorded time the
       * router gave the answer. Null otherwise.
       */
      toPromptKey: string | null;

      /**
       * `HANDOVER` and `ENDING_TOOL`: the tool. Null otherwise.
       */
      toolName: string | null;

      /**
       * `SIGNAL_RECORD_TOOLS`: the tools Roark guesses the signal's note includes what
       * the agent sent to, because each takes the same details as a tool it includes.
       * Null otherwise.
       */
      toolNames: Array<string> | null;
    }

    export interface Stage {
      callCount: number;

      /**
       * True for a stage of the simulated conversations: the count is what a typical run
       * makes, the low its typical cost and the high twice that. Those stages share one
       * budget, their highs summed (`simulation.budgetUsdMicros`). Also true for
       * `CHANGE_GATE` when it plays simulated conversations: the count is its tries at
       * their most, each conversation at its typical length.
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
        | 'CHANGE_GATE'
        | 'PROBE_WRITING'
        | 'PROBE'
        | 'QUESTION_FINDING';
    }

    export interface SuggestedNamedModel {
      model: string;

      recordedName: string;
    }

    export interface UnknownRecordedName {
      /**
       * The model its requests run as.
       */
      model: string;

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
     * The answers given to a result's open questions, and what they make of it
     */
    decisions: Data.Decisions | null;

    /**
     * What the verdict rests on, which is not always all that ran.
     * RECORDED_REQUESTS_ONLY: replayed recorded requests, and no model is recommended;
     * simulated conversations may still have been played and graded, and when they
     * were, the verdict summary says why none could be counted.
     * RECORDED_REQUESTS_AND_SIMULATION: simulated conversations count too. Null while
     * there is no result, and for an imported one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. While a re-run you started plays the answer the
     * verdict waits on, it reads "Re-running with your answer." Null while there is no
     * result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model each recorded name Roark does not know was run as, where one was named
     * at the start.
     */
    namedModels: Array<Data.NamedModel>;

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
     * PENDING and RUNNING: under way, ask again. A run goes on by itself after each
     * 9-hour stretch, with the same cap. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it. For
     * STOPPED_AT_TIME_LIMIT, `run.timeLimitStop` says why, what is done and what
     * continuing costs at most. CANCELLED: stopped by a person. COMPLETED: it has a
     * result. FAILED: see `run.failure`.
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
     * The answers given to a result's open questions, and what they make of it
     */
    export interface Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      effectiveVerdict: Decisions.EffectiveVerdict;

      progress: Decisions.Progress;

      /**
       * One per open question, in the result's order.
       */
      questions: Array<Decisions.Question>;
    }

    export namespace Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      export interface EffectiveVerdict {
        basis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';

        decisionOutcome: EffectiveVerdict.DecisionOutcome | null;

        headline: string;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine: string | null;

        waitingQuestionIds: Array<string>;
      }

      export namespace EffectiveVerdict {
        export interface DecisionOutcome {
          partVerdicts: Array<DecisionOutcome.PartVerdict>;

          syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

          verdict: DecisionOutcome.Verdict;

          when: { [key: string]: string };

          changeIds?: Array<string>;

          highlightIds?: Array<string>;

          takeaways?: Array<DecisionOutcome.Takeaway>;
        }

        export namespace DecisionOutcome {
          export interface PartVerdict {
            partId: string;

            verdict: PartVerdict.Verdict;
          }

          export namespace PartVerdict {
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

          export interface SyntheticOverride {
            candidateId: string | null;

            metRunCount: number;

            runCount: number;

            syntheticSetId: string;

            variant: 'UNCHANGED' | 'WITH_CHANGES';

            promptSet?: string;
          }

          export interface Verdict {
            headline: string;

            indicative: boolean;

            outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

            recommendedCandidateId: string | null;

            summary: string;

            summaryLine?: string;
          }

          export interface Takeaway {
            group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

            statement: string;

            evidence?: Takeaway.Evidence;

            figure?: string;
          }

          export namespace Takeaway {
            export interface Evidence {
              kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

              id?: string;
            }
          }
        }
      }

      export interface Progress {
        answered: number;

        total: number;

        waitingOnRerun: number;
      }

      export interface Question {
        /**
         * The current answer. Null: open.
         */
        answer: Question.Answer | null;

        answerable: boolean;

        /**
         * Every answer the question has had, newest first, the current one included.
         */
        history: Array<Question.History>;

        questionId: string;

        resultAnswerId: string | null;
      }

      export namespace Question {
        /**
         * The current answer. Null: open.
         */
        export interface Answer {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: Answer.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace Answer {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }

        export interface History {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: History.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace History {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }
      }
    }

    export interface NamedModel {
      model: string;

      recordedName: string;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * The answers given on an earlier result that this one was run with.
       */
      answersApplied: Array<Result.AnswersApplied>;

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      brief: Result.Brief | null;

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      callerDetails: Result.CallerDetails | null;

      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * Prompt changes written in the run: those kept, in order, then those dropped,
       * each with why.
       */
      changes: Array<Result.Change>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      /**
       * What the run could not test, and why.
       */
      coverageGaps: Array<Result.CoverageGap>;

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      currentModel: Result.CurrentModel;

      /**
       * The result for each combination of answers to the open questions that is already
       * known.
       */
      decisionOutcomes: Array<Result.DecisionOutcome>;

      /**
       * The files the result page offers to download, each with where to get its link.
       */
      downloads: Array<Result.Download>;

      /**
       * What the verdict rests on, which is not always all that ran: under
       * RECORDED_REQUESTS_ONLY, simulated conversations may still have been played and
       * graded, and `verdict.summary` then says why none could be counted. Null for an
       * imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * When the result was written (ISO 8601).
       */
      finishedAt: string;

      /**
       * Findings worth reading first, each with the part, the setting and the requests
       * it rests on.
       */
      highlights: Array<Result.Highlight>;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What to do next, each marked when it is to do before the move.
       */
      nextSteps: Array<Result.NextStep>;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page or with POST
       * /v1/model-migration/{migrationId}/question/{questionId}/answer.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * The same counts for the other settings, when the result counts them one by one.
       */
      otherRequestCounts: Array<Result.OtherRequestCount>;

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      outputLimit: Result.OutputLimit | null;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * MEASURED: the settings were compared as they are. REWRITTEN: prompt changes were
       * written and tested too, and at least one was kept. Roark tries prompt changes on
       * every run of a project where they are on, without being asked, and the settings
       * are still also compared as they are.
       */
      phase: 'MEASURED' | 'REWRITTEN';

      /**
       * Each prompt in the recordings, with its kind, its request counts and its
       * verdict.
       */
      prompts: Array<Result.Prompt>;

      /**
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      requestCounts: Result.RequestCounts;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      run: Result.Run;

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      speed: Result.Speed | null;

      /**
       * What the run cost you, in total and per stage.
       */
      spend: Result.Spend;

      /**
       * When the run started. Null when the result does not say (ISO 8601).
       */
      startedAt: string | null;

      /**
       * Who started the run. Null when the result does not say.
       */
      startedByName: string | null;

      /**
       * COMPLETED: every planned call was made. Otherwise the run stopped before that
       * and the result was written from what it had: STOPPED_AT_SPEND_CAP at its
       * spending cap, STOPPED_AT_TIME_LIMIT at its time limit, STOPPED_BY_MEMBER because
       * a member stopped it. `statusNote` says how it stopped, and whether it was
       * continued.
       */
      status: 'COMPLETED' | 'STOPPED_AT_SPEND_CAP' | 'STOPPED_AT_TIME_LIMIT' | 'STOPPED_BY_MEMBER';

      /**
       * The setting `requestCounts` is counted for. Null: the result names none. A run
       * Roark made then counts a request as the same only when every setting was; an
       * imported result may count one setting without saying which.
       */
      statusCandidateId: string | null;

      /**
       * How a run that stopped short stopped, and whether it went on past a stop:
       * carried itself on at its time limit, or was continued by a member. Null when it
       * did neither.
       */
      statusNote: string | null;

      /**
       * Made-up evidence beside the recorded requests, such as simulated conversations,
       * each case with its outcome per setting. Never counted with the recorded
       * requests.
       */
      syntheticSets: Array<Result.SyntheticSet>;

      /**
       * What you get from the move, in four groups: what stays comparable, what is
       * better, the speed and what is worse. Each with the figure it rests on and where
       * its evidence is.
       */
      takeaways: Array<Result.Takeaway>;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface AnswersApplied {
        answerId: string;

        questionId: string;
      }

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      export interface Brief {
        question: string;

        ran: Array<Brief.Ran>;
      }

      export namespace Brief {
        export interface Ran {
          statement: string;

          figure?: string;
        }
      }

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      export interface CallerDetails {
        kinds: Array<CallerDetails.Kind>;

        replacedValueCount: number;
      }

      export namespace CallerDetails {
        export interface Kind {
          count: number;

          label: string;
        }
      }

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

        costPer1000RequestsUsdMicros?: number;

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

      export interface Change {
        id: string;

        alsoPromptIds: Array<string>;

        brokenRequestCount: number;

        diff: Array<Change.Diff>;

        fixedRequestCount: number;

        number: number | null;

        partId: string;

        promptId: string;

        reason: string;

        requestIds: Array<string>;

        status: 'KEPT' | 'DISCARDED';

        title: string;

        candidateId?: string;

        effect?: Change.Effect;

        example?: Change.Example;

        summary?: string;

        syntheticEffect?: Change.SyntheticEffect;
      }

      export namespace Change {
        export interface Diff {
          kind: 'SKIP' | 'CONTEXT' | 'ADD' | 'REMOVE';

          text: string;
        }

        export interface Effect {
          after: number;

          before: number;

          checkId: string;

          of: number;
        }

        export interface Example {
          after: string;

          before: string;

          caseId?: string;

          conversationNumber?: number;

          requestId?: string;

          syntheticSetId?: string;

          turnNumber?: number;
        }

        export interface SyntheticEffect {
          after: number;

          before: number;

          of: number;

          syntheticSetId: string;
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

            notSettledCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          notSettledCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CoverageGap {
        detail: string;

        title: string;
      }

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      export interface CurrentModel {
        label: string;

        model: string;

        costCoverage?: CurrentModel.CostCoverage;

        costPer1000RequestsUsdMicros?: number;
      }

      export namespace CurrentModel {
        export interface CostCoverage {
          ofPromptCount: number;

          promptCount: number;
        }
      }

      export interface DecisionOutcome {
        partVerdicts: Array<DecisionOutcome.PartVerdict>;

        syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

        verdict: DecisionOutcome.Verdict;

        when: { [key: string]: string };

        changeIds?: Array<string>;

        highlightIds?: Array<string>;

        takeaways?: Array<DecisionOutcome.Takeaway>;
      }

      export namespace DecisionOutcome {
        export interface PartVerdict {
          partId: string;

          verdict: PartVerdict.Verdict;
        }

        export namespace PartVerdict {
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

        export interface SyntheticOverride {
          candidateId: string | null;

          metRunCount: number;

          runCount: number;

          syntheticSetId: string;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          promptSet?: string;
        }

        export interface Verdict {
          headline: string;

          indicative: boolean;

          outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

          recommendedCandidateId: string | null;

          summary: string;

          summaryLine?: string;
        }

        export interface Takeaway {
          group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

          statement: string;

          evidence?: Takeaway.Evidence;

          figure?: string;
        }

        export namespace Takeaway {
          export interface Evidence {
            kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

            id?: string;
          }
        }
      }

      export interface Download {
        description: string | null;

        fileName: string;

        kind: 'PROMPTS' | 'CHANGE_LIST' | 'RERUN_KIT' | 'TRANSCRIPTS';

        label: string;

        /**
         * GET it with your API key for a link to the file, as
         * `GET /v1/model-migration/{migrationId}/download/{kind}` returns it.
         */
        url: string;
      }

      export interface Highlight {
        detail: string;

        requests: Array<Highlight.Request>;

        syntheticSetIds: Array<string>;

        title: string;

        id?: string;

        candidateId?: string;

        kind?: 'WORSE' | 'TO_KNOW';

        partId?: string;
      }

      export namespace Highlight {
        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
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

      export interface NextStep {
        detail: string;

        title: string;

        beforeMove?: boolean;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM' | 'AMBIGUOUS';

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

          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          export interface Rerun {
            estimate: Rerun.Estimate;

            /**
             * The most the re-run may cost. Send it as `confirmedRerunUsdMicros` to start the
             * re-run with the answer. In millionths of a dollar.
             */
            highUsdMicros: number;

            /**
             * What the re-run is expected to cost: what the conversations it plays again cost
             * the first time. In millionths of a dollar.
             */
            lowUsdMicros: number;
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

      export interface OtherRequestCount {
        candidateId: string;

        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      export interface OutputLimit {
        engineTokens: number;

        recordedLimits: Array<OutputLimit.RecordedLimit>;

        settings: Array<OutputLimit.Setting>;
      }

      export namespace OutputLimit {
        export interface RecordedLimit {
          requestCount: number;

          tokens: number;
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          endedAtRecordedLimitCount: number;

          raisedRequestCount: number;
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

        probeNote?: string;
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

      export interface Prompt {
        id: string;

        changeCount: number;

        indicative: boolean;

        kind: 'AGENT' | 'ROUTER' | 'SHARED' | 'GUARD' | 'SIGNAL' | 'OTHER' | 'FILLER';

        name: string;

        requestCount: number;

        settledCount: number;

        verdict: Prompt.Verdict;

        after?: string;

        before?: string;

        description?: string;

        sharedByCount?: number;

        speedIndicative?: boolean;

        speedTimedRequestCount?: number;
      }

      export namespace Prompt {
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
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      export interface RequestCounts {
        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      export interface Run {
        candidateRunCount: number;

        controlRunCount: number;

        mayChange: Array<'AGENT_PROMPTS' | 'SHARED_RULES' | 'SURROUNDING_PROMPTS' | 'TOOL_DESCRIPTIONS'>;

        recordings: Run.Recordings;

        speedBudgetRatio: number;

        candidateSettings?: string;

        judge?: Run.Judge;

        methodNotes?: Array<Run.MethodNote>;

        simulatedConversations?: Run.SimulatedConversations;
      }

      export namespace Run {
        export interface Recordings {
          conversationCount: number;

          requestCount: number;

          source: 'TRACES' | 'UPLOAD' | 'HOSTED_AGENT';

          firstRecordedOn?: string;

          lastRecordedOn?: string;

          modality?: 'VOICE' | 'CHAT';
        }

        export interface Judge {
          label: string;

          model: string;

          settings?: string;
        }

        export interface MethodNote {
          detail: string;

          title: string;
        }

        export interface SimulatedConversations {
          gradedCount: number;

          notPlayedReason: 'SPEND_LIMIT' | 'OTHER' | null;

          plannedCount: number;

          playedCount: number;
        }
      }

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      export interface Speed {
        budgetRatio: number;

        measures: Array<Speed.Measure>;

        notes: Array<string>;

        primaryMeasureId: string;

        rows: Array<Speed.Row>;

        verdict: Speed.Verdict;
      }

      export namespace Speed {
        export interface Measure {
          id: string;

          currentColdSeconds: number | null;

          currentWarmSeconds: number | null;

          label: string;

          detail?: string;
        }

        export interface Row {
          cachedInputShare: number | null;

          candidateId: string | null;

          overBudget: boolean;

          roundTrips: number | null;

          roundTripsLevel: 'OK' | 'LOW' | 'BAD' | null;

          timings: Array<Row.Timing>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';
        }

        export namespace Row {
          export interface Timing {
            cold: Timing.Cold | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            measureId: string;

            warm: Timing.Warm | null;

            baseColdSeconds?: number;

            baseWarmSeconds?: number;

            coldTimedRequestCount?: number;

            timedRequestCount?: number;
          }

          export namespace Timing {
            export interface Cold {
              median: number;

              p10: number;

              p90: number;
            }

            export interface Warm {
              median: number;

              p10: number;

              p90: number;
            }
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
       * What the run cost you, in total and per stage.
       */
      export interface Spend {
        /**
         * The spending cap. Null when the run had none. In millionths of a dollar.
         */
        capUsdMicros: number | null;

        /**
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. Not a forecast; `spentUsdMicros` already includes it. In millionths
         * of a dollar. Null when the result does not say.
         */
        estimatedSpentUsdMicros: number | null;

        modelCallCount: number;

        /**
         * What the run cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stages: Array<Spend.Stage>;
      }

      export namespace Spend {
        export interface Stage {
          /**
           * The part of this stage's `spentUsdMicros` charged at what was held for a call,
           * because the provider returned no usage or price for it. 0 when every call
           * reported its usage, which is the usual case. Null when the result does not say.
           */
          estimatedSpentUsdMicros: number | null;

          label: string;

          modelCallCount: number;

          /**
           * What this stage cost you. In millionths of a dollar.
           */
          spentUsdMicros: number;
        }
      }

      export interface SyntheticSet {
        id: string;

        cases: Array<SyntheticSet.Case>;

        detail: string;

        kind: 'PROBE' | 'SIMULATION';

        partIds: Array<string>;

        promptIds: Array<string>;

        results: Array<SyntheticSet.Result>;

        title: string;

        basedOn?: SyntheticSet.BasedOn;
      }

      export namespace SyntheticSet {
        export interface Case {
          id: string;

          expected: string;

          title: string;

          group?: string;
        }

        export interface Result {
          candidateId: string | null;

          outcomes: Array<Result.Outcome>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          otherModel?: Result.OtherModel;

          promptSet?: string;
        }

        export namespace Result {
          export interface Outcome {
            caseId: string;

            met: boolean | null;

            did?: string;

            metRunCount?: number;

            runCount?: number;
          }

          export interface OtherModel {
            label: string;

            model: string;

            settings?: string;
          }
        }

        export interface BasedOn {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Takeaway {
        group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

        statement: string;

        evidence?: Takeaway.Evidence;

        figure?: string;
      }

      export namespace Takeaway {
        export interface Evidence {
          kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

          id?: string;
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
       * The answers whose re-run a confirmed cost starts now: send one with
       * `confirmedRerunUsdMicros`. Empty while the run cannot take a re-run, or the
       * project cannot start one from an answer.
       */
      answerRerunAnswers: Array<Run.AnswerRerunAnswer>;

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
       * Set after a continue while the run goes back through the stages it had already
       * done, up to the stage it was in when it was continued: the stage named here,
       * which `stage` reads too. Those stages send again only the calls that had not
       * answered, so the run is catching up on finished work for some minutes, not
       * starting over. Null otherwise.
       */
      catchingUpTo:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of `spentUsdMicros` charged at what was held for a call, because the
       * provider returned no usage or price for it: its answer broke off or went silent,
       * or came back without them. 0 when every call reported its usage, which is the
       * usual case. It is not a forecast of the spend, which is `estimateAtStart`, and
       * `spentUsdMicros` already includes it. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * Set while RUNNING when a member asked it to finish before the model in use had
       * answered every request: it writes its result as soon as that stage ends (ISO
       * 8601).
       */
      finishRequestedAt: string | null;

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
       * Where the run is. After a continue, while it goes back through the stages it had
       * already done, the stage it was in when it was continued, which `catchingUpTo`
       * also names. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures. A speed stage gives each
       * side's median time to its first token on agent turns, and how many timed
       * requests that median is of. The time limit is judged on each request's time
       * against the model in use's on the same request, so the result's speed figures
       * can differ from a ratio of two of these medians.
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

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      timeLimitStop: Run.TimeLimitStop | null;
    }

    export namespace Run {
      export interface AnswerRerunAnswer {
        answerId: string;

        questionId: string;
      }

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
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        promptChanges: EstimateAtStart.PromptChanges | null;

        questions: EstimateAtStart.Questions | null;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;

        judge?: EstimateAtStart.Judge | null;

        notSimulatedReason?:
          | 'HELPER_PROMPT'
          | 'SEVERAL_ROUTERS'
          | 'ROUTER_ANSWERS_NOT_GIVEN'
          | 'PROMPT_NOT_COMPARED'
          | 'AGENTS_NOT_HANDED_OVER'
          | 'TOO_MANY_GUESSES'
          | 'DOCUMENTED_PROMPT_NOT_BUILT'
          | null;

        probes?: EstimateAtStart.Probes | null;

        recordedHighUsdMicros?: number | null;
      }

      export namespace EstimateAtStart {
        export interface PromptChanges {
          budgetUsdMicros: number;

          checkBudgetUsdMicros: number | null;
        }

        export interface Questions {
          highUsdMicros: number;

          lowUsdMicros: number;
        }

        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }

        export interface Judge {
          budgetUsdMicros: number;

          model: string;

          reasoningEffort: string | null;
        }

        export interface Probes {
          budgetUsdMicros: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'PROVIDER_OUT_OF_CREDIT'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';

        /**
         * What happened, in plain words to show as it is: the cause where the run knows
         * it, else a general sentence.
         */
        headline: string;

        /**
         * What to do next, in plain words to show as it is: how continuing picks the run
         * up where it stopped, or why it cannot be continued.
         */
        nextStep: string;

        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        resultCause: Failure.ResultCause | null;
      }

      export namespace Failure {
        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        export interface ResultCause {
          /**
           * When it failed, as an ISO 8601 time.
           */
          at: string;

          /**
           * `RESULT_CHECK_FAILED`: the result it built does not pass its own check; `issues`
           * say where. `SCORES_MISSING`: a prompt's scores were not where scoring kept them.
           * `RUN_FILES_MISSING`: the run's plan, its index of requests or its set of
           * recorded requests is gone. `STORAGE_UNAVAILABLE`: the database or the file store
           * did not answer; continuing it usually writes the result. `OTHER`: any other
           * fault of our own.
           */
          cause:
            | 'RESULT_CHECK_FAILED'
            | 'SCORES_MISSING'
            | 'RUN_FILES_MISSING'
            | 'STORAGE_UNAVAILABLE'
            | 'OTHER';

          /**
           * `RESULT_CHECK_FAILED`: how many problems the check found. 0 otherwise.
           */
          issueCount: number;

          /**
           * `RESULT_CHECK_FAILED`: the first 20 problems, as the file and the place in it.
           * Never what the file says. Empty otherwise.
           */
          issues: Array<ResultCause.Issue>;

          /**
           * `SCORING`: scoring each answer against its recording. `WRITING_RESULT`: writing
           * the result.
           */
          stage: 'SCORING' | 'WRITING_RESULT';
        }

        export namespace ResultCause {
          export interface Issue {
            file: string;

            path: string;
          }
        }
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

        /**
         * Whether the platform has a fallback when the agent says nothing. Not asked, and
         * always `NOT_KNOWN`: nothing in a run uses it.
         */
        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';

        confirmedGuessIds?: Array<string>;
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | 'NOT_RECORDED' | null;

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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';

        /**
         * Scenario writing only: per agent prompt, the scenarios Roark wrote and dropped,
         * by reason. Absent in other stages, and on a run written before drops were kept.
         */
        drops?: Array<StageResult.Drop>;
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
            | 'CHANGES_DROPPED'
            | 'PROBE_SETS'
            | 'PROBES_WRITTEN'
            | 'PROBES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;

          promptKey?: string;
        }

        export interface Drop {
          /**
           * Scenarios dropped for this reason.
           */
          count: number;

          /**
           * A code that says more, such as how a play ended or why a request got no answer.
           */
          detail: string | null;

          /**
           * The agent prompt the scenarios were written for.
           */
          promptKey: string;

          /**
           * `NOT_A_SCENARIO`: not the shape asked for, or longer than a scenario may be.
           * `NOTHING_TO_GRADE`: no tool check and no expectation. `REPEATS_CALLER_DETAIL`:
           * it repeated a caller detail from the recorded conversations.
           * `OVER_PROMPT_LIMIT`: it came after the scenarios asked for per agent prompt.
           * `DRY_RUN_NOT_PLAYED`: its play on the model in use could not be kept after a
           * retry. `DRY_RUN_NOT_FINISHED`: a request of that play got no answer.
           * `DRY_RUN_NO_AGENT_TURN`: that play ended before any agent spoke.
           * `MISSING_FIXTURE`: that play still met a tool call with no answer after it was
           * repaired. `REPAIR_NOT_ANSWERED`: the request to repair it got no answer.
           * `REPAIR_UNUSABLE`: its repaired version did not read as a scenario.
           */
          reason:
            | 'NOT_A_SCENARIO'
            | 'NOTHING_TO_GRADE'
            | 'REPEATS_CALLER_DETAIL'
            | 'OVER_PROMPT_LIMIT'
            | 'DRY_RUN_NOT_PLAYED'
            | 'DRY_RUN_NOT_FINISHED'
            | 'DRY_RUN_NO_AGENT_TURN'
            | 'MISSING_FIXTURE'
            | 'START_AGENT_NOT_REACHED'
            | 'REPAIR_NOT_ANSWERED'
            | 'REPAIR_UNUSABLE';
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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'CHANGE_GATE'
          | 'PROBE_WRITING'
          | 'PROBE'
          | 'QUESTION_FINDING';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal.
         */
        errorClass: string | null;

        /**
         * The provider's message about the refusal, with every value it quoted from the
         * request but the parameter, and every link, taken out.
         */
        message: string | null;

        /**
         * The request parameter the provider names in its refusal.
         */
        param: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        /**
         * The prompt's key, as `prompts` has it.
         */
        promptKey: string;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      export interface TimeLimitStop {
        /**
         * How many times the run has gone on by itself after a stretch.
         */
        automaticContinueCount: number;

        /**
         * The most times a run goes on by itself before it stops for you.
         */
        automaticContinuesMax: number;

        /**
         * The most continuing with the same cap costs: the cap less what the run has
         * spent. Null for a run with no cap. In millionths of a dollar.
         */
        continueAtMostUsdMicros: number | null;

        /**
         * The stages it finished, in the order it ran them. What they found is kept.
         */
        doneStages: Array<
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
        >;

        /**
         * All of this in plain words, to show as it is: where and why it stopped, what is
         * done, what continuing costs at most, and what finishing now gives.
         */
        message: string;

        /**
         * Why it did not go on by itself. CONTINUED_MOST_TIMES: it had already gone on by
         * itself `automaticContinuesMax` times. FINISH_REQUESTED: a member asked it to
         * finish. RUNS_PAUSED: Roark paused runs for maintenance. CREDIT_NOT_HELD: the
         * credit for the rest of its cap could not be held. BILLING_NOT_SETTLED: what it
         * had spent could not be charged yet. Null when no reason was kept: a run from
         * before runs went on by themselves, a re-run, a run with nothing left under its
         * cap, or one whose carry-on did not complete.
         */
        reason:
          | 'CONTINUED_MOST_TIMES'
          | 'FINISH_REQUESTED'
          | 'RUNS_PAUSED'
          | 'CREDIT_NOT_HELD'
          | 'BILLING_NOT_SETTLED'
          | null;

        /**
         * How long one stretch of a run lasts: 9 hours.
         */
        segmentHours: number;

        /**
         * The stage it stopped in.
         */
        stoppedIn:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
          | null;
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
     * The answers given to a result's open questions, and what they make of it
     */
    decisions: Data.Decisions | null;

    /**
     * What the verdict rests on, which is not always all that ran.
     * RECORDED_REQUESTS_ONLY: replayed recorded requests, and no model is recommended;
     * simulated conversations may still have been played and graded, and when they
     * were, the verdict summary says why none could be counted.
     * RECORDED_REQUESTS_AND_SIMULATION: simulated conversations count too. Null while
     * there is no result, and for an imported one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. While a re-run you started plays the answer the
     * verdict waits on, it reads "Re-running with your answer." Null while there is no
     * result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model each recorded name Roark does not know was run as, where one was named
     * at the start.
     */
    namedModels: Array<Data.NamedModel>;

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
     * PENDING and RUNNING: under way, ask again. A run goes on by itself after each
     * 9-hour stretch, with the same cap. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it. For
     * STOPPED_AT_TIME_LIMIT, `run.timeLimitStop` says why, what is done and what
     * continuing costs at most. CANCELLED: stopped by a person. COMPLETED: it has a
     * result. FAILED: see `run.failure`.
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
     * The answers given to a result's open questions, and what they make of it
     */
    export interface Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      effectiveVerdict: Decisions.EffectiveVerdict;

      progress: Decisions.Progress;

      /**
       * One per open question, in the result's order.
       */
      questions: Array<Decisions.Question>;
    }

    export namespace Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      export interface EffectiveVerdict {
        basis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';

        decisionOutcome: EffectiveVerdict.DecisionOutcome | null;

        headline: string;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine: string | null;

        waitingQuestionIds: Array<string>;
      }

      export namespace EffectiveVerdict {
        export interface DecisionOutcome {
          partVerdicts: Array<DecisionOutcome.PartVerdict>;

          syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

          verdict: DecisionOutcome.Verdict;

          when: { [key: string]: string };

          changeIds?: Array<string>;

          highlightIds?: Array<string>;

          takeaways?: Array<DecisionOutcome.Takeaway>;
        }

        export namespace DecisionOutcome {
          export interface PartVerdict {
            partId: string;

            verdict: PartVerdict.Verdict;
          }

          export namespace PartVerdict {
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

          export interface SyntheticOverride {
            candidateId: string | null;

            metRunCount: number;

            runCount: number;

            syntheticSetId: string;

            variant: 'UNCHANGED' | 'WITH_CHANGES';

            promptSet?: string;
          }

          export interface Verdict {
            headline: string;

            indicative: boolean;

            outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

            recommendedCandidateId: string | null;

            summary: string;

            summaryLine?: string;
          }

          export interface Takeaway {
            group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

            statement: string;

            evidence?: Takeaway.Evidence;

            figure?: string;
          }

          export namespace Takeaway {
            export interface Evidence {
              kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

              id?: string;
            }
          }
        }
      }

      export interface Progress {
        answered: number;

        total: number;

        waitingOnRerun: number;
      }

      export interface Question {
        /**
         * The current answer. Null: open.
         */
        answer: Question.Answer | null;

        answerable: boolean;

        /**
         * Every answer the question has had, newest first, the current one included.
         */
        history: Array<Question.History>;

        questionId: string;

        resultAnswerId: string | null;
      }

      export namespace Question {
        /**
         * The current answer. Null: open.
         */
        export interface Answer {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: Answer.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace Answer {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }

        export interface History {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: History.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace History {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }
      }
    }

    export interface NamedModel {
      model: string;

      recordedName: string;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * The answers given on an earlier result that this one was run with.
       */
      answersApplied: Array<Result.AnswersApplied>;

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      brief: Result.Brief | null;

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      callerDetails: Result.CallerDetails | null;

      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * Prompt changes written in the run: those kept, in order, then those dropped,
       * each with why.
       */
      changes: Array<Result.Change>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      /**
       * What the run could not test, and why.
       */
      coverageGaps: Array<Result.CoverageGap>;

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      currentModel: Result.CurrentModel;

      /**
       * The result for each combination of answers to the open questions that is already
       * known.
       */
      decisionOutcomes: Array<Result.DecisionOutcome>;

      /**
       * The files the result page offers to download, each with where to get its link.
       */
      downloads: Array<Result.Download>;

      /**
       * What the verdict rests on, which is not always all that ran: under
       * RECORDED_REQUESTS_ONLY, simulated conversations may still have been played and
       * graded, and `verdict.summary` then says why none could be counted. Null for an
       * imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * When the result was written (ISO 8601).
       */
      finishedAt: string;

      /**
       * Findings worth reading first, each with the part, the setting and the requests
       * it rests on.
       */
      highlights: Array<Result.Highlight>;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What to do next, each marked when it is to do before the move.
       */
      nextSteps: Array<Result.NextStep>;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page or with POST
       * /v1/model-migration/{migrationId}/question/{questionId}/answer.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * The same counts for the other settings, when the result counts them one by one.
       */
      otherRequestCounts: Array<Result.OtherRequestCount>;

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      outputLimit: Result.OutputLimit | null;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * MEASURED: the settings were compared as they are. REWRITTEN: prompt changes were
       * written and tested too, and at least one was kept. Roark tries prompt changes on
       * every run of a project where they are on, without being asked, and the settings
       * are still also compared as they are.
       */
      phase: 'MEASURED' | 'REWRITTEN';

      /**
       * Each prompt in the recordings, with its kind, its request counts and its
       * verdict.
       */
      prompts: Array<Result.Prompt>;

      /**
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      requestCounts: Result.RequestCounts;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      run: Result.Run;

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      speed: Result.Speed | null;

      /**
       * What the run cost you, in total and per stage.
       */
      spend: Result.Spend;

      /**
       * When the run started. Null when the result does not say (ISO 8601).
       */
      startedAt: string | null;

      /**
       * Who started the run. Null when the result does not say.
       */
      startedByName: string | null;

      /**
       * COMPLETED: every planned call was made. Otherwise the run stopped before that
       * and the result was written from what it had: STOPPED_AT_SPEND_CAP at its
       * spending cap, STOPPED_AT_TIME_LIMIT at its time limit, STOPPED_BY_MEMBER because
       * a member stopped it. `statusNote` says how it stopped, and whether it was
       * continued.
       */
      status: 'COMPLETED' | 'STOPPED_AT_SPEND_CAP' | 'STOPPED_AT_TIME_LIMIT' | 'STOPPED_BY_MEMBER';

      /**
       * The setting `requestCounts` is counted for. Null: the result names none. A run
       * Roark made then counts a request as the same only when every setting was; an
       * imported result may count one setting without saying which.
       */
      statusCandidateId: string | null;

      /**
       * How a run that stopped short stopped, and whether it went on past a stop:
       * carried itself on at its time limit, or was continued by a member. Null when it
       * did neither.
       */
      statusNote: string | null;

      /**
       * Made-up evidence beside the recorded requests, such as simulated conversations,
       * each case with its outcome per setting. Never counted with the recorded
       * requests.
       */
      syntheticSets: Array<Result.SyntheticSet>;

      /**
       * What you get from the move, in four groups: what stays comparable, what is
       * better, the speed and what is worse. Each with the figure it rests on and where
       * its evidence is.
       */
      takeaways: Array<Result.Takeaway>;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface AnswersApplied {
        answerId: string;

        questionId: string;
      }

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      export interface Brief {
        question: string;

        ran: Array<Brief.Ran>;
      }

      export namespace Brief {
        export interface Ran {
          statement: string;

          figure?: string;
        }
      }

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      export interface CallerDetails {
        kinds: Array<CallerDetails.Kind>;

        replacedValueCount: number;
      }

      export namespace CallerDetails {
        export interface Kind {
          count: number;

          label: string;
        }
      }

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

        costPer1000RequestsUsdMicros?: number;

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

      export interface Change {
        id: string;

        alsoPromptIds: Array<string>;

        brokenRequestCount: number;

        diff: Array<Change.Diff>;

        fixedRequestCount: number;

        number: number | null;

        partId: string;

        promptId: string;

        reason: string;

        requestIds: Array<string>;

        status: 'KEPT' | 'DISCARDED';

        title: string;

        candidateId?: string;

        effect?: Change.Effect;

        example?: Change.Example;

        summary?: string;

        syntheticEffect?: Change.SyntheticEffect;
      }

      export namespace Change {
        export interface Diff {
          kind: 'SKIP' | 'CONTEXT' | 'ADD' | 'REMOVE';

          text: string;
        }

        export interface Effect {
          after: number;

          before: number;

          checkId: string;

          of: number;
        }

        export interface Example {
          after: string;

          before: string;

          caseId?: string;

          conversationNumber?: number;

          requestId?: string;

          syntheticSetId?: string;

          turnNumber?: number;
        }

        export interface SyntheticEffect {
          after: number;

          before: number;

          of: number;

          syntheticSetId: string;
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

            notSettledCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          notSettledCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CoverageGap {
        detail: string;

        title: string;
      }

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      export interface CurrentModel {
        label: string;

        model: string;

        costCoverage?: CurrentModel.CostCoverage;

        costPer1000RequestsUsdMicros?: number;
      }

      export namespace CurrentModel {
        export interface CostCoverage {
          ofPromptCount: number;

          promptCount: number;
        }
      }

      export interface DecisionOutcome {
        partVerdicts: Array<DecisionOutcome.PartVerdict>;

        syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

        verdict: DecisionOutcome.Verdict;

        when: { [key: string]: string };

        changeIds?: Array<string>;

        highlightIds?: Array<string>;

        takeaways?: Array<DecisionOutcome.Takeaway>;
      }

      export namespace DecisionOutcome {
        export interface PartVerdict {
          partId: string;

          verdict: PartVerdict.Verdict;
        }

        export namespace PartVerdict {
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

        export interface SyntheticOverride {
          candidateId: string | null;

          metRunCount: number;

          runCount: number;

          syntheticSetId: string;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          promptSet?: string;
        }

        export interface Verdict {
          headline: string;

          indicative: boolean;

          outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

          recommendedCandidateId: string | null;

          summary: string;

          summaryLine?: string;
        }

        export interface Takeaway {
          group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

          statement: string;

          evidence?: Takeaway.Evidence;

          figure?: string;
        }

        export namespace Takeaway {
          export interface Evidence {
            kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

            id?: string;
          }
        }
      }

      export interface Download {
        description: string | null;

        fileName: string;

        kind: 'PROMPTS' | 'CHANGE_LIST' | 'RERUN_KIT' | 'TRANSCRIPTS';

        label: string;

        /**
         * GET it with your API key for a link to the file, as
         * `GET /v1/model-migration/{migrationId}/download/{kind}` returns it.
         */
        url: string;
      }

      export interface Highlight {
        detail: string;

        requests: Array<Highlight.Request>;

        syntheticSetIds: Array<string>;

        title: string;

        id?: string;

        candidateId?: string;

        kind?: 'WORSE' | 'TO_KNOW';

        partId?: string;
      }

      export namespace Highlight {
        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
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

      export interface NextStep {
        detail: string;

        title: string;

        beforeMove?: boolean;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM' | 'AMBIGUOUS';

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

          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          export interface Rerun {
            estimate: Rerun.Estimate;

            /**
             * The most the re-run may cost. Send it as `confirmedRerunUsdMicros` to start the
             * re-run with the answer. In millionths of a dollar.
             */
            highUsdMicros: number;

            /**
             * What the re-run is expected to cost: what the conversations it plays again cost
             * the first time. In millionths of a dollar.
             */
            lowUsdMicros: number;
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

      export interface OtherRequestCount {
        candidateId: string;

        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      export interface OutputLimit {
        engineTokens: number;

        recordedLimits: Array<OutputLimit.RecordedLimit>;

        settings: Array<OutputLimit.Setting>;
      }

      export namespace OutputLimit {
        export interface RecordedLimit {
          requestCount: number;

          tokens: number;
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          endedAtRecordedLimitCount: number;

          raisedRequestCount: number;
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

        probeNote?: string;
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

      export interface Prompt {
        id: string;

        changeCount: number;

        indicative: boolean;

        kind: 'AGENT' | 'ROUTER' | 'SHARED' | 'GUARD' | 'SIGNAL' | 'OTHER' | 'FILLER';

        name: string;

        requestCount: number;

        settledCount: number;

        verdict: Prompt.Verdict;

        after?: string;

        before?: string;

        description?: string;

        sharedByCount?: number;

        speedIndicative?: boolean;

        speedTimedRequestCount?: number;
      }

      export namespace Prompt {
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
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      export interface RequestCounts {
        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      export interface Run {
        candidateRunCount: number;

        controlRunCount: number;

        mayChange: Array<'AGENT_PROMPTS' | 'SHARED_RULES' | 'SURROUNDING_PROMPTS' | 'TOOL_DESCRIPTIONS'>;

        recordings: Run.Recordings;

        speedBudgetRatio: number;

        candidateSettings?: string;

        judge?: Run.Judge;

        methodNotes?: Array<Run.MethodNote>;

        simulatedConversations?: Run.SimulatedConversations;
      }

      export namespace Run {
        export interface Recordings {
          conversationCount: number;

          requestCount: number;

          source: 'TRACES' | 'UPLOAD' | 'HOSTED_AGENT';

          firstRecordedOn?: string;

          lastRecordedOn?: string;

          modality?: 'VOICE' | 'CHAT';
        }

        export interface Judge {
          label: string;

          model: string;

          settings?: string;
        }

        export interface MethodNote {
          detail: string;

          title: string;
        }

        export interface SimulatedConversations {
          gradedCount: number;

          notPlayedReason: 'SPEND_LIMIT' | 'OTHER' | null;

          plannedCount: number;

          playedCount: number;
        }
      }

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      export interface Speed {
        budgetRatio: number;

        measures: Array<Speed.Measure>;

        notes: Array<string>;

        primaryMeasureId: string;

        rows: Array<Speed.Row>;

        verdict: Speed.Verdict;
      }

      export namespace Speed {
        export interface Measure {
          id: string;

          currentColdSeconds: number | null;

          currentWarmSeconds: number | null;

          label: string;

          detail?: string;
        }

        export interface Row {
          cachedInputShare: number | null;

          candidateId: string | null;

          overBudget: boolean;

          roundTrips: number | null;

          roundTripsLevel: 'OK' | 'LOW' | 'BAD' | null;

          timings: Array<Row.Timing>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';
        }

        export namespace Row {
          export interface Timing {
            cold: Timing.Cold | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            measureId: string;

            warm: Timing.Warm | null;

            baseColdSeconds?: number;

            baseWarmSeconds?: number;

            coldTimedRequestCount?: number;

            timedRequestCount?: number;
          }

          export namespace Timing {
            export interface Cold {
              median: number;

              p10: number;

              p90: number;
            }

            export interface Warm {
              median: number;

              p10: number;

              p90: number;
            }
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
       * What the run cost you, in total and per stage.
       */
      export interface Spend {
        /**
         * The spending cap. Null when the run had none. In millionths of a dollar.
         */
        capUsdMicros: number | null;

        /**
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. Not a forecast; `spentUsdMicros` already includes it. In millionths
         * of a dollar. Null when the result does not say.
         */
        estimatedSpentUsdMicros: number | null;

        modelCallCount: number;

        /**
         * What the run cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stages: Array<Spend.Stage>;
      }

      export namespace Spend {
        export interface Stage {
          /**
           * The part of this stage's `spentUsdMicros` charged at what was held for a call,
           * because the provider returned no usage or price for it. 0 when every call
           * reported its usage, which is the usual case. Null when the result does not say.
           */
          estimatedSpentUsdMicros: number | null;

          label: string;

          modelCallCount: number;

          /**
           * What this stage cost you. In millionths of a dollar.
           */
          spentUsdMicros: number;
        }
      }

      export interface SyntheticSet {
        id: string;

        cases: Array<SyntheticSet.Case>;

        detail: string;

        kind: 'PROBE' | 'SIMULATION';

        partIds: Array<string>;

        promptIds: Array<string>;

        results: Array<SyntheticSet.Result>;

        title: string;

        basedOn?: SyntheticSet.BasedOn;
      }

      export namespace SyntheticSet {
        export interface Case {
          id: string;

          expected: string;

          title: string;

          group?: string;
        }

        export interface Result {
          candidateId: string | null;

          outcomes: Array<Result.Outcome>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          otherModel?: Result.OtherModel;

          promptSet?: string;
        }

        export namespace Result {
          export interface Outcome {
            caseId: string;

            met: boolean | null;

            did?: string;

            metRunCount?: number;

            runCount?: number;
          }

          export interface OtherModel {
            label: string;

            model: string;

            settings?: string;
          }
        }

        export interface BasedOn {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Takeaway {
        group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

        statement: string;

        evidence?: Takeaway.Evidence;

        figure?: string;
      }

      export namespace Takeaway {
        export interface Evidence {
          kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

          id?: string;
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
       * The answers whose re-run a confirmed cost starts now: send one with
       * `confirmedRerunUsdMicros`. Empty while the run cannot take a re-run, or the
       * project cannot start one from an answer.
       */
      answerRerunAnswers: Array<Run.AnswerRerunAnswer>;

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
       * Set after a continue while the run goes back through the stages it had already
       * done, up to the stage it was in when it was continued: the stage named here,
       * which `stage` reads too. Those stages send again only the calls that had not
       * answered, so the run is catching up on finished work for some minutes, not
       * starting over. Null otherwise.
       */
      catchingUpTo:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of `spentUsdMicros` charged at what was held for a call, because the
       * provider returned no usage or price for it: its answer broke off or went silent,
       * or came back without them. 0 when every call reported its usage, which is the
       * usual case. It is not a forecast of the spend, which is `estimateAtStart`, and
       * `spentUsdMicros` already includes it. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * Set while RUNNING when a member asked it to finish before the model in use had
       * answered every request: it writes its result as soon as that stage ends (ISO
       * 8601).
       */
      finishRequestedAt: string | null;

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
       * Where the run is. After a continue, while it goes back through the stages it had
       * already done, the stage it was in when it was continued, which `catchingUpTo`
       * also names. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures. A speed stage gives each
       * side's median time to its first token on agent turns, and how many timed
       * requests that median is of. The time limit is judged on each request's time
       * against the model in use's on the same request, so the result's speed figures
       * can differ from a ratio of two of these medians.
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

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      timeLimitStop: Run.TimeLimitStop | null;
    }

    export namespace Run {
      export interface AnswerRerunAnswer {
        answerId: string;

        questionId: string;
      }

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
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        promptChanges: EstimateAtStart.PromptChanges | null;

        questions: EstimateAtStart.Questions | null;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;

        judge?: EstimateAtStart.Judge | null;

        notSimulatedReason?:
          | 'HELPER_PROMPT'
          | 'SEVERAL_ROUTERS'
          | 'ROUTER_ANSWERS_NOT_GIVEN'
          | 'PROMPT_NOT_COMPARED'
          | 'AGENTS_NOT_HANDED_OVER'
          | 'TOO_MANY_GUESSES'
          | 'DOCUMENTED_PROMPT_NOT_BUILT'
          | null;

        probes?: EstimateAtStart.Probes | null;

        recordedHighUsdMicros?: number | null;
      }

      export namespace EstimateAtStart {
        export interface PromptChanges {
          budgetUsdMicros: number;

          checkBudgetUsdMicros: number | null;
        }

        export interface Questions {
          highUsdMicros: number;

          lowUsdMicros: number;
        }

        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }

        export interface Judge {
          budgetUsdMicros: number;

          model: string;

          reasoningEffort: string | null;
        }

        export interface Probes {
          budgetUsdMicros: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'PROVIDER_OUT_OF_CREDIT'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';

        /**
         * What happened, in plain words to show as it is: the cause where the run knows
         * it, else a general sentence.
         */
        headline: string;

        /**
         * What to do next, in plain words to show as it is: how continuing picks the run
         * up where it stopped, or why it cannot be continued.
         */
        nextStep: string;

        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        resultCause: Failure.ResultCause | null;
      }

      export namespace Failure {
        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        export interface ResultCause {
          /**
           * When it failed, as an ISO 8601 time.
           */
          at: string;

          /**
           * `RESULT_CHECK_FAILED`: the result it built does not pass its own check; `issues`
           * say where. `SCORES_MISSING`: a prompt's scores were not where scoring kept them.
           * `RUN_FILES_MISSING`: the run's plan, its index of requests or its set of
           * recorded requests is gone. `STORAGE_UNAVAILABLE`: the database or the file store
           * did not answer; continuing it usually writes the result. `OTHER`: any other
           * fault of our own.
           */
          cause:
            | 'RESULT_CHECK_FAILED'
            | 'SCORES_MISSING'
            | 'RUN_FILES_MISSING'
            | 'STORAGE_UNAVAILABLE'
            | 'OTHER';

          /**
           * `RESULT_CHECK_FAILED`: how many problems the check found. 0 otherwise.
           */
          issueCount: number;

          /**
           * `RESULT_CHECK_FAILED`: the first 20 problems, as the file and the place in it.
           * Never what the file says. Empty otherwise.
           */
          issues: Array<ResultCause.Issue>;

          /**
           * `SCORING`: scoring each answer against its recording. `WRITING_RESULT`: writing
           * the result.
           */
          stage: 'SCORING' | 'WRITING_RESULT';
        }

        export namespace ResultCause {
          export interface Issue {
            file: string;

            path: string;
          }
        }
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

        /**
         * Whether the platform has a fallback when the agent says nothing. Not asked, and
         * always `NOT_KNOWN`: nothing in a run uses it.
         */
        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';

        confirmedGuessIds?: Array<string>;
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | 'NOT_RECORDED' | null;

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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';

        /**
         * Scenario writing only: per agent prompt, the scenarios Roark wrote and dropped,
         * by reason. Absent in other stages, and on a run written before drops were kept.
         */
        drops?: Array<StageResult.Drop>;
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
            | 'CHANGES_DROPPED'
            | 'PROBE_SETS'
            | 'PROBES_WRITTEN'
            | 'PROBES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;

          promptKey?: string;
        }

        export interface Drop {
          /**
           * Scenarios dropped for this reason.
           */
          count: number;

          /**
           * A code that says more, such as how a play ended or why a request got no answer.
           */
          detail: string | null;

          /**
           * The agent prompt the scenarios were written for.
           */
          promptKey: string;

          /**
           * `NOT_A_SCENARIO`: not the shape asked for, or longer than a scenario may be.
           * `NOTHING_TO_GRADE`: no tool check and no expectation. `REPEATS_CALLER_DETAIL`:
           * it repeated a caller detail from the recorded conversations.
           * `OVER_PROMPT_LIMIT`: it came after the scenarios asked for per agent prompt.
           * `DRY_RUN_NOT_PLAYED`: its play on the model in use could not be kept after a
           * retry. `DRY_RUN_NOT_FINISHED`: a request of that play got no answer.
           * `DRY_RUN_NO_AGENT_TURN`: that play ended before any agent spoke.
           * `MISSING_FIXTURE`: that play still met a tool call with no answer after it was
           * repaired. `REPAIR_NOT_ANSWERED`: the request to repair it got no answer.
           * `REPAIR_UNUSABLE`: its repaired version did not read as a scenario.
           */
          reason:
            | 'NOT_A_SCENARIO'
            | 'NOTHING_TO_GRADE'
            | 'REPEATS_CALLER_DETAIL'
            | 'OVER_PROMPT_LIMIT'
            | 'DRY_RUN_NOT_PLAYED'
            | 'DRY_RUN_NOT_FINISHED'
            | 'DRY_RUN_NO_AGENT_TURN'
            | 'MISSING_FIXTURE'
            | 'START_AGENT_NOT_REACHED'
            | 'REPAIR_NOT_ANSWERED'
            | 'REPAIR_UNUSABLE';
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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'CHANGE_GATE'
          | 'PROBE_WRITING'
          | 'PROBE'
          | 'QUESTION_FINDING';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal.
         */
        errorClass: string | null;

        /**
         * The provider's message about the refusal, with every value it quoted from the
         * request but the parameter, and every link, taken out.
         */
        message: string | null;

        /**
         * The request parameter the provider names in its refusal.
         */
        param: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        /**
         * The prompt's key, as `prompts` has it.
         */
        promptKey: string;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      export interface TimeLimitStop {
        /**
         * How many times the run has gone on by itself after a stretch.
         */
        automaticContinueCount: number;

        /**
         * The most times a run goes on by itself before it stops for you.
         */
        automaticContinuesMax: number;

        /**
         * The most continuing with the same cap costs: the cap less what the run has
         * spent. Null for a run with no cap. In millionths of a dollar.
         */
        continueAtMostUsdMicros: number | null;

        /**
         * The stages it finished, in the order it ran them. What they found is kept.
         */
        doneStages: Array<
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
        >;

        /**
         * All of this in plain words, to show as it is: where and why it stopped, what is
         * done, what continuing costs at most, and what finishing now gives.
         */
        message: string;

        /**
         * Why it did not go on by itself. CONTINUED_MOST_TIMES: it had already gone on by
         * itself `automaticContinuesMax` times. FINISH_REQUESTED: a member asked it to
         * finish. RUNS_PAUSED: Roark paused runs for maintenance. CREDIT_NOT_HELD: the
         * credit for the rest of its cap could not be held. BILLING_NOT_SETTLED: what it
         * had spent could not be charged yet. Null when no reason was kept: a run from
         * before runs went on by themselves, a re-run, a run with nothing left under its
         * cap, or one whose carry-on did not complete.
         */
        reason:
          | 'CONTINUED_MOST_TIMES'
          | 'FINISH_REQUESTED'
          | 'RUNS_PAUSED'
          | 'CREDIT_NOT_HELD'
          | 'BILLING_NOT_SETTLED'
          | null;

        /**
         * How long one stretch of a run lasts: 9 hours.
         */
        segmentHours: number;

        /**
         * The stage it stopped in.
         */
        stoppedIn:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
          | null;
      }
    }
  }
}

export interface ModelMigrationGetDownloadResponse {
  /**
   * A link to one of a result's downloads
   */
  data: ModelMigrationGetDownloadResponse.Data;
}

export namespace ModelMigrationGetDownloadResponse {
  /**
   * A link to one of a result's downloads
   */
  export interface Data {
    /**
     * When the link stops working, five minutes after it was made (ISO 8601).
     */
    expiresAt: string;

    fileName: string;

    /**
     * The file. Needs no credential, and works until `expiresAt`.
     */
    url: string;
  }
}

export interface ModelMigrationListModelsResponse {
  /**
   * The models a migration can be started with. `canBeCurrent`: can be named as the
   * model in use. `canBeTested`: can be a candidate. A model with either false is
   * listed with its `blockedReason`. A reasoning effort with `needsResponsesApi` can
   * only be asked for on the Responses API. A model whose `chatCompletionsTools` is
   * `ONLY_WITHOUT_REASONING` calls tools on Chat Completions only at reasoning
   * effort `none`, so a setting of it that reasons needs the Responses API when the
   * file's requests have tools.
   */
  data: ModelMigrationListModelsResponse.Data;
}

export namespace ModelMigrationListModelsResponse {
  /**
   * The models a migration can be started with. `canBeCurrent`: can be named as the
   * model in use. `canBeTested`: can be a candidate. A model with either false is
   * listed with its `blockedReason`. A reasoning effort with `needsResponsesApi` can
   * only be asked for on the Responses API. A model whose `chatCompletionsTools` is
   * `ONLY_WITHOUT_REASONING` calls tools on Chat Completions only at reasoning
   * effort `none`, so a setting of it that reasons needs the Responses API when the
   * file's requests have tools.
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
     * The answers given to a result's open questions, and what they make of it
     */
    decisions: Data.Decisions | null;

    /**
     * What the verdict rests on, which is not always all that ran.
     * RECORDED_REQUESTS_ONLY: replayed recorded requests, and no model is recommended;
     * simulated conversations may still have been played and graded, and when they
     * were, the verdict summary says why none could be counted.
     * RECORDED_REQUESTS_AND_SIMULATION: simulated conversations count too. Null while
     * there is no result, and for an imported one.
     */
    evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

    /**
     * When it ended. Null while it has not (ISO 8601).
     */
    finishedAt: string | null;

    /**
     * The verdict in one sentence. While a re-run you started plays the answer the
     * verdict waits on, it reads "Re-running with your answer." Null while there is no
     * result.
     */
    headline: string | null;

    /**
     * Whether simulation held a setting back for breaking a safety expectation. False
     * while there is no result, and for a result stored before this was kept.
     */
    heldBackOnSafety: boolean;

    name: string;

    /**
     * The model each recorded name Roark does not know was run as, where one was named
     * at the start.
     */
    namedModels: Array<Data.NamedModel>;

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
     * PENDING and RUNNING: under way, ask again. A run goes on by itself after each
     * 9-hour stretch, with the same cap. STOPPED_AT_SPEND_CAP and
     * STOPPED_AT_TIME_LIMIT: stopped with what it has; continue or finish it. For
     * STOPPED_AT_TIME_LIMIT, `run.timeLimitStop` says why, what is done and what
     * continuing costs at most. CANCELLED: stopped by a person. COMPLETED: it has a
     * result. FAILED: see `run.failure`.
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
     * The answers given to a result's open questions, and what they make of it
     */
    export interface Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      effectiveVerdict: Decisions.EffectiveVerdict;

      progress: Decisions.Progress;

      /**
       * One per open question, in the result's order.
       */
      questions: Array<Decisions.Question>;
    }

    export namespace Decisions {
      /**
       * The verdict for the answers given so far. `basis` RESULT: the result itself.
       * ANSWERS: the outcome the answers match, in `decisionOutcome`. WAITING_ON_RERUN:
       * an answer needs a re-run, so the verdict is not known yet.
       */
      export interface EffectiveVerdict {
        basis: 'RESULT' | 'ANSWERS' | 'WAITING_ON_RERUN';

        decisionOutcome: EffectiveVerdict.DecisionOutcome | null;

        headline: string;

        outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

        recommendedCandidateId: string | null;

        summary: string;

        summaryLine: string | null;

        waitingQuestionIds: Array<string>;
      }

      export namespace EffectiveVerdict {
        export interface DecisionOutcome {
          partVerdicts: Array<DecisionOutcome.PartVerdict>;

          syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

          verdict: DecisionOutcome.Verdict;

          when: { [key: string]: string };

          changeIds?: Array<string>;

          highlightIds?: Array<string>;

          takeaways?: Array<DecisionOutcome.Takeaway>;
        }

        export namespace DecisionOutcome {
          export interface PartVerdict {
            partId: string;

            verdict: PartVerdict.Verdict;
          }

          export namespace PartVerdict {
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

          export interface SyntheticOverride {
            candidateId: string | null;

            metRunCount: number;

            runCount: number;

            syntheticSetId: string;

            variant: 'UNCHANGED' | 'WITH_CHANGES';

            promptSet?: string;
          }

          export interface Verdict {
            headline: string;

            indicative: boolean;

            outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

            recommendedCandidateId: string | null;

            summary: string;

            summaryLine?: string;
          }

          export interface Takeaway {
            group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

            statement: string;

            evidence?: Takeaway.Evidence;

            figure?: string;
          }

          export namespace Takeaway {
            export interface Evidence {
              kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

              id?: string;
            }
          }
        }
      }

      export interface Progress {
        answered: number;

        total: number;

        waitingOnRerun: number;
      }

      export interface Question {
        /**
         * The current answer. Null: open.
         */
        answer: Question.Answer | null;

        answerable: boolean;

        /**
         * Every answer the question has had, newest first, the current one included.
         */
        history: Array<Question.History>;

        questionId: string;

        resultAnswerId: string | null;
      }

      export namespace Question {
        /**
         * The current answer. Null: open.
         */
        export interface Answer {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: Answer.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace Answer {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }

        export interface History {
          id: string;

          answerId: string | null;

          /**
           * When it was given (ISO 8601).
           */
          answeredAt: string;

          answeredByName: string | null;

          basis: 'MEASURED' | 'RECOUNTED' | 'NEEDS_RUN' | null;

          givenOnEarlierResult: boolean;

          /**
           * When a result run with this answer arrived. Set only in the IN_RESULT state (ISO
           * 8601).
           */
          inResultAt: string | null;

          note: string | null;

          questionId: string;

          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          rerun: History.Rerun | null;

          state: 'APPLIED' | 'WAITING_ON_RERUN' | 'IN_RESULT' | 'CHOICES_CHANGED' | null;

          /**
           * When it was replaced or cleared. Null for the current answer (ISO 8601).
           */
          supersededAt: string | null;
        }

        export namespace History {
          /**
           * Set while the answer waits on a re-run. MANUAL: Roark starts it by hand.
           * AUTOMATIC: a person started it by confirming its cost, and it runs now.
           * `notKeptReason` is set when a started re-run ended without a result to keep: the
           * result it re-ran stands, and Roark re-runs the answer by hand (MANUAL).
           * STOPPED_BY_MEMBER: a member stopped it. STOPPED_AT_SPEND_CAP: it reached the
           * amount confirmed for it. Both are charged for what they used.
           * STOPPED_AT_TIME_LIMIT: it ran out of time. FEWER_REQUESTS: it finished with
           * fewer requests than that result. NOT_PLAYED_AGAIN: it could not play again every
           * conversation the answer changes. FAILED: it did not finish. These four are not
           * charged: what they used is given back to your credit.
           */
          export interface Rerun {
            confirmedUsdMicros: number | null;

            estimateMinutes: number | null;

            mode: 'MANUAL' | 'AUTOMATIC';

            notKeptReason:
              | 'STOPPED_BY_MEMBER'
              | 'STOPPED_AT_SPEND_CAP'
              | 'STOPPED_AT_TIME_LIMIT'
              | 'FEWER_REQUESTS'
              | 'NOT_PLAYED_AGAIN'
              | 'FAILED'
              | null;

            /**
             * For an AUTOMATIC re-run: when it was started (ISO 8601).
             */
            requestedAt: string | null;
          }
        }
      }
    }

    export interface NamedModel {
      model: string;

      recordedName: string;
    }

    /**
     * The result of a model migration
     */
    export interface Result {
      /**
       * The answers given on an earlier result that this one was run with.
       */
      answersApplied: Array<Result.AnswersApplied>;

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      brief: Result.Brief | null;

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      callerDetails: Result.CallerDetails | null;

      /**
       * Each setting compared, with its outcome.
       */
      candidates: Array<Result.Candidate>;

      /**
       * Prompt changes written in the run: those kept, in order, then those dropped,
       * each with why.
       */
      changes: Array<Result.Change>;

      /**
       * The model in use against itself and each setting, in total and per prompt. Null
       * for a result that does not carry it.
       */
      comparison: Result.Comparison | null;

      /**
       * What the run could not test, and why.
       */
      coverageGaps: Array<Result.CoverageGap>;

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      currentModel: Result.CurrentModel;

      /**
       * The result for each combination of answers to the open questions that is already
       * known.
       */
      decisionOutcomes: Array<Result.DecisionOutcome>;

      /**
       * The files the result page offers to download, each with where to get its link.
       */
      downloads: Array<Result.Download>;

      /**
       * What the verdict rests on, which is not always all that ran: under
       * RECORDED_REQUESTS_ONLY, simulated conversations may still have been played and
       * graded, and `verdict.summary` then says why none could be counted. Null for an
       * imported result, which says what it rests on in its own words.
       */
      evidence: 'RECORDED_REQUESTS_ONLY' | 'RECORDED_REQUESTS_AND_SIMULATION' | null;

      /**
       * When the result was written (ISO 8601).
       */
      finishedAt: string;

      /**
       * Findings worth reading first, each with the part, the setting and the requests
       * it rests on.
       */
      highlights: Array<Result.Highlight>;

      /**
       * What a level means. OK: the same on every settled request. LOW: short by at most
       * the larger of `shortByAtLeast` requests and `shortByAtMostShare` of them. BAD:
       * short by more.
       */
      levelRule: Result.LevelRule | null;

      /**
       * What to do next, each marked when it is to do before the move.
       */
      nextSteps: Array<Result.NextStep>;

      /**
       * What only you can decide, each with its possible answers and what follows from
       * each. Answer them on the result page or with POST
       * /v1/model-migration/{migrationId}/question/{questionId}/answer.
       */
      openQuestions: Array<Result.OpenQuestion>;

      /**
       * The same counts for the other settings, when the result counts them one by one.
       */
      otherRequestCounts: Array<Result.OtherRequestCount>;

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      outputLimit: Result.OutputLimit | null;

      /**
       * Each part of the pipeline (an agent, the router, a kind of behaviour) with its
       * verdict and, per check, how often each setting did the same as the model in use
       * on the settled requests.
       */
      parts: Array<Result.Part>;

      /**
       * MEASURED: the settings were compared as they are. REWRITTEN: prompt changes were
       * written and tested too, and at least one was kept. Roark tries prompt changes on
       * every run of a project where they are on, without being asked, and the settings
       * are still also compared as they are.
       */
      phase: 'MEASURED' | 'REWRITTEN';

      /**
       * Each prompt in the recordings, with its kind, its request counts and its
       * verdict.
       */
      prompts: Array<Result.Prompt>;

      /**
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      requestCounts: Result.RequestCounts;

      /**
       * Names this result. It changes when the result is replaced.
       */
      resultVersion: string;

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      run: Result.Run;

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      speed: Result.Speed | null;

      /**
       * What the run cost you, in total and per stage.
       */
      spend: Result.Spend;

      /**
       * When the run started. Null when the result does not say (ISO 8601).
       */
      startedAt: string | null;

      /**
       * Who started the run. Null when the result does not say.
       */
      startedByName: string | null;

      /**
       * COMPLETED: every planned call was made. Otherwise the run stopped before that
       * and the result was written from what it had: STOPPED_AT_SPEND_CAP at its
       * spending cap, STOPPED_AT_TIME_LIMIT at its time limit, STOPPED_BY_MEMBER because
       * a member stopped it. `statusNote` says how it stopped, and whether it was
       * continued.
       */
      status: 'COMPLETED' | 'STOPPED_AT_SPEND_CAP' | 'STOPPED_AT_TIME_LIMIT' | 'STOPPED_BY_MEMBER';

      /**
       * The setting `requestCounts` is counted for. Null: the result names none. A run
       * Roark made then counts a request as the same only when every setting was; an
       * imported result may count one setting without saying which.
       */
      statusCandidateId: string | null;

      /**
       * How a run that stopped short stopped, and whether it went on past a stop:
       * carried itself on at its time limit, or was continued by a member. Null when it
       * did neither.
       */
      statusNote: string | null;

      /**
       * Made-up evidence beside the recorded requests, such as simulated conversations,
       * each case with its outcome per setting. Never counted with the recorded
       * requests.
       */
      syntheticSets: Array<Result.SyntheticSet>;

      /**
       * What you get from the move, in four groups: what stays comparable, what is
       * better, the speed and what is worse. Each with the figure it rests on and where
       * its evidence is.
       */
      takeaways: Array<Result.Takeaway>;

      /**
       * The verdict, its headline and its paragraph. `recommendedCandidateId` is null
       * when the answer is to stay, and always for a result that rests on recorded
       * requests only.
       */
      verdict: Result.Verdict;
    }

    export namespace Result {
      export interface AnswersApplied {
        answerId: string;

        questionId: string;
      }

      /**
       * The question the run answers, and what it ran to answer it. Null when the result
       * does not carry it.
       */
      export interface Brief {
        question: string;

        ran: Array<Brief.Ran>;
      }

      export namespace Brief {
        export interface Ran {
          statement: string;

          figure?: string;
        }
      }

      /**
       * Caller details replaced in the recordings before they were replayed. Null when
       * they were replayed as they were.
       */
      export interface CallerDetails {
        kinds: Array<CallerDetails.Kind>;

        replacedValueCount: number;
      }

      export namespace CallerDetails {
        export interface Kind {
          count: number;

          label: string;
        }
      }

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

        costPer1000RequestsUsdMicros?: number;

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

      export interface Change {
        id: string;

        alsoPromptIds: Array<string>;

        brokenRequestCount: number;

        diff: Array<Change.Diff>;

        fixedRequestCount: number;

        number: number | null;

        partId: string;

        promptId: string;

        reason: string;

        requestIds: Array<string>;

        status: 'KEPT' | 'DISCARDED';

        title: string;

        candidateId?: string;

        effect?: Change.Effect;

        example?: Change.Example;

        summary?: string;

        syntheticEffect?: Change.SyntheticEffect;
      }

      export namespace Change {
        export interface Diff {
          kind: 'SKIP' | 'CONTEXT' | 'ADD' | 'REMOVE';

          text: string;
        }

        export interface Effect {
          after: number;

          before: number;

          checkId: string;

          of: number;
        }

        export interface Example {
          after: string;

          before: string;

          caseId?: string;

          conversationNumber?: number;

          requestId?: string;

          syntheticSetId?: string;

          turnNumber?: number;
        }

        export interface SyntheticEffect {
          after: number;

          before: number;

          of: number;

          syntheticSetId: string;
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

            notSettledCount: number;

            of: number;

            same: number;
          }
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          level: 'OK' | 'LOW' | 'BAD' | null;

          notRunCount: number;

          notSettledCount: number;

          of: number;

          same: number;

          worstPromptLevel: 'OK' | 'LOW' | 'BAD' | null;
        }
      }

      export interface CoverageGap {
        detail: string;

        title: string;
      }

      /**
       * The model in use. `costPer1000RequestsUsdMicros`, here and on each candidate:
       * what 1,000 of the recorded requests cost on it at the provider's list prices for
       * its global endpoint, with the prompts as they are, in millionths of a dollar.
       * Each request is costed the first time it was sent, and each prompt counts by how
       * many requests it has. Absent where it was not measured. `costCoverage`: how many
       * of the prompts the run sends (`ofPromptCount`) the figures rest on
       * (`promptCount`), the ones the model in use has a cost on.
       */
      export interface CurrentModel {
        label: string;

        model: string;

        costCoverage?: CurrentModel.CostCoverage;

        costPer1000RequestsUsdMicros?: number;
      }

      export namespace CurrentModel {
        export interface CostCoverage {
          ofPromptCount: number;

          promptCount: number;
        }
      }

      export interface DecisionOutcome {
        partVerdicts: Array<DecisionOutcome.PartVerdict>;

        syntheticOverrides: Array<DecisionOutcome.SyntheticOverride>;

        verdict: DecisionOutcome.Verdict;

        when: { [key: string]: string };

        changeIds?: Array<string>;

        highlightIds?: Array<string>;

        takeaways?: Array<DecisionOutcome.Takeaway>;
      }

      export namespace DecisionOutcome {
        export interface PartVerdict {
          partId: string;

          verdict: PartVerdict.Verdict;
        }

        export namespace PartVerdict {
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

        export interface SyntheticOverride {
          candidateId: string | null;

          metRunCount: number;

          runCount: number;

          syntheticSetId: string;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          promptSet?: string;
        }

        export interface Verdict {
          headline: string;

          indicative: boolean;

          outcome: 'SAFE' | 'SAFE_WITH_CHANGES' | 'NEEDS_CHANGES' | 'NEEDS_DECISION' | 'NOT_SAFE';

          recommendedCandidateId: string | null;

          summary: string;

          summaryLine?: string;
        }

        export interface Takeaway {
          group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

          statement: string;

          evidence?: Takeaway.Evidence;

          figure?: string;
        }

        export namespace Takeaway {
          export interface Evidence {
            kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

            id?: string;
          }
        }
      }

      export interface Download {
        description: string | null;

        fileName: string;

        kind: 'PROMPTS' | 'CHANGE_LIST' | 'RERUN_KIT' | 'TRANSCRIPTS';

        label: string;

        /**
         * GET it with your API key for a link to the file, as
         * `GET /v1/model-migration/{migrationId}/download/{kind}` returns it.
         */
        url: string;
      }

      export interface Highlight {
        detail: string;

        requests: Array<Highlight.Request>;

        syntheticSetIds: Array<string>;

        title: string;

        id?: string;

        candidateId?: string;

        kind?: 'WORSE' | 'TO_KNOW';

        partId?: string;
      }

      export namespace Highlight {
        export interface Request {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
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

      export interface NextStep {
        detail: string;

        title: string;

        beforeMove?: boolean;
      }

      export interface OpenQuestion {
        id: string;

        answers: Array<OpenQuestion.Answer>;

        detail: string;

        kind: 'VARIES' | 'AGAINST_PROMPT' | 'PLATFORM' | 'AMBIGUOUS';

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

          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          rerun?: Answer.Rerun;
        }

        export namespace Answer {
          /**
           * For an answer that needs new runs: what they would take and cost.
           */
          export interface Rerun {
            estimate: Rerun.Estimate;

            /**
             * The most the re-run may cost. Send it as `confirmedRerunUsdMicros` to start the
             * re-run with the answer. In millionths of a dollar.
             */
            highUsdMicros: number;

            /**
             * What the re-run is expected to cost: what the conversations it plays again cost
             * the first time. In millionths of a dollar.
             */
            lowUsdMicros: number;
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

      export interface OtherRequestCount {
        candidateId: string;

        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * The limit on an answer's length: the limits the recordings carry, and per
       * setting how many requests were tested with a higher one or cut by it. Null for a
       * result that does not carry it.
       */
      export interface OutputLimit {
        engineTokens: number;

        recordedLimits: Array<OutputLimit.RecordedLimit>;

        settings: Array<OutputLimit.Setting>;
      }

      export namespace OutputLimit {
        export interface RecordedLimit {
          requestCount: number;

          tokens: number;
        }

        export interface Setting {
          candidateId: string;

          cutByTestCount: number;

          endedAtRecordedLimitCount: number;

          raisedRequestCount: number;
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

        probeNote?: string;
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

      export interface Prompt {
        id: string;

        changeCount: number;

        indicative: boolean;

        kind: 'AGENT' | 'ROUTER' | 'SHARED' | 'GUARD' | 'SIGNAL' | 'OTHER' | 'FILLER';

        name: string;

        requestCount: number;

        settledCount: number;

        verdict: Prompt.Verdict;

        after?: string;

        before?: string;

        description?: string;

        sharedByCount?: number;

        speedIndicative?: boolean;

        speedTimedRequestCount?: number;
      }

      export namespace Prompt {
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
       * The recorded requests counted by status: the same, different, fixed by a change,
       * not settled (the model in use did not repeat its recorded answer every time) and
       * not run. For the setting `statusCandidateId` names; see there for when it is
       * null.
       */
      export interface RequestCounts {
        different: number;

        fixed: number;

        notRun: number;

        notSettled: number;

        same: number;

        total: number;
      }

      /**
       * How the comparison was made: runs per request, the time limit, the recordings
       * and the method notes.
       */
      export interface Run {
        candidateRunCount: number;

        controlRunCount: number;

        mayChange: Array<'AGENT_PROMPTS' | 'SHARED_RULES' | 'SURROUNDING_PROMPTS' | 'TOOL_DESCRIPTIONS'>;

        recordings: Run.Recordings;

        speedBudgetRatio: number;

        candidateSettings?: string;

        judge?: Run.Judge;

        methodNotes?: Array<Run.MethodNote>;

        simulatedConversations?: Run.SimulatedConversations;
      }

      export namespace Run {
        export interface Recordings {
          conversationCount: number;

          requestCount: number;

          source: 'TRACES' | 'UPLOAD' | 'HOSTED_AGENT';

          firstRecordedOn?: string;

          lastRecordedOn?: string;

          modality?: 'VOICE' | 'CHAT';
        }

        export interface Judge {
          label: string;

          model: string;

          settings?: string;
        }

        export interface MethodNote {
          detail: string;

          title: string;
        }

        export interface SimulatedConversations {
          gradedCount: number;

          notPlayedReason: 'SPEND_LIMIT' | 'OTHER' | null;

          plannedCount: number;

          playedCount: number;
        }
      }

      /**
       * Each setting's time against the model in use's on the same requests, per
       * measure, warm and cold. Null when nothing was timed.
       */
      export interface Speed {
        budgetRatio: number;

        measures: Array<Speed.Measure>;

        notes: Array<string>;

        primaryMeasureId: string;

        rows: Array<Speed.Row>;

        verdict: Speed.Verdict;
      }

      export namespace Speed {
        export interface Measure {
          id: string;

          currentColdSeconds: number | null;

          currentWarmSeconds: number | null;

          label: string;

          detail?: string;
        }

        export interface Row {
          cachedInputShare: number | null;

          candidateId: string | null;

          overBudget: boolean;

          roundTrips: number | null;

          roundTripsLevel: 'OK' | 'LOW' | 'BAD' | null;

          timings: Array<Row.Timing>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';
        }

        export namespace Row {
          export interface Timing {
            cold: Timing.Cold | null;

            level: 'OK' | 'LOW' | 'BAD' | null;

            measureId: string;

            warm: Timing.Warm | null;

            baseColdSeconds?: number;

            baseWarmSeconds?: number;

            coldTimedRequestCount?: number;

            timedRequestCount?: number;
          }

          export namespace Timing {
            export interface Cold {
              median: number;

              p10: number;

              p90: number;
            }

            export interface Warm {
              median: number;

              p10: number;

              p90: number;
            }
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
       * What the run cost you, in total and per stage.
       */
      export interface Spend {
        /**
         * The spending cap. Null when the run had none. In millionths of a dollar.
         */
        capUsdMicros: number | null;

        /**
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. Not a forecast; `spentUsdMicros` already includes it. In millionths
         * of a dollar. Null when the result does not say.
         */
        estimatedSpentUsdMicros: number | null;

        modelCallCount: number;

        /**
         * What the run cost you. In millionths of a dollar.
         */
        spentUsdMicros: number;

        stages: Array<Spend.Stage>;
      }

      export namespace Spend {
        export interface Stage {
          /**
           * The part of this stage's `spentUsdMicros` charged at what was held for a call,
           * because the provider returned no usage or price for it. 0 when every call
           * reported its usage, which is the usual case. Null when the result does not say.
           */
          estimatedSpentUsdMicros: number | null;

          label: string;

          modelCallCount: number;

          /**
           * What this stage cost you. In millionths of a dollar.
           */
          spentUsdMicros: number;
        }
      }

      export interface SyntheticSet {
        id: string;

        cases: Array<SyntheticSet.Case>;

        detail: string;

        kind: 'PROBE' | 'SIMULATION';

        partIds: Array<string>;

        promptIds: Array<string>;

        results: Array<SyntheticSet.Result>;

        title: string;

        basedOn?: SyntheticSet.BasedOn;
      }

      export namespace SyntheticSet {
        export interface Case {
          id: string;

          expected: string;

          title: string;

          group?: string;
        }

        export interface Result {
          candidateId: string | null;

          outcomes: Array<Result.Outcome>;

          variant: 'UNCHANGED' | 'WITH_CHANGES';

          otherModel?: Result.OtherModel;

          promptSet?: string;
        }

        export namespace Result {
          export interface Outcome {
            caseId: string;

            met: boolean | null;

            did?: string;

            metRunCount?: number;

            runCount?: number;
          }

          export interface OtherModel {
            label: string;

            model: string;

            settings?: string;
          }
        }

        export interface BasedOn {
          conversationNumber: number;

          promptId: string;

          requestId: string;

          title: string;

          turnNumber: number | null;

          note?: string;
        }
      }

      export interface Takeaway {
        group: 'COMPARABLE' | 'BETTER' | 'SPEED' | 'WORSE';

        statement: string;

        evidence?: Takeaway.Evidence;

        figure?: string;
      }

      export namespace Takeaway {
        export interface Evidence {
          kind: 'PART' | 'SYNTHETIC_SET' | 'CANDIDATE' | 'PROMPT' | 'SPEED' | 'COVERAGE';

          id?: string;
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
       * The answers whose re-run a confirmed cost starts now: send one with
       * `confirmedRerunUsdMicros`. Empty while the run cannot take a re-run, or the
       * project cannot start one from an answer.
       */
      answerRerunAnswers: Array<Run.AnswerRerunAnswer>;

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
       * Set after a continue while the run goes back through the stages it had already
       * done, up to the stage it was in when it was continued: the stage named here,
       * which `stage` reads too. Those stages send again only the calls that had not
       * answered, so the run is catching up on finished work for some minutes, not
       * starting over. Null otherwise.
       */
      catchingUpTo:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * The totals of the estimate the run was started on, the range its estimate
       * showed. For a run started with simulation on, they count its simulated
       * conversations from their typical cost to their budget, both kept in
       * `simulation`; that is null for a run started with simulation off, or whose
       * prompts are known at the start not to simulate. Of that budget,
       * `simulation.gradingBudgetUsdMicros` is grading's share: writing and playing the
       * conversations leave it for grading, so a run that reaches the budget still
       * grades what it played. A run that has it can still find its prompts cannot be
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      estimateAtStart: Run.EstimateAtStart | null;

      /**
       * The part of `spentUsdMicros` charged at what was held for a call, because the
       * provider returned no usage or price for it: its answer broke off or went silent,
       * or came back without them. 0 when every call reported its usage, which is the
       * usual case. It is not a forecast of the spend, which is `estimateAtStart`, and
       * `spentUsdMicros` already includes it. In millionths of a dollar.
       */
      estimatedSpentUsdMicros: number;

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      failure: Run.Failure | null;

      /**
       * Set while RUNNING when a member asked it to finish before the model in use had
       * answered every request: it writes its result as soon as that stage ends (ISO
       * 8601).
       */
      finishRequestedAt: string | null;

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
       * Where the run is. After a continue, while it goes back through the stages it had
       * already done, the stage it was in when it was continued, which `catchingUpTo`
       * also names. Null until it has begun its first stage.
       */
      stage:
        | 'ACCESS_CHECK'
        | 'CONTROL_AND_SWEEP'
        | 'SPEED_WARM'
        | 'SPEED_COLD'
        | 'JUDGING'
        | 'SCENARIO_GENERATION'
        | 'SIMULATION'
        | 'SIMULATION_GRADING'
        | 'SCORING'
        | 'PROBES'
        | 'PROMPT_QUESTIONS'
        | 'PROMPT_CHANGES'
        | 'WRITING_RESULT'
        | null;

      /**
       * Per stage that has ended, what it found, as figures. A speed stage gives each
       * side's median time to its first token on agent turns, and how many timed
       * requests that median is of. The time limit is judged on each request's time
       * against the model in use's on the same request, so the result's speed figures
       * can differ from a ratio of two of these medians.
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

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      timeLimitStop: Run.TimeLimitStop | null;
    }

    export namespace Run {
      export interface AnswerRerunAnswer {
        answerId: string;

        questionId: string;
      }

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
       * simulated, and then spends none of it. For a run started with prompt changes on,
       * the high also counts proposing and testing prompt changes up to their budget,
       * kept in `promptChanges` (never more than half the run's most to spend); that is
       * null for a run started with prompt changes off, which proposes none.
       */
      export interface EstimateAtStart {
        chargeBps: number | null;

        modelCostHighUsdMicros: number;

        modelCostLowUsdMicros: number;

        promptChanges: EstimateAtStart.PromptChanges | null;

        questions: EstimateAtStart.Questions | null;

        simulation: EstimateAtStart.Simulation | null;

        totalCallCount: number;

        totalHighUsdMicros: number | null;

        totalLowUsdMicros: number | null;

        judge?: EstimateAtStart.Judge | null;

        notSimulatedReason?:
          | 'HELPER_PROMPT'
          | 'SEVERAL_ROUTERS'
          | 'ROUTER_ANSWERS_NOT_GIVEN'
          | 'PROMPT_NOT_COMPARED'
          | 'AGENTS_NOT_HANDED_OVER'
          | 'TOO_MANY_GUESSES'
          | 'DOCUMENTED_PROMPT_NOT_BUILT'
          | null;

        probes?: EstimateAtStart.Probes | null;

        recordedHighUsdMicros?: number | null;
      }

      export namespace EstimateAtStart {
        export interface PromptChanges {
          budgetUsdMicros: number;

          checkBudgetUsdMicros: number | null;
        }

        export interface Questions {
          highUsdMicros: number;

          lowUsdMicros: number;
        }

        export interface Simulation {
          budgetUsdMicros: number;

          typicalUsdMicros: number;

          gradingBudgetUsdMicros?: number;
        }

        export interface Judge {
          budgetUsdMicros: number;

          model: string;

          reasoningEffort: string | null;
        }

        export interface Probes {
          budgetUsdMicros: number;
        }
      }

      /**
       * Set while the status is FAILED. MODEL_ACCESS_REFUSED: a provider refused Roark's
       * access to a model. REQUEST_REJECTED: a model refuses the requests as sent.
       * PROVIDER_UNAVAILABLE: calls kept failing after their retries, or every setting
       * failed the access check. PROVIDER_OUT_OF_CREDIT: the model provider stopped
       * accepting requests for this run; the calls it refused were not charged, and the
       * run can be continued once it is back. RESULT_NOT_WRITTEN: every call was made
       * and the result could not be written; finish it. RUN_NOT_ENABLED: starting
       * migrations was switched off for the project while it ran. INTERNAL: a fault of
       * Roark's own.
       */
      export interface Failure {
        canContinue: boolean;

        code:
          | 'MODEL_ACCESS_REFUSED'
          | 'REQUEST_REJECTED'
          | 'PROVIDER_UNAVAILABLE'
          | 'PROVIDER_OUT_OF_CREDIT'
          | 'RUN_NOT_ENABLED'
          | 'RESULT_NOT_WRITTEN'
          | 'INTERNAL';

        /**
         * What happened, in plain words to show as it is: the cause where the run knows
         * it, else a general sentence.
         */
        headline: string;

        /**
         * What to do next, in plain words to show as it is: how continuing picks the run
         * up where it stopped, or why it cannot be continued.
         */
        nextStep: string;

        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        resultCause: Failure.ResultCause | null;
      }

      export namespace Failure {
        /**
         * For `RESULT_NOT_WRITTEN`: why scoring the answers or writing the result failed.
         * Null for any other code, and when it is not known.
         */
        export interface ResultCause {
          /**
           * When it failed, as an ISO 8601 time.
           */
          at: string;

          /**
           * `RESULT_CHECK_FAILED`: the result it built does not pass its own check; `issues`
           * say where. `SCORES_MISSING`: a prompt's scores were not where scoring kept them.
           * `RUN_FILES_MISSING`: the run's plan, its index of requests or its set of
           * recorded requests is gone. `STORAGE_UNAVAILABLE`: the database or the file store
           * did not answer; continuing it usually writes the result. `OTHER`: any other
           * fault of our own.
           */
          cause:
            | 'RESULT_CHECK_FAILED'
            | 'SCORES_MISSING'
            | 'RUN_FILES_MISSING'
            | 'STORAGE_UNAVAILABLE'
            | 'OTHER';

          /**
           * `RESULT_CHECK_FAILED`: how many problems the check found. 0 otherwise.
           */
          issueCount: number;

          /**
           * `RESULT_CHECK_FAILED`: the first 20 problems, as the file and the place in it.
           * Never what the file says. Empty otherwise.
           */
          issues: Array<ResultCause.Issue>;

          /**
           * `SCORING`: scoring each answer against its recording. `WRITING_RESULT`: writing
           * the result.
           */
          stage: 'SCORING' | 'WRITING_RESULT';
        }

        export namespace ResultCause {
          export interface Issue {
            file: string;

            path: string;
          }
        }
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

        /**
         * Whether the platform has a fallback when the agent says nothing. Not asked, and
         * always `NOT_KNOWN`: nothing in a run uses it.
         */
        silenceFallback: 'YES' | 'NO' | 'NOT_KNOWN';

        confirmedGuessIds?: Array<string>;
      }

      export interface Prompt {
        baselineModel: string;

        baselineSource: 'RECORDED' | 'CUSTOMER_STATEMENT';

        notComparedReason: 'NO_PRICE' | 'NO_ACCESS' | 'NO_USABLE_REQUESTS' | 'NOT_RECORDED' | null;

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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT';

        /**
         * Scenario writing only: per agent prompt, the scenarios Roark wrote and dropped,
         * by reason. Absent in other stages, and on a run written before drops were kept.
         */
        drops?: Array<StageResult.Drop>;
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
            | 'CHANGES_DROPPED'
            | 'PROBE_SETS'
            | 'PROBES_WRITTEN'
            | 'PROBES_DROPPED';

          value: number;
        }

        export interface NotRun {
          candidateIndex: number | null;

          reason: string;

          requestCount: number;

          promptKey?: string;
        }

        export interface Drop {
          /**
           * Scenarios dropped for this reason.
           */
          count: number;

          /**
           * A code that says more, such as how a play ended or why a request got no answer.
           */
          detail: string | null;

          /**
           * The agent prompt the scenarios were written for.
           */
          promptKey: string;

          /**
           * `NOT_A_SCENARIO`: not the shape asked for, or longer than a scenario may be.
           * `NOTHING_TO_GRADE`: no tool check and no expectation. `REPEATS_CALLER_DETAIL`:
           * it repeated a caller detail from the recorded conversations.
           * `OVER_PROMPT_LIMIT`: it came after the scenarios asked for per agent prompt.
           * `DRY_RUN_NOT_PLAYED`: its play on the model in use could not be kept after a
           * retry. `DRY_RUN_NOT_FINISHED`: a request of that play got no answer.
           * `DRY_RUN_NO_AGENT_TURN`: that play ended before any agent spoke.
           * `MISSING_FIXTURE`: that play still met a tool call with no answer after it was
           * repaired. `REPAIR_NOT_ANSWERED`: the request to repair it got no answer.
           * `REPAIR_UNUSABLE`: its repaired version did not read as a scenario.
           */
          reason:
            | 'NOT_A_SCENARIO'
            | 'NOTHING_TO_GRADE'
            | 'REPEATS_CALLER_DETAIL'
            | 'OVER_PROMPT_LIMIT'
            | 'DRY_RUN_NOT_PLAYED'
            | 'DRY_RUN_NOT_FINISHED'
            | 'DRY_RUN_NO_AGENT_TURN'
            | 'MISSING_FIXTURE'
            | 'START_AGENT_NOT_REACHED'
            | 'REPAIR_NOT_ANSWERED'
            | 'REPAIR_UNUSABLE';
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
         * The part of `spentUsdMicros` charged at what was held for a call, because the
         * provider returned no usage or price for it: its answer broke off or went silent,
         * or came back without them. 0 when every call reported its usage, which is the
         * usual case. `spentUsdMicros` already includes it. In millionths of a dollar.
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
          | 'CHANGE_GATE'
          | 'PROBE_WRITING'
          | 'PROBE'
          | 'QUESTION_FINDING';
      }

      export interface Stop {
        /**
         * The setting's place in `candidates`, from 0. Null for the model in use.
         */
        candidateIndex: number | null;

        /**
         * The provider's own code or type for the refusal.
         */
        errorClass: string | null;

        /**
         * The provider's message about the refusal, with every value it quoted from the
         * request but the parameter, and every link, taken out.
         */
        message: string | null;

        /**
         * The request parameter the provider names in its refusal.
         */
        param: string | null;

        /**
         * The prompt's place in `prompts`, from 0.
         */
        promptIndex: number;

        /**
         * The prompt's key, as `prompts` has it.
         */
        promptKey: string;

        reason: 'REJECTED_BY_MODEL' | 'NO_OUTPUT_LIMIT';
      }

      /**
       * Set while the status is STOPPED_AT_TIME_LIMIT. A run goes on by itself after
       * each 9-hour stretch, with the same cap; `reason` says why this one stopped
       * instead. Continue it, or finish it with what it has.
       */
      export interface TimeLimitStop {
        /**
         * How many times the run has gone on by itself after a stretch.
         */
        automaticContinueCount: number;

        /**
         * The most times a run goes on by itself before it stops for you.
         */
        automaticContinuesMax: number;

        /**
         * The most continuing with the same cap costs: the cap less what the run has
         * spent. Null for a run with no cap. In millionths of a dollar.
         */
        continueAtMostUsdMicros: number | null;

        /**
         * The stages it finished, in the order it ran them. What they found is kept.
         */
        doneStages: Array<
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
        >;

        /**
         * All of this in plain words, to show as it is: where and why it stopped, what is
         * done, what continuing costs at most, and what finishing now gives.
         */
        message: string;

        /**
         * Why it did not go on by itself. CONTINUED_MOST_TIMES: it had already gone on by
         * itself `automaticContinuesMax` times. FINISH_REQUESTED: a member asked it to
         * finish. RUNS_PAUSED: Roark paused runs for maintenance. CREDIT_NOT_HELD: the
         * credit for the rest of its cap could not be held. BILLING_NOT_SETTLED: what it
         * had spent could not be charged yet. Null when no reason was kept: a run from
         * before runs went on by themselves, a re-run, a run with nothing left under its
         * cap, or one whose carry-on did not complete.
         */
        reason:
          | 'CONTINUED_MOST_TIMES'
          | 'FINISH_REQUESTED'
          | 'RUNS_PAUSED'
          | 'CREDIT_NOT_HELD'
          | 'BILLING_NOT_SETTLED'
          | null;

        /**
         * How long one stretch of a run lasts: 9 hours.
         */
        segmentHours: number;

        /**
         * The stage it stopped in.
         */
        stoppedIn:
          | 'ACCESS_CHECK'
          | 'CONTROL_AND_SWEEP'
          | 'SPEED_WARM'
          | 'SPEED_COLD'
          | 'JUDGING'
          | 'SCENARIO_GENERATION'
          | 'SIMULATION'
          | 'SIMULATION_GRADING'
          | 'SCORING'
          | 'PROBES'
          | 'PROMPT_QUESTIONS'
          | 'PROMPT_CHANGES'
          | 'WRITING_RESULT'
          | null;
      }
    }
  }
}

export interface ModelMigrationCreateParams {
  /**
   * One to 13 settings, each a different model or a different reasoning effort.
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
   * has. Take it from the estimate: `totalHighUsdMicros` is the top of the estimate,
   * and `creditCap.capUsdMicros` the most your credit holds when that is less.
   */
  spendCapUsdMicros: number;

  /**
   * The model each recorded name Roark does not know stands for: each name once, at
   * most 50. A name left out runs as `currentModel` and is listed in the estimate's
   * `unnamedRecordedNames`.
   */
  namedModels?: Array<ModelMigrationCreateParams.NamedModel>;

  /**
   * Your answers to the estimate's `simulationQuestions`, each at most once. A
   * question not answered, or answered `NO`, leaves its guess untaken: a run that
   * needs it plays no simulated conversations, and its verdicts rest on the recorded
   * requests alone. An answer to a question the estimate does not ask is refused
   * with `invalid_parameter` on `simulationAnswers`.
   */
  simulationAnswers?: Array<ModelMigrationCreateParams.SimulationAnswer>;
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

    /**
     * What your platform does when an agent hands the conversation over to the agent
     * already speaking. CARRIES_ON: the agent is told and carries on. REFUSED: the
     * hand-over is refused. Only simulated conversations use it. Left out or
     * NOT_KNOWN: a setting whose simulated conversations had one is held back, and the
     * result asks you. The estimate says in `handoverToSelfPromptKeys` when the file
     * has such a hand-over, and ignores this answer.
     */
    handoverToSelf?: 'CARRIES_ON' | 'REFUSED' | 'NOT_KNOWN';
  }

  /**
   * The model a recorded name stands for, when the file names no model Roark knows,
   * such as a deployment name.
   */
  export interface NamedModel {
    /**
     * The provider's name for the model it stands for, one the models list says
     * `canBeCurrent`.
     */
    model: string;

    /**
     * A recorded name from the estimate's `unnamedRecordedNames`, as the file spells
     * it.
     */
    recordedName: string;
  }

  export interface SimulationAnswer {
    /**
     * `YES`: the guess is right, and the run simulates on it. `NO`: it is not, or you
     * do not know.
     */
    answer: 'YES' | 'NO';

    /**
     * The `id` of a question in the estimate's `simulationQuestions`.
     */
    questionId: string;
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

export interface ModelMigrationAnswerQuestionParams {
  /**
   * Path param
   */
  migrationId: string;

  /**
   * Body param: The `result.resultVersion` the answer was chosen on. Refused with
   * `model_migration_result_changed` once the result has been replaced.
   */
  resultVersion: string;

  /**
   * Body param: One of the question's `answers[].id`. Leave it out and say what
   * instead in `note` for none of them.
   */
  answerId?: string | null;

  /**
   * Body param: Starts the re-run the answer needs, for an answer in
   * `run.answerRerunAnswers`: the answer's `rerun.highUsdMicros`, which the person
   * confirmed. Credit is held for it as for a start, and it is charged like a run.
   * Left out, the answer is saved and Roark re-runs it by hand.
   */
  confirmedRerunUsdMicros?: number | null;

  /**
   * Body param: Up to 2,000 characters, read by a person at Roark. Needed when
   * `answerId` is left out. It is never run or sent anywhere automatically.
   */
  note?: string | null;
}

export interface ModelMigrationClearAnswerParams {
  migrationId: string;
}

export interface ModelMigrationContinueRunParams {
  /**
   * The cap in millionths of a dollar: a whole number above zero and at most 10,000
   * dollars. Needed unless `run.resultOnlyFrom` is set: a run that only writes its
   * result makes no call and keeps its cap, and ignores one sent.
   */
  spendCapUsdMicros?: number;
}

export interface ModelMigrationEstimateParams {
  /**
   * One to 13 settings, each a different model or a different reasoning effort.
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

  /**
   * The model each recorded name Roark does not know stands for: each name once, at
   * most 50. A name left out runs as `currentModel` and is listed in the estimate's
   * `unnamedRecordedNames`.
   */
  namedModels?: Array<ModelMigrationEstimateParams.NamedModel>;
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

    /**
     * What your platform does when an agent hands the conversation over to the agent
     * already speaking. CARRIES_ON: the agent is told and carries on. REFUSED: the
     * hand-over is refused. Only simulated conversations use it. Left out or
     * NOT_KNOWN: a setting whose simulated conversations had one is held back, and the
     * result asks you. The estimate says in `handoverToSelfPromptKeys` when the file
     * has such a hand-over, and ignores this answer.
     */
    handoverToSelf?: 'CARRIES_ON' | 'REFUSED' | 'NOT_KNOWN';
  }

  /**
   * The model a recorded name stands for, when the file names no model Roark knows,
   * such as a deployment name.
   */
  export interface NamedModel {
    /**
     * The provider's name for the model it stands for, one the models list says
     * `canBeCurrent`.
     */
    model: string;

    /**
     * A recorded name from the estimate's `unnamedRecordedNames`, as the file spells
     * it.
     */
    recordedName: string;
  }
}

export interface ModelMigrationGetDownloadParams {
  migrationId: string;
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
}
