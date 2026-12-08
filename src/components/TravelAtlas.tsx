import { useEffect, useState } from 'react';
import { Expand, MapPin, X } from 'lucide-react';
import { TRAVEL_DESTINATIONS } from '../data/content';
import { TravelDestination } from '../types';
import { ResilientImage } from './ResilientImage';

export function TravelAtlas() {
  const [selectedId, setSelectedId] = useState(TRAVEL_DESTINATIONS[0].id);
  const [lightboxItem, setLightboxItem] = useState<TravelDestination | null>(null);

  const active =
    TRAVEL_DESTINATIONS.find((dest) => dest.id === selectedId) ??
    TRAVEL_DESTINATIONS[0];

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <section
      id="travels"
      className="py-20 border-t border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#2563EB] tracking-wide mb-2">
              Travel Atlas
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
              Recent desks, train routes, and photography dispatches.
            </h2>
          </div>

          {/* Interactive City Filter Tabs */}
          <div
            role="tablist"
            aria-label="Travel destinations"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800/80 rounded-lg self-start"
          >
            {TRAVEL_DESTINATIONS.map((dest) => {
              const isSelected = dest.id === active.id;
              return (
                <button
                  key={dest.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(dest.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {dest.city}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Atlas Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Route Schematic + Field Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                <span>{active.region}</span>
                <span className="font-code tabular-nums">{active.coordinates}</span>
              </div>

              <h3 className="font-editorial text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {active.city}, {active.country}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {active.story}
              </p>

              {/* Unboxed Metadata List */}
              <dl className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Duration
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100 tabular-nums">
                    {active.stayDuration}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Cohort Taught
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                    {active.cohortTaught}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Favorite Study Spot
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                    {active.favoriteCafe}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    Connectivity
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                    {active.wifiNote}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Clean Coordinate Route Strip */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
                <span>Route Schematic</span>
                <span>Click pin to jump</span>
              </div>
              <div className="relative h-28 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden">
                <svg
                  viewBox="0 0 100 70"
                  className="w-full h-full"
                  aria-label="Interactive travel route pins"
                >
                  {/* Subtle coordinate grid */}
                  <line x1="0" y1="35" x2="100" y2="35" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="0.4" />
                  <line x1="50" y1="0" x2="50" y2="70" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="0.4" />
                  {/* Connecting travel arc */}
                  <path
                    d="M 46 34 Q 58 25 69 57 T 84 36"
                    fill="none"
                    stroke="currentColor"
                    className="text-slate-300 dark:text-slate-700"
                    strokeWidth="0.7"
                    strokeDasharray="1.5 1.5"
                  />
                  {TRAVEL_DESTINATIONS.map((dest) => {
                    const isCurrent = dest.id === active.id;
                    return (
                      <g
                        key={dest.id}
                        onClick={() => setSelectedId(dest.id)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={dest.mapX}
                          cy={dest.mapY}
                          r={isCurrent ? 3.2 : 2}
                          className={
                            isCurrent
                              ? 'fill-[#2563EB]'
                              : 'fill-slate-400 hover:fill-slate-700 dark:hover:fill-slate-200'
                          }
                        />
                        <text
                          x={dest.mapX}
                          y={dest.mapY - 5}
                          textAnchor="middle"
                          className={`text-[4px] font-medium select-none ${
                            isCurrent
                              ? 'fill-[#2563EB]'
                              : 'fill-slate-500 dark:fill-slate-400'
                          }`}
                        >
                          {dest.city}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>

          {/* Right: Full-bleed Clickable Editorial Photo */}
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setLightboxItem(active)}
              className="group relative w-full h-full min-h-[340px] lg:min-h-[460px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <ResilientImage
                src={active.photo}
                alt={active.photoAlt}
                fallbackTitle={`${active.city}, ${active.country}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              {/* Measured contrast scrim for overlaid metadata */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/55 backdrop-blur-sm text-white text-xs font-medium">
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Inspect Photo</span>
              </div>
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200 mb-1">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{active.city}, {active.country}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-code tabular-nums">{active.exif}</span>
                </div>
                <p className="text-sm text-slate-100 max-w-xl">
                  {active.photoAlt}
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxItem.city} travel photograph`}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo lightbox"
              className="absolute -top-12 right-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Close (ESC)</span>
            </button>

            <div className="rounded-xl overflow-hidden border border-white/15 bg-slate-950">
              <ResilientImage
                src={lightboxItem.photo}
                alt={lightboxItem.photoAlt}
                fallbackTitle={`${lightboxItem.city}, ${lightboxItem.country}`}
                className="w-full max-h-[75vh] object-contain bg-black"
              />
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white border-t border-white/10">
                <div>
                  <h4 className="font-editorial text-lg font-semibold">
                    {lightboxItem.city}, {lightboxItem.country}
                  </h4>
                  <p className="text-sm text-slate-300">{lightboxItem.photoAlt}</p>
                </div>
                <span className="font-code text-xs text-slate-400 tabular-nums shrink-0">
                  {lightboxItem.exif}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
