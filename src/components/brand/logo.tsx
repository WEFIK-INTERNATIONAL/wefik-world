'use client';

import React from 'react';
import MARK from '@/lib/brand-mark.json';

export interface LogoProps {
  size?: number | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showWordmark?: boolean;
  wordmarkClassName?: string;
  markOnly?: boolean;
}

/** Width of the mark in pixels, and the size of the name beside it. */
const SIZE_MAP = {
  sm: { mark: 28, text: 'text-base' },
  md: { mark: 36, text: 'text-xl' },
  lg: { mark: 44, text: 'text-2xl' },
  xl: { mark: 58, text: 'text-3xl' },
};

/**
 * Single source of truth for the Wefik logo.
 * The W with the corner arrow, and optionally the name. The shapes live in
 * src/lib/brand-mark.json; the colours follow the theme through --mark-body and --mark-arrow.
 */
export function Logo({
  size = 'md',
  className = '',
  showWordmark = true,
  wordmarkClassName = '',
  markOnly = false,
}: LogoProps) {
  const isPreset = typeof size === 'string' && size in SIZE_MAP;
  const config = isPreset ? SIZE_MAP[size as keyof typeof SIZE_MAP] : SIZE_MAP.md;
  const width = typeof size === 'number' ? size : config.mark;

  const svgMark = (
    <svg
      width={width}
      height={Math.round((width * MARK.height) / MARK.width)}
      viewBox={`${MARK.x} ${MARK.y} ${MARK.width} ${MARK.height}`}
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      {...(showWordmark && !markOnly ? { 'aria-hidden': true } : { role: 'img', 'aria-label': 'WEFIK World' })}
    >
      {/* Below 24px the gaps between the blocks blur, so the plain version is drawn */}
      <path d={MARK[width < 24 ? 'simple' : 'full'].body} fill="var(--mark-body)" />
      <path d={MARK[width < 24 ? 'simple' : 'full'].arrow} fill="var(--mark-arrow)" />
    </svg>
  );

  if (markOnly) {
    return <div className={`inline-flex items-center justify-center ${className}`}>{svgMark}</div>;
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {svgMark}
      {showWordmark && (
        <span className={`font-display font-bold tracking-tight text-[var(--text)] ${config.text} ${wordmarkClassName}`}>
          wefik<span className="text-[var(--accent)]">.world</span>
        </span>
      )}
    </div>
  );
}
