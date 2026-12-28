'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Avatar({ src = '', name = 'User', size = 32 }) {
  const [failedSrc, setFailedSrc] = useState('');
  const initials = (name || 'U')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    if (!src) {
      Promise.resolve().then(() => setFailedSrc(''));
    }
  }, [src]);

  if (src && src !== failedSrc) {
    return (
      <span
        style={{ width: size, height: size }}
        className="relative inline-flex shrink-0 overflow-hidden rounded-full border border-orange-200 dark:border-stone-700 bg-stone-100 dark:bg-stone-800"
      >
        <Image
          src={src}
          alt={name}
          fill
          sizes={`${size}px`}
          className="object-cover"
          onError={() => setFailedSrc(src)}
        />
      </span>
    );
  }

  return (
    <span
      style={{ width: size, height: size }}
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white dark:bg-orange-500"
    >
      {initials}
    </span>
  );
}
