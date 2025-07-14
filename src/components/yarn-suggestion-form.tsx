'use client';

import { useFormState } from 'react-dom';
import { Loader2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { suggestYarnAction } from '@/app/actions/suggest-yarn';

const initialState = {
  data: null,
  error: null,
};

export function YarnSuggestionForm() {
  const [state, formAction] = useFormState(suggestYarnAction, initialState);

  return (
    <Card className="border-2 border-accent/50 shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Describe Your Project</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="projectDescription">Project Description</Label>
            <Textarea
              id="projectDescription"
              name="projectDescription"
              placeholder="e.g., 'A cozy, oversized cardigan for autumn in warm, earthy tones. It should be soft but durable.'"
              rows={5}
              required
              className="bg-background"
            />
          </div>
          <SubmitButton />
        </form>

        {state.error && (
          <Alert variant="destructive" className="mt-6">
            <AlertTitle>Suggestion Failed</AlertTitle>
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}

        {state.data && (
          <div className="mt-8 space-y-6 rounded-lg border bg-secondary/50 p-6">
            <h3 className="font-headline text-2xl text-primary">Our Suggestions For You</h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <SuggestionBlock title="Colors" content={state.data.suggestedColors} />
              <SuggestionBlock title="Weights" content={state.data.suggestedWeights} />
              <SuggestionBlock title="Materials" content={state.data.suggestedMaterials} />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function SubmitButton() {
  // next/dist/client/components/hooks-server-context has been moved to react-dom.
  // We need to import useFormStatus from 'react-dom' instead of 'react'.
  const { pending } = require('react-dom').useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Getting Suggestions...
        </>
      ) : (
        'Suggest Yarn'
      )}
    </Button>
  );
}

function SuggestionBlock({ title, content }: { title: string; content: string }) {
  return (
    <div>
      <h4 className="mb-2 font-bold text-lg">{title}</h4>
      <p className="text-foreground/80">{content}</p>
    </div>
  );
}
