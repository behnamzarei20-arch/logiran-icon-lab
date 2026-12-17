import React from "react";

export interface LogiranPinProps {
  size?: number;
  animate?: boolean;
  tone?: "brand" | "navy" | "light";
}

export const LogiranPin: React.FC<LogiranPinProps> = ({
  size = 28,
  animate = true,
  tone = "brand",
}) => {
  const stroke =
    tone === "light" ? "#FFFFFF" : tone === "navy" ? "#032E5C" : "#FB9817";

  return (
    <span
      className={animate ? "logiran-pin-turn inline-flex" : "inline-flex"}
      style={{ width: size, height: size * 1.35 }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 110" width="100%" height="100%">
        <path
          d="M40 4C20 4 7 19 7 40c0 25 33 63 33 63s33-38 33-63C73 19 60 4 40 4Z"
          fill="none"
          stroke={stroke}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="40" cy="39" r="12" fill="none" stroke={stroke} strokeWidth="3.5" />
      </svg>
    </span>
  );
};