import type { RiskLevel } from "@/data/dummyPosts";

interface RiskBadgeProps {
  level: RiskLevel;
  score?: number;
  size?: "sm" | "md";
}

const CONFIG: Record<RiskLevel, { label: string; color: string; bg: string; border: string }> = {
  red:    { label: "High Risk", color: "#EF4444", bg: "rgba(239,68,68,0.1)",   border: "rgba(239,68,68,0.2)" },
  yellow: { label: "Review",    color: "#F59E0B", bg: "rgba(245,158,11,0.1)",  border: "rgba(245,158,11,0.2)" },
  green:  { label: "Safe",      color: "#22C55E", bg: "rgba(34,197,94,0.1)",   border: "rgba(34,197,94,0.2)" },
};

export function RiskBadge({ level, score, size = "sm" }: RiskBadgeProps) {
  const c = CONFIG[level];
  const isSmall = size === "sm";

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: isSmall ? "5px" : "6px",
        backgroundColor: c.bg,
        border: `1px solid ${c.border}`,
        borderRadius: "4px",
        padding: isSmall ? "2px 7px" : "4px 10px",
        fontSize: isSmall ? "11px" : "12px",
        color: c.color,
        fontWeight: 500,
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: isSmall ? "5px" : "6px",
          height: isSmall ? "5px" : "6px",
          borderRadius: "50%",
          backgroundColor: c.color,
          flexShrink: 0,
        }}
      />
      {score !== undefined && <span>{score}</span>}
      <span>{c.label}</span>
    </span>
  );
}
