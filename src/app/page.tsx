'use client';

import { useState, useTransition } from 'react';
import { LoaderCircle } from 'lucide-react';

import { TrustCheckLogo } from '@/components/trust-check/logo';
import { AnalysisForm } from '@/components/trust-check/analysis-form';
import { ResultsDisplay } from '@/components/trust-check/results-display';
import { performAnalysis } from '@/app/actions';
import type { AnalysisResult } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleAnalysis = (handle: string) => {
    startTransition(async () => {
      setError(null);
      setAnalysisResult(null);
      const result = await performAnalysis(handle);
      if (result.error) {
        setError(result.error);
      } else {
        setAnalysisResult(result.data);
      }
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-background">
      <header className="sticky top-0 z-10 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
          <div className="flex items-center gap-2">
            <TrustCheckLogo className="h-6 w-6" />
            <h1 className="text-xl font-bold">TrustCheck</h1>
          </div>
        </div>
      </header>
      <main className="flex w-full flex-1 flex-col items-center p-4 md:p-8">
        <div className="w-full max-w-4xl space-y-8">
          <section className="text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Verify Digital Identities</h2>
            <p className="mt-2 text-muted-foreground">
              Our AI-powered system analyzes social media profiles to expose fake accounts and protect you from misinformation.
            </p>
          </section>

          <AnalysisForm onAnalyze={handleAnalysis} isPending={isPending} />

          <div className="min-h-[400px]">
            {isPending && (
              <div className="flex flex-col items-center justify-center gap-4 pt-16 text-muted-foreground">
                <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                <p className="text-lg">Analyzing account, please wait...</p>
                <p className="text-sm">This may take a moment as our AI performs a deep analysis.</p>
              </div>
            )}

            {error && (
              <Alert variant="destructive" className="mt-8">
                <AlertTitle>Analysis Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {analysisResult && (
              <div className="animate-in fade-in-50 duration-500">
                <ResultsDisplay result={analysisResult} />
              </div>
            )}
          </div>
        </div>
      </main>
      <footer className="w-full border-t py-6">
        <div className="container text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TrustCheck. All rights reserved.</p>
          <p className="mt-1">Built to increase digital trust and transparency.</p>
        </div>
      </footer>
    </div>
  );
}
