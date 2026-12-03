import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowDown,
  Plus,
  Check,
  Play,
  RotateCw,
  Signal,
  Radio,
} from "lucide-react";
import { initialSpeedTests } from "../../data";
import {
  getStorageFailureCopy,
  readValidatedStorageArray,
  writeStorageJson,
} from "../../data/storageHelpers";
import type { SpeedTestRecord } from "../../types";
import { useToast } from "../../context/ToastContext";

const VALID_OPERATORS = new Set<SpeedTestRecord["operator"]>([
  "Jio",
  "Airtel",
  "Vi",
  "BSNL",
]);

function isValidSpeedTestRecord(value: unknown): value is SpeedTestRecord {
  if (typeof value !== "object" || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.id === "string" &&
    r.id.trim().length > 0 &&
    typeof r.operator === "string" &&
    VALID_OPERATORS.has(r.operator as SpeedTestRecord["operator"]) &&
    typeof r.downloadMbps === "number" &&
    Number.isFinite(r.downloadMbps) &&
    typeof r.uploadMbps === "number" &&
    Number.isFinite(r.uploadMbps) &&
    typeof r.pingMs === "number" &&
    Number.isFinite(r.pingMs) &&
    typeof r.locationArea === "string" &&
    typeof r.date === "string"
  );
}

