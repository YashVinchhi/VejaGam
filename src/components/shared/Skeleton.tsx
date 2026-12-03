import React from "react";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "rectangular" | "circular" | "card";
}

/**
 * <Skeleton>: Accessible loading placeholder (never spin-only).
 * Respects prefers-reduced-motion.
 */
export const Skeleton: React.FC<SkeletonProps> = ({
  className = "",
  variant = "rectangular",
}) => {
  const baseClasses =
    "bg-slate-200 animate-pulse motion-reduce:animate-none rounded select-none pointer-events-none";

  if (variant === "circular") {
    return (
      <div
        className={`${baseClasses} rounded-full ${className}`}
        aria-hidden="true"
      />
    );
  }

  if (variant === "text") {
    return (
      <div
        className={`${baseClasses} h-4 rounded w-full ${className}`}
        aria-hidden="true"
      />
    );
  }

  if (variant === "card") {
    return (
      <div
        className={`bento-card p-6 space-y-4 border border-slate-200 ${className}`}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between">
          <div className="h-5 bg-slate-200 rounded w-1/3 animate-pulse" />
          <div className="h-5 bg-slate-200 rounded-full w-20 animate-pulse" />
        </div>
        <div className="h-4 bg-slate-200 rounded w-3/4 animate-pulse" />
        <div className="h-24 bg-slate-100 rounded-xl animate-pulse" />
        <div className="h-8 bg-slate-200 rounded-xl w-1/2 animate-pulse" />
      </div>
    );
  }

  return (
    <div
      className={`${baseClasses} ${className}`}
      aria-hidden="true"
    />
  );
};

interface PageLoadingSkeletonProps {
  label?: string;
}

/**
 * <PageLoadingSkeleton>: Full-page route transition skeleton with screen-reader status.
 */
export const PageLoadingSkeleton: React.FC<PageLoadingSkeletonProps> = ({
  label = "Loading page content…",
}) => (
  <div
    role="status"
    aria-live="polite"
    aria-busy="true"
    className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6"
  >
    <span className="sr-only">{label}</span>
    <div className="space-y-3">
      <Skeleton className="h-8 w-1/3 rounded-xl" />
      <Skeleton variant="text" className="w-2/3" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
      <Skeleton variant="card" />
      <Skeleton variant="card" />
      <Skeleton variant="card" />
    </div>
  </div>
);
