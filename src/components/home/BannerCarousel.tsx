'use client';

import React, { useEffect, useCallback, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';

interface Banner {
  id: string;
  title: string;
  imageUrl: string;
  link: string | null;
}

export function BannerCarousel({ banners }: { banners: Banner[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 6000, stopOnInteraction: false })]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  if (!banners || banners.length === 0) {
    return null;
  }

  return (
    <div className="relative group w-full h-[450px] sm:h-[550px] lg:h-[650px] bg-slate-900 overflow-hidden shadow-xl">
      <div className="overflow-hidden h-full w-full" ref={emblaRef}>
        <div className="flex h-full w-full">
          {banners.map((banner, index) => (
            <div className="relative flex-[0_0_100%] h-full min-w-0 overflow-hidden" key={banner.id}>
              <Image 
                src={banner.imageUrl} 
                alt={banner.title} 
                fill 
                priority={index === 0}
                sizes="100vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105" 
              />
              {/* Luxury dark gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-60" />

              {/* Banner Text Overlay */}
              <div className="absolute inset-0 flex items-center">
                <div className="container mx-auto px-6 sm:px-12 lg:px-16">
                  <div className="max-w-2xl space-y-4 animate-in fade-in slide-in-from-bottom-6 duration-700">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-400 backdrop-blur-md ring-1 ring-white/20">
                      <Sparkles className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '8s' }} /> Curated Collection
                    </div>
                    
                    <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl drop-shadow-md">
                      {banner.title}
                    </h2>
                    
                    <p className="max-w-xl text-base sm:text-lg text-slate-200/90 drop-shadow-sm">
                      Discover our newest releases and hand-selected items. Engineered for excellence, built for you.
                    </p>
                    
                    <div className="pt-2">
                      {banner.link ? (
                        <Link 
                          href={banner.link} 
                          className="group/btn inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-base font-bold text-slate-950 shadow-2xl transition-all duration-300 hover:bg-indigo-50 hover:scale-105 active:scale-95"
                        >
                          Explore Now
                          <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover/btn:translate-x-1 text-indigo-600" />
                        </Link>
                      ) : (
                        <Link 
                          href="/categories" 
                          className="group/btn inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-base font-bold text-slate-950 shadow-2xl transition-all duration-300 hover:bg-indigo-50 hover:scale-105 active:scale-95"
                        >
                          Explore Now
                          <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover/btn:translate-x-1 text-indigo-600" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {banners.length > 1 && (
        <>
          <button 
            onClick={scrollPrev} 
            className="absolute left-6 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-slate-950 opacity-0 group-hover:opacity-100 z-20"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          
          <button 
            onClick={scrollNext} 
            className="absolute right-6 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-slate-950 opacity-0 group-hover:opacity-100 z-20"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-2.5 z-20">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === selectedIndex 
                    ? 'w-10 bg-gradient-to-r from-amber-400 to-indigo-400 shadow-md shadow-amber-400/20' 
                    : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

