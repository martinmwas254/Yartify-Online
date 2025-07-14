import { YarnSuggestionForm } from '@/components/yarn-suggestion-form';

export default function SuggestPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="text-center">
        <h1 className="mb-4 text-5xl font-headline text-primary">
          AI Yarn Suggester
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-foreground/80">
          Have a project in mind but not sure which yarn to use? Describe your ideal creation, and let our AI assistant find the perfect match for you!
        </p>
      </div>
      <div className="mt-12">
        <YarnSuggestionForm />
      </div>
    </div>
  );
}
