import { useState } from 'react';
import { ArrowLeft, Grid2x2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LightboxModal } from '../components/LightboxModal';

export function GalleryPage() {
  const photos = SITE_CONFIG.galleryPhotos;
  const [isBrowsingAll, setIsBrowsingAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Seamless continuous auto-scroll tracks (normal unsectionized gallery, no pause button)
  const rowOnePhotos = [...photos, ...photos];
  const rowTwoPhotos = [
    ...photos.slice(3),
    ...photos.slice(0, 3),
    ...photos.slice(3),
    ...photos.slice(0, 3),
  ];

  return (
    <section id="gallery" className="scroll-mt-16 bg-[#FCFBF8] border-b border-[#E6DDD0]">
      {/* Gallery Header with Browse Photos Button (No Pause Button, Unsectionized) */}
      <div className="max-w-6xl mx-auto px-6 pt-16 lg:pt-24 pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#8B1E3F]">Decor Gallery</p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#231116]">
            Real stages, flowers &amp; celebrations
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#57464A]">
            Tap any photo to open it full screen, or browse all photos in a steady grid.
          </p>
        </div>

        <div className="shrink-0">
          {isBrowsingAll ? (
            <button
              type="button"
              onClick={() => setIsBrowsingAll(false)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#8B1E3F] bg-white px-5 py-3 text-sm font-medium text-[#8B1E3F] hover:bg-[#F6F1E7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Auto-Scroll</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsBrowsingAll(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#8B1E3F] px-6 py-3 text-sm font-medium text-white hover:bg-[#6D1530] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E3F]"
            >
              <Grid2x2 className="w-4 h-4" />
              <span>Browse Photos</span>
            </button>
          )}
        </div>
      </div>

      {/* Default View: Normal Unsectionized Auto-Scrolling Gallery */}
      {!isBrowsingAll ? (
        <div
          aria-label="Auto-scrolling event photo gallery"
          className="pb-16 lg:pb-24 pt-4 overflow-hidden space-y-6"
        >
          {/* Row 1 */}
          <div className="w-full overflow-hidden">
            <div className="animate-gallery-left gap-5 pr-5">
              {rowOnePhotos.map((photo, idx) => {
                const realIndex = idx % photos.length;
                return (
                  <button
                    key={`row1-${photo.id}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIndex(realIndex)}
                    className="group relative w-[300px] sm:w-[400px] lg:w-[460px] aspect-[16/10] rounded-2xl overflow-hidden bg-[#220B12] shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E3F]"
                  >
                    <ImageWithFallback
                      src={photo.src}
                      alt={photo.alt}
                      loading="eager"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-5">
                      <p className="font-serif text-xl font-semibold text-white">{photo.title}</p>
                      <p className="text-xs text-[#F1DEC0] mt-0.5">
                        {photo.venue} · {photo.year}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2 */}
          <div className="w-full overflow-hidden">
            <div className="animate-gallery-right gap-5 pr-5">
              {rowTwoPhotos.map((photo, idx) => {
                const realIndex = photos.findIndex((p) => p.id === photo.id);
                return (
                  <button
                    key={`row2-${photo.id}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIndex(realIndex >= 0 ? realIndex : 0)}
                    className="group relative w-[280px] sm:w-[360px] lg:w-[420px] aspect-[4/3] rounded-2xl overflow-hidden bg-[#220B12] shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E3F]"
                  >
                    <ImageWithFallback
                      src={photo.src}
                      alt={photo.alt}
                      loading="eager"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-5">
                      <p className="font-serif text-xl font-semibold text-white">{photo.title}</p>
                      <p className="text-xs text-[#F1DEC0] mt-0.5">
                        {photo.venue} · {photo.year}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Browse Photos Grid View */
        <div className="max-w-6xl mx-auto px-6 pb-16 lg:pb-24 pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left rounded-2xl border border-[#E6DDD0] bg-white overflow-hidden transition-colors hover:border-[#C58B2A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E3F]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#220B12]">
                  <ImageWithFallback
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="font-serif text-xl font-semibold text-[#231116]">{photo.title}</p>
                  <p className="mt-1 text-xs text-[#6E5C60]">
                    {photo.venue} · {photo.year}
                  </p>
                  <p className="mt-2.5 text-sm text-[#57464A] leading-relaxed line-clamp-2">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Fullscreen Photo Lightbox */}
      <LightboxModal
        photos={photos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
