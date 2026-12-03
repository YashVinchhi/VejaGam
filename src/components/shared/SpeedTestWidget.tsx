import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowDown,
  Plus,
  Check,
  Play,
  RotateCw,
  Signal,
  Radio,
  WifiOff,
} from "lucide-react";
import { initialSpeedTests } from "../../data";
import {
  getStorageFailureCopy,
  inspectStorageCollection,
  readValidatedStorageArray,
  writeStorageJson,
} from "../../data/storageHelpers";
import type { SpeedTestRecord } from "../../types";
import { useToast } from "../../context/ToastContext";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";

export const SPEEDTEST_STORAGE_KEY = "vejagam_speedtests";
export const PING_PROBE_URL = "/manifest.json";
export const DOWNLINK_PROBE_URL = "/offline.html";
export const PROBE_TIMEOUT_MS = 6000;
const PING_SAMPLE_COUNT = 2;
const DOWNLINK_SAMPLE_COUNT = 2;

const VALID_OPERATORS = new Set<SpeedTestRecord["operator"]>([
  "Jio",
  "Airtel",
  "Vi",
  "BSNL",
]);

export function isValidSpeedTestRecord(value: unknown): value is SpeedTestRecord {
  if (typeof value !== "object" || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.id === "string" &&
    r.id.trim().length > 0 &&
    typeof r.operator === "string" &&
    VALID_OPERATORS.has(r.operator as SpeedTestRecord["operator"]) &&
    typeof r.downloadMbps === "number" &&
    Number.isFinite(r.downloadMbps) &&
    r.downloadMbps >= 0 &&
    (r.uploadMbps === null ||
      r.uploadMbps === undefined ||
      (typeof r.uploadMbps === "number" &&
        Number.isFinite(r.uploadMbps) &&
        r.uploadMbps >= 0)) &&
    typeof r.pingMs === "number" &&
    Number.isFinite(r.pingMs) &&
    r.pingMs >= 0 &&
    typeof r.locationArea === "string" &&
    typeof r.date === "string"
  );
}

export interface ProbeProgress {
  phase: "ping" | "download";
  pingMs: number;
  downloadMbps: number;
}

export type NetworkProbeResult =
  | {
      ok: true;
      downloadMbps: number;
      latencyMs: number;
      bytesTransferred: number;
      durationMs: number;
    }
  | {
      ok: false;
      reason: "offline" | "timeout" | "http_error" | "network_error";
      error: { gu: string; en: string };
    };

async function fetchWithTimeout(
  fetchFn: typeof fetch,
  url: string,
  timeoutMs: number
): Promise<{ ok: boolean; status: number; byteLength: number }> {
  const controller =
    typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller
    ? setTimeout(() => controller.abort(), timeoutMs)
    : null;

  try {
    const res = await fetchFn(url, {
      method: "GET",
      cache: "no-store",
      headers: {
        "X-Network-Diagnostic": "1",
      },
      signal: controller?.signal,
    });
    if (!res.ok) {
      return { ok: false, status: res.status, byteLength: 0 };
    }
    let byteLength = 0;
    if (typeof res.arrayBuffer === "function") {
      const buf = await res.arrayBuffer();
      byteLength = buf.byteLength;
    } else if (typeof res.text === "function") {
      const txt = await res.text();
      byteLength = txt.length;
    }
    return { ok: true, status: res.status, byteLength };
  } finally {
    if (timer !== null) {
      clearTimeout(timer);
    }
  }
}