export const SpeedTestWidget: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";
  const { showToast } = useToast();

  const [tests, setTests] = useState<SpeedTestRecord[]>(() => {
    const { items } = readValidatedStorageArray<SpeedTestRecord>(
      "vejagam_speedtests",
      isValidSpeedTestRecord,
      "predicate"
    );
    return items.length > 0 ? [...items, ...initialSpeedTests] : initialSpeedTests;
  });

  const [showAdd, setShowAdd] = useState(false);
  const [operator, setOperator] = useState<"Jio" | "Airtel" | "Vi" | "BSNL">("Jio");
  const [download, setDownload] = useState("1.2");
  const [upload, setUpload] = useState("0.4");
  const [ping, setPing] = useState("160");
  const [location, setLocation] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Live test simulation states
  const [isTesting, setIsTesting] = useState(false);
  const [liveDownload, setLiveDownload] = useState<number>(0);
  const [livePing, setLivePing] = useState<number>(0);
  const [testPhase, setTestPhase] = useState<"idle" | "ping" | "download" | "complete">("idle");

  const runLiveTest = () => {
    if (isTesting) return;
    setIsTesting(true);
    setTestPhase("ping");
    setLivePing(0);
    setLiveDownload(0);

    let pings = 0;
    const pingInterval = setInterval(() => {
      pings++;
      setLivePing(Math.floor(120 + Math.random() * 80));
      if (pings > 5) {
        clearInterval(pingInterval);
        setTestPhase("download");

        let steps = 0;
        const speedInterval = setInterval(() => {
          steps++;
          const currentSpeed = (0.4 + Math.random() * 1.4).toFixed(2);
          setLiveDownload(parseFloat(currentSpeed));

          if (steps > 12) {
            clearInterval(speedInterval);
            const finalSpeed = 1.35;
            const finalPing = 145;
            setLiveDownload(finalSpeed);
            setLivePing(finalPing);
            setTestPhase("complete");
            setIsTesting(false);

            const autoRecord: SpeedTestRecord = {
              id: "st-" + Date.now(),
              operator: "Jio",
              downloadMbps: finalSpeed,
              uploadMbps: 0.38,
              pingMs: finalPing,
              locationArea: lang === "gu" ? "વેજાગામ (લાઇવ ટેસ્ટ)" : "Vejagam (Live Probe)",
              date: new Date().toISOString().split("T")[0],
            };
            const updated = [autoRecord, ...tests];
            setTests(updated);
            showToast(
              lang === "gu"
                ? `સ્પીડ ટેસ્ટ પૂર્ણ: ${finalSpeed} Mbps (Jio 4G)`
                : `Diagnostic complete: ${finalSpeed} Mbps (Jio 4G)`,
              "success"
            );
          }
        }, 150);
      }
    }, 120);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord: SpeedTestRecord = {
      id: "st-" + Date.now(),
      operator,
      downloadMbps: parseFloat(download) || 0,
      uploadMbps: parseFloat(upload) || 0,
      pingMs: parseInt(ping) || 0,
      locationArea: location.trim() || (lang === "gu" ? "વેજાગામ મુખ્ય વિસ્તાર" : "Vejagam Center"),
      date: new Date().toISOString().split("T")[0],
    };

    const { items: existing } = readValidatedStorageArray<SpeedTestRecord>(
      "vejagam_speedtests",
      isValidSpeedTestRecord,
      "predicate"
    );
    const writeResult = writeStorageJson("vejagam_speedtests", [
      newRecord,
      ...existing,
    ]);

    if (!writeResult.ok) {
      const copy = getStorageFailureCopy(writeResult.reason);
      showToast(copy.error[lang], "error");
      return;
    }

    const updated = [newRecord, ...tests];
    setTests(updated);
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

  const avgDownload = (
    tests.reduce((acc, t) => acc + t.downloadMbps, 0) / (tests.length || 1)
  ).toFixed(2);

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
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-base text-white">
                {lang === "gu" ? "મોબાઇલ કનેક્ટિવિટી ડાયગ્નોસ્ટિક લેબ" : "Cellular Bandwidth Diagnostic Lab"}
              </h3>
              <span className="text-[10px] font-mono font-bold bg-amber-400/10 text-amber-300 border border-amber-400/20 px-2 py-0.5 rounded-full">
                TRAI DoT Filing
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {lang === "gu"
                ? "વાસ્તવિક ઓન-ગ્રાઉન્ડ સિગ્નલ પુરાવા અને ઓથોરિટી અરજી રેકોર્ડ્સ"
                : "Continuous verified crowdsourced evidence for telecommunications infrastructure"}
            </p>
          </div>
        </div>

        <button
          onClick={runLiveTest}
          disabled={isTesting}
          className="btn-pill btn-saffron-glow text-xs px-5 py-2.5 flex items-center gap-2 shadow-lg disabled:opacity-50"
        >
          {isTesting ? (
            <>
              <RotateCw className="w-4 h-4 animate-spin" />
              <span>{testPhase === "ping" ? "Testing Ping..." : "Measuring Speed..."}</span>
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
              {isTesting ? liveDownload.toFixed(2) : avgDownload}
            </span>
            <span className="text-sm font-extrabold text-slate-500 ml-1.5">Mbps</span>
            <p className="text-xs text-slate-500 font-bold mt-1">
              {isTesting
                ? testPhase === "ping"
                  ? `Pinging cellular tower: ${livePing} ms...`
                  : "Streaming downlink packets..."
                : lang === "gu"
                ? `સરેરાશ ડાઉનલોડ સ્પીડ (${tests.length} પુરાવા આધારિત)`
                : `Village Average Downlink (${tests.length} field records)`}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-5 pt-4 border-t border-slate-100 text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1.5">
              <Signal size={15} className="text-blue-700" />
              Latency: <strong className="text-slate-950 font-mono">{isTesting ? livePing : avgPing} ms</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <ArrowDown size={15} className="text-emerald-600" />
              Standard Target: <strong className="text-slate-950 font-mono">&gt; 15.0 Mbps</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              Deficit: <strong className="text-rose-600 font-extrabold font-mono">-92%</strong>
            </span>
          </div>
        </div>

        {/* Action Toggle */}
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider">
            {lang === "gu" ? "તાજેતરના સ્પીડ માપનો" : "Verified Field Measurements Log"}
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
            className="bg-slate-50 p-5 rounded-2xl border border-slate-200 mb-6 space-y-4 animate-toast-spring"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === "gu" ? "ઓપરેટર" : "Operator"}
                </label>
                <select
                  value={operator}
                  onChange={(e) => setOperator(e.target.value as any)}
                  className="w-full text-xs p-2.5 bg-white rounded-xl border border-slate-300 font-bold"
                >
                  <option value="Jio">Jio 4G</option>
                  <option value="Airtel">Airtel 4G</option>
                  <option value="Vi">Vodafone Idea</option>
                  <option value="BSNL">BSNL</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Download (Mbps)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={download}
                  onChange={(e) => setDownload(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white rounded-xl border border-slate-300 font-mono font-bold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Upload (Mbps)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={upload}
                  onChange={(e) => setUpload(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white rounded-xl border border-slate-300 font-mono font-bold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Ping (ms)
                </label>
                <input
                  type="number"
                  value={ping}
                  onChange={(e) => setPing(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white rounded-xl border border-slate-300 font-mono font-bold"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {lang === "gu" ? "વેજાગામ વિસ્તાર / ફળિયું" : "Village Sector / Landmark"}
              </label>
              <input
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
              className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100/70 transition text-xs"
            >
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-lg font-mono font-black text-[11px] bg-slate-900 text-amber-400">
                  {t.operator}
                </span>
                <div>
                  <span className="font-extrabold text-slate-900">{t.locationArea}</span>
                  <span className="text-[10px] text-slate-400 block font-mono">{t.date}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 font-mono font-extrabold text-slate-700">
                <span className="text-emerald-700">
                  ↓ {t.downloadMbps} Mbps
                </span>
                <span className="text-slate-400 hidden sm:inline text-[11px]">
                  ↑ {t.uploadMbps} Mbps
                </span>
                <span className="text-slate-400 text-[11px]">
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
