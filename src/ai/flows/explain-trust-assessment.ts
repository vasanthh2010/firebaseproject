// src/ai/flows/explain-trust-assessment.ts
'use server';

/**
 * @fileOverview Explains the trust assessment of a social media account.
 *
 * - explainTrustAssessment - A function that explains the trust assessment.
 * - ExplainTrustAssessmentInput - The input type for the explainTrustAssessment function.
 * - ExplainTrustAssessmentOutput - The return type for the explainTrustAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainTrustAssessmentInputSchema = z.object({
  trustScore: z.number().describe('The trust score of the social media account (0-100).'),
  riskLabel: z.string().describe('The risk label assigned to the account (High Risk, Suspicious, Probably Real, Trusted).'),
  accountMetadata: z.record(z.any()).describe('Account metadata including age, profile completeness, follower/following ratio, and username consistency.'),
  behavioralSignals: z.record(z.any()).describe('Behavioral signals including posting frequency, engagement quality, follow/unfollow patterns, and interaction authenticity.'),
  contentSignals: z.record(z.any()).describe('Content signals including duplicate text detection, suspicious link identification, language anomaly analysis, and spam pattern recognition.'),
  imageSignals: z.record(z.any()).describe('Image signals including stock photo detection, repeated media identification, avatar authenticity check, and default image recognition.'),
  networkSignals: z.record(z.any()).describe('Network signals including bot cluster identification, reciprocal connection loops, and fake follower graph analysis.'),
  externalProvenance: z.record(z.any()).describe('External provenance data including WHOIS domain lookup and cross-platform identity verification.'),
  crowdsourcedIntelligence: z.record(z.any()).describe('Crowdsourced intelligence from user-submitted fake account reports and community-driven verification.'),
});

export type ExplainTrustAssessmentInput = z.infer<typeof ExplainTrustAssessmentInputSchema>;

const ExplainTrustAssessmentOutputSchema = z.object({
  explanation: z.string().describe('A detailed, human-readable explanation of the trust assessment.'),
});

export type ExplainTrustAssessmentOutput = z.infer<typeof ExplainTrustAssessmentOutputSchema>;

export async function explainTrustAssessment(input: ExplainTrustAssessmentInput): Promise<ExplainTrustAssessmentOutput> {
  return explainTrustAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainTrustAssessmentPrompt',
  input: {schema: ExplainTrustAssessmentInputSchema},
  output: {schema: ExplainTrustAssessmentOutputSchema},
  prompt: `You are an expert in social media account analysis and trust assessment. Given the following information about a social media account, provide a detailed, human-readable explanation for the trust assessment.

Trust Score: {{{trustScore}}}
Risk Label: {{{riskLabel}}}

Account Metadata: {{{accountMetadata}}}
Behavioral Signals: {{{behavioralSignals}}}
Content Signals: {{{contentSignals}}}
Image Signals: {{{imageSignals}}}
Network Signals: {{{networkSignals}}}
External Provenance: {{{externalProvenance}}}
Crowdsourced Intelligence: {{{crowdsourcedIntelligence}}}

Explain the reasoning behind the trust score and risk label, highlighting the key factors that contributed to the assessment. Be clear, concise, and avoid technical jargon. Focus on providing insights that are easy for a non-expert to understand.
`,
});

const explainTrustAssessmentFlow = ai.defineFlow(
  {
    name: 'explainTrustAssessmentFlow',
    inputSchema: ExplainTrustAssessmentInputSchema,
    outputSchema: ExplainTrustAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
