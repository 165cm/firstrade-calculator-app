'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { ZoomIn, X } from 'lucide-react';

export function ProductPreview({ src, title, hero = false, diagram = false }: { src: string; title: string; hero?: boolean; diagram?: boolean }) {
  const label = diagram ? title + 'のデータ処理図' : title + 'のデモ画面';
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} aria-label={label + 'を拡大'}
        className={`relative block w-full overflow-hidden bg-white cursor-zoom-in ${hero ? 'aspect-[944/769] rounded-xl' : 'aspect-[4/3] rounded-2xl mb-4'}`}>
        <Image src={src} alt={label} fill unoptimized priority={hero} className="object-contain" />
        <span className="absolute right-2 bottom-2 flex items-center gap-1 rounded-full bg-navy-900/90 px-2 py-1 text-xs text-white">
          <ZoomIn size={14} />拡大
        </span>
      </button>
      <dialog ref={dialog} aria-label={title + 'の拡大表示'} className="m-auto w-fit max-w-[96vw] max-h-[94dvh] rounded-xl bg-white backdrop:bg-black/80"
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="sticky top-0 z-10 flex items-center justify-between bg-navy-900 px-4 py-2 text-white">
          <span>{title}{!diagram && '（デモ）'}</span>
          <button type="button" className="p-2" onClick={() => dialog.current?.close()} aria-label="閉じる"><X size={20} /></button>
        </div>
        <div className="max-h-[80dvh] max-w-[94vw] overflow-auto">
          <Image src={src} alt={title} unoptimized width={1200} height={900}
            className={`h-auto max-w-none ${diagram ? 'w-[max(960px,min(1600px,94vw))]' : 'w-[max(640px,min(1160px,94vw))]'}`} />
        </div>
      </dialog>
    </>
  );
}
