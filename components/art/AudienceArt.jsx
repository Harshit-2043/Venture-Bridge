export default function AudienceArt({ type }) {
  const common = {
    viewBox: "0 0 64 64",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    role: "img",
    "aria-hidden": "true",
  };
  const stroke = { stroke: "#0B38E9", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" };

  if (type === "businesses") {
    return (
      <svg {...common}>
        <rect x="14" y="18" width="24" height="34" rx="2" {...stroke} fill="none" />
        <rect x="38" y="28" width="14" height="24" rx="2" {...stroke} fill="none" />
        <path d="M20 26h4M20 34h4M20 42h4M28 26h4M28 34h4M28 42h4" {...stroke} />
        <path d="M43 34h4M43 42h4" {...stroke} />
        <path d="M16 52h38" {...stroke} />
      </svg>
    );
  }

  if (type === "investors") {
    return (
      <svg {...common}>
        <path d="M14 44 L26 32 L34 40 L50 20" {...stroke} fill="none" />
        <path d="M40 20h10v10" {...stroke} />
        <circle cx="14" cy="44" r="3" fill="#0B38E9" />
        <circle cx="26" cy="32" r="3" fill="#0B38E9" />
        <circle cx="34" cy="40" r="3" fill="#0B38E9" />
        <circle cx="50" cy="20" r="3" fill="#0B38E9" />
        <path d="M12 52h40" {...stroke} opacity="0.4" />
      </svg>
    );
  }

  // founders
  return (
    <svg {...common}>
      <circle cx="32" cy="32" r="12" {...stroke} fill="none" />
      <path d="M32 20v4M32 40v4M20 32h4M40 32h4M23.5 23.5l2.8 2.8M37.7 37.7l2.8 2.8M23.5 40.5l2.8-2.8M37.7 26.3l2.8-2.8" {...stroke} />
      <circle cx="32" cy="32" r="4" fill="#0B38E9" />
    </svg>
  );
}
