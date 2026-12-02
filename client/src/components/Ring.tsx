export default function Ring({
  value,
  label,
  color = "var(--accent)",
  size = 96,
}: {
  value: number; // 0..1
  label: string;
  color?: string;
  size?: number;
}) {
  const r = (size - 12) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--line)" strokeWidth="10" fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${c * v} ${c * (1 - v)}`}
          style={{ transition: "stroke-dasharray 0.5s" }}
        />
      </svg>
      <div className="label">{label}</div>
    </div>
  );
}
