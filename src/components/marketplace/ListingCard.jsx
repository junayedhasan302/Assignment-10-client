'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Eye, Heart, MapPin, Sparkles } from 'lucide-react';
import { formatPrice } from '@/lib/config';

export default function ListingCard({ listing, isWishlisted = false, onToggleWishlist = null }) {
  const imageUrl = Array.isArray(listing.images) && listing.images[0] ? listing.images[0] : null;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#e5e0d8] bg-white transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
        <Link href={`/listings/${listing._id}`} className="block h-full w-full">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={listing.title}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-100 to-stone-200 text-xs font-medium text-zinc-500">
              No Image Available
            </div>
          )}
        </Link>

        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-zinc-800 shadow-xs">
            {listing.condition}
          </span>
          {listing.isFeatured ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-600 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-xs">
              <Sparkles className="h-3 w-3" />
              Featured
            </span>
          ) : null}
        </div>

        {onToggleWishlist ? (
          <button
            type="button"
            onClick={() => onToggleWishlist(listing._id)}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            className={`absolute top-3 right-3 rounded-full p-2 shadow-xs transition-colors ${
              isWishlisted ? 'bg-rose-600 text-white' : 'bg-white/90 text-zinc-700 hover:bg-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <Link href={`/listings/${listing._id}`} className="block">
            <h3 className="line-clamp-1 text-base font-semibold text-zinc-900 group-hover:text-[#0f3d3e]">
              {listing.title}
            </h3>
          </Link>
          <div className="mt-1.5 flex items-center gap-3 text-xs text-zinc-500">
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {listing.location}
            </span>
            <span className="inline-flex items-center gap-1 shrink-0">
              <Eye className="h-3.5 w-3.5" />
              {listing.views || 0}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
          <span className="text-base font-bold text-[#0f3d3e]">{formatPrice(listing.price)}</span>
          <Link
            href={`/listings/${listing._id}`}
            className="text-xs font-semibold text-zinc-700 hover:text-[#0f3d3e]"
          >
            View Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
