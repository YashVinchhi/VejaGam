import React from "react";

interface VejagamLogoProps {
  className?: string;
}

export const VejagamLogo: React.FC<VejagamLogoProps> = ({
  className = "w-10 h-10 sm:w-12 sm:h-12 shrink-0",
}) => {
  const uid = React.useId().replace(/:/g, "");
  const navyId = `vejagam-navy-${uid}`;
  const saffronId = `vejagam-saffron-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={navyId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b2545" />
          <stop offset="100%" stopColor="#07192f" />
        </linearGradient>
        <linearGradient id={saffronId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
      </defs>

      <rect
        x="4"
        y="4"
        width="112"
        height="112"
        rx="28"
        fill={`url(#${navyId})`}
        stroke={`url(#${saffronId})`}
        strokeWidth="4.5"
      />

      <g stroke="#fbbf24" strokeWidth="3" strokeLinecap="round">
        <line x1="60" y1="21" x2="60" y2="26" />
        <line x1="45" y1="25" x2="48" y2="29" />
        <line x1="75" y1="25" x2="72" y2="29" />
        <line x1="35" y1="35" x2="40" y2="37" />
        <line x1="85" y1="35" x2="80" y2="37" />
      </g>
      <circle cx="60" cy="43" r="12" fill={`url(#${saffronId})`} />

      <path d="M 28 63 L 60 43 L 92 63 Z" fill="#0b2545" />
      <path
        d="M 28 63 L 60 43 L 92 63"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 38 63 V 82 M 82 63 V 82"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M 52 82 V 71 A 8 8 0 0 1 68 71 V 82"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      <path
        d="M 30 81 C 25 75, 27 68, 34 67 C 34 73, 33 78, 30 81 Z"
        fill="#fbbf24"
      />
      <path
        d="M 90 81 C 95 75, 93 68, 86 67 C 86 73, 87 78, 90 81 Z"
        fill="#fbbf24"
      />

      <path
        d="M 27 89 Q 43.5 84 60 89 T 93 89"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M 35 97 Q 47.5 93 60 97 T 85 97"
        fill="none"
        stroke="#f97316"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
};
