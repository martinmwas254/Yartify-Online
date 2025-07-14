'use server';
/**
 * @fileOverview Provides AI-powered yarn suggestions based on a project description.
 *
 * - suggestYarn - A function that takes a project description and returns yarn suggestions.
 * - SuggestYarnInput - The input type for the suggestYarn function.
 * - SuggestYarnOutput - The return type for the suggestYarn function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestYarnInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('A detailed description of the knitting or crochet project, including desired colors, textures, and functionality.'),
});
export type SuggestYarnInput = z.infer<typeof SuggestYarnInputSchema>;

const SuggestYarnOutputSchema = z.object({
  suggestedColors: z
    .string()
    .describe('A list of suggested yarn colors that would be suitable for the project.'),
  suggestedWeights: z
    .string()
    .describe('A list of suggested yarn weights (e.g., fingering, sport, worsted) that would work well for the project.'),
  suggestedMaterials: z
    .string()
    .describe('A list of suggested yarn materials (e.g., merino wool, cotton, acrylic blend) that would be appropriate for the project.'),
});
export type SuggestYarnOutput = z.infer<typeof SuggestYarnOutputSchema>;

export async function suggestYarn(input: SuggestYarnInput): Promise<SuggestYarnOutput> {
  return suggestYarnFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestYarnPrompt',
  input: {schema: SuggestYarnInputSchema},
  output: {schema: SuggestYarnOutputSchema},
  prompt: `You are an expert yarn consultant, skilled in suggesting the best yarn for any project.

  Based on the project description provided, suggest suitable yarn colors, weights, and materials.
  Consider the project's purpose, desired texture, and any specific requirements mentioned.

  Project Description: {{{projectDescription}}}

  Yarn Suggestions:
  - Colors: {{suggestedColors}}
  - Weights: {{suggestedWeights}}
  - Materials: {{suggestedMaterials}}`,
});

const suggestYarnFlow = ai.defineFlow(
  {
    name: 'suggestYarnFlow',
    inputSchema: SuggestYarnInputSchema,
    outputSchema: SuggestYarnOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
