import { IDeferred, ValidationRuleResult } from '../../types/grid';

export interface ValidationOutcome {
  valid: boolean;
  message?: string;
  isAsync?: boolean;
}

/**
 * DevExtreme-compatible Deferred class for asynchronous backend validation.
 * Supports:
 * - `d.resolve(true)` or `d.resolve()` -> Valid
 * - `d.resolve(false)` -> Invalid (displays rule.message)
 * - `d.reject("Custom backend error message")` -> Invalid (displays custom message)
 * - `return d.promise()` or `return d`
 */
export class Deferred<T = ValidationRuleResult> implements IDeferred<T> {
  private _promise: Promise<ValidationRuleResult>;
  private _resolve!: (val: ValidationRuleResult) => void;

  constructor() {
    this._promise = new Promise<ValidationRuleResult>((res) => {
      this._resolve = res;
    });
  }

  public resolve = (result?: T): void => {
    if (result === undefined) {
      this._resolve(true);
    } else {
      this._resolve(result as unknown as ValidationRuleResult);
    }
  };

  public reject = (errorMessage?: string | { valid?: boolean; message?: string }): void => {
    if (typeof errorMessage === 'string' && errorMessage.trim()) {
      this._resolve({ valid: false, message: errorMessage });
    } else if (errorMessage && typeof errorMessage === 'object') {
      this._resolve({ valid: false, message: errorMessage.message });
    } else {
      this._resolve(false);
    }
  };

  public promise = (): Promise<ValidationRuleResult> => {
    return this._promise;
  };
}

export function createDeferred<T = ValidationRuleResult>(): Deferred<T> {
  return new Deferred<T>();
}

export function normalizeValidationResult(
  res: ValidationRuleResult,
  fallbackMsg: string
): { valid: boolean; message?: string } {
  if (typeof res === 'boolean') {
    return res ? { valid: true } : { valid: false, message: fallbackMsg };
  }
  if (typeof res === 'string') {
    return res.trim() === '' ? { valid: true } : { valid: false, message: res };
  }
  if (res && typeof res === 'object') {
    return {
      valid: Boolean(res.valid),
      message: res.valid ? undefined : res.message || fallbackMsg,
    };
  }
  return { valid: true };
}

export function isValidationValueEmpty(val: unknown): boolean {
  if (val === null || val === undefined) return true;
  if (typeof val === 'string' && val.trim() === '') return true;
  if (Array.isArray(val) && val.length === 0) return true;
  if (typeof val === 'object' && !Array.isArray(val) && Object.keys(val).length === 0) {
    return true;
  }
  return false;
}
