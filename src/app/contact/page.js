'use client';

import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useToast } from '@/components/ui/ToastProvider';

export default function ContactPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Thank you for reaching out! Our team will respond shortly.', 'success');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100">Contact Support</h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
            Have questions about an order, seller verification, or listing moderation? Send us a message.
          </p>
          <div className="space-y-3 text-sm text-stone-700 dark:text-stone-300 pt-2">
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              Dhaka, Bangladesh
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              support@kena-becha.local
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              +880 1700-000000
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">Your Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-stone-200 dark:border-stone-800 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-stone-200 dark:border-stone-800 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">Message</label>
            <textarea
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-xl border border-stone-200 dark:border-stone-800 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
          >
            <Send className="h-4 w-4" />
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
