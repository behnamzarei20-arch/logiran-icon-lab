import React from "react";
import { LogiranPin } from "./LogiranPin";

export type SpinnerVariant = "ring" | "arc" | "dots";
export type SpinnerSize = "sm" | "md" | "lg";
export type SpinnerTone = "brand" | "navy" | "light";

export interface LoadingSpinnerProps {
  variant?: SpinnerVariant;
  size?: SpinnerSize;
  tone?: SpinnerTone;
  label?: string;
  className?: string;
  showPin?: boolean;
}

const SIZE_MAP: Record<SpinnerSize, { box: number; dot: number; pin: number }> = {
  sm: { box: 18, dot: 3, pin: 9 },
  md: { box: 32, dot: 4, pin: 15 },
  lg: { box: 48, dot: 5, pin: 22 },
};

const COLORS: Record<SpinnerTone, { active: string; track: string; dot: string; pin: "brand" | "navy" | "light" }> = {
  brand: { active: "#FB9817", track: "rgba(3,46,92,.14)", dot: "#FB9817", pin: "brand" },
  navy: { active: "#032E5C", track: "rgba(3,46,92,.14)", dot: "#032E5C", pin: "navy" },
  light: { active: "#FFFFFF", track: "rgba(255,255,255,.25)", dot: "#FFFFFF", pin: "light" },
};

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  variant = "arc",
  size = "md",
  tone = "brand",
  label = "در حال بارگذاری...",
  className = "",
  showPin = true,
}) => {
  const s = SIZE_MAP[size];
  const c = COLORS[tone];
  const pin = showPin ? (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <LogiranPin size={s.pin} tone={c.pin} />
    </span>
  ) : null;

  return (
    <span
      role="status"
      aria-live="polite"
      aria-label={label}
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: s.box, height: s.box }}
    >
      {variant === "ring" && (
        <span
          aria-hidden="true"
          className="h-full w-full animate-spin rounded-full border-[3px]"
          style={{ borderColor: c.track, borderTopColor: c.active }}
        />
      )}

      {variant === "arc" && (
        <svg
          aria-hidden="true"
          width={s.box}
          height={s.box}
          viewBox="0 0 50 50"
          className="logiran-arc-spinner"
        >
          <circle cx="25" cy="25" r="20" fill="none" stroke={c.track} strokeWidth="4.5" />
          <circle
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke={c.active}
            strokeWidth="4.5"
            className="logiran-arc-circle"
          />
        </svg>
      )}

      {variant === "dots" && (
        <span aria-hidden="true" className="logiran-spinner-dots absolute inset-0">
          {Array.from({ length: 8 }, (_, index) => (
            <span
              key={index}
              className="absolute left-1/2 top-1/2 rounded-full"
              style={{
                width: s.dot,
                height: s.dot,
                backgroundColor: c.dot,
                opacity: 0.35 + (index % 3) * 0.2,
                transform: `rotate(${index * 45}deg) translateY(-${s.box * 0.39}px) translate(-50%, -50%)`,
              }}
            />
          ))}
        </span>
      )}

      {pin}
      <span className="sr-only">{label}</span>
    </span>
  );
};