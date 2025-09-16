'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { AnalysisResult } from '@/lib/types';
import {
  UserCircle,
  Activity,
  FileText,
  Image as ImageIcon,
  Network,
  Globe,
  Users,
} from 'lucide-react';
import React from 'react';

type ExplanationDetailsProps = {
  result: AnalysisResult;
};

const SignalDetail = ({ label, value }: { label: string; value: string | number }) => (
  <div className="flex justify-between text-sm">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium">{String(value)}</span>
  </div>
);

export function ExplanationDetails({ result }: ExplanationDetailsProps) {
  const { analysisInput } = result;

  const signalCategories = [
    {
      title: 'Account Metadata',
      icon: UserCircle,
      data: analysisInput.accountMetadata,
      details: [
        { label: 'Account Age (Days)', key: 'accountAgeDays' },
        { label: 'Profile Completeness', key: 'profileCompleteness', suffix: '/100' },
        { label: 'Follower/Following Ratio', key: 'followerFollowingRatio' },
        { label: 'Username Consistency', key: 'usernameConsistency', suffix: '/100' },
      ],
    },
    {
      title: 'Behavior & Activity',
      icon: Activity,
      data: analysisInput.behavioralActivity,
      details: [
        { label: 'Posting Frequency (per day)', key: 'postingFrequency' },
        { label: 'Engagement Quality', key: 'engagementQuality', suffix: '/100' },
        { label: 'Follow/Unfollow Patterns', key: 'followUnfollowPatterns', suffix: '/100' },
        { label: 'Interaction Authenticity', key: 'interactionAuthenticity', suffix: '/100' },
      ],
    },
    {
      title: 'Content Signals',
      icon: FileText,
      data: analysisInput.contentSignals,
      details: [
        { label: 'Duplicate Text', key: 'duplicateTextDetection', suffix: '/100' },
        { label: 'Suspicious Links', key: 'suspiciousLinkIdentification', suffix: '/100' },
        { label: 'Language Anomalies', key: 'languageAnomalyAnalysis', suffix: '/100' },
        { label: 'Spam Patterns', key: 'spamPatternRecognition', suffix: '/100' },
      ],
    },
    {
      title: 'Image Signals',
      icon: ImageIcon,
      data: analysisInput.imageSignals,
      details: [
        { label: 'Stock Photo Detection', key: 'stockPhotoDetection', suffix: '/100' },
        { label: 'Repeated Media', key: 'repeatedMediaIdentification', suffix: '/100' },
        { label: 'Avatar Authenticity', key: 'avatarAuthenticityCheck', suffix: '/100' },
        { label: 'Default Images', key: 'defaultImageRecognition', suffix: '/100' },
      ],
    },
    {
      title: 'Network Signals',
      icon: Network,
      data: analysisInput.networkSignals,
      details: [
        { label: 'Bot Cluster Identification', key: 'botClusterIdentification', suffix: '/100' },
        { label: 'Reciprocal Connection Loops', key: 'reciprocalConnectionLoops', suffix: '/100' },
        { label: 'Fake Follower Graph', key: 'fakeFollowerGraphAnalysis', suffix: '/100' },
      ],
    },
    {
      title: 'External Provenance',
      icon: Globe,
      data: analysisInput.externalProvenance,
      details: [
        { label: 'WHOIS Domain Lookup', key: 'whoisDomainLookup', suffix: '/100' },
        { label: 'Cross-Platform Identity', key: 'crossPlatformIdentityVerification', suffix: '/100' },
      ],
    },
    {
      title: 'Crowdsourced Intelligence',
      icon: Users,
      data: analysisInput.crowdsourcedIntelligence,
      details: [
        { label: 'User Reports', key: 'userSubmittedFakeAccountReports', suffix: '/100' },
        { label: 'Community Verification', key: 'communityDrivenVerification', suffix: '/100' },
      ],
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Detailed Breakdown</CardTitle>
        <CardDescription>Explore the signals that influenced the Trust Score.</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {signalCategories.map((category) => (
            <AccordionItem value={category.title} key={category.title}>
              <AccordionTrigger className="text-base">
                <div className="flex items-center gap-3">
                  <category.icon className="h-5 w-5 text-accent" />
                  <span>{category.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2 pl-8 pt-2">
                  {category.details.map((item) => (
                    <SignalDetail
                      key={item.key}
                      label={item.label}
                      value={`${category.data[item.key as keyof typeof category.data]}${item.suffix || ''}`}
                    />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
