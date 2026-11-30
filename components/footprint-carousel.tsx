"use client";

import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

type FootprintCarouselProps = {
  images: string[];
  imageAlt: string;
};

type CarouselTransition = {
  to: number;
  requestId: number;
  ready: boolean;
};

type CarouselState = {
  activeIndex: number;
  activeReady: boolean;
  transition: CarouselTransition | null;
};

type CarouselAction =
  | { kind: "start"; to: number; requestId: number }
  | { kind: "cancel" }
  | { kind: "active-ready"; index: number }
  | { kind: "active-error"; index: number }
  | { kind: "pending-ready"; requestId: number }
  | { kind: "pending-error"; requestId: number }
  | { kind: "commit"; requestId: number };

const initialCarouselState: CarouselState = {
  activeIndex: 0,
  activeReady: false,
  transition: null
};

function carouselReducer(state: CarouselState, action: CarouselAction): CarouselState {
  switch (action.kind) {
    case "start":
      return { ...state, transition: { to: action.to, requestId: action.requestId, ready: false } };
    case "cancel":
      return { ...state, transition: null };
    case "active-ready":
      return action.index === state.activeIndex && !state.activeReady ? { ...state, activeReady: true } : state;
    case "active-error":
      return action.index === state.activeIndex && state.activeReady ? { ...state, activeReady: false } : state;
    case "pending-ready":
      return state.transition?.requestId === action.requestId
        ? { ...state, transition: { ...state.transition, ready: true } }
        : state;
    case "pending-error":
      return state.transition?.requestId === action.requestId ? { ...state, transition: null } : state;
    case "commit":
      return state.transition?.requestId === action.requestId && state.transition.ready
        ? { activeIndex: state.transition.to, activeReady: true, transition: null }
        : state;
    default: {
      const exhaustive: never = action;
      return exhaustive;
    }
  }
}

const AUTOPLAY_INTERVAL_MS = 4000;
const TRANSITION_DURATION_MS = 650;
const CAROUSEL_SIZES = "(max-width: 736px) calc(100vw - 2rem), 580px";

function getImageSrcSet(src: string) {
  const base = src.replace(/\.webp$/, "");
  return `${base}-640.webp 640w, ${base}-960.webp 960w, ${src} 1600w`;
}

