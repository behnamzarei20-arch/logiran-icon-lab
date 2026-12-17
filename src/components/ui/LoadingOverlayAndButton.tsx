import React from "react";
import { LoadingSpinner, SpinnerVariant } from "./LoadingSpinner";

export interface PageLoaderProps {
  visible: boolean;
  message?: string;
  variant?: SpinnerVariant;
}

export const PageLoader: React.FC<PageLoaderProps> = ({
  visible,
  message = "در حال دریافت اطلاعات...",
  variant = "arc",
}) => {
  if (!visible) return null;

  return (
    <div
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label={message}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#032E5C]/25 p-4 backdrop-blur-[2px]"
    >
      <div className="flex min-w-56 flex-col items-center gap-4 rounded-2xl border border-[#F2F4F7] border-t-4 border-t-[#FB9817] bg-white px-8 py-7 shadow-xl">
        <LoadingSpinner variant={variant} size="lg" tone="brand" label={message} />
        <p className="m-0 text-sm font-medium text-[#032E5C]">{message}</p>
      </div>
    </div>
  );
};

export interface ActionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingText?: string;
  spinnerVariant?: SpinnerVariant;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  loading = false,
  loadingText = "در حال ثبت...",
  spinnerVariant = "ring",
  disabled,
  children,
  className = "",
  type = "button",
  ...props
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#032E5C] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#032E5C]/90 focus:outline-none focus:ring-2 focus:ring-[#FB9817] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {loading && (
        <LoadingSpinner
          variant={spinnerVariant}
          size="sm"
          tone="light"
          label={loadingText}
        />
      )}
      <span>{loading ? loadingText : children}</span>
    </button>
  );
};