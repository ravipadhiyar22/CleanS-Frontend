import { motion } from "framer-motion";

interface ScoreBarProps {
  label: string;
  value: number;
  color?: string;
}

export function ScoreBar({ label, value, color = "#6366F1" }: ScoreBarProps) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: "6px",
        }}
      >
        <span style={{ fontSize: "13px", color: "#71717A" }}>{label}</span>
        <span style={{ fontSize: "13px", color: "#FAFAFA" }}>{value}</span>
      </div>
      <div style={{ width: "100%", height: "2px", backgroundColor: "#1C1C1F" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ height: "100%", backgroundColor: color }}
        />
      </div>
    </div>
  );
}
