import React, { useCallback, useRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';
import { MoveHorizontalIcon } from 'lucide-react';

interface BeforeAfterProps {
  beforeUrl: string;
  afterUrl: string;
  className?: string;
}

export function BeforeAfter({ beforeUrl, afterUrl, className }: BeforeAfterProps) {
  const [mode, setMode] = useState<'vergleich' | 'einzeln'>('vergleich');
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = (clientX - rect.left) / rect.width * 100;
    setPosition(Math.min(98, Math.max(2, ratio)));
  }, []);

  return (
    <div className={className}>
      <div className="mb-3 flex justify-center">
        <div
          className="inline-flex rounded-full border border-ink-100 bg-white p-1 shadow-soft"
          role="tablist"
          aria-label="Ansicht der Fotos">
          
          {(['vergleich', 'einzeln'] as const).map((option) =>
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={mode === option}
            onClick={() => setMode(option)}
            className={twMerge(
              'rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-150 ease-premium',
              mode === option ? 'bg-ink-800 text-white' : 'text-ink-500 hover:text-ink-800'
            )}>
            
              {option === 'vergleich' ? 'Vergleich' : 'Einzeln'}
            </button>
          )}
        </div>
      </div>

      {mode === 'vergleich' ?
      <figure>
          <div
          ref={frameRef}
          className="relative aspect-[4/5] w-full touch-none select-none overflow-hidden rounded-card bg-ink-100 shadow-soft sm:aspect-[4/3]"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            updateFromClientX(event.clientX);
          }}
          onPointerMove={(event) => {
            if (event.buttons === 0 && event.pointerType === 'mouse') return;
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
              updateFromClientX(event.clientX);
            }
          }}>
          
            <img
            src={afterUrl}
            alt="Nachher-Aufnahme Ihrer Zähne"
            className="absolute inset-0 h-full w-full object-cover" />
          
            <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
            
              <img
              src={beforeUrl}
              alt="Vorher-Aufnahme Ihrer Zähne"
              className="h-full w-full object-cover" />
            
            </div>

            <span className="absolute bottom-4 left-4 rounded-full bg-ink-900/70 px-3 py-1.5 text-[12px] font-medium uppercase tracking-[0.1em] text-white backdrop-blur-sm">
              Vorher
            </span>
            <span className="absolute bottom-4 right-4 rounded-full bg-white/85 px-3 py-1.5 text-[12px] font-medium uppercase tracking-[0.1em] text-ink-800 backdrop-blur-sm">
              Nachher
            </span>

            <div
            className="absolute inset-y-0 w-px bg-white/90"
            style={{ left: `${position}%` }}
            aria-hidden="true">
            
              <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink-700 shadow-lift">
                <MoveHorizontalIcon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
            </div>

            <label className="sr-file" htmlFor="ba-range">
              Vergleichsposition
            </label>
            <input
            id="ba-range"
            type="range"
            min={2}
            max={98}
            value={Math.round(position)}
            onChange={(event) => setPosition(Number(event.target.value))}
            className="absolute inset-x-0 bottom-0 h-10 w-full cursor-ew-resize opacity-0" />
          
          </div>
          <figcaption className="mt-3 text-center text-[13px] text-ink-400">
            Ziehen Sie den Regler, um die Fotos zu vergleichen.
          </figcaption>
        </figure> :

      <div className="space-y-4 sm:grid sm:grid-cols-2 sm:gap-4 sm:space-y-0">
          {[
        { label: 'Vorher', url: beforeUrl },
        { label: 'Nachher', url: afterUrl }].
        map((photo, index) =>
        <motion.figure
          key={photo.label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: index * 0.05, ease: [0.23, 1, 0.32, 1] }}>
          
              <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-ink-100 shadow-soft">
                <img
              src={photo.url}
              alt={`${photo.label}-Aufnahme Ihrer Zähne`}
              className="h-full w-full object-cover" />
            
              </div>
              <figcaption className="mt-2 text-center text-[13px] font-medium uppercase tracking-[0.1em] text-ink-400">
                {photo.label}
              </figcaption>
            </motion.figure>
        )}
        </div>
      }
    </div>);

}