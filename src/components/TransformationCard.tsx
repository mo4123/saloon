import { useState, useRef } from 'react';
import { ArrowRight, Columns2, SlidersHorizontal, MoveHorizontal } from 'lucide-react';
import type { Transformation } from '../data/salonData';

interface TransformationCardProps {
  item: Transformation;
  onReserve: (serviceId: string) => void;
}

export function TransformationCard({ item, onReserve }: TransformationCardProps) {
  const [viewMode, setViewMode] = useState<'side-by-side' | 'slider'>('side-by-side');
  const [sliderPos, setSliderPos] = useState(50);
  const [imgFailed, setImgFailed] = useState(false);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const updatePositionFromClientX = (clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <article className="bg-[#201f1f] border border-[#444748] p-6 flex flex-col h-full transition-colors duration-200 hover:border-[#8e9192]">
      {/* Subtle View Switcher */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2 text-xs text-[#c4c7c7] tabular-nums">
          <span>{item.stylist}</span>
          <span aria-hidden="true">·</span>
          <span>{item.duration}</span>
        </div>

        <div
          className="inline-flex items-center border border-[#444748] bg-[#141313] p-0.5"
          role="group"
          aria-label={`Comparison view for ${item.title}`}
        >
          <button
            type="button"
            onClick={() => setViewMode('side-by-side')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'side-by-side'
                ? 'bg-[#2b2a2a] text-[#ebc168]'
                : 'text-[#c4c7c7] hover:text-[#e5e2e1]'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
            Split
          </button>
          <button
            type="button"
            onClick={() => setViewMode('slider')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'slider'
                ? 'bg-[#2b2a2a] text-[#ebc168]'
                : 'text-[#c4c7c7] hover:text-[#e5e2e1]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            Compare
          </button>
        </div>
      </div>

      {/* Hidden preload probe for fallback detection */}
      <img
        src={item.splitImage}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="hidden"
      />

      {imgFailed ? (
        <div className="h-72 border border-[#444748] bg-[#1c1b1b] flex items-center justify-center text-sm text-[#c4c7c7] mb-5">
          Transformation preview unavailable
        </div>
      ) : viewMode === 'side-by-side' ? (
        <div className="grid grid-cols-2 gap-4 mb-5">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#c4c7c7] block mb-2">
              Before
            </span>
            <div
              role="img"
              aria-label={`Before: ${item.title}`}
              className="aspect-[8/9] w-full border border-[#444748] bg-no-repeat bg-[#141313]"
              style={{
                backgroundImage: `url("${item.splitImage}")`,
                backgroundSize: '200% auto',
                backgroundPosition: 'left center',
              }}
            />
          </div>
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#ebc168] block mb-2">
              After
            </span>
            <div
              role="img"
              aria-label={`After: ${item.title}`}
              className="aspect-[8/9] w-full border border-[#444748] bg-no-repeat bg-[#141313]"
              style={{
                backgroundImage: `url("${item.splitImage}")`,
                backgroundSize: '200% auto',
                backgroundPosition: 'right center',
              }}
            />
          </div>
        </div>
      ) : (
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#c4c7c7]">
              Before
            </span>
            <span className="text-[11px] text-[#c4c7c7]">Drag slider to compare</span>
            <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#ebc168]">
              After
            </span>
          </div>
          <div
            ref={sliderRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            role="slider"
            tabIndex={0}
            aria-label={`Compare before and after for ${item.title}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(sliderPos)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                setSliderPos((p) => Math.max(4, p - 5));
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                setSliderPos((p) => Math.min(96, p + 5));
              }
            }}
            className="relative aspect-[8/9] sm:aspect-[16/10] w-full border border-[#444748] overflow-hidden select-none touch-none cursor-ew-resize bg-[#141313]"
          >
            {/* Base layer: After (right half scaled to fill frame) */}
            <div
              className="absolute inset-0 bg-no-repeat"
              style={{
                backgroundImage: `url("${item.splitImage}")`,
                backgroundSize: '200% 100%',
                backgroundPosition: 'right center',
              }}
            />

            {/* Clipped top layer: Before (left half scaled to fill frame) */}
            <div
              className="absolute inset-0 bg-no-repeat"
              style={{
                backgroundImage: `url("${item.splitImage}")`,
                backgroundSize: '200% 100%',
                backgroundPosition: 'left center',
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              }}
            />

            {/* Divider Handle */}
            <div
              className="absolute top-0 bottom-0 w-px bg-[#ebc168] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 bg-[#141313] border border-[#ebc168] text-[#ebc168] flex items-center justify-center">
                <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Copy & Process Summary */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#e5e2e1] leading-snug">
            {item.title}
          </h3>
          <p className="text-sm text-[#c4c7c7] mt-1.5 leading-relaxed">{item.subtitle}</p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#444748] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#c4c7c7] leading-relaxed">
            {item.steps.join(' · ')}
          </p>
          <button
            type="button"
            onClick={() => onReserve(item.serviceId)}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#e5e2e1] hover:text-[#ebc168] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Similar
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
