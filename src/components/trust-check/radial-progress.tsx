'use client';

import { cn } from '@/lib/utils';

type RadialProgressProps = {
  progress: number;
  className?: string;
};

export function RadialProgress({ progress, className }: RadialProgressProps) {
  const radius = 85;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  const getColor = (p: number) => {
    if (p < 26) return 'hsl(var(--destructive))';
    if (p < 51) return 'hsl(var(--chart-5))';
    if (p < 76) return 'hsl(var(--chart-1))';
    return 'hsl(var(--chart-2))';
  };

  const color = getColor(progress);

  return (
    <div className={cn('relative h-48 w-48', className)}>
      <svg className="h-full w-full" viewBox="0 0 200 200">
        <circle
          className="stroke-current text-border"
          strokeWidth="15"
          fill="transparent"
          r={radius}
          cx="100"
          cy="100"
        />
        <circle
          className="stroke-current"
          strokeWidth="15"
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx="100"
          cy="100"
          style={{
            stroke: color,
            strokeDasharray: circumference,
            strokeDashoffset: offset,
            transform: 'rotate(-90deg)',
            transformOrigin: '50% 50%',
            transition: 'stroke-dashoffset 0.5s ease-out',
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold" style={{ color }}>
          {Math.round(progress)}
        </span>
        <span className="text-sm text-muted-foreground">Trust Score</span>
      </div>
    </div>
  );
}
