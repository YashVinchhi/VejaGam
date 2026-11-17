import React from "react";
import { useTranslation } from "react-i18next";

interface FieldHelpProps {
  id?: string;
  helpText?: string;
  example?: string;
  className?: string;
}

/**
 * <FieldHelp>: Persistent helper text under every input (not placeholder-only),
 * plus a concrete example in Gujarati/English.
 */
export const FieldHelp: React.FC<FieldHelpProps> = ({
  id,
  helpText,
  example,
  className = "",
}) => {
  const { t } = useTranslation();

  if (!helpText && !example) return null;

  return (
    <div id={id} className={`mt-1.5 text-xs text-slate-600 space-y-0.5 ${className}`}>
      {helpText && <p className="leading-relaxed">{helpText}</p>}
      {example && (
        <p className="text-slate-500 font-medium">
          <span className="font-semibold text-slate-700">
            {t("micro.fieldExamplePrefix")}:
          </span>{" "}
          <span className="italic">{example}</span>
        </p>
      )}
    </div>
  );
};
