import {useEffect} from 'react';
import {X} from 'lucide-react';
import type {WorkItem} from '../data/portfolio';
import {ResilientImage} from './ResilientImage';
import {RibbonBow} from './CoquetteOrnaments';

interface ProjectLightboxProps {
  work: WorkItem | null;
  onClose: () => void;
}

export function ProjectLightbox({work, onClose}: ProjectLightboxProps) {
  useEffect(() => {
    if (!work) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#331B20]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFF8F6] border border-[#ECC8C9] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-3.5 bg-[#FFF8F6]/95 border-b border-[#ECC8C9]">
          <p className="text-xs font-medium text-[#6E474F] truncate">
            {work.year} <span aria-hidden="true">·</span> {work.location}{' '}
            <span aria-hidden="true">·</span> {work.role}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau karya"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#331B20] bg-[#FDF0EE] hover:bg-[#F7D7DA] transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B48]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          <div className="p-2.5 bg-white border border-[#ECC8C9] rounded-xl">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg">
              <ResilientImage
                src={work.image}
                alt={work.imageAlt}
                fallbackTitle={work.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#6E474F]">
              <span className="tabular-nums font-medium">{work.number}</span>
              <span aria-hidden="true">/</span>
              <span>{work.role}</span>
            </div>
            <h3
              id="lightbox-title"
              className="font-editorial text-3xl sm:text-4xl font-semibold text-[#331B20]"
            >
              {work.title}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#4F2D34]">{work.summary}</p>
          </div>

          <div className="pt-4 border-t border-[#ECC8C9] space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#331B20]">
              <RibbonBow className="w-6 h-4 text-[#D95C50]" />
              <span>Kontribusi Utama</span>
            </div>
            <ul className="space-y-2.5">
              {work.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#4F2D34]"
                >
                  <span className="font-editorial italic text-[#B83B48] font-semibold tabular-nums mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
