import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

interface RiskDistributionProps {
  highRisk: number;
  review: number;
  safe: number;
}

export function RiskDistribution({ highRisk, review, safe }: RiskDistributionProps) {
  const data = [
    { name: "High Risk", value: highRisk },
    { name: "Review", value: review },
    { name: "Safe", value: safe },
  ];

  const COLORS = ["#EF4444", "#F59E0B", "#10B981"];

  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={80}
          paddingAngle={3}
          dataKey="value"
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(240 27% 14%)",
            border: "1px solid hsl(240 25% 23%)",
            borderRadius: "8px",
            color: "hsl(210 40% 96%)",
          }}
          formatter={(value: number, name: string) => [value + " posts", name]}
        />
        <Legend
          formatter={(value) => (
            <span style={{ color: "hsl(215 20% 65%)", fontSize: "12px" }}>{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
