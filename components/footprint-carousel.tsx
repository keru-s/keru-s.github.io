"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

type FootprintCarouselProps = {
  images: string[];
  imageAlt: string;
};

const AUTOPLAY_INTERVAL_MS = 4000;

export function FootprintCarousel({ images, imageAlt }: FootprintCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [motionOptIn, setMotionOptIn] = useState(false);

  const imageCount = images.length;
  const autoplayEnabled = !userPaused && (!reducedMotion || motionOptIn);
  const shouldAutoplay = imageCount > 1 && autoplayEnabled && !interactionPaused;

  const showImageAtIndex = (nextIndex: number) => {
    setActiveIndex((nextIndex + imageCount) % imageCount);
  };

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setReducedMotion(media.matches);
      if (media.matches) setMotionOptIn(false);
    };
    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!shouldAutoplay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % imageCount);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldAutoplay, imageCount]);

  if (!imageCount) return null;

  const toggleAutoplay = () => {
    if (autoplayEnabled) {
      setUserPaused(true);
    } else {
      setUserPaused(false);
      setMotionOptIn(true);
    }
  };

  return (
    <div
      className="talk-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={imageAlt}
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocus={() => setInteractionPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteractionPaused(false);
      }}
    >
      <div className="carousel-slide is-active" key={images[activeIndex]} role="group" aria-roledescription="slide" aria-label={`第 ${activeIndex + 1} 张，共 ${imageCount} 张`}>
        <Image src={images[activeIndex]} alt={`${imageAlt}，第 ${activeIndex + 1} 张`} fill sizes="(max-width: 736px) 100vw, 580px" loading="lazy" />
      </div>
      <span className="carousel-counter" aria-hidden="true">{activeIndex + 1} / {imageCount}</span>
      <div className="carousel-controls">
        <button type="button" onClick={() => showImageAtIndex(activeIndex - 1)} aria-label="上一张图片"><ChevronLeft size={20} /></button>
        <button type="button" onClick={() => showImageAtIndex(activeIndex + 1)} aria-label="下一张图片"><ChevronRight size={20} /></button>
      </div>
      <div className="carousel-markers" aria-label="选择图片">
        {images.map((imageSrc, index) => (
          <button key={imageSrc} type="button" onClick={() => showImageAtIndex(index)} aria-label={`查看第 ${index + 1} 张图片`} aria-current={index === activeIndex ? "true" : undefined} />
        ))}
      </div>
      <button className="carousel-autoplay" type="button" onClick={toggleAutoplay} aria-label={autoplayEnabled ? "暂停自动轮播" : "开始自动轮播"}>
        {autoplayEnabled ? <Pause size={14} /> : <Play size={14} />}
      </button>
      <p className="visually-hidden" role="status" aria-live="polite">第 {activeIndex + 1} 张，共 {imageCount} 张</p>
    </div>
  );
}
