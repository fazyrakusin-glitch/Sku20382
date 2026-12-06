import React, { useState } from 'react';
import { Expand, Image as ImageIcon, X } from 'lucide-react';

interface ExtractedFigureProps {
  src: string;
  alt: string;
  caption: string;
  sourceLabel?: string;
  fullSlideSrc?: string;
  aspectClass?: string;
  onOpenSlide?: (src: string, title: string) => void;
}

export const ExtractedFigure: React.FC<ExtractedFigureProps> = ({
  src,
  alt,
  caption,
  sourceLabel,
  fullSlideSrc,
  aspectClass = 'aspect-[16/10]',
  onOpenSlide,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="group rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className={`relative w-full ${aspectClass} bg-slate-100 overflow-hidden`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-slate-400">
            <ImageIcon className="h-7 w-7" />
            <span className="text-xs font-medium text-center">{alt}</span>
          </div>
        )}
        {onOpenSlide && (
          <button
            type="button"
            onClick={() => onOpenSlide(fullSlideSrc || src, caption)}
            className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 text-xs font-semibold text-slate-800 shadow-xs hover:bg-indigo-700 hover:text-white hover:border-indigo-700 transition-colors cursor-pointer"
          >
            <Expand className="h-3.5 w-3.5" />
            <span>Lihat Slaid</span>
          </button>
        )}
      </div>
      <figcaption className="px-4 py-3 border-t border-slate-100">
        <p className="text-sm font-semibold text-slate-800 leading-snug">{caption}</p>
        {sourceLabel && <p className="mt-0.5 text-xs text-slate-500">{sourceLabel}</p>}
      </figcaption>
    </figure>
  );
};

interface SlideLightboxProps {
  imageSrc: string | null;
  title: string;
  onClose: () => void;
}

export const SlideLightbox: React.FC<SlideLightboxProps> = ({ imageSrc, title, onClose }) => {
  if (!imageSrc) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5 bg-slate-50">
          <p className="font-display text-base font-bold text-slate-900 truncate">{title}</p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Tutup paparan slaid"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="bg-slate-900/5 p-3 sm:p-5 flex items-center justify-center max-h-[80vh] overflow-auto">
          <img
            src={imageSrc}
            alt={title}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-auto rounded-lg border border-slate-200 shadow-sm object-contain"
          />
        </div>
      </div>
    </div>
  );
};
