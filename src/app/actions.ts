'use server';

import { generateTrustScore, type GenerateTrustScoreInput } from '@/ai/flows/generate-trust-score';
import { assessInteractionAuthenticity } from '@/ai/flows/assess-interaction-authenticity';
import type { AnalysisResult } from '@/lib/types';

// Helper to generate a random score between a min and max
const randomScore = (min = 0, max = 100) => Math.floor(Math.random() * (max - min + 1)) + min;

export async function performAnalysis(
  handle: string
): Promise<{ data: AnalysisResult | null; error: string | null }> {
  try {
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
        accountAgeDays: randomScore(1, 3650),
        profileCompleteness: randomScore(20, 100),
        followerFollowingRatio: parseFloat((Math.random() * 50).toFixed(2)),
        usernameConsistency: randomScore(30, 100),
      },
      behavioralActivity: {
        postingFrequency: parseFloat((Math.random() * 10).toFixed(2)),
        engagementQuality: randomScore(10, 100),
        followUnfollowPatterns: randomScore(10, 100),
        interactionAuthenticity: authenticityResult.authenticityScore,
      },
      contentSignals: {
        duplicateTextDetection: randomScore(0, 80),
        suspiciousLinkIdentification: randomScore(0, 90),
        languageAnomalyAnalysis: randomScore(0, 70),
        spamPatternRecognition: randomScore(0, 95),
      },
      imageSignals: {
        stockPhotoDetection: randomScore(0, 100),
        repeatedMediaIdentification: randomScore(0, 100),
        avatarAuthenticityCheck: randomScore(10, 100),
        defaultImageRecognition: randomScore(0, 100),
      },
      networkSignals: {
        botClusterIdentification: randomScore(0, 90),
        reciprocalConnectionLoops: randomScore(0, 80),
        fakeFollowerGraphAnalysis: randomScore(0, 95),
      },
      externalProvenance: {
        whoisDomainLookup: randomScore(0, 100),
        crossPlatformIdentityVerification: randomScore(0, 100),
      },
      crowdsourcedIntelligence: {
        userSubmittedFakeAccountReports: randomScore(0, 100),
        communityDrivenVerification: randomScore(0, 100),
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
    return { data: null, error: 'An unexpected error occurred during the AI analysis. Please try again.' };
  }
}
