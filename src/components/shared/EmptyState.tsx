import React from "react";
import { SearchX, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

/**
 * <EmptyState>: Friendly empty states with a clear next action
 * ("No problems match - clear filters").
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionText,
  onAction,
  icon,
}) => {
  const { t } = useTranslation();

  return (
    <div className="bento-card p-8 sm:p-12 text-center max-w-lg mx-auto my-8 border-2 border-dashed border-slate-300">
      <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4 border border-slate-200">
        {icon || <SearchX size={28} className="text-slate-600" />}
      </div>
      <h3 className="text-lg font-extrabold text-slate-900 mb-2">
        {title || t("micro.emptyFilterTitle")}
      </h3>
      <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
        {description || t("micro.emptyFilterDesc")}
      </p>
      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="btn-secondary px-5 py-2.5 text-xs inline-flex items-center gap-2"
        >
          <RotateCcw size={14} />
          <span>{actionText || t("micro.clearFilters")}</span>
        </button>
      )}
    </div>
  );
};
