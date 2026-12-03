"use client";
import Image from "next/image";
import type { Asset } from "@/lib/types";
import { VideoThumb } from "./VideoThumb";
import { Play } from "../ui/icons";

export function GalleryCard({
  asset,
  tag,
  onOpen,
  label,
  sizes = "(min-width:1024px) 33vw, 50vw",
}: {
  asset: Asset;
  tag?: string;
  onOpen: () => void;
  label: string;
  sizes?: string;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={label}
      className="group relative block w-full overflow-hidden rounded-[14px] bg-mist text-left shadow-soft ring-1 ring-navy/5 sm:rounded-[22px] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lift"
    >
      {asset.kind === "video" ? (
        <VideoThumb asset={asset} className="block h-auto w-full" />
      ) : (
        <Image
          src={asset.src}
          alt=""
          width={asset.width}
          height={asset.height}
          sizes={sizes}
          className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      )}
      {tag && (
        <span className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-white/95 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide text-navy shadow-sm sm:bottom-3 sm:left-3 sm:px-3 sm:py-1 sm:text-[11px] sm:tracking-wider">
          {tag}
        </span>
      )}
      {asset.kind === "video" && (
        <span className="absolute bottom-2 right-2 grid size-8 place-items-center sm:bottom-3 sm:right-3 sm:size-10 rounded-full bg-yellow text-navy">
          <Play className="size-3.5 sm:size-4" />
        </span>
      )}
    </button>
  );
}

export function EmptyFolder({ folder }: { folder: string }) {
  return (
    <div className="grid place-items-center rounded-[22px] border-2 border-dashed border-blue/30 bg-mist px-6 py-16 text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-blue-ink">Coming soon</p>
      <p className="mt-2 text-muted">
        Add files to <code className="font-mono text-navy">/public/{folder}</code> and redeploy.
      </p>
    </div>
  );
}
