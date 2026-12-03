import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Search, ArrowRight, X, AlertCircle } from "lucide-react";
import { getGrievanceById } from "../../data/grievanceService";

interface TrackComplaintBarProps {
  compact?: boolean;
  className?: string;
}

export const TrackComplaintBar: React.FC<TrackComplaintBarProps> = ({
  compact = false,
  className = "",
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [caseIdInput, setCaseIdInput] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inputId = React.useId();

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = caseIdInput
      .trim()
      .replace(/^case\s*#?\s*/i, "")
      .replace(/^#/, "")
      .trim();

    if (!cleaned) {
      setErrorMessage(t("trackComplaint.emptyError"));
      return;
    }

    const match = getGrievanceById(cleaned);
    if (!match) {
      setErrorMessage(t("trackComplaint.notFoundError", { id: cleaned }));
      return;
    }

    setErrorMessage(null);
    navigate(`/problems/${match.id}`);
  };

  return (
    <div className={className}>
      <form onSubmit={handleTrackSubmit} className="space-y-2">
        <label
          htmlFor={inputId}
          className={`block font-bold ${
            compact ? "text-[11px] text-slate-700" : "text-xs text-slate-600 uppercase tracking-wider"
          }`}
        >
          {t("trackComplaint.label")}
        </label>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={inputId}
              type="text"
              value={caseIdInput}
              onChange={(e) => {
                setCaseIdInput(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder={t("trackComplaint.placeholder")}
              className={`w-full pl-9 pr-8 rounded-xl border border-slate-300 bg-white text-slate-900 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-orange-600 ${
                compact ? "py-2 min-h-[40px]" : "py-2.5 min-h-[44px]"
              }`}
              aria-invalid={Boolean(errorMessage)}
            />
            {caseIdInput && (
              <button
                type="button"
                onClick={() => {
                  setCaseIdInput("");
                  setErrorMessage(null);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-900 p-1 min-h-0 min-w-0"
                aria-label={t("common.clear") || "Clear"}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <button
            type="submit"
            className={`btn-navy text-xs font-bold shrink-0 inline-flex items-center justify-center gap-1.5 ${
              compact ? "px-3.5 py-2 min-h-[40px] rounded-xl" : "px-4 py-2.5 min-h-[44px] rounded-xl"
            }`}
          >
            <span>{t("trackComplaint.button")}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </form>

      {errorMessage && (
        <div
          role="alert"
          aria-live="polite"
          className="mt-2 flex items-start gap-1.5 text-xs text-rose-700 bg-rose-50 border border-rose-200 p-2.5 rounded-lg font-medium"
        >
          <AlertCircle size={14} className="text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};
