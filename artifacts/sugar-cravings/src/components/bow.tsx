export function Bow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <path d="M92 66 52 142l24-9 14 15 14-74z" fill="#d9650d" />
      <path d="m108 66 40 76-24-9-14 15-14-74z" fill="#d9650d" />
      <path d="M96 58C72 2 8-6 6 40c-2 44 62 44 90 26z" fill="#f58423" />
      <path d="M104 58c24-56 88-64 90-18 2 44-62 44-90 26z" fill="#f58423" />
      <path d="M92 58C70 28 34 20 28 40c-4 20 38 24 64 20z" fill="#c9550a" />
      <path d="M108 58c22-30 58-38 64-18 4 20-38 24-64 20z" fill="#c9550a" />
      <path d="M22 26C36 8 62 14 78 34M178 26c-14-18-40-12-56 8" fill="none" stroke="#ffb273" strokeWidth="4" strokeLinecap="round" />
      <rect x="83" y="42" width="34" height="36" rx="13" fill="#ff9a43" />
      <path d="M93 48v24M103 47v26" stroke="#d9650d" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
