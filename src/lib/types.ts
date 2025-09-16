import type { GenerateTrustScoreInput, GenerateTrustScoreOutput } from '@/ai/flows/generate-trust-score';

export type AnalysisResult = GenerateTrustScoreOutput & {
    handle: string;
    analysisInput: GenerateTrustScoreInput;
};
