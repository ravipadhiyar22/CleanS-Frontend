interface ReputationGaugeProps {
  score: number;
}

export function ReputationGauge({ score }: ReputationGaugeProps) {
  // This component is replaced by inline score breakdowns in the dashboard
  // Keeping it as a simple display element
  const color = score >= 70 ? "#22C55E" : score >= 40 ? "#F59E0B" : "#EF4444";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <span style={{ fontSize: "64px", fontWeight: 400, color, lineHeight: 1, letterSpacing: "-0.03em" }}>
        {score}
      </span>
      <span style={{ fontSize: "20px", color: "#3F3F46" }}>/100</span>
    </div>
  );
}
