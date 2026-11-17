import React from "react";
import { AlertCircle } from "lucide-react";

interface FormFieldErrorProps {
  id?: string;
  error?: string | null;
  suggestion?: string | null;
}

/**
 * <FormFieldError>: Clear, accessible error messages that explain what
 * went wrong and exactly how to fix it. Announced via aria-live.
 */
export const FormFieldError: React.FC<FormFieldErrorProps> = ({
  id,
  error,
  suggestion,
}) => {
  if (!error) return null;

  return (
    <div
      id={id}
      role="alert"
      aria-live="polite"
      className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-700 bg-rose-50 border border-rose-200 p-2.5 rounded-lg font-medium"
    >
      <AlertCircle size={15} className="text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
      <div>
        <p className="font-bold">{error}</p>
        {suggestion && <p className="text-rose-600 mt-0.5">{suggestion}</p>}
      </div>
    </div>
  );
};
