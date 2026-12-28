'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell, CheckCheck } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { formatDate } from '@/lib/config';
import { useAuth } from '@/components/auth/AuthProvider';

export default function NotificationBell() {
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const loadNotifications = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const res = await apiFetch('/api/notifications');
      setNotifications(res.data?.notifications || []);
      setUnreadCount(res.data?.unreadCount || 0);
    } catch {
      // Ignore transient polling errors
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      Promise.resolve().then(() => loadNotifications());
    }
  }, [isAuthenticated, loadNotifications]);

  if (!isAuthenticated) return null;

  const handleMarkRead = async (id) => {
    try {
      await apiFetch(`/api/notifications/${id}/read`, { method: 'PATCH' });
      loadNotifications();
    } catch {
      // Ignore
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await apiFetch('/api/notifications/read-all', { method: 'PATCH' });
      loadNotifications();
    } catch {
      // Ignore
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          if (!open) loadNotifications();
        }}
        aria-label="Notifications"
        className="relative rounded-full border border-[#e5e0d8] bg-white p-2 text-zinc-700 hover:border-[#0f3d3e]"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 ? (
          <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-600 px-1 text-[10px] font-bold text-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div
          onMouseLeave={() => setOpen(false)}
          className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#e5e0d8] bg-white shadow-xl z-50 overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
            <span className="text-xs font-semibold text-zinc-900">Notifications</span>
            {unreadCount > 0 ? (
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0f3d3e] hover:underline"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all read
              </button>
            ) : null}
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-zinc-100">
            {notifications.length === 0 ? (
              <p className="px-4 py-6 text-center text-xs text-zinc-500">No notifications yet.</p>
            ) : (
              notifications.map((n) => (
                <div
                  key={n._id}
                  className={`px-4 py-3 text-xs transition-colors ${
                    n.isRead ? 'bg-white' : 'bg-emerald-50/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-zinc-900">{n.title}</p>
                    {!n.isRead ? (
                      <button
                        type="button"
                        onClick={() => handleMarkRead(n._id)}
                        className="text-[10px] font-semibold text-[#0f3d3e] shrink-0"
                      >
                        Read
                      </button>
                    ) : null}
                  </div>
                  <p className="mt-0.5 text-zinc-600">{n.message}</p>
                  <div className="mt-1.5 flex items-center justify-between text-[10px] text-zinc-400">
                    <span>{formatDate(n.createdAt)}</span>
                    {n.link ? (
                      <Link
                        href={n.link}
                        onClick={() => {
                          if (!n.isRead) handleMarkRead(n._id);
                          setOpen(false);
                        }}
                        className="font-semibold text-[#0f3d3e] hover:underline"
                      >
                        Open &rarr;
                      </Link>
                    ) : null}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
