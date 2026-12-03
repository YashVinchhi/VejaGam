export type StorageFailureReason = "unavailable" | "quota_exceeded" | "write_error";

export type StorageWriteResult =
  | { ok: true }
  | { ok: false; reason: StorageFailureReason };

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
): { items: T[]; hasStoredArray: boolean; corrupted: boolean } {
  const storage = getSafeStorage();
  if (!storage) {
    return { items: [], hasStoredArray: false, corrupted: false };
  }

  try {
    const raw = storage.getItem(key);
    if (!raw) {
      return { items: [], hasStoredArray: false, corrupted: false };
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { items: [], hasStoredArray: false, corrupted: true };
    }

    const items: T[] = [];
    for (const entry of parsed) {
      if (mode === "predicate") {
        if (normalizerOrValidator(entry) === true) {
          items.push(entry as T);
        }
      } else {
        const normalized = normalizerOrValidator(entry);
        if (normalized !== null && normalized !== false && normalized !== undefined) {
          items.push(normalized as T);
        }
      }
    }

    const corrupted = parsed.length > 0 && items.length === 0;
    return {
      items,
      hasStoredArray: !corrupted,
      corrupted,
    };
  } catch {
    return { items: [], hasStoredArray: false, corrupted: true };
  }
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
