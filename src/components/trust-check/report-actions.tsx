'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Download, Share2, Twitter, FileJson } from 'lucide-react';
import type { AnalysisResult } from '@/lib/types';
import { ScrollArea } from '../ui/scroll-area';

type ReportActionsProps = {
  result: AnalysisResult;
};

export function ReportActions({ result }: ReportActionsProps) {
  const [isCopied, setIsCopied] = useState(false);

  const downloadReport = () => {
    const jsonString = JSON.stringify(result, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trustcheck-report-${result.handle}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  const shareText = `I analyzed "${result.handle}" on TrustCheck and it received a Trust Score of ${result.trustScore} (${result.riskLabel}). #TrustCheck`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  const jsonString = JSON.stringify(result, null, 2);
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(jsonString).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Actions & Evidence</CardTitle>
        <CardDescription>Download the full analysis report or share the results.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 sm:flex-row">
        <Button onClick={downloadReport}>
          <Download />
          <span>Download Report (JSON)</span>
        </Button>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">
              <FileJson />
              <span>View Evidence</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Raw Analysis Data</DialogTitle>
              <DialogDescription>
                This is the full JSON data used for the assessment.
              </DialogDescription>
            </DialogHeader>
            <ScrollArea className="h-[50vh] w-full rounded-md border p-4">
              <pre className="text-sm"><code>{jsonString}</code></pre>
            </ScrollArea>
             <Button onClick={copyToClipboard} variant="secondary">
                {isCopied ? "Copied!" : "Copy to Clipboard"}
            </Button>
          </DialogContent>
        </Dialog>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Share2 />
              <span>Share Results</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-56">
            <div className="space-y-2">
              <h4 className="font-medium leading-none">Share on</h4>
              <p className="text-sm text-muted-foreground">Spread awareness about digital trust.</p>
              <Button asChild variant="outline" className="w-full justify-start">
                <a href={twitterUrl} target="_blank" rel="noopener noreferrer">
                  <Twitter className="mr-2 h-4 w-4 text-[#1DA1F2]" /> Twitter
                </a>
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </CardContent>
    </Card>
  );
}
