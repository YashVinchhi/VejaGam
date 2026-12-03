import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Shield,
  AlertTriangle,
  Save,
  Search,
  Check,
  History,
  Lock,
} from "lucide-react";
import {
  MIN_AUDIT_NOTE_LENGTH,
  ROLE_PERMISSIONS,
  getAuditLogs,
  getGrievances,
  isRoleAuthorizedForTransition,
  subscribeToGrievanceUpdates,
  updateGrievanceStatus,
  validateStatusUpdate,
  type ModerationRole,
  type StatusUpdateErrorCode,
} from "../data/grievanceService";
import type { Problem, BadgeLevel, AuditLogEntry } from "../types";
import { StatusBadge } from "../components/shared/StatusBadge";
import { ConfirmDialog } from "../components/shared/ConfirmDialog";
import { FormFieldError } from "../components/shared/FormFieldError";
import { useToast } from "../context/ToastContext";

const ALL_STATUSES: { value: BadgeLevel; labelKey: string; hintEn: string }[] = [
  { value: "reported", labelKey: "problems.reported", hintEn: "Grey" },
  { value: "verified", labelKey: "problems.verified", hintEn: "Blue" },
  { value: "endorsed", labelKey: "problems.endorsed", hintEn: "Green - Panchayat Approved" },
  { value: "filed", labelKey: "problems.filed", hintEn: "Orange - SWAGAT / Dept Filed" },
  { value: "funded", labelKey: "problems.funded", hintEn: "Purple - Partner Backed" },
  { value: "resolved", labelKey: "problems.resolved", hintEn: "Dark Green - Confirmed" },
];

