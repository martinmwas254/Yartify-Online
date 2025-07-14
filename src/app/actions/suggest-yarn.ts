'use server';

import { suggestYarn, SuggestYarnOutput } from '@/ai/flows/suggest-yarn-from-description';
import { z } from 'zod';

const formSchema = z.object({
  projectDescription: z.string().min(10, 'Please provide a more detailed description.'),
});

interface FormState {
  data: SuggestYarnOutput | null;
  error: string | null;
}

export async function suggestYarnAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    projectDescription: formData.get('projectDescription'),
  });

  if (!validatedFields.success) {
    return {
      data: null,
      error: validatedFields.error.flatten().fieldErrors.projectDescription?.[0] ?? 'Invalid input.',
    };
  }

  try {
    const result = await suggestYarn({ projectDescription: validatedFields.data.projectDescription });
    return { data: result, error: null };
  } catch (error) {
    console.error('Error getting yarn suggestion:', error);
    return { data: null, error: 'An unexpected error occurred. Please try again.' };
  }
}
