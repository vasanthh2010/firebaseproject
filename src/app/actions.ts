'use server';

import {
  generateTrustScore,
  type GenerateTrustScoreInput,
} from '@/ai/flows/generate-trust-score';
import { assessInteractionAuthenticity } from '@/ai/flows/assess-interaction-authenticity';
import type { AnalysisResult } from '@/lib/types';
// @ts-ignore
import { XorShift } from 'xorshift';

// Helper to generate a predictable score between a min and max
const predictableScore = (rng: XorShift, min = 0, max = 100) =>
  Math.floor(rng.random() * (max - min + 1)) + min;

export async function performAnalysis(
  handle: string
): Promise<{ data: AnalysisResult | null; error: string | null }> {
  try {
    const seed = handle.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const rng = new XorShift([seed, seed * 2, seed * 3, seed * 4]);
    
    // 1. Simulate fetching data and initial analysis for each signal category

    // Simulate interaction authenticity check
    const mockInteractionData = JSON.stringify([
      { user: 'user123', comment: 'Great post!', timestamp: new Date().toISOString() },
      { user: 'bot456', comment: 'Wow nice!', timestamp: new Date().toISOString() },
      { user: 'user789', comment: 'I love this', timestamp: new Date().toISOString() },
    ]);

    const authenticityResult = await assessInteractionAuthenticity({
      accountHandle: handle,
      interactionData: mockInteractionData,
    });

    // Construct the input for the main trust score generation flow
    const analysisInput: GenerateTrustScoreInput = {
      accountMetadata: {
        accountAgeDays: predictableScore(rng, 1, 3650),
        profileCompleteness: predictableScore(rng, 20, 100),
        followerFollowingRatio: parseFloat(rng.random() * 50).toFixed(2),
        usernameConsistency: predictableScore(rng, 30, 100),
      },
      behavioralActivity: {
        postingFrequency: parseFloat(rng.random() * 10).toFixed(2),
        engagementQuality: predictableScore(rng, 10, 100),
        followUnfollowPatterns: predictableScore(rng, 10, 100),
        interactionAuthenticity: authenticityResult.authenticityScore,
      },
      contentSignals: {
        duplicateTextDetection: predictableScore(rng, 0, 80),
        suspiciousLinkIdentification: predictableScore(rng, 0, 90),
        languageAnomalyAnalysis: predictableScore(rng, 0, 70),
        spamPatternRecognition: predictableScore(rng, 0, 95),
      },
      imageSignals: {
        stockPhotoDetection: predictableScore(rng, 0, 100),
        repeatedMediaIdentification: predictableScore(rng, 0, 100),
        avatarAuthenticityCheck: predictableScore(rng, 10, 100),
        defaultImageRecognition: predictableScore(rng, 0, 100),
      },
      networkSignals: {
        botClusterIdentification: predictableScore(rng, 0, 90),
        reciprocalConnectionLoops: predictableScore(rng, 0, 80),
        fakeFollowerGraphAnalysis: predictableScore(rng, 0, 95),
      },
      externalProvenance: {
        whoisDomainLookup: predictableScore(rng, 0, 100),
        crossPlatformIdentityVerification: predictableScore(rng, 0, 100),
      },
      crowdsourcedIntelligence: {
        userSubmittedFakeAccountReports: predictableScore(rng, 0, 100),
        communityDrivenVerification: predictableScore(rng, 0, 100),
      },
    };

    // 2. Call the main GenAI flow to get the final score, label, and explanation
    const trustScoreResult = await generateTrustScore(analysisInput);

    // 3. Combine all data into a single result object
    const finalResult: AnalysisResult = {
      handle,
      ...trustScoreResult,
      analysisInput,
    };

    return { data: finalResult, error: null };
  } catch (err) {
    console.error('Error during analysis:', err);
    return {
      data: null,
      error:
        'An unexpected error occurred during the AI analysis. Please try again.',
    };
  }
}
