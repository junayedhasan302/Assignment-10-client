'use client';

import { useRef, useState } from 'react';
import { Camera, Link2, Loader2, Trash2 } from 'lucide-react';
import Avatar from './Avatar';
import { apiFetch } from '@/lib/api';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BYTES = 2 * 1024 * 1024; // 2MB

export default function ProfileImageUploader({
  currentImage = '',
  userName = 'User',
  mode = 'instant', // 'instant' uploads to /api/users/profile/avatar, 'deferred' calls onSelect(value)
  onUploaded,
  onSelect,
}) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(currentImage);
  const [urlInput, setUrlInput] = useState('');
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
        const finalUrl = res.data?.profileImage || dataUrl;
        setPreview(finalUrl);
        onUploaded?.(finalUrl);
      } catch (err) {
        setError(err.message || 'Failed to upload profile image.');
        setPreview(currentImage);
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyUrl = async () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setError('');

    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        setError('Please enter a valid http:// or https:// image link.');
        return;
      }
    } catch {
      setError('Please enter a valid image URL.');
      return;
    }

    setUploading(true);
    const isLoadableImage = await new Promise((resolve) => {
      const testImg = new window.Image();
      testImg.onload = () => resolve(true);
      testImg.onerror = () => resolve(false);
      testImg.src = trimmed;
    });

    if (!isLoadableImage) {
      setUploading(false);
      setError(
        'This link is a webpage, not a direct image file. Right-click the image and choose "Copy image address" (e.g. .jpg, .png, i.ibb.co/...), or upload a file from your device.'
      );
      return;
    }

    setPreview(trimmed);
    if (mode === 'deferred') {
      setUploading(false);
      onSelect?.(trimmed);
      setUrlInput('');
      return;
    }

    try {
      const res = await apiFetch('/api/users/profile/avatar', {
        method: 'POST',
        body: { imageUrl: trimmed },
      });
      const finalUrl = res.data?.profileImage || trimmed;
      setPreview(finalUrl);
      setUrlInput('');
      onUploaded?.(finalUrl);
    } catch (err) {
      setError(err.message || 'Failed to update profile image link.');
      setPreview(currentImage);
    } finally {
      setUploading(false);
    }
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
            {uploading ? 'Uploading...' : activeSrc ? 'Upload New File' : 'Upload Photo'}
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

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Link2 className="absolute left-3 top-2.5 h-3.5 w-3.5 text-stone-400" />
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleApplyUrl();
              }
            }}
            placeholder="Or paste image link (https://...)"
            className="w-full rounded-xl border border-stone-200 bg-white py-2 pl-8 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-orange-500 focus:outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
          />
        </div>
        <button
          type="button"
          disabled={uploading || !urlInput.trim()}
          onClick={handleApplyUrl}
          className="rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-stone-800 hover:border-orange-500 hover:text-orange-600 disabled:opacity-40 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
        >
          Use Link
        </button>
      </div>

      <p className="text-[11px] text-stone-500 dark:text-stone-400">
        Upload a local file (JPEG, PNG, WebP up to 2MB via ImgBB) or paste any direct image URL.
      </p>

      {error ? (
        <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>
      ) : null}
    </div>
  );
}
