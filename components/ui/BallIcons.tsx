interface IconProps {
  className?: string;
}

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  "aria-hidden": true,
} as const;

export function BasketballIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 2.5v19M2.5 12h19M5.3 5.3c3.6 3.8 3.6 9.6 0 13.4M18.7 5.3c-3.6 3.8-3.6 9.6 0 13.4" />
    </svg>
  );
}

export function TennisIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M4.5 6.2c4.6 2 4.6 9.6 0 11.6M19.5 6.2c-4.6 2-4.6 9.6 0 11.6" />
    </svg>
  );
}

export function PickleballIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path
        strokeWidth="2.4"
        d="M12 7h.01M12 12h.01M12 17h.01M7.5 9.5h.01M16.5 9.5h.01M7.5 14.5h.01M16.5 14.5h.01"
      />
    </svg>
  );
}

export function SoccerIcon({ className }: IconProps) {
  return (
    <svg {...base} strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m12 8 3.8 2.8-1.4 4.4H9.6l-1.4-4.4L12 8ZM12 8V2.5M15.8 10.8l5.3-1.6M14.4 15.2l3.2 4.5M9.6 15.2l-3.2 4.5M8.2 10.8 2.9 9.2" />
    </svg>
  );
}
