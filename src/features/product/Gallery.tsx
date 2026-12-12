'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { ProductImage } from '@/lib/types';

export interface GalleryProps {
  images: ProductImage[];
}

export function Gallery({ images }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-square overflow-hidden rounded-[12px] bg-lavender shadow-card">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
          style={{
            objectPosition: current.position ?? '50% 50%',
            transform: current.scale ? `scale(${current.scale})` : undefined,
          }}
          className="object-cover"
        />
      </div>

      {images.length > 1 ? (
        <div className="flex gap-2">
          {images.map((img, idx) => (
            <button
              key={`${img.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative h-16 w-16 overflow-hidden rounded-[12px] border-2 bg-lavender cursor-pointer ${
                idx === activeIndex ? 'border-iris' : 'border-transparent'
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
