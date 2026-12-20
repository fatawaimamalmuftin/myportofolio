import { useEffect, useRef } from "react";

const FIELD_SELECTOR = "input, textarea, select, [contenteditable]:not([contenteditable='false'])";
const INTERACTIVE_SELECTOR = "a, button, .project-card, .skill-tag";

function isTextField(target) {
  return target instanceof Element && Boolean(target.closest(FIELD_SELECTOR));
}

function InteractiveCursor() {
  const rootRef = useRef(null);
  const auraRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const labelRef = useRef(null);
  const labelTextRef = useRef("");

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return undefined;

    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = rootRef.current;
    const aura = auraRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    const shell = root?.closest(".site-shell");
    if (!root || !aura || !ring || !dot || !label || !shell) return undefined;

    const pointer = { x: 0, y: 0 };
    let frameId = 0;
    let active = false;
    let visible = false;
    let interactive = false;
    let pressed = false;
    let activeCard = null;
    let cardRect = null;

    const setRootClass = (name, on) => {
      root.classList.toggle(name, on);
    };

    const clearCard = () => {
      if (!activeCard) return;
      activeCard.style.removeProperty("--spotlight-x");
      activeCard.style.removeProperty("--spotlight-y");
      activeCard.classList.remove("is-spotlight-active");
      activeCard = null;
      cardRect = null;
    };

    const resetVisual = () => {
      interactive = false;
      pressed = false;
      shell.classList.remove("has-native-cursor");
      labelTextRef.current = "";
      label.textContent = "";
      setRootClass("is-interactive", false);
      setRootClass("is-pressed", false);
      setRootClass("is-label", false);
      clearCard();
    };

    const render = () => {
      frameId = 0;
      const transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
      root.style.transform = transform;

      if (activeCard && cardRect) {
        const localX = Math.min(Math.max(pointer.x - cardRect.left, 0), cardRect.width);
        const localY = Math.min(Math.max(pointer.y - cardRect.top, 0), cardRect.height);
        activeCard.style.setProperty("--spotlight-x", `${localX}px`);
        activeCard.style.setProperty("--spotlight-y", `${localY}px`);
      }
    };

    const scheduleRender = () => {
      if (frameId || !active) return;
      frameId = window.requestAnimationFrame(render);
    };

    const cacheCard = (card) => {
      activeCard = card;
      cardRect = card.getBoundingClientRect();
      card.classList.add("is-spotlight-active");
    };

    const updateTargets = (target) => {
      const field = isTextField(target);
      setRootClass("is-field", field);
      shell.classList.toggle("has-native-cursor", field);

      const card = target instanceof Element ? target.closest(".project-card") : null;
      const nextInteractive = Boolean(
        target instanceof Element && target.closest(INTERACTIVE_SELECTOR)
      );
      if (nextInteractive !== interactive) {
        interactive = nextInteractive;
        setRootClass("is-interactive", interactive);
      }

      if (card !== activeCard) {
        clearCard();
        if (card) cacheCard(card);
      }

      const labelHost = target instanceof Element ? target.closest("[data-cursor-label]") : null;
      const nextLabel = labelHost ? labelHost.getAttribute("data-cursor-label") || "" : "";
      if (nextLabel !== labelTextRef.current) {
        labelTextRef.current = nextLabel;
        label.textContent = nextLabel;
        setRootClass("is-label", Boolean(nextLabel));
      }
    };

    const hide = () => {
      visible = false;
      setRootClass("is-visible", false);
      clearCard();
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch") {
        hide();
        resetVisual();
        return;
      }
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!visible) {
        visible = true;
        setRootClass("is-visible", true);
      }
      updateTargets(event.target);
      scheduleRender();
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === "touch") return;
      pressed = true;
      setRootClass("is-pressed", true);
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      scheduleRender();
    };

    const handlePointerUp = () => {
      if (!pressed) return;
      pressed = false;
      setRootClass("is-pressed", false);
    };

    const handlePointerLeave = (event) => {
      if (event.relatedTarget) return;
      hide();
      resetVisual();
    };

    const handleWindowBlur = () => {
      hide();
      resetVisual();
    };

    const handleScrollOrResize = () => {
      if (!activeCard) return;
      cardRect = activeCard.getBoundingClientRect();
      scheduleRender();
    };

    const teardown = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      active = false;
      visible = false;
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointercancel", handlePointerUp);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      root.className = "interactive-cursor";
      root.style.removeProperty("transform");
      shell.classList.remove("has-interactive-cursor", "has-native-cursor");
      label.textContent = "";
      clearCard();
      activeCard = null;
      cardRect = null;
      pressed = false;
      interactive = false;
      labelTextRef.current = "";
    };

    const start = () => {
      if (active) return;
      active = true;
      shell.classList.add("has-interactive-cursor");
      resetVisual();
      document.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("pointerdown", handlePointerDown, { passive: true });
      document.addEventListener("pointerup", handlePointerUp, { passive: true });
      document.addEventListener("pointercancel", handlePointerUp, { passive: true });
      document.documentElement.addEventListener("pointerleave", handlePointerLeave);
      window.addEventListener("blur", handleWindowBlur);
      window.addEventListener("scroll", handleScrollOrResize, { passive: true });
      window.addEventListener("resize", handleScrollOrResize, { passive: true });
    };

    const evaluate = () => {
      const enabled = hoverQuery.matches && !motionQuery.matches;
      if (enabled) {
        start();
      } else {
        teardown();
      }
    };

    evaluate();

    const handleChange = () => evaluate();
    if (typeof hoverQuery.addEventListener === "function") {
      hoverQuery.addEventListener("change", handleChange);
      motionQuery.addEventListener("change", handleChange);
    } else if (typeof hoverQuery.addListener === "function") {
      hoverQuery.addListener(handleChange);
      motionQuery.addListener(handleChange);
    }

    return () => {
      teardown();
      if (typeof hoverQuery.removeEventListener === "function") {
        hoverQuery.removeEventListener("change", handleChange);
        motionQuery.removeEventListener("change", handleChange);
      } else if (typeof hoverQuery.removeListener === "function") {
        hoverQuery.removeListener(handleChange);
        motionQuery.removeListener(handleChange);
      }
    };
  }, []);

  return (
    <div className="interactive-cursor" ref={rootRef} aria-hidden="true">
      <span className="cursor-aura" ref={auraRef} />
      <span className="cursor-ring" ref={ringRef} />
      <span className="cursor-dot" ref={dotRef} />
      <span className="cursor-label" ref={labelRef} />
    </div>
  );
}

export default InteractiveCursor;
