interface RiskDistributionProps {
  highRisk: number;
  review: number;
  safe: number;
}

export function RiskDistribution({ highRisk, review, safe }: RiskDistributionProps) {
  const total = highRisk + review + safe;
  const redPct = (highRisk / total) * 100;
  const amberPct = (review / total) * 100;
  const greenPct = (safe / total) * 100;

  return (
    <div>
      {/* Stacked bar */}
      <div
        style={{
          width: "100%",
          height: "8px",
          borderRadius: "4px",
          overflow: "hidden",
          display: "flex",
          marginBottom: "16px",
        }}
      >
        <div style={{ width: `${redPct}%`, backgroundColor: "#EF4444" }} />
        <div style={{ width: `${amberPct}%`, backgroundColor: "#F59E0B" }} />
        <div style={{ width: `${greenPct}%`, backgroundColor: "#22C55E" }} />
      </div>

      {/* Legend */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {[
          { color: "#EF4444", label: "High risk", count: highRisk },
          { color: "#F59E0B", label: "Review", count: review },
          { color: "#22C55E", label: "Safe", count: safe },
        ].map(({ color, label, count }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: color }} />
              <span style={{ fontSize: "13px", color: "#71717A" }}>{label}</span>
            </div>
            <span style={{ fontSize: "13px", color: "#FAFAFA" }}>{count} posts</span>
          </div>
        ))}
      </div>
    </div>
  );
}
