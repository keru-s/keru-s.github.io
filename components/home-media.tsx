"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Play, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { conferencePhoto } from "@/lib/photography";

// Native lazy loading still fetched the full gallery on high-DPI phones.
function MediaPreview({ children }: { children: ReactNode }) {
  const slot = useRef<HTMLSpanElement>(null);
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    if (!slot.current || !("IntersectionObserver" in window)) {
      setNearby(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearby(true);
      observer.disconnect();
    }, { rootMargin: "64px 0px" });
    observer.observe(slot.current);
    return () => observer.disconnect();
  }, []);

  return (
    <span className="media-preview" ref={slot}>
      {nearby ? children : <noscript>{children}</noscript>}
    </span>
  );
}

type MediaLinkProps = {
  href: string;
  title: string;
  label: string;
  className: string;
  children: ReactNode;
  media: ReactNode;
  footer: ReactNode;
  onStep?: (direction: number) => void;
};

function MediaLink({ href, title, label, className, children, media, footer, onStep }: MediaLinkProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        className={className}
        href={href}
        aria-label={label}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          if (!dialog.current?.showModal) return;
          event.preventDefault();
          setOpen(true);
          dialog.current.showModal();
        }}
      >
        {children}
      </a>
      <dialog
        ref={dialog}
        className="media-viewer"
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (!onStep || event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          onStep(event.key === "ArrowLeft" ? -1 : 1);
        }}
        onTouchStart={({ touches }) => {
          start.current = onStep && touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
        }}
        onTouchEnd={({ changedTouches }) => {
          if (!start.current || !onStep) return;
          const dx = changedTouches[0].clientX - start.current.x;
          const dy = changedTouches[0].clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > Math.max(48, Math.abs(dy))) onStep(dx < 0 ? 1 : -1);
        }}
      >
        <button type="button" className="viewer-close" aria-label="关闭" onClick={() => dialog.current?.close()}>
          <X aria-hidden="true" />
        </button>
        {open && media}
        <div className="viewer-caption">
          <span>{title}</span>
          {footer}
        </div>
      </dialog>
    </>
  );
}

type GalleryProps = {
  title: string;
  photos: string[];
  sizes: string;
};

export function ConferenceGallery({ title, photos, sizes }: GalleryProps) {
  const [index, setIndex] = useState(0);
  const count = photos.length;
  const photo = photos[index];
  const alt = `${title}现场，第 ${index + 1} 张`;
  const step = (delta: number) => setIndex((current) => (current + count + delta) % count);
  const pager = (
    <div className="photo-pager">
      <button type="button" aria-label="上一张照片" onClick={() => step(-1)}><ArrowLeft aria-hidden="true" /></button>
      <span aria-live="polite" aria-atomic="true">
        {String(index + 1).padStart(2, "0")} <span>/</span> {String(count).padStart(2, "0")}
      </span>
      <button type="button" aria-label="下一张照片" onClick={() => step(1)}><ArrowRight aria-hidden="true" /></button>
    </div>
  );
  return (
    <figure className="conference-gallery" aria-label={title}>
      <MediaLink
        className="conference-photo"
        href={photo}
        title={title}
        label={`放大查看${alt}`}
        onStep={step}
        media={<img {...conferencePhoto(photo, "(max-width: 1383px) 94vw, 1300px")} alt={alt} />}
        footer={pager}
      >
        <MediaPreview>
          <img {...conferencePhoto(photo, sizes)} loading="lazy" fetchPriority="low" decoding="async" alt={alt} />
        </MediaPreview>
        <span className="photo-zoom"><Expand size={17} aria-hidden="true" /></span>
      </MediaLink>
      <figcaption><strong>{title}</strong>{pager}</figcaption>
    </figure>
  );
}

export function PublicationImage({ image, title, label }: { image: string; title: string; label: string }) {
  return (
    <MediaLink
      className="publication-image"
      href={image}
      title={title}
      label={`查看${label}，${title}`}
      media={<img src={image} alt={title} />}
      footer={<a href={image} target="_blank" rel="noreferrer">查看原图 <ArrowUpRight size={16} /></a>}
    >
      {label}
    </MediaLink>
  );
}

type DemoProps = {
  children?: ReactNode;
  title: string;
  video: string;
  poster: string;
  duration: string;
  source: string;
};

export function DemoVideo({ title, video, poster, duration, source, children }: DemoProps) {
  return (
    <MediaLink
      className="demo-poster"
      href={video}
      title={title}
      label={`播放 ${title} 演示，${duration}`}
      media={
        <video src={video} poster={poster} width="1280" height="720" aria-label={`${title} 演示`} playsInline controls autoPlay>
          <a href={video}>打开演示视频</a>
        </video>
      }
      footer={<a href={source} target="_blank" rel="noreferrer">查看源码 <ArrowUpRight size={16} /></a>}
    >
      {children || (
        <MediaPreview>
          <img src={poster} width="1280" height="720" loading="lazy" fetchPriority="low" decoding="async" alt="" />
        </MediaPreview>
      )}
      <span className="demo-play">
        <span><Play size={17} strokeWidth={1.3} fill="currentColor" aria-hidden="true" /></span>
        {duration}
      </span>
    </MediaLink>
  );
}
