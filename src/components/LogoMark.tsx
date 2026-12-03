import { useId } from "react";

/** G0dZer0의 "슬래시 제로"를 본뜬 로고. 파비콘(src/app/icon.svg)과 같은 모양이다. */
export function LogoMark({ size = 32 }: { size?: number }) {
  const gradientId = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="logo-mark">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f2fa" />
          <stop offset="0.55" stopColor="#c9c1e3" />
          <stop offset="1" stopColor="#7b62d6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${gradientId})`} />
      <ellipse cx="32" cy="32" rx="13" ry="17" fill="none" stroke="#2a2340" strokeWidth="5.5" />
      <line x1="22" y1="45" x2="42" y2="19" stroke="#2a2340" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  );
}