export const AdminPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";
  const { showToast } = useToast();

  const [currentRole, setCurrentRole] = useState<ModerationRole>("moderator");
  const [problemList, setProblemList] = useState<Problem[]>(() => getGrievances());
  const [logs, setLogs] = useState<AuditLogEntry[]>(() => getAuditLogs());

  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(problemList[0] ?? null);
  const [newStatus, setNewStatus] = useState<BadgeLevel>(problemList[0]?.status || "reported");
  const [auditNote, setAuditNote] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuggestion, setFormSuggestion] = useState<string | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const syncAdminData = () => {
      const latestProblems = getGrievances();
      setProblemList(latestProblems);
      setLogs(getAuditLogs());
      setSelectedProblem((prev) =>
        prev
          ? latestProblems.find((p) => p.id === prev.id) ?? latestProblems[0] ?? null
          : latestProblems[0] ?? null
      );
    };
    return subscribeToGrievanceUpdates(syncAdminData);
  }, []);

  const rolePermission = ROLE_PERMISSIONS[currentRole];
  const canModifySelectedCase = Boolean(
    selectedProblem &&
      rolePermission.canUpdateStatus &&
      rolePermission.allowedStatuses.includes(selectedProblem.status)
  );
  const canSubmitSelectedTransition = Boolean(
    selectedProblem &&
      isRoleAuthorizedForTransition(currentRole, selectedProblem.status, newStatus)
  );
  const trimmedNote = auditNote.trim();
  const hasStatusChanged = Boolean(selectedProblem && newStatus !== selectedProblem.status);
  const isNoteValid = trimmedNote.length >= MIN_AUDIT_NOTE_LENGTH;

  const getErrorMessages = (
    code: StatusUpdateErrorCode
  ): { error: string; suggestion: string } => {
    switch (code) {
      case "UNAUTHORIZED_ROLE":
        return {
          error:
            lang === "gu"
              ? "તમારા પસંદ કરેલા રોલ પાસે આ સ્થિતિ બદલવાની પરવાનગી નથી."
              : "Your active role does not have permission to perform this status change.",
          suggestion: rolePermission.summary[lang],
        };
      case "NO_STATUS_CHANGE":
        return {
          error:
            lang === "gu"
              ? "નવી સ્થિતિ વર્તમાન સ્થિતિ જેવી જ છે. કોઈ ફેરફાર નોંધાયો નથી."
              : "Selected status matches the current status. Choose a different stage to update.",
          suggestion:
            lang === "gu"
              ? "આગળ વધવા માટે ડ્રોપડાઉનમાંથી નવો તબક્કો પસંદ કરો."
              : "Pick a different lifecycle status from the selector above.",
        };
      case "INVALID_AUDIT_NOTE":
        return {
          error:
            lang === "gu"
              ? `ઓડિટ નોંધ ઓછામાં ઓછા ${MIN_AUDIT_NOTE_LENGTH} અક્ષરોની હોવી જરૂરી છે.`
              : `Audit note must be at least ${MIN_AUDIT_NOTE_LENGTH} characters long.`,
          suggestion:
            lang === "gu"
              ? "સરકારી ઠરાવ નંબર, સ્થળ તપાસની તારીખ અથવા સ્પષ્ટ કારણ લખો."
              : "Include an official reference number, inspection date, or clear justification.",
        };
      case "DUPLICATE_UPDATE":
        return {
          error:
            lang === "gu"
              ? "આ જ સ્થિતિ અને નોંધ સાથેનો ફેરફાર પહેલાથી જ નોંધાયેલો છે."
              : "This exact status update and audit note was already recorded.",
          suggestion:
            lang === "gu"
              ? "ડુપ્લિકેટ એન્ટ્રી ટાળવા માટે નવી વિગત ચકાસો."
              : "Avoid submitting duplicate moderation entries.",
        };
      case "NOT_FOUND":
        return {
          error:
            lang === "gu"
              ? "પસંદ કરેલ ફરિયાદ રેકોર્ડ મળ્યો નથી."
              : "Selected grievance record could not be found.",
          suggestion:
            lang === "gu"
              ? "કૃપા કરીને યાદીમાંથી માન્ય કેસ પસંદ કરો."
              : "Please select a valid case from the queue.",
        };
    }
  };

  const handleSelectProblem = (p: Problem) => {
    setSelectedProblem(p);
    setNewStatus(p.status);
    setAuditNote("");
    setFormError(null);
    setFormSuggestion(null);
    setShowConfirmDialog(false);
    setSaveSuccess(false);
  };

  const handleRoleChange = (role: ModerationRole) => {
    setCurrentRole(role);
    setFormError(null);
    setFormSuggestion(null);
    setShowConfirmDialog(false);
    setSaveSuccess(false);
  };

  const handleStatusUpdateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProblem || isSubmitting) return;

    const validation = validateStatusUpdate({
      userRole: currentRole,
      problemId: selectedProblem.id,
      status: newStatus,
      note: auditNote,
    });

    if (!validation.valid) {
      const msg = getErrorMessages(validation.errorCode);
      setFormError(msg.error);
      setFormSuggestion(msg.suggestion);
      showToast(msg.error, "warning");
      return;
    }

    setFormError(null);
    setFormSuggestion(null);
    setShowConfirmDialog(true);
  };

  const handleConfirmStatusUpdate = () => {
    if (!selectedProblem || isSubmitting) return;

    setIsSubmitting(true);
    setShowConfirmDialog(false);

    const actorNames: Record<ModerationRole, string> = {
      villager: "ગ્રામજન પ્રતિનિધિ",
      sathi: "કિરીટ સોરઠિયા (ડિજિટલ સાથી)",
      moderator: "તલાટી-કમ-મંત્રીશ્રી / વહીવટી મોડરેટર",
      panchayat: "રમેશભાઈ પરમાર (સરપંચશ્રી)",
      superAdmin: "સિસ્ટમ સુપર એડમિન",
    };

    try {
      const result = updateGrievanceStatus({
        problemId: selectedProblem.id,
        status: newStatus,
        actor: actorNames[currentRole],
        userRole: currentRole,
        role: currentRole.toUpperCase(),
        note: auditNote,
        lang,
      });

      if (!result.ok || !result.updatedProblem) {
        const msg = getErrorMessages(result.errorCode ?? "UNAUTHORIZED_ROLE");
        setFormError(msg.error);
        setFormSuggestion(msg.suggestion);
        showToast(msg.error, "error");
        return;
      }

      setProblemList(result.problems);
      setLogs(result.logs);
      setSelectedProblem(result.updatedProblem);
      setAuditNote("");
      setFormError(null);
      setFormSuggestion(null);

      setSaveSuccess(true);
      showToast(
        lang === "gu"
          ? `કેસ #${selectedProblem.id} સ્થિતિ સફળતાપૂર્વક અપડેટ થઈ: ${newStatus.toUpperCase()}`
          : `Case #${selectedProblem.id} status updated to: ${newStatus.toUpperCase()}`,
        "success"
      );
      setTimeout(() => setSaveSuccess(false), 2500);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredProblems = problemList.filter(
    (p) =>
      p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.title.gu.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.title.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.authority.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* ── Clear Demonstration / Non-Authentication Banner ─────────────────── */}
      <div
        role="note"
        className="bg-amber-500 text-slate-950 px-4 py-3 font-semibold text-xs sm:text-sm border-b border-amber-600 flex items-center justify-between gap-3"
      >
        <div className="max-w-[1720px] mx-auto w-full flex items-center gap-2.5 px-4 sm:px-6 lg:px-8">
          <AlertTriangle size={18} className="shrink-0 text-slate-950" aria-hidden="true" />
          <span>
            {lang === "gu"
              ? "ડેમોન્સ્ટ્રેશન માત્ર (સુરક્ષિત ઓથેન્ટિકેશન નથી): આ પેનલ સ્થાનિક બ્રાઉઝર સિમ્યુલેશન છે અને કોઈ સર્વર-સાઇડ લૉગિન કે સુરક્ષિત પ્રમાણીકરણ પ્રદાન કરતું નથી. ફેરફારો માત્ર તમારા બ્રાઉઝરના લોકલ સ્ટોરેજમાં સચવાય છે."
              : "Demonstration Only — Not Secure Authentication: This panel is a local browser workflow simulation with no server authentication or real access control. Changes are stored only in your browser's localStorage."}
          </span>
        </div>
      </div>

      {/* ── Admin Header ────────────────────────────────────────── */}
      <header className="bg-[#070f1e] text-white py-10 px-4 border-b border-white/5">
        <div className="max-w-[1720px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 bg-white/10 px-3 py-1 rounded-full border border-white/10">
              {lang === "gu"
                ? "ડેમો મોડરેશન સિમ્યુલેશન • ઓથેન્ટિકેશન નથી"
                : "Demo Moderation Simulation • Not Authenticated"}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-2 tracking-tight">
              {t("admin.title")}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
              {t("admin.subtitle")}
            </p>
          </div>

          {/* Demo Role Switcher (FR13) */}
          <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 backdrop-blur-md space-y-1.5">
            <label
              htmlFor="demo-role-select"
              className="block text-[11px] font-semibold text-amber-300"
            >
              {lang === "gu"
                ? `${t("admin.currentRole")} (ડેમો સિમ્યુલેશન — ઓથેન્ટિકેશન નથી):`
                : `${t("admin.currentRole")} (Demo Switcher — Not Auth):`}
            </label>
            <select
              id="demo-role-select"
              value={currentRole}
              onChange={(e) => handleRoleChange(e.target.value as ModerationRole)}
              className="w-full bg-slate-900 text-white font-medium text-xs px-3 py-2 rounded-xl border border-amber-500/50 outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="moderator">{t("admin.roles.moderator")}</option>
              <option value="panchayat">{t("admin.roles.panchayat")}</option>
              <option value="sathi">{t("admin.roles.sathi")}</option>
              <option value="superAdmin">{t("admin.roles.superAdmin")}</option>
              <option value="villager">{t("admin.roles.villager")}</option>
            </select>
            <p className="text-[11px] text-slate-300 font-medium">
              {rolePermission.label[lang]}
            </p>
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
                placeholder={lang === "gu" ? "સમસ્યા, ID અથવા વિભાગ શોધો..." : "Search by ID, title, or dept..."}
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
                      <span>#{p.id} • {p.authority}</span>
                      <span>
                        {p.affectedHouseholds !== null
                          ? `${p.affectedHouseholds} HH`
                          : lang === "gu"
                          ? "અજ્ઞાત HH"
                          : "Unknown HH"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Status Change & Audit Action Desk (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs flex flex-col justify-between">
            {selectedProblem ? (
              <form onSubmit={handleStatusUpdateRequest} className="space-y-5">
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

                {/* Role Permission Info / Restriction Notice */}
                <div
                  className={`p-3.5 rounded-2xl border text-xs flex items-start gap-2.5 ${
                    canModifySelectedCase
                      ? "bg-slate-50 border-slate-200 text-slate-700"
                      : "bg-rose-50 border-rose-200 text-rose-800"
                  }`}
                  role={canModifySelectedCase ? "note" : "alert"}
                >
                  <Lock
                    size={16}
                    className={`shrink-0 mt-0.5 ${
                      canModifySelectedCase ? "text-slate-600" : "text-rose-600"
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold">{rolePermission.label[lang]}</p>
                    <p className="mt-0.5 leading-relaxed">
                      {canModifySelectedCase
                        ? rolePermission.summary[lang]
                        : lang === "gu"
                        ? `આ કેસ હાલમાં '${t(`problems.${selectedProblem.status}`)}' તબક્કામાં છે. ${rolePermission.summary.gu}`
                        : `This case is currently '${t(`problems.${selectedProblem.status}`)}'. ${rolePermission.summary.en}`}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-gray-50 p-3.5 rounded-2xl border border-gray-100 text-xs">
                  <div>
                    <span className="text-gray-400 block">{lang === "gu" ? "અસરગ્રસ્ત વસ્તી:" : "Affected Scale:"}</span>
                    <span className="font-bold text-gray-800">
                      {selectedProblem.affectedHouseholds !== null
                        ? `${selectedProblem.affectedHouseholds} ${lang === "gu" ? "ઘરો" : "Households"}`
                        : lang === "gu"
                        ? "અજ્ઞાત ઘરો"
                        : "Unknown households"}{" "}
                      (
                      {selectedProblem.affectedPeople !== null
                        ? `${selectedProblem.affectedPeople} ${lang === "gu" ? "લોકો" : "people"}`
                        : lang === "gu"
                        ? "અજ્ઞાત લોકો"
                        : "unknown people"}
                      )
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
                  <label htmlFor="admin-status-select" className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">
                    {t("admin.changeStatus")} *
                  </label>
                  <select
                    id="admin-status-select"
                    value={newStatus}
                    disabled={!canModifySelectedCase || isSubmitting}
                    onChange={(e) => {
                      setNewStatus(e.target.value as BadgeLevel);
                      setFormError(null);
                      setFormSuggestion(null);
                    }}
                    className="w-full p-2.5 rounded-xl border border-gray-300 font-semibold text-xs sm:text-sm bg-white focus:ring-2 focus:ring-primary-500 outline-none disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed"
                  >
                    {ALL_STATUSES.map((opt) => {
                      const allowed = isRoleAuthorizedForTransition(
                        currentRole,
                        selectedProblem.status,
                        opt.value
                      );
                      return (
                        <option key={opt.value} value={opt.value} disabled={!allowed}>
                          {t(opt.labelKey)} ({opt.hintEn})
                          {!allowed
                            ? lang === "gu"
                              ? " — પરવાનગી નથી"
                              : " — Restricted"
                            : ""}
                        </option>
                      );
                    })}
                  </select>
                  {canModifySelectedCase && !hasStatusChanged && (
                    <span className="text-[11px] text-amber-700 font-medium mt-1 block">
                      {lang === "gu"
                        ? "ફેરફાર સેવ કરવા માટે વર્તમાન સ્થિતિ કરતાં અલગ સ્થિતિ પસંદ કરો."
                        : "Select a different status from the current one to submit an update."}
                    </span>
                  )}
                </div>

                {/* Mandatory Audit Note (PRD 6.10 & FR3) */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="admin-audit-note" className="block text-xs font-bold text-gray-700 uppercase tracking-wide">
                      {t("admin.requiredNote")} *
                    </label>
                    <span
                      className={`text-[11px] font-mono font-bold ${
                        isNoteValid ? "text-emerald-700" : "text-slate-500"
                      }`}
                    >
                      {trimmedNote.length}/{MIN_AUDIT_NOTE_LENGTH}+ {lang === "gu" ? "અક્ષરો" : "chars"}
                    </span>
                  </div>
                  <textarea
                    id="admin-audit-note"
                    rows={3}
                    required
                    disabled={!canModifySelectedCase || isSubmitting}
                    value={auditNote}
                    onChange={(e) => {
                      setAuditNote(e.target.value);
                      if (formError) {
                        setFormError(null);
                        setFormSuggestion(null);
                      }
                    }}
                    placeholder={t("admin.actionPlaceholder")}
                    className="w-full p-3 rounded-xl border border-gray-300 text-xs sm:text-sm focus:ring-2 focus:ring-primary-500 outline-none disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed"
                  />
                  <span className="text-[11px] text-gray-400">
                    {lang === "gu"
                      ? `ઓડિટ સુરક્ષા માટે ઓછામાં ઓછા ${MIN_AUDIT_NOTE_LENGTH} અક્ષરો સાથે સરકારી ઠરાવ, તારીખ કે કારણ લખવું અનિવાર્ય છે.`
                      : `A verifiable justification, resolution number or date (min ${MIN_AUDIT_NOTE_LENGTH} characters) is required for the audit trail.`}
                  </span>
                </div>

                {formError && (
                  <FormFieldError error={formError} suggestion={formSuggestion} />
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={
                      !canModifySelectedCase ||
                      !canSubmitSelectedTransition ||
                      !hasStatusChanged ||
                      !isNoteValid ||
                      isSubmitting
                    }
                    className="w-full py-3 bg-primary-700 hover:bg-primary-800 text-white font-semibold text-xs sm:text-sm rounded-xl transition shadow-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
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

      {/* Confirmation Dialog before status change */}
      <ConfirmDialog
        isOpen={showConfirmDialog && Boolean(selectedProblem)}
        title={
          lang === "gu"
            ? "સ્થિતિ ફેરફારની ખાતરી કરો"
            : "Confirm Grievance Status Change"
        }
        message={
          selectedProblem
            ? lang === "gu"
              ? `કેસ #${selectedProblem.id} ની સ્થિતિ '${t(`problems.${selectedProblem.status}`)}' થી '${t(`problems.${newStatus}`)}' માં બદલવા અને ઓડિટ લોગ નોંધવા માટે ખાતરી કરો. (ડેમો રોલ: ${currentRole.toUpperCase()})`
              : `Confirm changing Case #${selectedProblem.id} from '${t(`problems.${selectedProblem.status}`)}' to '${t(`problems.${newStatus}`)}' with your audit note? (Demo Role: ${currentRole.toUpperCase()})`
            : ""
        }
        confirmLabel={
          lang === "gu" ? "હા, સ્થિતિ અપડેટ કરો" : "Yes, Update Status"
        }
        cancelLabel={t("micro.confirmCancel")}
        onConfirm={handleConfirmStatusUpdate}
        onCancel={() => setShowConfirmDialog(false)}
      />
    </div>
  );
};
