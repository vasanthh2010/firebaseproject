'use server';

/**
 * @fileOverview A Genkit flow for generating a trust score for a social media account.
 *
 * - generateTrustScore - A function that generates a trust score for a social media account.
 * - GenerateTrustScoreInput - The input type for the generateTrustScore function.
 * - GenerateTrustScoreOutput - The return type for the generateTrustScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTrustScoreInputSchema = z.object({
  accountMetadata: z.object({
    accountAgeDays: z.number().describe('The age of the account in days.'),
    profileCompleteness: z.number().describe('A score (0-100) representing how complete the profile is.'),
    followerFollowingRatio: z.number().describe('The ratio of followers to following.'),
    usernameConsistency: z.number().describe('A score (0-100) representing how consistent the username is across platforms.'),
  }).describe('Account metadata.'),
  behavioralActivity: z.object({
    postingFrequency: z.number().describe('The frequency of posts (e.g., posts per day).'),
    engagementQuality: z.number().describe('A score (0-100) representing the quality of engagement (likes, comments, shares).'),
    followUnfollowPatterns: z.number().describe('A score (0-100) representing the normalcy of follow/unfollow patterns.'),
    interactionAuthenticity: z.number().describe('A score (0-100) representing the authenticity of interactions.'),
  }).describe('Behavioral activity.'),
  contentSignals: z.object({
    duplicateTextDetection: z.number().describe('A score (0-100) representing the amount of duplicate text found.'),
    suspiciousLinkIdentification: z.number().describe('A score (0-100) representing the identification of suspicious links.'),
    languageAnomalyAnalysis: z.number().describe('A score (0-100) representing the analysis of language anomalies.'),
    spamPatternRecognition: z.number().describe('A score (0-100) representing the recognition of spam patterns.'),
  }).describe('Content signals.'),
  imageSignals: z.object({
    stockPhotoDetection: z.number().describe('A score (0-100) representing the detection of stock photos.'),
    repeatedMediaIdentification: z.number().describe('A score (0-100) representing the identification of repeated media.'),
    avatarAuthenticityCheck: z.number().describe('A score (0-100) representing the check of avatar authenticity.'),
    defaultImageRecognition: z.number().describe('A score (0-100) representing the recognition of default images.'),
  }).describe('Image signals.'),
  networkSignals: z.object({
    botClusterIdentification: z.number().describe('A score (0-100) representing the identification of bot clusters.'),
    reciprocalConnectionLoops: z.number().describe('A score (0-100) representing the identification of reciprocal connection loops.'),
    fakeFollowerGraphAnalysis: z.number().describe('A score (0-100) representing the analysis of fake follower graphs.'),
  }).describe('Network signals.'),
  externalProvenance: z.object({
    whoisDomainLookup: z.number().describe('A score (0-100) representing the WHOIS domain lookup results.'),
    crossPlatformIdentityVerification: z.number().describe('A score (0-100) representing the cross-platform identity verification results.'),
  }).describe('External provenance.'),
  crowdsourcedIntelligence: z.object({
    userSubmittedFakeAccountReports: z.number().describe('A score (0-100) representing user-submitted fake account reports.'),
    communityDrivenVerification: z.number().describe('A score (0-100) representing community-driven verification results.'),
  }).describe('Crowdsourced intelligence.'),
});
export type GenerateTrustScoreInput = z.infer<typeof GenerateTrustScoreInputSchema>;

const GenerateTrustScoreOutputSchema = z.object({
  trustScore: z.number().describe('The generated trust score (0-100).'),
  riskLabel: z.string().describe('The risk label (High Risk, Suspicious, Probably Real, Trusted).'),
  explanation: z.string().describe('The detailed reasons for the trust assessment.'),
});
export type GenerateTrustScoreOutput = z.infer<typeof GenerateTrustScoreOutputSchema>;

export async function generateTrustScore(input: GenerateTrustScoreInput): Promise<GenerateTrustScoreOutput> {
  return generateTrustScoreFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTrustScorePrompt',
  input: {schema: GenerateTrustScoreInputSchema},
  output: {schema: GenerateTrustScoreOutputSchema},
  prompt: `You are an AI expert in social media account analysis. You will analyze the provided data about a social media account and generate a trust score (0-100), assign a risk label (High Risk, Suspicious, Probably Real, Trusted), and provide a detailed explanation for your assessment.

Here is the data for the social media account:

Account Metadata:
- Account Age: {{accountMetadata.accountAgeDays}} days
- Profile Completeness: {{accountMetadata.profileCompleteness}}/100
- Follower/Following Ratio: {{accountMetadata.followerFollowingRatio}}
- Username Consistency: {{accountMetadata.usernameConsistency}}/100

Behavioral Activity:
- Posting Frequency: {{behavioralActivity.postingFrequency}} posts per day
- Engagement Quality: {{behavioralActivity.engagementQuality}}/100
- Follow/Unfollow Patterns: {{behavioralActivity.followUnfollowPatterns}}/100
- Interaction Authenticity: {{behavioralActivity.interactionAuthenticity}}/100

Content Signals:
- Duplicate Text Detection: {{contentSignals.duplicateTextDetection}}/100
- Suspicious Link Identification: {{contentSignals.suspiciousLinkIdentification}}/100
- Language Anomaly Analysis: {{contentSignals.languageAnomalyAnalysis}}/100
- Spam Pattern Recognition: {{contentSignals.spamPatternRecognition}}/100

Image Signals:
- Stock Photo Detection: {{imageSignals.stockPhotoDetection}}/100
- Repeated Media Identification: {{imageSignals.repeatedMediaIdentification}}/100
- Avatar Authenticity Check: {{imageSignals.avatarAuthenticityCheck}}/100
- Default Image Recognition: {{imageSignals.defaultImageRecognition}}/100

Network Signals:
- Bot Cluster Identification: {{networkSignals.botClusterIdentification}}/100
- Reciprocal Connection Loops: {{networkSignals.reciprocalConnectionLoops}}/100
- Fake Follower Graph Analysis: {{networkSignals.fakeFollowerGraphAnalysis}}/100

External Provenance:
- WHOIS Domain Lookup: {{externalProvenance.whoisDomainLookup}}/100
- Cross-Platform Identity Verification: {{externalProvenance.crossPlatformIdentityVerification}}/100

Crowdsourced Intelligence:
- User-Submitted Fake Account Reports: {{crowdsourcedIntelligence.userSubmittedFakeAccountReports}}/100
- Community-Driven Verification: {{crowdsourcedIntelligence.communityDrivenVerification}}/100

Based on this data, generate a trust score (0-100), assign a risk label (High Risk, Suspicious, Probably Real, Trusted), and provide a detailed explanation for your assessment. The trust score is a number from 0 to 100 and higher score indicate greater trustworthiness. Risk labels are assigned as follows:
* High Risk: 0-25
* Suspicious: 26-50
* Probably Real: 51-75
* Trusted: 76-100.

Ensure that the explanation is clear, concise, and easy to understand.
`,
});

const generateTrustScoreFlow = ai.defineFlow(
  {
    name: 'generateTrustScoreFlow',
    inputSchema: GenerateTrustScoreInputSchema,
    outputSchema: GenerateTrustScoreOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