export async function runLowDataNetworkProbe({
  fetchFn,
  isOnline = typeof navigator !== "undefined" ? navigator.onLine !== false : true,
  pingUrl = PING_PROBE_URL,
  downloadUrl = DOWNLINK_PROBE_URL,
  timeoutMs = PROBE_TIMEOUT_MS,
  nowFn = () =>
    typeof performance !== "undefined" ? performance.now() : Date.now(),
  onProgress,
}: {
  fetchFn: typeof fetch;
  isOnline?: boolean;
  pingUrl?: string;
  downloadUrl?: string;
  timeoutMs?: number;
  nowFn?: () => number;
  onProgress?: (progress: ProbeProgress) => void;
}): Promise<NetworkProbeResult> {
  if (!isOnline) {
    return {
      ok: false,
      reason: "offline",
      error: {
        gu: "તમારું ડિવાઇસ હાલમાં ઓફલાઇન છે. ઇન્ટરનેટ ચાલુ કરીને ફરી ટેસ્ટ કરો.",
        en: "Your device appears to be offline. Connect to mobile data or Wi-Fi and try again.",
      },
    };
  }

  let totalBytes = 0;
  const pingTimes: number[] = [];

  try {
    for (let i = 0; i < PING_SAMPLE_COUNT; i += 1) {
      const sep = pingUrl.includes("?") ? "&" : "?";
      const start = nowFn();
      const res = await fetchWithTimeout(
        fetchFn,
        `${pingUrl}${sep}probe=${Date.now()}-${i}`,
        timeoutMs
      );
      const elapsed = Math.max(1, nowFn() - start);
      if (!res.ok) {
        return {
          ok: false,
          reason: "http_error",
          error: {
            gu: `નેટવર્ક પ્રતિસાદ ભૂલ (HTTP ${res.status}). કૃપા કરીને થોડીવારમાં ફરી પ્રયાસ કરો.`,
            en: `Network check failed with HTTP ${res.status}. Please retry shortly.`,
          },
        };
      }
      totalBytes += res.byteLength;
      pingTimes.push(elapsed);
      const runningAvgPing = Math.round(
        pingTimes.reduce((a, b) => a + b, 0) / pingTimes.length
      );
      onProgress?.({ phase: "ping", pingMs: runningAvgPing, downloadMbps: 0 });
    }

    const latencyMs = Math.round(
      pingTimes.reduce((a, b) => a + b, 0) / pingTimes.length
    );

    let dlBytes = 0;
    let dlElapsedMs = 0;
    for (let i = 0; i < DOWNLINK_SAMPLE_COUNT; i += 1) {
      const sep = downloadUrl.includes("?") ? "&" : "?";
      const start = nowFn();
      const res = await fetchWithTimeout(
        fetchFn,
        `${downloadUrl}${sep}probe=dl-${Date.now()}-${i}`,
        timeoutMs
      );
      const elapsed = Math.max(1, nowFn() - start);
      if (!res.ok) {
        return {
          ok: false,
          reason: "http_error",
          error: {
            gu: `ડાઉનલોડ માપન નિષ્ફળ ગયું (HTTP ${res.status}).`,
            en: `Downlink probe failed with HTTP ${res.status}.`,
          },
        };
      }
      dlBytes += res.byteLength;
      dlElapsedMs += elapsed;
      totalBytes += res.byteLength;

      const interimMbps = Number(
        ((dlBytes * 8) / ((Math.max(1, dlElapsedMs) / 1000) * 1_000_000)).toFixed(2)
      );
      onProgress?.({
        phase: "download",
        pingMs: latencyMs,
        downloadMbps: interimMbps,
      });
    }

    const effectiveDurationMs = Math.max(1, dlElapsedMs);
    const downloadMbps = Number(
      ((dlBytes * 8) / ((effectiveDurationMs / 1000) * 1_000_000)).toFixed(2)
    );

    return {
      ok: true,
      downloadMbps,
      latencyMs,
      bytesTransferred: totalBytes,
      durationMs: Math.round(effectiveDurationMs),
    };
  } catch (err) {
    const isAbort =
      err instanceof Error &&
      (err.name === "AbortError" || /abort|timeout/i.test(err.message));
    if (isAbort) {
      return {
        ok: false,
        reason: "timeout",
        error: {
          gu: "નેટવર્ક ખૂબ ધીમું હોવાથી સ્પીડ ટેસ્ટનો સમય પૂર્ણ થયો (Timeout).",
          en: "Connection timed out before completing the low-data probe. Signal may be too weak.",
        },
      };
    }

    return {
      ok: false,
      reason: "network_error",
      error: {
        gu: "નેટવર્ક કનેક્શન નિષ્ફળ ગયું. સિગ્નલ ચકાસીને ફરી પ્રયાસ કરો.",
        en: "Network probe failed to connect. Check mobile signal and retry.",
      },
    };
  }
}

