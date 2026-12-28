'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bot, Loader2, Send, Sparkles } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { formatPrice } from '@/lib/config';

const SUGGESTED_PROMPTS = [
  'I am looking for a used iPhone under 30,000 BDT in Dhaka.',
  'Show me laptops in good condition.',
  'How do payments and buyer reviews work here?',
];

export default function AiAssistantWidget() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Ask me to find approved pre-owned listings by budget, condition, or city — or ask how buying, selling, and Stripe checkout work.',
      recommendedListings: [],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError('');
    const nextHistory = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await apiFetch('/api/ai/assistant', {
        method: 'POST',
        auth: false,
        body: {
          message: trimmed,
          history: nextHistory.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        },
      });

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: res.data?.reply || 'No response received.',
          recommendedListings: res.data?.recommendedListings || [],
        },
      ]);
    } catch (err) {
      setError(err.message || 'Unable to reach AI assistant.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col rounded-2xl border border-[#e5e0d8] bg-white shadow-sm overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#e5e0d8] bg-[#0f3d3e] px-5 py-4 text-white">
        <div className="flex items-center gap-2.5">
          <div className="rounded-xl bg-white/15 p-2">
            <Sparkles className="h-5 w-5 text-amber-300" />
          </div>
          <div>
            <h2 className="text-sm font-semibold">AI Shopping Assistant</h2>
            <p className="text-xs text-emerald-100">Powered by Gemini + Live Marketplace Listings</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 p-5 max-h-[460px] overflow-y-auto bg-[#faf8f5]/50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-[#0f3d3e] text-white'
                  : 'border border-[#e5e0d8] bg-white text-zinc-800'
              }`}
            >
              {msg.role === 'assistant' ? (
                <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-[#0f3d3e]">
                  <Bot className="h-3.5 w-3.5" />
                  Assistant
                </div>
              ) : null}
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>

            {Array.isArray(msg.recommendedListings) && msg.recommendedListings.length > 0 ? (
              <div className="mt-2.5 grid w-full max-w-[90%] grid-cols-1 sm:grid-cols-2 gap-2.5">
                {msg.recommendedListings.map((item) => (
                  <Link
                    key={item.id}
                    href={`/listings/${item.id}`}
                    className="rounded-xl border border-[#e5e0d8] bg-white p-3 hover:border-[#0f3d3e] transition-colors"
                  >
                    <p className="text-xs font-semibold text-zinc-900 line-clamp-1">{item.title}</p>
                    <p className="mt-1 text-xs font-bold text-[#0f3d3e]">{formatPrice(item.price)}</p>
                    <p className="mt-0.5 text-[11px] text-zinc-500 capitalize">
                      {item.condition} &middot; {item.location}
                    </p>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        ))}

        {loading ? (
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Loader2 className="h-4 w-4 animate-spin text-[#0f3d3e]" />
            Searching marketplace listings...
          </div>
        ) : null}

        {error ? (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
            {error}
          </div>
        ) : null}
      </div>

      <div className="border-t border-[#e5e0d8] bg-white p-4 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendMessage(prompt)}
              className="rounded-full border border-[#e5e0d8] bg-[#faf8f5] px-3 py-1 text-xs text-zinc-700 hover:border-[#0f3d3e] hover:text-[#0f3d3e]"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about phones, laptops, budget, or how to buy..."
            className="flex-1 rounded-xl border border-[#e5e0d8] px-4 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f3d3e] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0a2c2d] disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
