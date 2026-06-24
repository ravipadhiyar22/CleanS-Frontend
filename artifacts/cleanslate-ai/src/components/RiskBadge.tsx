import { cn } from "@/lib/utils";

interface RiskBadgeProps {
  level: 'red' | 'yellow' | 'green';
  className?: string;
  label?: string;
}

export function RiskBadge({ level, className, label }: RiskBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        {
          "bg-destructive/10 text-destructive": level === 'red',
          "bg-yellow-500/10 text-yellow-500": level === 'yellow',
          "bg-emerald-500/10 text-emerald-500": level === 'green',
        },
        className
      )}
    >
      {label || (level === 'red' ? 'High Risk' : level === 'yellow' ? 'Review' : 'Safe')}
    </div>
  );
}