'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bot, Loader2, RotateCcw, Send, Sparkles } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { formatPrice } from '@/lib/config';

const SUGGESTED_PROMPTS = [
  '১০ হাজার টাকার মধ্যে ফোন দেখাও',
  'kom dame valo camera ache?',
  'Show me affordable laptops in good condition.',
  'How do payments and buyer reviews work here?',
];

/**
 * Safely renders simple **bold** segments without using dangerouslySetInnerHTML.
 */
function renderFormattedText(text) {
  const parts = String(text || '').split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function AiAssistantWidget() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'হ্যালো! কী খুঁজছেন? বাংলায়, Banglish-এ অথবা English-এ লিখুন — যেমন বাজেট, শহর বা পণ্যের নাম। আমি শুধু আমাদের আসল approved লিস্টিং থেকেই সাহায্য করব।',
      recommendedListings: [],
      aiMode: null,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastFailedPrompt, setLastFailedPrompt] = useState('');

  const sendMessage = async (text, { isRetry = false } = {}) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError('');
    setLastFailedPrompt('');
    const nextHistory = isRetry ? messages : [...messages, { role: 'user', content: trimmed }];
    if (!isRetry) {
      setMessages(nextHistory);
      setInput('');
    }
    setLoading(true);

    try {
      const res = await apiFetch('/api/ai/assistant', {
        method: 'POST',
        auth: false,
        timeoutMs: 20000,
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
          matchType: res.data?.matchType || 'exact',
          hasExactMatch: res.data?.hasExactMatch ?? true,
          aiMode: res.data?.aiMode || null,
        },
      ]);
    } catch (err) {
      setError(err.message || 'Unable to reach AI assistant. Please try again.');
      setLastFailedPrompt(trimmed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden dark:border-stone-800 dark:bg-stone-900">
      <div className="flex items-center justify-between border-b border-stone-200 bg-orange-600 px-5 py-4 text-white dark:border-stone-800 dark:bg-orange-700">
        <div className="flex items-center gap-2.5">
          <div className="rounded-xl bg-white/15 p-2">
            <Sparkles className="h-5 w-5 text-yellow-300" />
          </div>
          <div>
            <h2 className="font-heading text-sm font-bold">Kena-Becha AI Assistant</h2>
            <p className="text-xs text-orange-100">বাংলা · Banglish · English · Live Listings</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 p-5 max-h-[460px] overflow-y-auto bg-[#fffbf7] dark:bg-stone-950/60">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-orange-600 text-white'
                  : 'border border-stone-200 bg-white text-stone-800 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100'
              }`}
            >
              {msg.role === 'assistant' ? (
                <div className="mb-1 flex items-center justify-between gap-2 text-[11px] font-semibold text-orange-600 dark:text-orange-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Bot className="h-3.5 w-3.5" />
                    Assistant
                  </span>
                  {msg.aiMode === 'database_fallback' ? (
                    <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-semibold text-yellow-800 dark:bg-yellow-950/60 dark:text-yellow-300">
                      Database Search
                    </span>
                  ) : null}
                </div>
              ) : null}
              <p className="whitespace-pre-wrap">{renderFormattedText(msg.content)}</p>
            </div>

            {Array.isArray(msg.recommendedListings) && msg.recommendedListings.length > 0 ? (
              <div className="mt-2.5 w-full max-w-[90%] space-y-2">
                <p
                  className={`text-[11px] font-semibold ${
                    msg.matchType === 'broadened_alternatives'
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {msg.matchType === 'broadened_alternatives'
                    ? 'Other available listings (alternatives — no exact match)'
                    : 'Matching listings'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {msg.recommendedListings.map((item) => {
                    const isAlt = item.isAlternative || msg.matchType === 'broadened_alternatives';
                    return (
                      <Link
                        key={item.id}
                        href={`/listings/${item.id}`}
                        className="rounded-xl border border-stone-200 bg-white p-3 hover:border-orange-500 transition-colors dark:border-stone-800 dark:bg-stone-900 dark:hover:border-orange-400"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-semibold text-stone-900 dark:text-stone-100 line-clamp-1">
                            {item.title}
                          </p>
                          {isAlt ? (
                            <span className="shrink-0 rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                              Alternative
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-xs font-bold text-orange-600 dark:text-orange-400">
                          {formatPrice(item.price)}
                        </p>
                        <p className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400 capitalize">
                          {item.condition} &middot; {item.location}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        ))}

        {loading ? (
          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
            <Loader2 className="h-4 w-4 animate-spin text-orange-600" />
            খুঁজছি... / Searching listings...
          </div>
        ) : null}

        {error ? (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
            <span>{error}</span>
            {lastFailedPrompt ? (
              <button
                type="button"
                disabled={loading}
                onClick={() => sendMessage(lastFailedPrompt, { isRetry: true })}
                className="inline-flex items-center gap-1 rounded-lg border border-red-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
              >
                <RotateCcw className="h-3 w-3" />
                Retry
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="border-t border-stone-200 bg-white p-4 space-y-3 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={loading}
              onClick={() => sendMessage(prompt)}
              className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs text-stone-700 hover:border-orange-500 hover:text-orange-600 disabled:opacity-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300 dark:hover:border-orange-400"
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
            disabled={loading}
            placeholder="বাংলা, Banglish বা English-এ লিখুন..."
            className="flex-1 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm text-stone-900 focus:border-orange-500 focus:outline-none disabled:opacity-60 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
