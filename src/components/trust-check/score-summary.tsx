'use client';

import { cn } from '@/lib/utils';
import type { AnalysisResult } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RadialProgress } from './radial-progress';

type ScoreSummaryProps = {
  result: AnalysisResult;
};

const getRiskLabelClass = (riskLabel: string) => {
  switch (riskLabel) {
    case 'High Risk':
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    case 'Suspicious':
      return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
    case 'Probably Real':
      return 'bg-sky-500/20 text-sky-400 border-sky-500/30';
    case 'Trusted':
      return 'bg-green-500/20 text-green-400 border-green-500/30';
    default:
      return 'bg-secondary text-secondary-foreground';
  }
};

export function ScoreSummary({ result }: ScoreSummaryProps) {
  const { trustScore, riskLabel, handle, explanation } = result;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Analysis Complete</CardTitle>
        <CardDescription>
          Here is the trust assessment for{' '}
          <span className="font-semibold text-accent">{handle}</span>.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
          <div className="flex flex-col items-center justify-center gap-2">
            <RadialProgress progress={trustScore} />
            <Badge variant="outline" className={cn('mt-4 px-4 py-1 text-lg font-bold', getRiskLabelClass(riskLabel))}>
              {riskLabel}
            </Badge>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">AI-Generated Summary</h3>
            <p className="text-muted-foreground">{explanation}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
