'use client';

import { motion } from 'framer-motion';
import { HeatmapData } from '@/types';
import { cn } from '@/lib/utils';

interface HeatmapProps {
  data: HeatmapData[];
}

export default function Heatmap({ data }: HeatmapProps) {
  // Group data by weeks (7 days each)
  const weeks: HeatmapData[][] = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  const getLevelColor = (level: 0 | 1 | 2 | 3 | 4) => {
    const colors = {
      0: 'bg-light-border/20 dark:bg-dark-border/20',
      1: 'bg-light-primary/30 dark:bg-dark-primary/30',
      2: 'bg-light-primary/50 dark:bg-dark-primary/50',
      3: 'bg-light-primary/70 dark:bg-dark-primary/70',
      4: 'bg-light-accent dark:bg-dark-accent',
    };
    return colors[level];
  };

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold mb-4 text-light-text dark:text-dark-text">
        Study Activity (Last 365 Days)
      </h3>

      <div className="overflow-x-auto custom-scrollbar pb-4">
        <div className="inline-flex gap-1">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {week.map((day, dayIndex) => (
                <motion.div
                  key={`${weekIndex}-${dayIndex}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: (weekIndex * 7 + dayIndex) * 0.001 }}
                  whileHover={{ scale: 1.3 }}
                  className={cn(
                    'heatmap-cell',
                    getLevelColor(day.level)
                  )}
                  title={`${day.date}: ${day.count} topic${day.count !== 1 ? 's' : ''} completed`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-4">
        <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
          Less
        </span>
        {[0, 1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={cn('heatmap-cell', getLevelColor(level as 0 | 1 | 2 | 3 | 4))}
          />
        ))}
        <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
          More
        </span>
      </div>
    </div>
  );
}
