import React from "react";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";

interface StepProgressProps {
  currentStep: number;
  totalSteps: number;
  stepTitle: string;
  onBack?: () => void;
  canGoBack?: boolean;
}

/**
 * <StepProgress>: In the 5-step report wizard show "Step 2 of 5 - Add a photo",
 * a back button on every step, auto-save status indicator, and visual progress bar.
 */
export const StepProgress: React.FC<StepProgressProps> = ({
  currentStep,
  totalSteps,
  stepTitle,
  onBack,
  canGoBack = true,
}) => {
  const { t, i18n } = useTranslation();
  const percentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <div
      className="bento-card p-4 sm:p-5 mb-6"
      role="region"
      aria-label={i18n.language === "gu" ? "પગલાંની પ્રગતિ" : "Step progress"}
    >
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2.5">
          {canGoBack && onBack && currentStep > 1 && (
            <button
              type="button"
              onClick={onBack}
              className="p-1.5 sm:px-2.5 sm:py-1 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold inline-flex items-center gap-1 transition"
              aria-label={t("common.back")}
            >
              <ArrowLeft size={14} />
              <span className="hidden sm:inline">{t("common.back")}</span>
            </button>
          )}
          <span className="text-xs sm:text-sm font-extrabold text-slate-800">
            {t("micro.step")} {currentStep} {t("micro.of")} {totalSteps}:{" "}
            <span className="text-saffron-700">{stepTitle}</span>
          </span>
        </div>

        <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
          {percentage}%
        </span>
      </div>

      {/* Progress Track */}
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-orange-600 to-amber-600 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
};
