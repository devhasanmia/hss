import React from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../utils/cn';

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  trend: string;
  color: string;
  bg: string;
  index: number;
}

export const StatCard = ({ label, value, icon: Icon, trend, color, bg, index }: StatCardProps) => {
  const isPositive = trend.startsWith('↑') || trend.startsWith('+');
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "p-5 rounded-xl border flex justify-between items-center transition-all hover:shadow-sm",
        bg,
        "border-black/5 dark:border-white/5"
      )}
    >
      <div>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">{label}</p>
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{value}</h3>
        <div className={cn(
          "flex items-center gap-1 mt-1 text-[10px] font-medium",
          isPositive ? "text-emerald-600" : "text-rose-600"
        )}>
          <span>{trend}</span>
          <span className="text-slate-400">গতকাল থেকে</span>
        </div>
      </div>
      <div className={cn("p-2 rounded-lg bg-white/50 dark:bg-black/20")}>
        <Icon className={cn("w-5 h-5", color)} />
      </div>
    </motion.div>
  );
};
