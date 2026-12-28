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
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Contact Support</h1>
          <p className="text-sm text-zinc-600 leading-relaxed">
            Have questions about an order, seller verification, or listing moderation? Send us a message.
          </p>
          <div className="space-y-3 text-sm text-zinc-700 pt-2">
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-[#0f3d3e]" />
              Dhaka, Bangladesh
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#0f3d3e]" />
              support@assignment10.local
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#0f3d3e]" />
              +880 1700-000000
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-[#e5e0d8] bg-white p-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Your Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Message</label>
            <textarea
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0f3d3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0a2c2d]"
          >
            <Send className="h-4 w-4" />
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
