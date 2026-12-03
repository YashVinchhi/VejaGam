export type StorageFailureReason =
  | "unavailable"
  | "quota_exceeded"
  | "corrupted"
  | "write_error";

export type StorageWriteResult =
  | { ok: true }
  | { ok: false; reason: StorageFailureReason };

export interface ValidatedStorageArrayResult<T> {
  items: T[];
  hasStoredArray: boolean;
  corrupted: boolean;
  readFailed: boolean;
  droppedCount: number;
}

export interface StorageIntegrityResult<T> {
  safe: boolean;
  items: T[];
  hasStoredArray: boolean;
  hasPartialCorruption?: boolean;
  reason?: "unavailable" | "corrupted";
}

export function getSafeStorage(): Storage | null {
  try {
    if (typeof window !== "undefined" && typeof window.localStorage !== "undefined") {
      return window.localStorage;
    }
    if (typeof localStorage !== "undefined") {
      return localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function isQuotaExceededError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const record = err as Record<string, unknown>;
  const name = typeof record.name === "string" ? record.name : "";
  const message = typeof record.message === "string" ? record.message : "";
  const code = typeof record.code === "number" ? record.code : -1;

  return (
    name === "QuotaExceededError" ||
    name === "NS_ERROR_DOM_QUOTA_REACHED" ||
    code === 22 ||
    code === 1014 ||
    /quota/i.test(message)
  );
}

export function readStorageRaw(key: string): { ok: boolean; value: string | null } {
  const storage = getSafeStorage();
  if (!storage) return { ok: false, value: null };
  try {
    return { ok: true, value: storage.getItem(key) };
  } catch {
    return { ok: false, value: null };
  }
}

export function readValidatedStorageArray<T>(
  key: string,
  normalizerOrValidator: (item: unknown) => T | null | boolean,
  mode: "predicate" | "normalizer" = "predicate"
): ValidatedStorageArrayResult<T> {
  const storage = getSafeStorage();
  if (!storage) {
    return {
      items: [],
      hasStoredArray: false,
      corrupted: false,
      readFailed: true,
      droppedCount: 0,
    };
  }

  let raw: string | null = null;
  try {
    raw = storage.getItem(key);
  } catch {
    return {
      items: [],
      hasStoredArray: false,
      corrupted: true,
      readFailed: true,
      droppedCount: 0,
    };
  }

  if (!raw) {
    return {
      items: [],
      hasStoredArray: false,
      corrupted: false,
      readFailed: false,
      droppedCount: 0,
    };
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return {
        items: [],
        hasStoredArray: false,
        corrupted: true,
        readFailed: false,
        droppedCount: 0,
      };
    }

    const items: T[] = [];
    let droppedCount = 0;
    for (const entry of parsed) {
      if (mode === "predicate") {
        if (normalizerOrValidator(entry) === true) {
          items.push(entry as T);
        } else {
          droppedCount += 1;
        }
      } else {
        const normalized = normalizerOrValidator(entry);
        if (normalized !== null && normalized !== false && normalized !== undefined) {
          items.push(normalized as T);
        } else {
          droppedCount += 1;
        }
      }
    }

    const corrupted = parsed.length > 0 && items.length === 0;
    return {
      items,
      hasStoredArray: !corrupted,
      corrupted,
      readFailed: false,
      droppedCount,
    };
  } catch {
    return {
      items: [],
      hasStoredArray: false,
      corrupted: true,
      readFailed: false,
      droppedCount: 0,
    };
  }
}

export function inspectStorageCollection<T>(
  key: string,
  normalizerOrValidator: (item: unknown) => T | null | boolean,
  mode: "predicate" | "normalizer" = "predicate"
): StorageIntegrityResult<T> {
  const storage = getSafeStorage();
  if (!storage) {
    return {
      safe: false,
      items: [],
      hasStoredArray: false,
      reason: "unavailable",
    };
  }

  const result = readValidatedStorageArray<T>(key, normalizerOrValidator, mode);
  if (result.readFailed) {
    return {
      safe: false,
      items: [],
      hasStoredArray: false,
      reason: result.corrupted ? "corrupted" : "unavailable",
    };
  }

  if (result.corrupted) {
    return {
      safe: false,
      items: result.items,
      hasStoredArray: result.hasStoredArray,
      reason: "corrupted",
    };
  }

  // If the stored array had a mix of valid and invalid items, preserve a raw backup
  // before letting callers update the cleaned valid items.
  if (result.droppedCount > 0) {
    try {
      const raw = storage.getItem(key);
      if (raw) {
        storage.setItem(`${key}_corrupt_backup`, raw);
      }
    } catch {
      // Best-effort backup; do not block valid records on backup failure
    }
  }

  return {
    safe: true,
    items: result.items,
    hasStoredArray: result.hasStoredArray,
    hasPartialCorruption: result.droppedCount > 0,
  };
}

export function writeStorageJson(key: string, value: unknown): StorageWriteResult {
  const storage = getSafeStorage();
  if (!storage) {
    return { ok: false, reason: "unavailable" };
  }

  try {
    storage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      reason: isQuotaExceededError(err) ? "quota_exceeded" : "write_error",
    };
  }
}

export function restoreStorageSnapshot(
  snapshot: ReadonlyArray<readonly [string, string | null]>
): void {
  const storage = getSafeStorage();
  if (!storage) return;

  for (const [key, rawValue] of snapshot) {
    try {
      if (rawValue === null) {
        storage.removeItem(key);
      } else {
        storage.setItem(key, rawValue);
      }
    } catch {
      // Ignore secondary cleanup error
    }
  }
}

export function getStorageFailureCopy(reason: StorageFailureReason): {
  error: { gu: string; en: string };
  suggestion: { gu: string; en: string };
} {
  if (reason === "quota_exceeded") {
    return {
      error: {
        gu: "બ્રાઉઝર સ્ટોરેજ જગ્યા ભરાઈ ગઈ હોવાથી ડેટા સેવ થઈ શક્યો નથી.",
        en: "Browser storage quota exceeded. Could not save submission.",
      },
      suggestion: {
        gu: "મોટા ફોટા હટાવો અથવા નાની સાઇઝનો ફોટો અપલોડ કરો — તમારો ટેક્સ્ટ ડ્રાફ્ટ સુરક્ષિત રાખવામાં આવ્યો છે.",
        en: "Remove or replace large photos to free space — your form draft has been preserved.",
      },
    };
  }
  if (reason === "corrupted") {
    return {
      error: {
        gu: "બ્રાઉઝર સ્ટોરેજમાં જૂનો ડેટા ક્ષતિગ્રસ્ત હોવાથી સુરક્ષા ખાતર ઓવરરાઇટ અટકાવવામાં આવ્યું છે.",
        en: "Existing localStorage data appears corrupted. Write blocked to prevent accidental data overwrite.",
      },
      suggestion: {
        gu: "ડેટા નુકસાન ટાળવા માટે વર્તમાન સ્ટોરેજ સુરક્ષિત રાખવામાં આવ્યું છે.",
        en: "Corrupted stored records were preserved untouched rather than overwritten.",
      },
    };
  }
  return {
    error: {
      gu: "બ્રાઉઝર સ્ટોરેજ ઉપલબ્ધ ન હોવાથી ડેટા સેવ થઈ શક્યો નથી.",
      en: "Browser storage is unavailable or restricted. Submission could not be saved.",
    },
    suggestion: {
      gu: "બ્રાઉઝરમાં LocalStorage પરવાનગી ચાલુ કરીને ફરી પ્રયાસ કરો.",
      en: "Ensure browser localStorage is enabled (not blocked by private mode) and retry.",
    },
  };
}
