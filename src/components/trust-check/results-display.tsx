'use client';

import type { AnalysisResult } from '@/lib/types';
import { ScoreSummary } from './score-summary';
import { ExplanationDetails } from './explanation-details';
import { ReportActions } from './report-actions';
import { Separator } from '@/components/ui/separator';

type ResultsDisplayProps = {
  result: AnalysisResult;
};

export function ResultsDisplay({ result }: ResultsDisplayProps) {
  return (
    <div className="space-y-8">
      <ScoreSummary result={result} />
      <Separator />
      <ExplanationDetails result={result} />
      <Separator />
      <ReportActions result={result} />
    </div>
  );
}
