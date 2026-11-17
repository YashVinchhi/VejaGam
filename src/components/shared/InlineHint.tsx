import React from "react";
import { ShieldCheck, Info } from "lucide-react";
import { useTranslation } from "react-i18next";

interface InlineHintProps {
  text: string;
  type?: "privacy" | "info";
  className?: string;
}

/**
 * <InlineHint>: Short "why we ask this" line for sensitive fields
 * (phone, location, voice, photo).
 */
export const InlineHint: React.FC<InlineHintProps> = ({
  text,
  type = "privacy",
  className = "",
}) => {
  const { t } = useTranslation();

  return (
    <div
      className={`inline-flex items-start gap-1.5 p-2 rounded-lg text-xs leading-snug ${
        type === "privacy"
          ? "bg-amber-50/80 text-amber-900 border border-amber-200/80"
          : "bg-slate-50 text-slate-700 border border-slate-200"
      } ${className}`}
      role="note"
    >
      {type === "privacy" ? (
        <ShieldCheck size={14} className="text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
      ) : (
        <Info size={14} className="text-slate-600 shrink-0 mt-0.5" aria-hidden="true" />
      )}
      <span>{text}</span>
    </div>
  );
};
