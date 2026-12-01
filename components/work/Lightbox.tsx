"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Asset } from "@/lib/types";
import { ArrowLeft, ArrowRight, Close } from "../ui/icons";

export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
  label = "Project preview",
}: {
  items: Asset[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
  label?: string;
}) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const open = index !== null && items.length > 0;
  const n = items.length;
  const go = useCallback((d: number) => index !== null && onIndex((index + d + n) % n), [index, n, onIndex]);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    closeBtn.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab") {
        // simple focus trap
        const f = document.querySelectorAll<HTMLElement>("[data-lightbox] button");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      lastFocus.current?.focus?.();
    };
  }, [open, go, onClose]);

  const item = open ? items[index!] : null;

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          data-lightbox
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/92 p-4 backdrop-blur-sm sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute right-4 top-4 z-10 grid size-12 place-items-center rounded-full bg-white text-navy transition hover:scale-105"
          >
            <Close />
          </button>
          {n > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous"
                onClick={(e) => { e.stopPropagation(); go(-1); }}
                className="absolute left-3 top-1/2 z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white hover:text-navy sm:grid"
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={(e) => { e.stopPropagation(); go(1); }}
                className="absolute right-3 top-1/2 z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white hover:text-navy sm:grid"
              >
                <ArrowRight />
              </button>
            </>
          )}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={item.src}
              className="relative flex max-h-full max-w-full touch-pan-y items-center justify-center"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              drag={n > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {item.kind === "video" ? (
                <video
                  src={item.src}
                  poster={item.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[82vh] max-w-[92vw] rounded-2xl"
                />
              ) : (
                <Image
                  src={item.src}
                  alt={`${label} ${index! + 1} of ${n}`}
                  width={item.width}
                  height={item.height}
                  sizes="92vw"
                  draggable={false}
                  className="h-auto max-h-[82vh] w-auto max-w-[92vw] select-none rounded-2xl object-contain"
                />
              )}
            </motion.div>
          </AnimatePresence>
          {n > 1 && (
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-white">
              {index! + 1} / {n}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
