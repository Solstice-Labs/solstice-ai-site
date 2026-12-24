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
  const cut = `crescent-cut-${uid}`;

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
        <linearGradient id={fill} x1="5" y1="3" x2="24" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F5F4F0" />
          <stop offset="1" stopColor="#CFCBC1" />
        </linearGradient>
        <mask id={cut}>
          <rect width="32" height="32" fill="black" />
          <circle cx="14.2" cy="16" r="11.4" fill="white" />
          <circle cx="20.6" cy="15.2" r="9.6" fill="black" />
        </mask>
      </defs>
      <circle cx="14.2" cy="16" r="11.4" fill={`url(#${fill})`} mask={`url(#${cut})`} />
    </svg>
  );
}
