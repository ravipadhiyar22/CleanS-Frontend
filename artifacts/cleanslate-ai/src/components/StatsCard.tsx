import { useEffect, useState } from "react";

interface StatsCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  valueColor?: "indigo" | "red" | "amber" | "green" | "default";
  suffix?: string;
  large?: boolean;
}

function getColor(color: StatsCardProps["valueColor"], score?: number) {
  if (color === "red") return "#EF4444";
  if (color === "amber") return "#F59E0B";
  if (color === "green") return "#22C55E";
  if (color === "indigo") {
    // Score-based coloring for reputation
    if (score !== undefined) {
      if (score >= 70) return "#22C55E";
      if (score >= 40) return "#F59E0B";
      return "#EF4444";
    }
    return "#6366F1";
  }
  return "#FAFAFA";
}

export function StatsCard({ title, value, subtitle, valueColor = "default", suffix, large }: StatsCardProps) {
  const isNumber = typeof value === "number";
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isNumber) return;
    const target = value as number;
    const duration = 800;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(p * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value, isNumber]);

  const numericValue = isNumber ? display : value;
  const color = getColor(valueColor, isNumber && valueColor === "indigo" ? (value as number) : undefined);

  return (
    <div
      style={{
        backgroundColor: "#111113",
        border: "1px solid #27272A",
        borderRadius: "8px",
        padding: large ? "20px 24px" : "16px 20px",
      }}
      data-testid={`stats-card-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <p style={{ fontSize: "12px", color: "#71717A", marginBottom: "8px", fontWeight: 500 }}>{title}</p>
      <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
        <span
          style={{
            fontSize: large ? "48px" : "24px",
            fontWeight: 400,
            color,
            lineHeight: 1,
            letterSpacing: "-0.02em",
          }}
        >
          {numericValue}
        </span>
        {suffix && (
          <span
            style={{
              fontSize: large ? "20px" : "14px",
              color: "#3F3F46",
            }}
          >
            {suffix}
          </span>
        )}
      </div>
      {subtitle && (
        <p style={{ fontSize: large ? "12px" : "11px", color: "#71717A", marginTop: "4px" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
