"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { FilterToggle } from "@/components/ui/filter-toggle";
import type { GalleryCategory, GalleryItem } from "@/content/gallery";
import { lockScroll } from "@/lib/scroll-lock";
import { trapFocus } from "@/lib/trap-focus";

type GalleryProps = {
  items: GalleryItem[];
  /** Categories to offer as filters. Fewer than two, and no filter shows. */
  filters?: readonly GalleryCategory[];
};

const captionOf = ({ detail, date }: GalleryItem) => (date ? `${detail} · ${date}` : detail);

/**
 * A photo grid: 16:10 boxes, two across from 768px, each opening the whole photo in a lightbox.
 * The lightbox is a native modal dialog: Esc or Close shuts it, the arrow keys and buttons move
 * between photos, and focus goes back to the photo that opened it.
 */
export function Gallery({ items, filters = [] }: GalleryProps) {
  const [category, setCategory] = useState<GalleryCategory | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const shown = category ? items.filter((item) => item.category === category) : items;

  return (
    <>
      {filters.length > 1 && (
        <div role="group" aria-label="Filter photos" className="mb-8 flex flex-wrap gap-2">
          <FilterToggle pressed={category === null} onClick={() => setCategory(null)}>
            All
          </FilterToggle>
          {filters.map((filter) => (
            <FilterToggle key={filter} pressed={category === filter} onClick={() => setCategory(filter)}>
              {filter}
            </FilterToggle>
          ))}
        </div>
      )}
      <p role="status" className="sr-only">
        {category ? `Showing ${shown.length} of ${items.length} photos` : ""}
      </p>

      <ul className="grid gap-x-5 gap-y-10 md:grid-cols-2 lg:gap-x-6">
        {shown.map((item, index) => (
          <li key={item.src}>
            <figure>
              <button
                type="button"
                onClick={() => setOpen(index)}
                aria-haspopup="dialog"
                className="group relative block aspect-[16/10] w-full overflow-hidden border border-ink bg-surface"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1440px) 548px, (min-width: 768px) 45vw, 100vw"
                  className="object-cover object-[50%_25%] transition-transform motion-safe:group-hover:scale-[1.03]"
                />
                <span className="absolute right-0 bottom-0 bg-paper px-3 py-2 type-label">
                  <span className="sr-only">Open photo: </span>
                  View
                </span>
              </button>
              <figcaption className="mt-4">
                <span className="block text-[20px] leading-tight font-semibold">{item.title}</span>
                <span className="mt-1 block text-muted">{captionOf(item)}</span>
                {item.verifyUrl && (
                  <a
                    href={item.verifyUrl}
                    className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4 hover:text-accent"
                  >
                    Verify<span className="sr-only">: {item.title}</span>
                    <ArrowIcon direction="up-right" className="size-3" />
                  </a>
                )}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {open !== null && (
        <Lightbox items={shown} index={open} onMove={setOpen} onClose={() => setOpen(null)} />
      )}
    </>
  );
}

type LightboxProps = {
  items: GalleryItem[];
  index: number;
  onMove: (index: number) => void;
  onClose: () => void;
};

const BUTTON =
  "wipe relative inline-flex h-11 min-w-11 items-center justify-center gap-2 border border-ink px-4 type-label transition-colors hover:text-paper";

function Lightbox({ items, index, onMove, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const item = items[index];
  const many = items.length > 1;
  const step = (by: number) => onMove((index + by + items.length) % items.length);

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog?.showModal();
    const release = lockScroll();
    return () => {
      release();
      dialog?.close();
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    trapFocus(event);
    if (!many) return;
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  return (
    <dialog
      ref={ref}
      aria-label="Photo"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={onKeyDown}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none border-0 bg-paper p-0 text-ink backdrop:bg-paper"
    >
      <div className="flex h-full animate-rise-in flex-col gap-4 px-page py-4">
        <div className="flex items-center justify-between gap-4">
          <p className="type-label" aria-live="polite">
            <span className="sr-only">Photo </span>
            {index + 1} / {items.length}
          </p>
          <button type="button" autoFocus onClick={onClose} className={BUTTON}>
            Close
            <span aria-hidden="true" className="turn-on-hover">
              ×
            </span>
          </button>
        </div>
        <div className="relative min-h-0 flex-1">
          <Image key={item.src} src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain" />
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-ink pt-4">
          <p>
            <span className="block font-semibold">{item.title}</span>
            <span className="block text-muted">{captionOf(item)}</span>
          </p>
          {many && (
            <div className="flex gap-2">
              <button type="button" onClick={() => step(-1)} className={BUTTON}>
                <span className="sr-only">Previous photo</span>
                <ArrowIcon direction="left" />
              </button>
              <button type="button" onClick={() => step(1)} className={BUTTON}>
                <span className="sr-only">Next photo</span>
                <ArrowIcon />
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