export function FootprintCarousel({ images, imageAlt }: FootprintCarouselProps) {
  const [state, dispatch] = useReducer(carouselReducer, initialCarouselState);
  const [userPaused, setUserPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [motionOptIn, setMotionOptIn] = useState(false);
  const requestId = useRef(0);
  const preloadedIndices = useRef(new Set<number>());
  const checkedImages = useRef(new WeakSet<HTMLImageElement>());

  const imageCount = images.length;
  const autoplayEnabled = !userPaused && (!reducedMotion || motionOptIn);
  const shouldAutoplay = imageCount > 1 && autoplayEnabled && !interactionPaused;
  const indicatorIndex = state.transition?.to ?? state.activeIndex;

  const showImageAtIndex = useCallback((nextIndex: number) => {
    const normalized = (nextIndex + imageCount) % imageCount;
    if (normalized === state.activeIndex && state.transition === null) return;
    if (normalized === state.transition?.to) return;

    const nextRequestId = ++requestId.current;
    if (normalized === state.activeIndex) {
      dispatch({ kind: "cancel" });
    } else {
      dispatch({ kind: "start", to: normalized, requestId: nextRequestId });
    }
  }, [imageCount, state.activeIndex, state.transition]);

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
    if (!shouldAutoplay || state.transition || !state.activeReady) return;
    const timer = window.setTimeout(() => {
      showImageAtIndex(state.activeIndex + 1);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [shouldAutoplay, state, showImageAtIndex]);

  useEffect(() => {
    const transition = state.transition;
    if (!transition?.ready) return;
    const timer = window.setTimeout(() => {
      dispatch({ kind: "commit", requestId: transition.requestId });
    }, reducedMotion ? 0 : TRANSITION_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [state.transition, reducedMotion]);

  useEffect(() => {
    if (!state.activeReady || state.transition || imageCount < 2) return;
    const nextIndex = (state.activeIndex + 1) % imageCount;
    if (preloadedIndices.current.has(nextIndex)) return;

    const timer = window.setTimeout(() => {
      const image = new window.Image();
      preloadedIndices.current.add(nextIndex);
      image.decoding = "async";
      image.fetchPriority = "low";
      image.srcset = getImageSrcSet(images[nextIndex]);
      image.sizes = CAROUSEL_SIZES;
      image.src = images[nextIndex];
      void image.decode().catch(() => {
        preloadedIndices.current.delete(nextIndex);
      });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [state.activeReady, state.transition, state.activeIndex, imageCount, images]);

  if (!imageCount) return null;

  const toggleAutoplay = () => {
    if (autoplayEnabled) {
      setUserPaused(true);
    } else {
      setUserPaused(false);
      setMotionOptIn(true);
    }
  };

  const checkActiveImage = (index: number, image: HTMLImageElement) => {
    if (checkedImages.current.has(image)) return;
    checkedImages.current.add(image);
    void image.decode()
      .then(() => dispatch({ kind: "active-ready", index }))
      .catch(() => dispatch({ kind: "active-error", index }));
  };

  const checkPendingImage = ({ index, id, image }: { index: number; id: number; image: HTMLImageElement }) => {
    if (checkedImages.current.has(image)) return;
    checkedImages.current.add(image);
    void image.decode()
      .then(() => dispatch({ kind: "pending-ready", requestId: id }))
      .catch(() => dispatch({ kind: "pending-error", requestId: id }));
  };

  const layerIndexes = state.transition ? [state.activeIndex, state.transition.to] : [state.activeIndex];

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
      {layerIndexes.map((index) => {
        const transition = state.transition;
        const isPending = transition?.to === index;
        const isVisible = !isPending || transition.ready;
        return (
          <div
            className={`carousel-slide${isVisible ? " is-active" : ""}`}
            key={images[index]}
            role="group"
            aria-roledescription="slide"
            aria-label={`第 ${index + 1} 张，共 ${imageCount} 张`}
            aria-hidden={isPending ? !isVisible : transition?.ready ?? false}
          >
            <img
              src={images[index]}
              srcSet={getImageSrcSet(images[index])}
              sizes={CAROUSEL_SIZES}
              width={1600}
              height={1067}
              alt={`${imageAlt}，第 ${index + 1} 张`}
              loading={index === 0 && state.activeIndex === 0 && !isPending ? "lazy" : "eager"}
              decoding="async"
              ref={(image) => {
                if (!image?.complete) return;
                if (image.naturalWidth === 0) {
                  dispatch(isPending
                    ? { kind: "pending-error", requestId: transition.requestId }
                    : { kind: "active-error", index });
                  return;
                }
                if (isPending) checkPendingImage({ index, id: transition.requestId, image });
                else checkActiveImage(index, image);
              }}
              onLoad={(event) => {
                if (isPending) checkPendingImage({ index, id: transition.requestId, image: event.currentTarget });
                else checkActiveImage(index, event.currentTarget);
              }}
              onError={() => {
                dispatch(isPending
                  ? { kind: "pending-error", requestId: transition.requestId }
                  : { kind: "active-error", index });
              }}
            />
          </div>
        );
      })}
      <span className="carousel-counter" aria-hidden="true">{indicatorIndex + 1} / {imageCount}</span>
      <div className="carousel-controls">
        <button type="button" onClick={() => showImageAtIndex(indicatorIndex - 1)} aria-label="上一张图片"><ChevronLeft size={20} /></button>
        <button type="button" onClick={() => showImageAtIndex(indicatorIndex + 1)} aria-label="下一张图片"><ChevronRight size={20} /></button>
      </div>
      <div className="carousel-markers" aria-label="选择图片">
        {images.map((imageSrc, index) => (
          <button key={imageSrc} type="button" onClick={() => showImageAtIndex(index)} aria-label={`查看第 ${index + 1} 张图片`} aria-current={index === indicatorIndex ? "true" : undefined} />
        ))}
      </div>
      <button className="carousel-autoplay" type="button" onClick={toggleAutoplay} aria-label={autoplayEnabled ? "暂停自动轮播" : "开始自动轮播"}>
        {autoplayEnabled ? <Pause size={14} /> : <Play size={14} />}
      </button>
      <p className="visually-hidden" role="status" aria-live="polite">第 {state.activeIndex + 1} 张，共 {imageCount} 张</p>
    </div>
  );
}
