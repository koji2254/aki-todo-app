const ICONS: Record<string, React.ReactNode> = {
  circle: (<><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></>),
  list: (<><path d="m3 17 2 2 4-4" /><path d="m3 7 2 2 4-4" /><path d="M13 6h8M13 12h8M13 18h8" /></>),
  clipboard: (<><rect width="8" height="4" x="8" y="2" rx="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="m9 14 2 2 4-4" /></>),
  calendar: (<><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>),
  star: <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />,
  pencil: <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />,
  bell: (<><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></>),
  check: <path d="M5 12l5 5L20 7" />,
};

const PLACEMENT = [
  { i: "circle", top: "6%", left: "5%", size: 64, rot: -12 },
  { i: "list", top: "10%", left: "78%", size: 80, rot: 8 },
  { i: "star", top: "32%", left: "90%", size: 44, rot: 15 },
  { i: "clipboard", top: "42%", left: "3%", size: 72, rot: -8 },
  { i: "calendar", top: "66%", left: "82%", size: 72, rot: 10 },
  { i: "bell", top: "80%", left: "10%", size: 56, rot: -15 },
  { i: "pencil", top: "88%", left: "55%", size: 56, rot: 20 },
  { i: "check", top: "22%", left: "45%", size: 40, rot: 0 },
  { i: "circle", top: "58%", left: "48%", size: 48, rot: 12 },
];

export default function BgDecor() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden text-emerald-900/[0.09]">
      {PLACEMENT.map((p, n) => (
        <svg
          key={n}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          width={p.size}
          height={p.size}
          className={`absolute ${n % 2 ? "hidden sm:block" : ""}`}
          style={{ top: p.top, left: p.left, transform: `rotate(${p.rot}deg)` }}
        >
          {ICONS[p.i]}
        </svg>
      ))}
    </div>
  );
}