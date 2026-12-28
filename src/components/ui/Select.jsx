'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Loader2 } from 'lucide-react';

/**
 * Reusable themed Select dropdown with full Light/Dark mode contrast,
 * keyboard navigation, and kena-becha Orange focus/selected states.
 */
export default function Select({
  value = '',
  onChange,
  options = [],
  placeholder = 'Select an option',
  disabled = false,
  loading = false,
  required = false,
  ariaLabel,
  size = 'md',
  className = '',
}) {
  const containerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const selectedOption = options.find((opt) => String(opt.value) === String(value));
  const displayText = selectedOption ? selectedOption.label : placeholder;
  const isPlaceholder = !selectedOption;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (opt) => {
    if (opt.disabled) return;
    onChange?.(opt.value);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (disabled || loading) return;

    if (e.key === 'Escape') {
      setOpen(false);
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!open) {
        const currentIdx = options.findIndex((o) => String(o.value) === String(value));
        setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
        setOpen(true);
      } else if (highlightedIndex >= 0 && options[highlightedIndex]) {
        handleSelect(options[highlightedIndex]);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlightedIndex(0);
      } else {
        setHighlightedIndex((prev) => {
          let next = prev + 1;
          while (next < options.length && options[next]?.disabled) next += 1;
          return next < options.length ? next : prev;
        });
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (open) {
        setHighlightedIndex((prev) => {
          let next = prev - 1;
          while (next >= 0 && options[next]?.disabled) next -= 1;
          return next >= 0 ? next : prev;
        });
      }
    }
  };

  const sizeClasses = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-sm';

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {required ? (
        <input
          tabIndex={-1}
          aria-hidden="true"
          required
          value={value}
          onChange={() => {}}
          className="sr-only"
        />
      ) : null}

      <button
        type="button"
        disabled={disabled || loading}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel || placeholder}
        onClick={() => {
          if (disabled || loading) return;
          const currentIdx = options.findIndex((o) => String(o.value) === String(value));
          setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
          setOpen((v) => !v);
        }}
        onKeyDown={handleKeyDown}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border border-stone-200 bg-white text-left font-medium transition-colors focus:border-orange-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/30 disabled:cursor-not-allowed disabled:opacity-50 dark:border-stone-700 dark:bg-stone-900 dark:focus:border-orange-400 ${sizeClasses} ${
          open ? 'border-orange-500 ring-2 ring-orange-500/20 dark:border-orange-400' : 'hover:border-orange-400 dark:hover:border-orange-500'
        }`}
      >
        <span
          className={`truncate ${
            isPlaceholder
              ? 'text-stone-500 dark:text-stone-400'
              : 'text-stone-900 dark:text-stone-100'
          }`}
        >
          {displayText}
        </span>
        {loading ? (
          <Loader2 className="h-4 w-4 shrink-0 animate-spin text-orange-500" />
        ) : (
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-stone-500 transition-transform duration-150 dark:text-stone-400 ${
              open ? 'rotate-180 text-orange-600 dark:text-orange-400' : ''
            }`}
          />
        )}
      </button>

      {open ? (
        <ul
          role="listbox"
          className="absolute left-0 right-0 z-50 mt-1.5 max-h-72 min-w-[160px] overflow-y-auto rounded-xl border border-stone-200 bg-white p-1 shadow-xl dark:border-stone-700 dark:bg-stone-900 dark:[color-scheme:dark]"
        >
          {options.length === 0 ? (
            <li className="px-3 py-2 text-xs text-stone-500 dark:text-stone-400">
              No options available
            </li>
          ) : (
            options.map((opt, idx) => {
              const isSelected = String(opt.value) === String(value);
              const isHighlighted = idx === highlightedIndex;

              return (
                <li
                  key={`${opt.value}-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={opt.disabled}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onClick={() => handleSelect(opt)}
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs sm:text-sm transition-colors ${
                    opt.disabled
                      ? 'cursor-not-allowed opacity-45 text-stone-400 dark:text-stone-500'
                      : isSelected
                        ? 'bg-orange-600 font-semibold text-white dark:bg-orange-500'
                        : isHighlighted
                          ? 'bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-200'
                          : 'text-stone-800 hover:bg-orange-100 hover:text-orange-800 dark:text-stone-200 dark:hover:bg-orange-950/60 dark:hover:text-orange-200'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected ? <Check className="h-3.5 w-3.5 shrink-0" /> : null}
                </li>
              );
            })
          )}
        </ul>
      ) : null}
    </div>
  );
}
