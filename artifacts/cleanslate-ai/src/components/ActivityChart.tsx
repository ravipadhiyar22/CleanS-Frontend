import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface ActivityData {
  year: string;
  posts: number;
  risk: number;
}

interface ActivityChartProps {
  data: ActivityData[];
}

export function ActivityChart({ data }: ActivityChartProps) {
  return (
    <ResponsiveContainer width="100%" height={120}>
      <AreaChart data={data} margin={{ top: 4, right: 0, left: -28, bottom: 0 }}>
        <defs>
          <linearGradient id="postsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6366F1" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#1C1C1F" vertical={false} />
        <XAxis
          dataKey="year"
          tick={{ fill: "#3F3F46", fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#3F3F46", fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#111113",
            border: "1px solid #27272A",
            borderRadius: "6px",
            color: "#FAFAFA",
            fontSize: "12px",
          }}
          itemStyle={{ color: "#71717A" }}
          cursor={{ stroke: "#27272A", strokeWidth: 1 }}
        />
        <Area
          type="monotone"
          dataKey="posts"
          stroke="#6366F1"
          strokeWidth={1.5}
          fill="url(#postsGrad)"
          name="Posts"
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
