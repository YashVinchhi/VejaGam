import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Shield,
  UserCheck,
  CheckCircle2,
  AlertTriangle,
  Clock,
  FileText,
  Save,
  Download,
  Filter,
  Users,
  Search,
  Check,
  X,
  History,
} from "lucide-react";
import { problems as initialProblems, auditLogs as initialLogs } from "../data";
import type { Problem, BadgeLevel, AuditLogEntry } from "../types";
import { StatusBadge } from "../components/shared/StatusBadge";
import { useToast } from "../context/ToastContext";

type UserRole = "villager" | "sathi" | "moderator" | "panchayat" | "superAdmin";

export const AdminPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { showToast } = useToast();

  const [currentRole, setCurrentRole] = useState<UserRole>("moderator");
  const [problemList, setProblemList] = useState<Problem[]>(() => {
    const local = localStorage.getItem("vejagam_admin_problems");
    if (local) {
      try {
        return JSON.parse(local);
      } catch {
        return initialProblems;
      }
    }
    return initialProblems;
  });

  const [logs, setLogs] = useState<AuditLogEntry[]>(() => {
    const local = localStorage.getItem("vejagam_admin_logs");
    if (local) {
      try {
        return JSON.parse(local);
      } catch {
        return initialLogs;
      }
    }
    return initialLogs;
  });

  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(problemList[0]);
  const [newStatus, setNewStatus] = useState<BadgeLevel>(problemList[0]?.status || "reported");
  const [auditNote, setAuditNote] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSelectProblem = (p: Problem) => {
    setSelectedProblem(p);
    setNewStatus(p.status);
    setAuditNote("");
    setSaveSuccess(false);
  };

  const handleStatusUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProblem || !auditNote.trim()) return;

    const actorNames: Record<UserRole, string> = {
      villager: "ગ્રામજન પ્રતિનિધિ",
      sathi: "કિરીટ સોરઠિયા (ડિજિટલ સાથી)",
      moderator: "તલાટી-કમ-મંત્રીશ્રી / વહીવટી મોડરેટર",
      panchayat: "રમેશભાઈ પરમાર (સરપંચશ્રી)",
      superAdmin: "સિસ્ટમ સુપર એડમિન",
    };

    const newLog: AuditLogEntry = {
      id: "aud-" + Date.now(),
      problemId: selectedProblem.id,
      problemTitle: selectedProblem.title[lang],
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
      actor: actorNames[currentRole],
      role: currentRole.toUpperCase(),
      action: `Status: ${selectedProblem.status.toUpperCase()} → ${newStatus.toUpperCase()}`,
      note: auditNote.trim(),
    };

    const updatedProblems = problemList.map((p) =>
      p.id === selectedProblem.id ? { ...p, status: newStatus } : p
    );

    const updatedLogs = [newLog, ...logs];

    setProblemList(updatedProblems);
    setLogs(updatedLogs);
    setSelectedProblem({ ...selectedProblem, status: newStatus });

    localStorage.setItem("vejagam_admin_problems", JSON.stringify(updatedProblems));
    localStorage.setItem("vejagam_admin_logs", JSON.stringify(updatedLogs));

    setSaveSuccess(true);
    showToast(
      lang === "gu"
        ? `કેસ #${selectedProblem.id} સ્થિતિ સફળતાપૂર્વક અપડેટ થઈ: ${newStatus.toUpperCase()}`
        : `Case #${selectedProblem.id} status updated to: ${newStatus.toUpperCase()}`,
      "success"
    );
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const filteredProblems = problemList.filter(
    (p) =>
      p.title.gu.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.title.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.authority.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* ── Demo Notice Banner ─────────────────────────────────── */}
      <div className="bg-amber-500 text-slate-950 px-4 py-3 font-semibold text-xs sm:text-sm border-b border-amber-600 flex items-center justify-between gap-3">
        <div className="max-w-[1720px] mx-auto w-full flex items-center gap-2.5 px-4 sm:px-6 lg:px-8">
          <AlertTriangle size={18} className="shrink-0 text-slate-950" />
          <span>
            {lang === "gu"
              ? "ધ્યાન આપો: આ એક ડેમો મોડરેશન અને ઓડિટ સિમ્યુલેશન છે. પ્રોડક્શન ઉપયોગ માટે નથી (ડેટા તમારા બ્રાઉઝરના લોકલ સ્ટોરેજમાં સેવ થાય છે)."
              : "Demo Moderation & Audit Simulation Only — Not for production use. Changes are saved locally to your browser."}
          </span>
        </div>
      </div>

      {/* ── Admin Header ────────────────────────────────────────── */}
      <header className="bg-[#070f1e] text-white py-10 px-4 border-b border-white/5">
        <div className="max-w-[1720px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 bg-white/10 px-3 py-1 rounded-full border border-white/10">
              {lang === "gu" ? "સત્તાવાર નિયંત્રણ કક્ષ (સિમ્યુલેશન)" : "Moderation Simulation Desk"}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-2 tracking-tight">
              {t("admin.title")}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
              {t("admin.subtitle")}
            </p>
          </div>

          {/* Role Switcher (FR13) */}
          <div className="bg-white/10 p-3 rounded-2xl border border-white/10 backdrop-blur-md">
            <label className="block text-[11px] font-semibold text-amber-300 mb-1">
              {t("admin.currentRole")} (Simulation):
            </label>
            <select
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value as UserRole)}
              className="bg-slate-900 text-white font-medium text-xs px-3 py-2 rounded-xl border border-amber-500/50 outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="moderator">{t("admin.roles.moderator")}</option>
              <option value="panchayat">{t("admin.roles.panchayat")}</option>
              <option value="sathi">{t("admin.roles.sathi")}</option>
              <option value="superAdmin">{t("admin.roles.superAdmin")}</option>
              <option value="villager">{t("admin.roles.villager")}</option>
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ── Main Two Column Workdesk ─────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Problem Queue List (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-5 border border-gray-100 shadow-2xs space-y-4 flex flex-col h-[650px]">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-1.5">
                <Shield size={16} className="text-primary-600" />
                {t("admin.queue")}
              </h2>
              <span className="text-xs font-semibold text-primary-700 bg-primary-50 px-2 py-0.5 rounded-full">
                {problemList.length} {lang === "gu" ? "કેસ" : "Cases"}
              </span>
            </div>

            {/* Search */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-2.5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === "gu" ? "સમસ્યા અથવા વિભાગ શોધો..." : "Search cases..."}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-gray-200 text-xs outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Scrollable list */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {filteredProblems.map((p) => {
                const isSelected = selectedProblem?.id === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => handleSelectProblem(p)}
                    className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                      isSelected
                        ? "bg-primary-50/70 border-primary-500 shadow-2xs"
                        : "bg-white border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1 mb-1">
                      <span className="font-bold text-gray-900 line-clamp-1">
                        {p.title[lang]}
                      </span>
                      <StatusBadge status={p.status} size="sm" />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-400">
                      <span>{p.authority}</span>
                      <span>{p.affectedHouseholds} HH</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Status Change & Audit Action Desk (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs flex flex-col justify-between">
            {selectedProblem ? (
              <form onSubmit={handleStatusUpdate} className="space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full">
                      Case #{selectedProblem.id}
                    </span>
                    <span className="text-xs text-gray-400">
                      Reported: {selectedProblem.createdDate}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 leading-snug">
                    {selectedProblem.title[lang]}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {selectedProblem.description[lang]}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-gray-50 p-3.5 rounded-2xl border border-gray-100 text-xs">
                  <div>
                    <span className="text-gray-400 block">{lang === "gu" ? "અસરગ્રસ્ત વસ્તી:" : "Affected Scale:"}</span>
                    <span className="font-bold text-gray-800">
                      {selectedProblem.affectedHouseholds} {lang === "gu" ? "ઘરો" : "Households"} ({selectedProblem.affectedPeople} {lang === "gu" ? "લોકો" : "people"})
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">{lang === "gu" ? "જવાબદાર વિભાગ:" : "Authority:"}</span>
                    <span className="font-bold text-gray-800 truncate block">
                      {selectedProblem.authority}
                    </span>
                  </div>
                </div>

                {/* Status selector */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">
                    {t("admin.changeStatus")} *
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as BadgeLevel)}
                    className="w-full p-2.5 rounded-xl border border-gray-300 font-semibold text-xs sm:text-sm bg-white focus:ring-2 focus:ring-primary-500 outline-none"
                  >
                    <option value="reported">{t("problems.reported")} (Grey)</option>
                    <option value="verified">{t("problems.verified")} (Blue)</option>
                    <option value="endorsed">{t("problems.endorsed")} (Green - Panchayat Approved)</option>
                    <option value="filed">{t("problems.filed")} (Orange - SWAGAT / Dept Filed)</option>
                    <option value="funded">{t("problems.funded")} (Purple - Partner Backed)</option>
                    <option value="resolved">{t("problems.resolved")} (Dark Green - Confirmed)</option>
                  </select>
                </div>

                {/* Mandatory Audit Note (PRD 6.10 & FR3) */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">
                    {t("admin.requiredNote")} *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={auditNote}
                    onChange={(e) => setAuditNote(e.target.value)}
                    placeholder={t("admin.actionPlaceholder")}
                    className="w-full p-3 rounded-xl border border-gray-300 text-xs sm:text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                  <span className="text-[11px] text-gray-400">
                    {lang === "gu"
                      ? "ઓડિટ સુરક્ષા માટે પ્રત્યેક સ્થિતિ ફેરફાર સાથે સરકારી ઠરાવ, તારીખ કે કારણ લખવું અનિવાર્ય છે."
                      : "A verifiable justification, resolution number or date is required for the audit trail."}
                  </span>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-primary-700 hover:bg-primary-800 text-white font-semibold text-xs sm:text-sm rounded-xl transition shadow-sm flex items-center justify-center gap-2"
                  >
                    {saveSuccess ? (
                      <>
                        <Check size={16} />
                        {lang === "gu" ? "સ્થિતિ અને ઓડિટ લોગ અપડેટ થયા!" : "Updated & Logged Successfully!"}
                      </>
                    ) : (
                      <>
                        <Save size={16} />
                        {t("admin.saveStatus")}
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-20 text-gray-400 text-sm">
                Select a problem from the queue
              </div>
            )}
          </div>
        </div>

        {/* ── 3. Audit Log History Table (PRD 6.10) ────────────────── */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
              <History size={18} className="text-primary-600" />
              {t("admin.auditLog")}
            </h2>
            <span className="text-xs text-gray-400">
              Immutable Change Log ({logs.length})
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-gray-200 text-gray-400 uppercase font-semibold">
                <tr>
                  <th className="pb-2.5">Timestamp</th>
                  <th className="pb-2.5">Problem / Target</th>
                  <th className="pb-2.5">Actor (Role)</th>
                  <th className="pb-2.5">Action Executed</th>
                  <th className="pb-2.5">Mandatory Audit Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50/50">
                    <td className="py-2.5 font-mono text-gray-500 whitespace-nowrap">{log.timestamp}</td>
                    <td className="py-2.5 font-bold text-gray-900 max-w-[160px] truncate">{log.problemTitle}</td>
                    <td className="py-2.5 font-medium text-primary-800">
                      {log.actor} <span className="text-[10px] text-gray-400">({log.role})</span>
                    </td>
                    <td className="py-2.5 text-gray-700 font-semibold">{log.action}</td>
                    <td className="py-2.5 text-gray-600 max-w-xs">{log.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};
