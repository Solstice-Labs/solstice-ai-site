import { useId } from "react";

export function CrescentLogo({
  size = 22,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const fill = `crescent-fill-${uid}`;
  const rim = `crescent-rim-${uid}`;

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={fill} x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F5F4F0" />
          <stop offset="1" stopColor="#CFCBC1" />
        </linearGradient>
        <linearGradient id={rim} x1="18" y1="5" x2="10" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F5F4F0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#CFCBC1" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${fill})`}
        d="M21.15 4.35A12.15 12.15 0 1 0 21.15 27.65 9.05 9.05 0 1 1 21.15 4.35Z"
      />
      <path
        fill="none"
        stroke={`url(#${rim})`}
        strokeWidth="0.7"
        d="M20.55 6.15A10.35 10.35 0 0 0 20.55 25.85"
      />
    </svg>
  );
}
