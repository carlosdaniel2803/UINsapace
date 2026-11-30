// Íconos de línea (estilo outline) para tarjetas y encabezados
function Svg({ children, size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const CalendarIcon = (props) => (
  <Svg {...props}>
    <rect x="3" y="4.5" width="18" height="17" rx="3" />
    <path d="M16 2.5v4M8 2.5v4M3 10h18" />
  </Svg>
);

export const ReportIcon = (props) => (
  <Svg {...props}>
    <path d="M14.5 2.5H7a2.5 2.5 0 0 0-2.5 2.5v14A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V7.5z" />
    <path d="M14.5 2.5v3a2 2 0 0 0 2 2h3" />
    <path d="M8.5 16.5l2.5-3 2 2 3-4" />
  </Svg>
);

export const GearIcon = (props) => (
  <Svg {...props}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </Svg>
);

// Decoración del banner de bienvenida: arco azul + marca "UIN" translúcida
export function HeroArt({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 190"
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <path d="M130 190C130 70 215 -10 330 -10H640V190z" fill="#0f2a5a" opacity="0.55" />
      <path d="M200 190C200 95 262 25 345 25H640V190z" fill="#0c1f44" opacity="0.7" />
      <text
        x="620"
        y="146"
        textAnchor="end"
        fontFamily="Inter, Segoe UI, Arial, sans-serif"
        fontSize="132"
        fontWeight="800"
        letterSpacing="-4"
        fill="#1e5bb8"
        opacity="0.35"
      >
        UIN
      </text>
    </svg>
  );
}
