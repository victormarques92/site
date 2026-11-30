import { useId } from 'react';

type LogoProps = {
  className?: string;
  label?: string;
};

export function Logo({
  className = 'h-11 w-11',
  label = 'Logo Victor Marques',
}: LogoProps) {
  const reactId = useId();
  const gradientId = `vm-logo-gradient-${reactId.replace(/:/g, '')}`;

  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="15"
          y1="22"
          x2="106"
          y2="98"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFAA4D" />
          <stop offset="1" stopColor="#F05A00" />
        </linearGradient>
      </defs>
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke={`url(#${gradientId})`}
        strokeWidth="4"
      />
      <path
        d="M27 42L48 79L64 49L79 68L94 45V79"
        stroke={`url(#${gradientId})`}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