export const SpeedTestWidget: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";
  const { showToast } = useToast();
  const isOnline = useOnlineStatus();
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const [tests, setTests] = useState<SpeedTestRecord[]>(() => {
    const { items } = readValidatedStorageArray<SpeedTestRecord>(
      SPEEDTEST_STORAGE_KEY,
      isValidSpeedTestRecord,
      "predicate"
    );
    return items.length > 0 ? [...items, ...initialSpeedTests] : initialSpeedTests;
  });

  const [showAdd, setShowAdd] = useState(false);
  const [operator, setOperator] = useState<SpeedTestRecord["operator"]>("Jio");
  const [download, setDownload] = useState("1.2");
  const [upload, setUpload] = useState("0.4");
  const [ping, setPing] = useState("160");
  const [location, setLocation] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Live probe states
  const [isTesting, setIsTesting] = useState(false);
  const [liveDownload, setLiveDownload] = useState<number>(0);
  const [livePing, setLivePing] = useState<number>(0);
  const [testPhase, setTestPhase] = useState<"idle" | "ping" | "download" | "complete">("idle");
  const [probeError, setProbeError] = useState<string | null>(null);
  const [lastProbeSummary, setLastProbeSummary] = useState<{
    bytesTransferred: number;
    downloadMbps: number;
    latencyMs: number;
  } | null>(null);

  const persistSpeedTestRecord = (
    newRecord: SpeedTestRecord
  ): { ok: true; nextList: SpeedTestRecord[] } | { ok: false; error: { gu: string; en: string } } => {
    const integrity = inspectStorageCollection<SpeedTestRecord>(
      SPEEDTEST_STORAGE_KEY,
      isValidSpeedTestRecord,
      "predicate"
    );
    if (!integrity.safe) {
      const copy = getStorageFailureCopy(integrity.reason ?? "corrupted");
      return { ok: false, error: copy.error };
    }

    const nextStored = [newRecord, ...integrity.items];
    const writeResult = writeStorageJson(SPEEDTEST_STORAGE_KEY, nextStored);
    if (!writeResult.ok) {
      const copy = getStorageFailureCopy(writeResult.reason);
      return { ok: false, error: copy.error };
    }

    return { ok: true, nextList: [...nextStored, ...initialSpeedTests] };
  };

  const runLiveTest = async () => {
    if (isTesting) return;
    setIsTesting(true);
    setProbeError(null);
    setTestPhase("ping");
    setLivePing(0);
    setLiveDownload(0);

    const fetchFn =
      typeof fetch === "function" ? fetch.bind(globalThis) : undefined;
    if (!fetchFn) {
      const msg =
        lang === "gu"
          ? "આ બ્રાઉઝરમાં નેટવર્ક માપન સપોર્ટેડ નથી."
          : "Network fetch probe is not supported in this environment.";
      setProbeError(msg);
      setIsTesting(false);
      setTestPhase("idle");
      showToast(msg, "error");
      return;
    }

    const result = await runLowDataNetworkProbe({
      fetchFn,
      onProgress: (p) => {
        if (!isMountedRef.current) return;
        setTestPhase(p.phase);
        setLivePing(p.pingMs);
        setLiveDownload(p.downloadMbps);
      },
    });

    if (!isMountedRef.current) return;

    if (!result.ok) {
      setIsTesting(false);
      setTestPhase("idle");
      setProbeError(result.error[lang]);
      showToast(result.error[lang], "error");
      return;
    }

    setLiveDownload(result.downloadMbps);
    setLivePing(result.latencyMs);
    setLastProbeSummary({
      bytesTransferred: result.bytesTransferred,
      downloadMbps: result.downloadMbps,
      latencyMs: result.latencyMs,
    });
    setTestPhase("complete");
    setIsTesting(false);

    const autoRecord: SpeedTestRecord = {
      id: `st-${Date.now()}`,
      operator,
      downloadMbps: result.downloadMbps,
      uploadMbps: null,
      pingMs: result.latencyMs,
      locationArea:
        lang === "gu"
          ? "વેજાગામ (અંદાજિત લાઇવ ટેસ્ટ)"
          : "Vejagam (Est. Low-Data Probe)",
      date: new Date().toISOString().split("T")[0],
    };

    const saved = persistSpeedTestRecord(autoRecord);
    if (!saved.ok) {
      showToast(saved.error[lang], "error");
      return;
    }

    setTests(saved.nextList);
    showToast(
      lang === "gu"
        ? `અંદાજિત સ્પીડ ટેસ્ટ પૂર્ણ: ${result.downloadMbps} Mbps (${result.latencyMs} ms)`
        : `Estimated probe complete: ${result.downloadMbps} Mbps (${result.latencyMs} ms)`,
      "success"
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dlNum = Number.parseFloat(download);
    const ulNum = Number.parseFloat(upload);
    const pingNum = Number.parseInt(ping, 10);

    if (
      !Number.isFinite(dlNum) ||
      dlNum < 0 ||
      dlNum > 2000 ||
      !Number.isFinite(ulNum) ||
      ulNum < 0 ||
      ulNum > 2000 ||
      !Number.isFinite(pingNum) ||
      pingNum < 0 ||
      pingNum > 60000
    ) {
      showToast(
        lang === "gu"
          ? "કૃપા કરીને માન્ય ડાઉનલોડ/અપલોડ સ્પીડ અને પિંગ મૂલ્યો દાખલ કરો."
          : "Please enter valid non-negative download, upload, and ping values.",
        "error"
      );
      return;
    }

    const newRecord: SpeedTestRecord = {
      id: `st-${Date.now()}`,
      operator,
      downloadMbps: Number(dlNum.toFixed(2)),
      uploadMbps: Number(ulNum.toFixed(2)),
      pingMs: pingNum,
      locationArea:
        location.trim() ||
        (lang === "gu" ? "વેજાગામ મુખ્ય વિસ્તાર" : "Vejagam Center"),
      date: new Date().toISOString().split("T")[0],
    };

    const saved = persistSpeedTestRecord(newRecord);
    if (!saved.ok) {
      showToast(saved.error[lang], "error");
      return;
    }

    setTests(saved.nextList);
    setSubmitted(true);
    showToast(
      lang === "gu"
        ? "સ્પીડ ટેસ્ટ પુરાવો સફળતાપૂર્વક સાચવવામાં આવ્યો!"
        : "Cellular evidence logged successfully!",
      "success"
    );

    setTimeout(() => {
      setSubmitted(false);
      setShowAdd(false);
      setLocation("");
    }, 1200);
  };

  const avgDownloadNum =
    tests.reduce((acc, t) => acc + t.downloadMbps, 0) / (tests.length || 1);
  const avgDownload = avgDownloadNum.toFixed(2);
  const deficitPct =
    avgDownloadNum < 15
      ? Math.round(((15 - avgDownloadNum) / 15) * 100)
      : 0;

  const avgPing = Math.round(
    tests.reduce((acc, t) => acc + t.pingMs, 0) / (tests.length || 1)
  );

  const needleValue = isTesting ? liveDownload : parseFloat(avgDownload);
  const needleAngle = Math.min(90, Math.max(-90, -90 + (needleValue / 3) * 180));

  return (
    <div className="bento-card overflow-hidden">
      {/* High-Tech Diagnostic Header */}
      <div className="bg-[#070f1e] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-white/10 rounded-2xl text-amber-400 border border-white/10 shadow-sm">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-extrabold text-base text-white">
                {lang === "gu" ? "મોબાઇલ કનેક્ટિવિટી ડાયગ્નોસ્ટિક લેબ" : "Cellular Bandwidth Diagnostic Lab"}
              </h3>
              <span className="text-[10px] font-mono font-bold bg-amber-400/10 text-amber-300 border border-amber-400/20 px-2 py-0.5 rounded-full">
                {lang === "gu" ? "ઓછો ડેટા (< 15 KB)" : "Low-Data (< 15 KB)"}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              {lang === "gu"
                ? "વાસ્તવિક અંદાજિત નેટવર્ક માપન અને ગ્રામીણ સિગ્નલ રેકોર્ડ્સ"
                : "Low-bandwidth estimated connection measurements and crowdsourced field records"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={runLiveTest}
          disabled={isTesting}
          className="btn-pill btn-saffron-glow text-xs px-5 py-2.5 flex items-center gap-2 shadow-lg disabled:opacity-50"
        >
          {isTesting ? (
            <>
              <RotateCw className="w-4 h-4 animate-spin" />
              <span>
                {testPhase === "ping"
                  ? lang === "gu"
                    ? "પિંગ તપાસાય છે..."
                    : "Measuring Ping..."
                  : lang === "gu"
                  ? "સ્પીડ મપાય છે..."
                  : "Measuring Speed..."}
              </span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>{lang === "gu" ? "લાઇવ ટેસ્ટ શરૂ કરો" : "Run Live Speed Probe"}</span>
            </>
          )}
        </button>
      </div>

      <div className="p-6 sm:p-8">
        {!isOnline && !probeError && (
          <div
            role="status"
            className="mb-5 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs flex items-center gap-2.5 font-semibold"
          >
            <WifiOff size={16} className="shrink-0 text-amber-700" aria-hidden="true" />
            <span>
              {lang === "gu"
                ? "ડિવાઇસ હાલમાં ઑફલાઇન છે — લાઇવ સ્પીડ ટેસ્ટ માટે ઇન્ટરનેટ જરૂરી છે."
                : "Device is offline — live speed probe requires an active internet connection."}
            </span>
          </div>
        )}

        {probeError && (
          <div
            role="alert"
            className="mb-5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 font-semibold">
              <WifiOff size={16} className="shrink-0 text-rose-600" />
              <span>{probeError}</span>
            </div>
            <button
              type="button"
              onClick={runLiveTest}
              className="btn-secondary text-[11px] px-3 py-1 shrink-0"
            >
              {lang === "gu" ? "ફરી પ્રયાસ કરો" : "Retry"}
            </button>
          </div>
        )}

        {/* Speedometer Gauge Visual */}
        <div className="flex flex-col items-center justify-center py-6 bg-gradient-to-b from-slate-50 to-white rounded-3xl border border-slate-200/80 mb-8 relative shadow-2xs">
          <svg className="w-56 h-32" viewBox="0 0 200 110">
            {/* Background Arc */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="16"
              strokeLinecap="round"
            />
            {/* Active Arc */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="url(#speedGradient)"
              strokeWidth="16"
              strokeDasharray="251"
              strokeDashoffset={251 - (Math.min(needleValue, 3) / 3) * 251}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
            <defs>
              <linearGradient id="speedGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>
            {/* Center Pivot */}
            <circle cx="100" cy="100" r="8" fill="#0f172a" />
            <circle cx="100" cy="100" r="4" fill="#f97316" />
            {/* Rotating Needle */}
            <g
              transform={`rotate(${needleAngle} 100 100)`}
              className="transition-transform duration-300 ease-out"
            >
              <line x1="100" y1="100" x2="100" y2="30" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
            </g>
          </svg>

          <div className="text-center mt-2">
            <span className="text-4xl font-black text-slate-950 font-mono tracking-tight">
              {isTesting || testPhase === "complete"
                ? liveDownload.toFixed(2)
                : avgDownload}
            </span>
            <span className="text-sm font-extrabold text-slate-500 ml-1.5">Mbps</span>
            <p className="text-xs text-slate-500 font-bold mt-1">
              {isTesting
                ? testPhase === "ping"
                  ? lang === "gu"
                    ? `નેટવર્ક લેટન્સી મપાય છે: ${livePing} ms...`
                    : `Measuring latency: ${livePing} ms...`
                  : lang === "gu"
                  ? "ઓછા ડેટાથી ડાઉનલોડ સ્પીડ અંદાજાય છે..."
                  : "Measuring estimated downlink (~12 KB probe)..."
                : testPhase === "complete" && lastProbeSummary
                ? lang === "gu"
                  ? `તાજેતરનું અંદાજિત માપન (${(lastProbeSummary.bytesTransferred / 1024).toFixed(1)} KB ડેટા વપરાયો)`
                  : `Latest estimated check (${(lastProbeSummary.bytesTransferred / 1024).toFixed(1)} KB transferred)`
                : lang === "gu"
                ? `સરેરાશ અંદાજિત ડાઉનલોડ સ્પીડ (${tests.length} રેકોર્ડ્સ આધારિત)`
                : `Village Average Estimated Downlink (${tests.length} records)`}
            </p>
            <p className="text-[11px] text-slate-600 mt-0.5 max-w-md px-3">
              {lang === "gu"
                ? "નોંધ: ગ્રામીણ ડેટા બચાવવા માટે આ અંદાજિત સ્થાનિક કનેક્શન તપાસ છે (~12 KB)."
                : "Note: Lightweight estimated portal check (~12 KB) to save rural mobile data."}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-5 pt-4 border-t border-slate-100 text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1.5">
              <Signal size={15} className="text-blue-700" />
              {lang === "gu" ? "લેટન્સી:" : "Latency:"}{" "}
              <strong className="text-slate-950 font-mono">
                {isTesting || testPhase === "complete" ? livePing : avgPing} ms
              </strong>
            </span>
            <span className="flex items-center gap-1.5">
              <ArrowDown size={15} className="text-emerald-600" />
              {lang === "gu" ? "લક્ષ્યાંક:" : "Target:"}{" "}
              <strong className="text-slate-950 font-mono">&gt; 15.0 Mbps</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              {lang === "gu" ? "ઘટાડો:" : "Deficit:"}{" "}
              <strong className="text-rose-600 font-extrabold font-mono">
                {deficitPct > 0 ? `-${deficitPct}%` : "0%"}
              </strong>
            </span>
          </div>
        </div>

        {/* Action Toggle */}
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">
            {lang === "gu"
              ? "ફીલ્ડ સિગ્નલ નોંધ (સ્વ-નોંધાયેલ / અંદાજિત)"
              : "Field Signal Log (Self-Reported / Estimated)"}
          </h4>
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="btn-pill bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs px-4 py-2 border border-slate-200 gap-1.5"
          >
            <Plus size={14} />
            <span>{showAdd ? (lang === "gu" ? "રદ કરો" : "Cancel") : (lang === "gu" ? "તમારો પુરાવો ઉમેરો" : "Log Speed Record")}</span>
          </button>
        </div>

        {/* Add Test Form */}
        {showAdd && (
          <form
            onSubmit={handleSubmit}
            className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 mb-6 space-y-4 animate-toast-spring"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div>
                <label htmlFor="speedtest-operator" className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === "gu" ? "ઓપરેટર" : "Operator"}
                </label>
                <select
                  id="speedtest-operator"
                  value={operator}
                  onChange={(e) =>
                    setOperator(e.target.value as SpeedTestRecord["operator"])
                  }
                  className="w-full text-xs p-2.5 bg-white rounded-xl border border-slate-300 font-bold"
                >
                  <option value="Jio">Jio 4G</option>
                  <option value="Airtel">Airtel 4G</option>
                  <option value="Vi">Vodafone Idea</option>
                  <option value="BSNL">BSNL</option>
                </select>
              </div>

              <div>
                <label htmlFor="speedtest-download" className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === "gu" ? "ડાઉનલોડ (Mbps)" : "Download (Mbps)"}
                </label>
                <input
                  id="speedtest-download"
                  type="number"
                  step="0.1"
                  min={0}
                  value={download}
                  onChange={(e) => setDownload(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white rounded-xl border border-slate-300 font-mono font-bold"
                  required
                />
              </div>

              <div>
                <label htmlFor="speedtest-upload" className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === "gu" ? "અપલોડ (Mbps)" : "Upload (Mbps)"}
                </label>
                <input
                  id="speedtest-upload"
                  type="number"
                  step="0.1"
                  min={0}
                  value={upload}
                  onChange={(e) => setUpload(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white rounded-xl border border-slate-300 font-mono font-bold"
                  required
                />
              </div>

              <div>
                <label htmlFor="speedtest-ping" className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === "gu" ? "પિંગ (ms)" : "Ping (ms)"}
                </label>
                <input
                  id="speedtest-ping"
                  type="number"
                  min={0}
                  value={ping}
                  onChange={(e) => setPing(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white rounded-xl border border-slate-300 font-mono font-bold"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="speedtest-location" className="block text-xs font-bold text-slate-700 mb-1">
                {lang === "gu" ? "વેજાગામ વિસ્તાર / ફળિયું" : "Village Sector / Landmark"}
              </label>
              <input
                id="speedtest-location"
                type="text"
                placeholder={lang === "gu" ? "દા.ત. નિશાળ પાસે, પંચાયત ચોક, રામજી મંદિર" : "e.g. Near Primary School, Panchayat Chowk"}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full text-xs p-2.5 bg-white rounded-xl border border-slate-300 font-medium"
              />
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={submitted}
                className="btn-pill btn-navy-glow text-xs px-5 py-2.5 gap-2"
              >
                {submitted ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span>{lang === "gu" ? "સાચવાઈ ગયું!" : "Saved!"}</span>
                  </>
                ) : (
                  <span>{lang === "gu" ? "પુરાવો સબમિટ કરો" : "Submit Evidence"}</span>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Test History List */}
        <div className="space-y-2">
          {tests.slice(0, 5).map((t) => (
            <div
              key={t.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100/70 transition text-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-2.5 py-1 rounded-lg font-mono font-black text-[11px] bg-slate-900 text-amber-400 shrink-0">
                  {t.operator}
                </span>
                <div className="min-w-0">
                  <span className="font-extrabold text-slate-900 block truncate">{t.locationArea}</span>
                  <span className="text-[10px] text-slate-600 block font-mono">{t.date}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono font-extrabold text-slate-700 shrink-0">
                <span className="text-emerald-700">
                  ↓ {t.downloadMbps} Mbps
                </span>
                <span className="text-slate-600 text-[11px]">
                  {t.uploadMbps !== null && t.uploadMbps !== undefined
                    ? `↑ ${t.uploadMbps} Mbps`
                    : lang === "gu"
                    ? "↑ અપલોડ: ઉપલબ્ધ નથી"
                    : "↑ Upload: Unavailable"}
                </span>
                <span className="text-slate-600 text-[11px]">
                  {t.pingMs} ms
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
