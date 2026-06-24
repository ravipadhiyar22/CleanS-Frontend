import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface StatsCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  valueColor?: "indigo" | "red" | "amber" | "default";
  suffix?: string;
}

export function StatsCard({ title, value, subtitle, valueColor = "default", suffix }: StatsCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const isNumber = typeof value === 'number';
  
  useEffect(() => {
    if (!isNumber) return;
    
    let startTimestamp: number;
    const duration = 1500;
    
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(Math.floor(easeOutQuart * value));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [value, isNumber]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl p-6 flex flex-col"
    >
      <h3 className="text-sm font-medium text-muted-foreground mb-2">{title}</h3>
      <div className="flex items-baseline gap-1">
        <span 
          className={`text-3xl font-bold ${
            valueColor === 'indigo' ? 'text-primary' :
            valueColor === 'red' ? 'text-destructive' :
            valueColor === 'amber' ? 'text-yellow-500' :
            'text-foreground'
          }`}
        >
          {isNumber ? displayValue : value}
        </span>
        {suffix && <span className="text-sm text-muted-foreground font-medium">{suffix}</span>}
      </div>
      {subtitle && <p className="text-xs text-muted-foreground mt-2">{subtitle}</p>}
    </motion.div>
  );
}