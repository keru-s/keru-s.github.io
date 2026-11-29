const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector(".mobile-menu");

function setMenu(open) {
  if (!menuButton || !mobileMenu) return;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
  mobileMenu.hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
  menuButton.innerHTML = open
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 8h14M5 16h14"/></svg>';
}

menuButton?.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});

const finePointer = window.matchMedia("(pointer: fine)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (finePointer.matches && !reducedMotion.matches) {
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--light-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--light-y", `${event.clientY - bounds.top}px`);
    });
  });
}

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector(".carousel-track");
  const slides = Array.from(track.children);
  const previous = carousel.querySelector('[data-direction="previous"]');
  const next = carousel.querySelector('[data-direction="next"]');
  const autoplayButton = carousel.querySelector(".carousel-autoplay");
  const counter = carousel.querySelector(".carousel-counter");
  const markerNav = carousel.querySelector(".carousel-markers");
  const status = carousel.querySelector('[role="status"]');
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;
  let pending = null;
  let timer = null;
  let settleTimer = null;
  let userPaused = motionPreference.matches;
  let interactionPaused = false;

  const markers = slides.map((slide, index) => {
    const marker = document.createElement("button");
    marker.type = "button";
    marker.setAttribute("aria-label", `查看第 ${index + 1} 张图片`);
    marker.addEventListener("click", () => {
      goTo(index);
      restartAutoplay();
    });
    markerNav.append(marker);
    return marker;
  });

  function nearestIndex() {
    return Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
  }

  function update(index, announce = false) {
    current = index;
    counter.textContent = `${index + 1} / ${slides.length}`;
    markers.forEach((marker, markerIndex) => {
      if (markerIndex === index) marker.setAttribute("aria-current", "true");
      else marker.removeAttribute("aria-current");
    });
    if (announce) status.textContent = `第 ${index + 1} 张，共 ${slides.length} 张`;
  }

  function finishScroll() {
    pending = null;
    update(nearestIndex(), true);
  }

  function goTo(index) {
    const wrapped = (index + slides.length) % slides.length;
    if (wrapped === current && pending === null) return;
    pending = wrapped;
    update(wrapped);
    track.scrollTo({
      left: slides[wrapped].offsetLeft - track.offsetLeft,
      behavior: index < 0 || index >= slides.length || motionPreference.matches ? "instant" : "smooth"
    });
  }

  function stopAutoplay() {
    window.clearInterval(timer);
    timer = null;
  }

  function startAutoplay() {
    if (timer || userPaused || interactionPaused || document.hidden) return;
    timer = window.setInterval(() => goTo(current + 1), 4000);
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  function updateAutoplayButton() {
    autoplayButton.setAttribute("aria-label", userPaused ? "开始自动轮播" : "暂停自动轮播");
    autoplayButton.innerHTML = userPaused
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m9 5 10 7-10 7Z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>';
  }

  previous.addEventListener("click", () => { goTo(current - 1); restartAutoplay(); });
  next.addEventListener("click", () => { goTo(current + 1); restartAutoplay(); });
  autoplayButton.addEventListener("click", () => {
    userPaused = !userPaused;
    updateAutoplayButton();
    if (userPaused) stopAutoplay();
    else startAutoplay();
  });

  carousel.addEventListener("mouseenter", () => { interactionPaused = true; stopAutoplay(); });
  carousel.addEventListener("mouseleave", () => { interactionPaused = false; startAutoplay(); });
  carousel.addEventListener("focusin", () => { interactionPaused = true; stopAutoplay(); });
  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) {
      interactionPaused = false;
      startAutoplay();
    }
  });

  track.addEventListener("scroll", () => {
    if (pending === null) update(nearestIndex());
    if (!("onscrollend" in track)) {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(finishScroll, 140);
    }
  }, { passive: true });

  if ("onscrollend" in track) track.addEventListener("scrollend", finishScroll);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });
  motionPreference.addEventListener("change", (event) => {
    if (event.matches) {
      userPaused = true;
      updateAutoplayButton();
      stopAutoplay();
    }
  });

  update(0);
  updateAutoplayButton();
  startAutoplay();
});
