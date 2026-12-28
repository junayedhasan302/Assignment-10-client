'use client';

import { useRef, useState } from 'react';
import { Camera, Loader2, Trash2 } from 'lucide-react';
import Avatar from './Avatar';
import { apiFetch } from '@/lib/api';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BYTES = 2 * 1024 * 1024; // 2MB

export default function ProfileImageUploader({
  currentImage = '',
  userName = 'User',
  mode = 'instant', // 'instant' uploads to /api/users/profile/avatar, 'deferred' calls onSelect(dataUrl)
  onUploaded,
  onSelect,
}) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(currentImage);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Please select a JPEG, PNG, or WebP image.');
      return;
    }

    if (file.size > MAX_BYTES) {
      setError('Image size must be 2MB or smaller.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || '');
      setPreview(dataUrl);

      if (mode === 'deferred') {
        onSelect?.(dataUrl);
        return;
      }

      setUploading(true);
      try {
        const res = await apiFetch('/api/users/profile/avatar', {
          method: 'POST',
          body: { imageData: dataUrl },
        });
        onUploaded?.(res.data?.profileImage || dataUrl);
      } catch (err) {
        setError(err.message || 'Failed to upload profile image.');
        setPreview(currentImage);
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = async () => {
    setError('');
    setPreview('');
    if (mode === 'deferred') {
      onSelect?.('');
      return;
    }
    setUploading(true);
    try {
      await apiFetch('/api/users/profile', {
        method: 'PATCH',
        body: { profileImage: '' },
      });
      onUploaded?.('');
    } catch (err) {
      setError(err.message || 'Failed to remove image.');
      setPreview(currentImage);
    } finally {
      setUploading(false);
    }
  };

  const activeSrc = preview || currentImage;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-4">
        <Avatar src={activeSrc} name={userName} size={64} />

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 hover:border-orange-500 hover:text-orange-600 disabled:opacity-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:border-orange-400"
          >
            {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Camera className="h-3.5 w-3.5" />}
            {uploading ? 'Uploading...' : activeSrc ? 'Change Photo' : 'Upload Photo'}
          </button>

          {activeSrc ? (
            <button
              type="button"
              disabled={uploading}
              onClick={handleRemove}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-950/40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove
            </button>
          ) : null}
        </div>
      </div>

      <p className="text-[11px] text-stone-500 dark:text-stone-400">
        Supports JPEG, PNG, or WebP up to 2MB.
      </p>

      {error ? (
        <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>
      ) : null}
    </div>
  );
}
