import { config } from 'dotenv';
config();

import '@/ai/flows/explain-trust-assessment.ts';
import '@/ai/flows/generate-trust-score.ts';
import '@/ai/flows/assess-interaction-authenticity.ts';