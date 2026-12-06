
import { useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Document } from '../types';

export default function PresentationModal({
  doc,
  onClose,
}: {
  doc: Document;
  onClose: () => void;
}) {
  const slides = useMemo(() => {
    const html = doc.content || '<h1>لا يوجد محتوى</h1>';
    const chunks = html.split(/(?=<h1)|<hr[^>]*>/i).filter((x) => x.trim());
    return chunks.length ? chunks : [html];
  }, [doc.content]);

  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        setIdx((v) => Math.min(v + 1, slides.length - 1));
      }
      if (e.key === 'ArrowLeft') {
        setIdx((v) => Math.max(v - 1, 0));
      }
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [slides.length, onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950 p-5">
      <button onClick={onClose} className="absolute right-6 top-6 text-white">
        <X size={28} />
      </button>
      <article
        className="prose prose-xl flex aspect-video max-h-[80vh] w-full max-w-5xl items-center justify-center overflow-auto rounded-2xl bg-white p-10 text-center shadow-2xl"
        dir={doc.direction}
        dangerouslySetInnerHTML={{ __html: slides[idx] }}
      />
      <div className="absolute bottom-6 flex items-center gap-7 text-white">
        <button onClick={() => setIdx((v) => Math.max(v - 1, 0))}>
          <ChevronRight />
        </button>
        <span className="text-sm">
          {idx + 1} / {slides.length}
        </span>
        <button onClick={() => setIdx((v) => Math.min(v + 1, slides.length - 1))}>
          <ChevronLeft />
        </button>
      </div>
    </div>
  );
}
