export function Brandmark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M49 8 18 26v39l19 11 16-10-18-10V36l31-18Z"
        fill="currentColor"
      />
      <path
        d="m69 24-27 16v13l19 11-26 15 15 9 31-18V49L62 38l-14 8 16 9v7l-6 3 15-9V39l-11-6Z"
        fill="currentColor"
      />
      <path
        d="M9 64C-2 35 21 6 54 5 30 12 10 34 9 64ZM39 91c27 1 49-17 53-42 6 30-22 48-53 42Z"
        fill="var(--brand-leaf, #82a65a)"
      />
      <path
        d="M66 7c13-6 23 0 26 12-13 4-22 0-26-12Z"
        fill="var(--brand-leaf, #82a65a)"
      />
    </svg>
  );
}
export default function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand">
      <Brandmark className="brand-symbol" />
      {!compact && (
        <span className="brand-type">
          <span className="brand-name">GREENSOLVE</span>
          <span className="brand-tagline">SUSTAINABLE INNOVATION</span>
        </span>
      )}
    </span>
  );
}
