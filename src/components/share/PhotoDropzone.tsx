import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { twMerge } from 'tailwind-merge';
import { CameraIcon, ImageIcon, RefreshCwIcon, Trash2Icon, SparklesIcon } from 'lucide-react';

interface PhotoDropzoneProps {
  id: string;
  label: string;
  helper: string;
  value: string | null;
  demoUrl: string;
  onChange: (url: string | null) => void;
}

export function PhotoDropzone({
  id,
  label,
  helper,
  value,
  demoUrl,
  onChange
}: PhotoDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, []);

  const startUpload = (url: string) => {
    setProgress(6);
    if (timer.current) window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      setProgress((current) => {
        const next = (current ?? 0) + 14 + Math.random() * 12;
        if (next >= 100) {
          if (timer.current) window.clearInterval(timer.current);
          window.setTimeout(() => {
            setProgress(null);
            onChange(url);
          }, 180);
          return 100;
        }
        return next;
      });
    }, 130);
  };

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    startUpload(URL.createObjectURL(file));
  };

  const uploading = progress !== null;

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <h3 className="text-[15px] font-semibold text-ink-900">{label}</h3>
        <span className="text-[12px] text-ink-400">{helper}</span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {value ?
        <motion.div
          key="filled"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          className="overflow-hidden rounded-card border border-ink-100 bg-white shadow-soft">
          
            <div className="relative aspect-[4/3] bg-ink-100">
              <img
              src={value}
              alt={`${label}-Aufnahme des Patienten`}
              className="h-full w-full object-cover" />
            
              <span className="absolute left-3 top-3 rounded-full bg-ink-900/70 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-white backdrop-blur-sm">
                {label}
              </span>
            </div>
            <div className="flex divide-x divide-ink-100 border-t border-ink-100">
              <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex h-12 flex-1 items-center justify-center gap-2 text-[14px] font-medium text-ink-600 transition-colors duration-150 ease-premium hover:bg-ink-50">
              
                <RefreshCwIcon className="h-4 w-4" aria-hidden="true" />
                Ersetzen
              </button>
              <button
              type="button"
              onClick={() => onChange(null)}
              className="flex h-12 flex-1 items-center justify-center gap-2 text-[14px] font-medium text-ink-400 transition-colors duration-150 ease-premium hover:bg-rose-50 hover:text-rose-600">
              
                <Trash2Icon className="h-4 w-4" aria-hidden="true" />
                Entfernen
              </button>
            </div>
          </motion.div> :

        <motion.div
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            handleFiles(event.dataTransfer.files);
          }}
          className={twMerge(
            'rounded-card border border-dashed bg-white p-5 transition-[border-color,background-color] duration-150 ease-premium',
            dragging ? 'border-teal-400 bg-teal-50' : 'border-ink-200'
          )}>
          
            {uploading ?
          <div className="py-3">
                <p className="text-[14px] font-medium text-ink-700">Foto wird übertragen …</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-100">
                  <motion.div
                className="h-full rounded-full bg-teal-500"
                animate={{ width: `${progress ?? 0}%` }}
                transition={{ duration: 0.2, ease: 'linear' }} />
              
                </div>
                <p className="mt-2 text-[12px] text-ink-400">
                  {Math.min(100, Math.round(progress ?? 0))} %
                </p>
              </div> :

          <div className="text-center">
                <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mx-auto flex h-12 w-full max-w-[280px] items-center justify-center gap-2 rounded-xl bg-ink-800 text-[15px] font-medium text-white transition-[background-color,transform] duration-150 ease-premium hover:bg-ink-900 active:scale-[0.985]">
              
                  <CameraIcon className="h-[18px] w-[18px]" aria-hidden="true" />
                  Foto aufnehmen
                </button>
                <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mx-auto mt-2 flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-[14px] font-medium text-ink-500 transition-colors duration-150 ease-premium hover:text-ink-800">
              
                  <ImageIcon className="h-4 w-4" aria-hidden="true" />
                  Aus Galerie wählen
                </button>
                <p className="mt-1 hidden text-[12px] text-ink-400 sm:block">
                  oder Datei hierher ziehen
                </p>
                <button
              type="button"
              onClick={() => startUpload(demoUrl)}
              className="mx-auto mt-3 flex items-center gap-1.5 text-[12px] font-medium text-teal-600 transition-colors duration-150 ease-premium hover:text-teal-700">
              
                  <SparklesIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  Beispielfoto verwenden
                </button>
              </div>
          }
          </motion.div>
        }
      </AnimatePresence>

      <input
        ref={inputRef}
        id={id}
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-file"
        onChange={(event) => handleFiles(event.target.files)}
        aria-label={`${label}-Foto auswählen`} />
      
    </div>);

}