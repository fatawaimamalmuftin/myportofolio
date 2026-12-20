import { useEffect } from "react";

const MAGNET_SELECTOR = ".button, .project-quickview-button, .project-link, .nav-contact";

function usePortfolioMotion() {
  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return undefined;

    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const header = document.querySelector(".site-header");

    let active = false;
    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let activeCard = null;
    let activeCardRect = null;
    let activeMagnet = null;
    let activeMagnetRect = null;

    const clearCard = () => {
      if (!activeCard) return;
      activeCard.classList.remove("is-tilting");
      [
        "--card-tilt-x",
        "--card-tilt-y",
        "--spotlight-x",
        "--spotlight-y",
        "--media-shift-x",
        "--media-shift-y",
      ].forEach((property) => activeCard.style.removeProperty(property));
      activeCard = null;
      activeCardRect = null;
    };

    const clearMagnet = () => {
      if (!activeMagnet) return;
      activeMagnet.classList.remove("is-magnetized");
      activeMagnet.style.removeProperty("--magnet-x");
      activeMagnet.style.removeProperty("--magnet-y");
      activeMagnet = null;
      activeMagnetRect = null;
    };

    const render = () => {
      frameId = 0;

      if (activeCard && activeCardRect?.width && activeCardRect?.height) {
        const x = Math.max(0, Math.min(activeCardRect.width, pointerX - activeCardRect.left));
        const y = Math.max(0, Math.min(activeCardRect.height, pointerY - activeCardRect.top));
        const normalizedX = x / activeCardRect.width;
        const normalizedY = y / activeCardRect.height;

        activeCard.style.setProperty("--spotlight-x", x.toFixed(1) + "px");
        activeCard.style.setProperty("--spotlight-y", y.toFixed(1) + "px");
        activeCard.style.setProperty("--card-tilt-x", ((0.5 - normalizedY) * 5.5).toFixed(2) + "deg");
        activeCard.style.setProperty("--card-tilt-y", ((normalizedX - 0.5) * 6.5).toFixed(2) + "deg");
        activeCard.style.setProperty("--media-shift-x", ((0.5 - normalizedX) * 10).toFixed(2) + "px");
        activeCard.style.setProperty("--media-shift-y", ((0.5 - normalizedY) * 8).toFixed(2) + "px");
      }

      if (activeMagnet && activeMagnetRect?.width && activeMagnetRect?.height) {
        const deltaX = pointerX - (activeMagnetRect.left + activeMagnetRect.width / 2);
        const deltaY = pointerY - (activeMagnetRect.top + activeMagnetRect.height / 2);
        const magnetX = Math.max(-5, Math.min(5, deltaX * 0.16));
        const magnetY = Math.max(-4, Math.min(4, deltaY * 0.16));
        activeMagnet.style.setProperty("--magnet-x", magnetX.toFixed(2) + "px");
        activeMagnet.style.setProperty("--magnet-y", magnetY.toFixed(2) + "px");
      }
    };

    const scheduleRender = () => {
      if (!frameId && active) frameId = window.requestAnimationFrame(render);
    };

    const resetPointerTargets = () => {
      clearCard();
      clearMagnet();
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch") {
        resetPointerTargets();
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      const nextCard = target?.closest(".project-card") || null;
      const nextMagnet = target?.closest(MAGNET_SELECTOR) || null;

      if (nextCard !== activeCard) {
        clearCard();
        if (nextCard) {
          activeCard = nextCard;
          activeCardRect = nextCard.getBoundingClientRect();
          activeCard.classList.add("is-tilting");
        }
      }

      if (nextMagnet !== activeMagnet) {
        clearMagnet();
        if (nextMagnet) {
          activeMagnet = nextMagnet;
          activeMagnetRect = nextMagnet.getBoundingClientRect();
          activeMagnet.classList.add("is-magnetized");
        }
      }

      pointerX = event.clientX;
      pointerY = event.clientY;
      scheduleRender();
    };

    const handlePointerLeave = () => {
      resetPointerTargets();
    };

    const handleScroll = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 36);
      if (activeCard) activeCardRect = activeCard.getBoundingClientRect();
      if (activeMagnet) activeMagnetRect = activeMagnet.getBoundingClientRect();
      scheduleRender();
    };

    const handleResize = () => {
      if (activeCard) activeCardRect = activeCard.getBoundingClientRect();
      if (activeMagnet) activeMagnetRect = activeMagnet.getBoundingClientRect();
      scheduleRender();
    };

    const teardown = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      active = false;
      resetPointerTargets();
      document.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("blur", handlePointerLeave);
      header?.classList.remove("is-scrolled");
    };

    const start = () => {
      if (active) return;
      active = true;
      document.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", handlePointerLeave);
      window.addEventListener("scroll", handleScroll, { passive: true });
      window.addEventListener("resize", handleResize, { passive: true });
      window.addEventListener("blur", handlePointerLeave);
      handleScroll();
    };

    const evaluateMotion = () => {
      if (hoverQuery.matches && !motionQuery.matches) start();
      else teardown();
    };

    evaluateMotion();
    hoverQuery.addEventListener("change", evaluateMotion);
    motionQuery.addEventListener("change", evaluateMotion);

    return () => {
      teardown();
      hoverQuery.removeEventListener("change", evaluateMotion);
      motionQuery.removeEventListener("change", evaluateMotion);
    };
  }, []);
}

export default usePortfolioMotion;
