import { RadialBarChart, RadialBar, ResponsiveContainer } from "recharts";

interface ReputationGaugeProps {
  score: number;
}

export function ReputationGauge({ score }: ReputationGaugeProps) {
  const data = [
    { name: "empty", value: 100, fill: "hsl(240 25% 23%)" },
    { name: "score", value: score, fill: "hsl(239 84% 67%)" },
  ];

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="65%"
            outerRadius="90%"
            startAngle={220}
            endAngle={-40}
            data={data}
          >
            <RadialBar dataKey="value" cornerRadius={8} background={false} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-primary">{score}</span>
          <span className="text-sm text-muted-foreground">/100</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mt-1">Reputation Score</p>
    </div>
  );
}
