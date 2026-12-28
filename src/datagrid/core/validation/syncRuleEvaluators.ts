import { ValidationRule } from '../../types/grid';
import { FilterEngine } from '../FilterEngine';
import { isValidationValueEmpty, ValidationOutcome } from './Deferred';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_REGEX = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i;

/**
 * Evaluates built-in synchronous declarative validation rules
 * (required, range, stringLength, pattern, email, url, compare).
 * Returns null if the rule type should be handled by custom/async evaluators.
 */
export function evaluateSyncValidationRule(
  rule: ValidationRule,
  value: unknown,
  row: Record<string, any>,
  colTitle: string,
  isTR: boolean
): ValidationOutcome | null {
  switch (rule.type) {
    case 'required': {
      if (isValidationValueEmpty(value)) {
        return {
          valid: false,
          message:
            rule.message ||
            (isTR ? `${colTitle} alanı boş bırakılamaz!` : `${colTitle} is required!`),
        };
      }
      return { valid: true };
    }

    case 'range': {
      if (isValidationValueEmpty(value)) return { valid: true };
      const num = FilterEngine.parseNumeric(value);
      if (isNaN(num)) {
        return {
          valid: false,
          message:
            rule.message ||
            (isTR ? `${colTitle} geçerli bir sayı olmalıdır!` : `${colTitle} must be a number!`),
        };
      }
      if (rule.min !== undefined && num < rule.min) {
        return {
          valid: false,
          message:
            rule.message ||
            (isTR
              ? `${colTitle} en az ${rule.min.toLocaleString('tr-TR')} olmalıdır!`
              : `${colTitle} must be at least ${rule.min.toLocaleString('en-US')}!`),
        };
      }
      if (rule.max !== undefined && num > rule.max) {
        return {
          valid: false,
          message:
            rule.message ||
            (isTR
              ? `${colTitle} en fazla ${rule.max.toLocaleString('tr-TR')} olabilir!`
              : `${colTitle} cannot exceed ${rule.max.toLocaleString('en-US')}!`),
        };
      }
      return { valid: true };
    }

    case 'stringLength': {
      if (isValidationValueEmpty(value)) return { valid: true };
      const len = String(value).trim().length;
      if (rule.min !== undefined && len < rule.min) {
        return {
          valid: false,
          message:
            rule.message ||
            (isTR
              ? `${colTitle} en az ${rule.min} karakter olmalıdır!`
              : `${colTitle} must be at least ${rule.min} characters!`),
        };
      }
      if (rule.max !== undefined && len > rule.max) {
        return {
          valid: false,
          message:
            rule.message ||
            (isTR
              ? `${colTitle} en fazla ${rule.max} karakter olabilir!`
              : `${colTitle} must be at most ${rule.max} characters!`),
        };
      }
      return { valid: true };
    }

    case 'pattern': {
      if (isValidationValueEmpty(value)) return { valid: true };
      const regex = typeof rule.pattern === 'string' ? new RegExp(rule.pattern) : rule.pattern;
      if (!regex.test(String(value).trim())) {
        return {
          valid: false,
          message:
            rule.message ||
            (isTR
              ? `${colTitle} beklenen formata uymuyor!`
              : `${colTitle} does not match the required pattern!`),
        };
      }
      return { valid: true };
    }

    case 'email': {
      if (isValidationValueEmpty(value)) return { valid: true };
      if (!EMAIL_REGEX.test(String(value).trim())) {
        return {
          valid: false,
          message:
            rule.message ||
            (isTR
              ? `${colTitle}: Geçerli bir e-posta adresi girin!`
              : `${colTitle}: Enter a valid email address!`),
        };
      }
      return { valid: true };
    }

    case 'url': {
      if (isValidationValueEmpty(value)) return { valid: true };
      if (!URL_REGEX.test(String(value).trim())) {
        return {
          valid: false,
          message:
            rule.message ||
            (isTR ? `${colTitle}: Geçerli bir URL girin!` : `${colTitle}: Enter a valid URL!`),
        };
      }
      return { valid: true };
    }

    case 'compare': {
      const target = rule.comparisonTarget(row);
      const op = rule.comparisonType || '==';
      const a = FilterEngine.parseNumeric(value);
      const b = FilterEngine.parseNumeric(target);
      const useNum = !isNaN(a) && !isNaN(b);
      const left = useNum ? a : value;
      const right = useNum ? b : target;

      let ok = true;
      if (op === '==') ok = left === right;
      else if (op === '!=') ok = left !== right;
      else if (op === '<') ok = left < right;
      else if (op === '<=') ok = left <= right;
      else if (op === '>') ok = left > right;
      else if (op === '>=') ok = left >= right;

      if (!ok) {
        return {
          valid: false,
          message:
            rule.message ||
            (isTR
              ? `${colTitle} karşılaştırma kuralını sağlamıyor!`
              : `${colTitle} failed comparison validation!`),
        };
      }
      return { valid: true };
    }

    default:
      return null;
  }
}
