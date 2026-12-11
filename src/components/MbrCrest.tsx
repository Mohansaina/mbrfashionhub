import React from "react";

interface MbrCrestProps {
  className?: string;
}

export function MbrCrest({ className = "w-10 h-10" }: MbrCrestProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MBR Fashion Hub Crest"
    >
      {/* Outer forest-slate ring matching the official logo */}
      <circle
        cx="50"
        cy="50"
        r="45"
        stroke="#2E5247"
        strokeWidth="3.5"
        fill="#FFFFFF"
      />
      <circle
        cx="50"
        cy="50"
        r="40"
        stroke="#2E5247"
        strokeWidth="1"
        strokeOpacity="0.35"
      />
      {/* Stylized crimson phoenix/eagle emblem */}
      <path
        d="M27 22C34 29 44 35 55 37C58 31 63 29 68 32C65 34 64 36 65 38C60 40 57 44 57 49C57 57 52 67 45 77C47 68 48 61 46 56C41 62 36 67 30 70C35 63 39 57 40 52C34 55 29 56 24 55C31 50 36 46 38 41C32 42 27 40 23 36C29 36 34 35 37 32C31 30 27 26 27 22Z"
        fill="#9E0B22"
      />
      <circle cx="61.5" cy="34.5" r="1.4" fill="#FFFFFF" />
    </svg>
  );
}

export function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
