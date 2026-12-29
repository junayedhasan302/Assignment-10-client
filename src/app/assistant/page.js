import AiAssistantWidget from '@/components/ai/AiAssistantWidget';

export default function AssistantPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
          AI Shopping Assistant
        </h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          Describe what you need and our Gemini-powered assistant will search real approved listings.
        </p>
      </div>
      <AiAssistantWidget />
    </div>
  );
}
