'use client';

import React, { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { FALLBACK_FISH_IMAGE } from '@/lib/constants';

interface ShimmerImageProps extends Omit<ImageProps, 'src'> {
  src: string;
  fallbackSrc?: string;
}

function ShimmerImageInner({
  src,
  fallbackSrc = FALLBACK_FISH_IMAGE,
  alt,
  className = '',
  ...props
}: ShimmerImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [activeSrc, setActiveSrc] = useState(src);

  return (
    <>
      {!loaded && (
        <div className="absolute inset-0 shimmer-bg z-10 pointer-events-none" aria-hidden="true" />
      )}
      <Image
        {...props}
        src={activeSrc}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (activeSrc !== fallbackSrc) {
            setActiveSrc(fallbackSrc);
          } else {
            setLoaded(true);
          }
        }}
        className={`${className} transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </>
  );
}

/**
 * Image wrapper that displays an animated shimmer until loaded and resets cleanly when src changes.
 */
export default function ShimmerImage(props: ShimmerImageProps) {
  return <ShimmerImageInner key={props.src} {...props} />;
}

