'use server';

import {
  generateAiOpponent,
  type GenerateAiOpponentInput,
  type GenerateAiOpponentOutput,
} from '@/ai/flows/generate-ai-opponent';
import { z } from 'zod';

const inputSchema = z.object({
  difficulty: z.enum(['easy', 'medium', 'hard']),
});

export async function generateOpponentAction(
  values: GenerateAiOpponentInput
): Promise<{ data: GenerateAiOpponentOutput | null; error: string | null }> {
  const parsed = inputSchema.safeParse(values);
  if (!parsed.success) {
    return { data: null, error: 'Invalid input.' };
  }

  try {
    const output = await generateAiOpponent(parsed.data);
    return { data: output, error: null };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: 'Failed to generate opponent. Please try again.',
    };
  }
}
