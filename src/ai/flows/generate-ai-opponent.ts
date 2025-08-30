'use server';

/**
 * @fileOverview AI opponent generation flow.
 *
 * - generateAiOpponent - A function that generates an AI opponent description.
 * - GenerateAiOpponentInput - The input type for the generateAiOpponent function.
 * - GenerateAiOpponentOutput - The return type for the generateAiOpponent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAiOpponentInputSchema = z.object({
  difficulty: z
    .enum(['easy', 'medium', 'hard'])
    .describe('The difficulty level of the AI opponent.'),
});
export type GenerateAiOpponentInput = z.infer<typeof GenerateAiOpponentInputSchema>;

const GenerateAiOpponentOutputSchema = z.object({
  opponentDescription: z
    .string()
    .describe('A description of the AI opponent, including name and skills.'),
  routeRecommendation: z
    .string()
    .describe('A suggested race route that suits the opponent.'),
});
export type GenerateAiOpponentOutput = z.infer<typeof GenerateAiOpponentOutputSchema>;

export async function generateAiOpponent(input: GenerateAiOpponentInput): Promise<GenerateAiOpponentOutput> {
  return generateAiOpponentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAiOpponentPrompt',
  input: {schema: GenerateAiOpponentInputSchema},
  output: {schema: GenerateAiOpponentOutputSchema},
  prompt: `You are a race coordinator for Shiva Bike Adventure.

You are responsible for creating engaging and challenging AI opponents for the player.

Based on the difficulty level requested, generate a unique AI opponent description, including a name, brief backstory, and their strengths and weaknesses on a bike.

Also, recommend a race route within Shiva's city that would be well-suited to this opponent's abilities. Consider twists, turns, straightaways, and any unique features of the city.

Difficulty: {{{difficulty}}}
`,
});

const generateAiOpponentFlow = ai.defineFlow(
  {
    name: 'generateAiOpponentFlow',
    inputSchema: GenerateAiOpponentInputSchema,
    outputSchema: GenerateAiOpponentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
