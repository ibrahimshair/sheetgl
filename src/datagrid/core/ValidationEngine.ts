import { ColumnDef, IDeferred, ValidationRule, ValidationRuleResult } from '../types/grid';
import {
  Deferred,
  createDeferred,
  normalizeValidationResult,
  ValidationOutcome,
} from './validation/Deferred';
import { evaluateSyncValidationRule } from './validation/syncRuleEvaluators';

export { Deferred, createDeferred };
export type { ValidationOutcome };

export class ValidationEngine {
  public static async validateCell(
    value: any,
    row: Record<string, any>,
    column: ColumnDef,
    isTR: boolean = false
  ): Promise<ValidationOutcome> {
    const colTitle = column.title.replace(' ⚡', '');

    // 1. Evaluate declarative validationRules (static & async)
    if (column.validationRules && column.validationRules.length > 0) {
      for (const rule of column.validationRules) {
        const outcome = await this.evaluateSingleRule(rule, value, row, column, colTitle, isTR);
        if (!outcome.valid) {
          return outcome;
        }
      }
    }

    // 2. Evaluate column.validator callback (supports sync or async Promise)
    if (column.validator) {
      const fallbackMsg = isTR
        ? `${colTitle}: Geçersiz değer!`
        : `${colTitle}: Invalid cell value!`;
      const maybePromise = column.validator(value, row, column);
      const isAsync = maybePromise instanceof Promise;
      const resolved = isAsync ? await maybePromise : maybePromise;
      const norm = normalizeValidationResult(resolved, fallbackMsg);
      if (!norm.valid) {
        return { ...norm, isAsync };
      }
    }

    return { valid: true };
  }

  private static async evaluateSingleRule(
    rule: ValidationRule,
    value: any,
    row: Record<string, any>,
    column: ColumnDef,
    colTitle: string,
    isTR: boolean
  ): Promise<ValidationOutcome> {
    const syncOutcome = evaluateSyncValidationRule(rule, value, row, colTitle, isTR);
    if (syncOutcome !== null) {
      return syncOutcome;
    }

    if (rule.type === 'custom') {
      const fallback =
        rule.message ||
        (isTR ? `${colTitle}: Doğrulama başarısız!` : `${colTitle}: Validation failed!`);
      const deferred = new Deferred<ValidationRuleResult>();
      const res = rule.validationCallback({ value, data: row, column, rule, deferred });
      return normalizeValidationResult(res, fallback);
    }

    if (rule.type === 'async') {
      const fallback =
        rule.message ||
        (isTR
          ? `${colTitle}: Asenkron doğrulama başarısız!`
          : `${colTitle}: Async validation failed!`);
      const deferred = new Deferred<ValidationRuleResult>();
      try {
        const rawReturn = rule.validationCallback({ value, data: row, column, rule, deferred });
        let resolved: ValidationRuleResult;
        if (rawReturn && typeof (rawReturn as IDeferred).promise === 'function') {
          resolved = await (rawReturn as IDeferred).promise();
        } else if (rawReturn instanceof Promise) {
          resolved = await rawReturn;
        } else if (rawReturn === undefined) {
          // Developer used params.deferred.resolve(...) without returning
          resolved = await deferred.promise();
        } else {
          resolved = rawReturn as ValidationRuleResult;
        }
        return {
          ...normalizeValidationResult(resolved, fallback),
          isAsync: true,
        };
      } catch (err: any) {
        const errMsg =
          typeof err === 'string' && err.trim()
            ? err
            : err && typeof err.message === 'string' && err.message.trim()
            ? err.message
            : fallback;
        return {
          valid: false,
          message: errMsg,
          isAsync: true,
        };
      }
    }

    return { valid: true };
  }
}
