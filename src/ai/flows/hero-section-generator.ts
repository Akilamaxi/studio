'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating the Hero Section content
 * for the VoyageWave travel agency website, including an engaging headline and subheadline.
 *
 * @exports {
 *   generateHeroSectionContent: (input: HeroSectionInput) => Promise<HeroSectionOutput>;
 *   HeroSectionInput: z.infer<typeof HeroSectionInputSchema>;
 *   HeroSectionOutput: z.infer<typeof HeroSectionOutputSchema>;
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HeroSectionInputSchema = z.object({
  agencyName: z.string().describe('The name of the travel agency.'),
  tagline: z.string().describe('The tagline of the travel agency.'),
});
export type HeroSectionInput = z.infer<typeof HeroSectionInputSchema>;

const HeroSectionOutputSchema = z.object({
  headline: z.string().describe('An engaging headline for the hero section.'),
  subheadline: z.string().describe('A captivating subheadline for the hero section.'),
});
export type HeroSectionOutput = z.infer<typeof HeroSectionOutputSchema>;

export async function generateHeroSectionContent(input: HeroSectionInput): Promise<HeroSectionOutput> {
  return heroSectionFlow(input);
}

const heroSectionPrompt = ai.definePrompt({
  name: 'heroSectionPrompt',
  input: {schema: HeroSectionInputSchema},
  output: {schema: HeroSectionOutputSchema},
  prompt: `You are a marketing expert crafting content for a travel agency called {{agencyName}}. Their tagline is "{{tagline}}".

  Create an engaging and luxurious headline and a captivating subheadline for the hero section of their website that will draw visitors into the spirit of adventure and luxury.
  The tone should be luxurious, friendly, adventurous, and trustworthy.
  The content should inspire users to explore travel packages.

  Headline:
  Subheadline:`,
});

const heroSectionFlow = ai.defineFlow(
  {
    name: 'heroSectionFlow',
    inputSchema: HeroSectionInputSchema,
    outputSchema: HeroSectionOutputSchema,
  },
  async input => {
    const {output} = await heroSectionPrompt(input);
    return output!;
  }
);
