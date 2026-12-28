import AiAssistantWidget from '@/components/ai/AiAssistantWidget';

export default function AssistantPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">AI Shopping Assistant</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Describe what you need and our Gemini-powered assistant will search real approved listings.
        </p>
      </div>
      <AiAssistantWidget />
    </div>
  );
}
