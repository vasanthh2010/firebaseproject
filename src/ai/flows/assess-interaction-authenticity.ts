// Assess the authenticity of interactions on a social media account.

'use server';

/**
 * @fileOverview Assesses the authenticity of interactions (comments, likes) on a social media account.
 *
 * - assessInteractionAuthenticity - Analyzes interactions to determine if they are genuine or from bots/fake accounts.
 * - AssessInteractionAuthenticityInput - The input type for the assessInteractionAuthenticity function.
 * - AssessInteractionAuthenticityOutput - The return type for the assessInteractionAuthenticity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessInteractionAuthenticityInputSchema = z.object({
  accountHandle: z.string().describe('The social media account handle to analyze.'),
  interactionData: z.string().describe('A sample of interactions (comments, likes) data as a JSON string.'),
});
export type AssessInteractionAuthenticityInput = z.infer<typeof AssessInteractionAuthenticityInputSchema>;

const AssessInteractionAuthenticityOutputSchema = z.object({
  authenticityScore: z.number().describe('A score (0-100) indicating the authenticity of the interactions, higher scores mean more authentic.'),
  explanation: z.string().describe('Detailed explanation of the factors contributing to the authenticity score.'),
});
export type AssessInteractionAuthenticityOutput = z.infer<typeof AssessInteractionAuthenticityOutputSchema>;

export async function assessInteractionAuthenticity(input: AssessInteractionAuthenticityInput): Promise<AssessInteractionAuthenticityOutput> {
  return assessInteractionAuthenticityFlow(input);
}

const assessInteractionAuthenticityPrompt = ai.definePrompt({
  name: 'assessInteractionAuthenticityPrompt',
  input: {schema: AssessInteractionAuthenticityInputSchema},
  output: {schema: AssessInteractionAuthenticityOutputSchema},
  prompt: `You are an AI expert in social media interaction analysis.

You are provided with the social media account handle and a sample of interaction data (comments, likes, etc.).
Your task is to assess the authenticity of these interactions.

Analyze the provided interaction data and generate an authenticity score between 0 and 100.
A higher score indicates that the interactions are more likely to be genuine.
Provide a detailed explanation of the factors that influenced the authenticity score.

Account Handle: {{{accountHandle}}}
Interaction Data: {{{interactionData}}}

Consider the following factors when assessing authenticity:
- Usernames and profiles of accounts engaging with the content.
- The content of the comments/likes (e.g., generic, repetitive, or spam-like).
- The timing and frequency of interactions.
- The presence of bot-like behavior (e.g., automated comments, coordinated activity).
- The ratio of followers to following of accounts involved in interactions.
- Engagement quality and diversity

Output the result in JSON format.
`,
});

const assessInteractionAuthenticityFlow = ai.defineFlow(
  {
    name: 'assessInteractionAuthenticityFlow',
    inputSchema: AssessInteractionAuthenticityInputSchema,
    outputSchema: AssessInteractionAuthenticityOutputSchema,
  },
  async input => {
    const {output} = await assessInteractionAuthenticityPrompt(input);
    return output!;
  }
);
