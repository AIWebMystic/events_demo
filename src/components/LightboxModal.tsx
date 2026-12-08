import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/siteConfig';
import { ImageWithFallback } from './ImageWithFallback';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex! + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex! - 1 + photos.length) % photos.length);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, photos.length, onClose, onChangeIndex]);

  if (activeIndex === null) return null;

  const current = photos[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${current.title}`}
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="max-w-6xl w-full mx-auto flex items-center justify-between text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs sm:text-sm text-neutral-300 tabular-nums">
          {activeIndex + 1} / {photos.length} · {current.venue} · {current.year}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main image stage */}
      <div
        className="relative max-w-5xl w-full mx-auto my-4 flex-1 min-h-0 flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
          aria-label="Previous photo"
          className="absolute left-0 sm:-left-14 z-10 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-black/60 border border-white/20 text-white hover:bg-white hover:text-[#111110] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="w-full h-full max-h-[72vh] rounded-xl overflow-hidden bg-[#141413] flex items-center justify-center">
          <ImageWithFallback
            src={current.src}
            alt={current.alt}
            loading="eager"
            className="w-full h-full object-contain"
          />
        </div>

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
          aria-label="Next photo"
          className="absolute right-0 sm:-right-14 z-10 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-black/60 border border-white/20 text-white hover:bg-white hover:text-[#111110] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Caption footer */}
      <div
        className="max-w-3xl w-full mx-auto text-center text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-serif text-2xl font-semibold">{current.title}</h3>
        <p className="mt-1 text-sm text-neutral-300">{current.caption}</p>
      </div>
    </div>
  );
}
