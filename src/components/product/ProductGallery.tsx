'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ZoomIn } from 'lucide-react';

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});
  const [isZooming, setIsZooming] = useState(false);

  const activeImage = images[activeIndex] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2.2)',
    });
  };

  return (
    <div className="flex flex-col-reverse md:flex-row gap-5">
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex md:flex-col gap-3.5 overflow-x-auto md:w-24 shrink-0 no-scrollbar py-2 md:py-0">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative h-20 w-20 md:w-full md:h-24 shrink-0 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                activeIndex === idx 
                  ? 'border-indigo-600 shadow-md shadow-indigo-500/20 scale-95 ring-2 ring-indigo-500/30 ring-offset-2 dark:ring-offset-slate-950' 
                  : 'border-slate-200/80 opacity-70 hover:opacity-100 hover:border-slate-400 dark:border-slate-800'
              }`}
            >
              <Image src={img} alt={`${name} thumbnail ${idx + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Main Image */}
      <div 
        className="relative w-full aspect-square bg-slate-100 dark:bg-slate-950/60 rounded-3xl overflow-hidden cursor-crosshair group border border-slate-200/80 dark:border-slate-800/80 shadow-xl"
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => {
          setIsZooming(false);
          setZoomStyle({ transform: 'scale(1)' });
        }}
        onMouseMove={handleMouseMove}
      >
        <Image 
          src={activeImage}
          alt={name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-300 ease-out"
          style={isZooming ? zoomStyle : { transform: 'scale(1)' }}
        />
        
        {/* Helper Hint */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 px-4 py-2 text-xs font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-hover:-translate-y-1 pointer-events-none dark:bg-white/90 dark:text-slate-950">
          <ZoomIn className="h-3.5 w-3.5" /> Hover to interactive zoom
        </div>
      </div>
    </div>
  );
}

