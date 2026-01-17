'use server';

/**
 * @fileOverview A personalized travel package recommendation AI agent.
 *
 * - packageRecommendation - A function that provides travel package recommendations based on user preferences.
 * - PackageRecommendationInput - The input type for the packageRecommendation function.
 * - PackageRecommendationOutput - The return type for the packageRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PackageRecommendationInputSchema = z.object({
  interests: z
    .string()
    .describe('A description of the user interests and preferences.'),
});
export type PackageRecommendationInput = z.infer<typeof PackageRecommendationInputSchema>;

const PackageRecommendationOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('A list of travel package recommendations.'),
});
export type PackageRecommendationOutput = z.infer<typeof PackageRecommendationOutputSchema>;

export async function packageRecommendation(input: PackageRecommendationInput): Promise<PackageRecommendationOutput> {
  return packageRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'packageRecommendationPrompt',
  input: {schema: PackageRecommendationInputSchema},
  output: {schema: PackageRecommendationOutputSchema},
  prompt: `You are a travel expert. Based on the user's interests, recommend some travel packages.

User Interests: {{{interests}}}

Recommendations (as a list of strings):`,
});

const packageRecommendationFlow = ai.defineFlow(
  {
    name: 'packageRecommendationFlow',
    inputSchema: PackageRecommendationInputSchema,
    outputSchema: PackageRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
