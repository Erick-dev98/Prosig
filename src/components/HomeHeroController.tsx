"use client";

import { useEffect } from "react";

export function HomeHeroController() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("#prosig-home-hero");
    if (!root) return;

    const slides = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-slide]"));
    const controls = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-hero-slide-to]"));
    if (slides.length < 2 || controls.length !== slides.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeIndex = Math.max(0, slides.findIndex((slide) => slide.dataset.active === "true"));
    let timer: number | undefined;
    let isHovered = false;
    let hasFocus = false;

    const stop = () => {
      if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };

    const showSlide = (index: number) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.dataset.active = String(slideIndex === activeIndex);
      });
      controls.forEach((control, controlIndex) => {
        control.setAttribute("aria-pressed", String(controlIndex === activeIndex));
      });
    };

    const start = () => {
      stop();
      if (reducedMotion.matches || isHovered || hasFocus) return;
      timer = window.setInterval(() => showSlide(activeIndex + 1), 6500);
    };

    const handleControlClick = (event: Event) => {
      const control = event.currentTarget as HTMLButtonElement;
      const index = Number(control.dataset.heroSlideTo);
      if (Number.isInteger(index)) showSlide(index);
      start();
    };

    const handlePointerEnter = () => {
      isHovered = true;
      stop();
    };

    const handlePointerLeave = () => {
      isHovered = false;
      start();
    };

    const handleFocusIn = () => {
      hasFocus = true;
      stop();
    };

    const handleFocusOut = (event: FocusEvent) => {
      if (!root.contains(event.relatedTarget as Node | null)) {
        hasFocus = false;
        start();
      }
    };

    const handleMotionChange = () => start();

    controls.forEach((control) => control.addEventListener("click", handleControlClick));
    root.addEventListener("mouseenter", handlePointerEnter);
    root.addEventListener("mouseleave", handlePointerLeave);
    root.addEventListener("focusin", handleFocusIn);
    root.addEventListener("focusout", handleFocusOut);
    reducedMotion.addEventListener("change", handleMotionChange);
    start();

    return () => {
      stop();
      controls.forEach((control) => control.removeEventListener("click", handleControlClick));
      root.removeEventListener("mouseenter", handlePointerEnter);
      root.removeEventListener("mouseleave", handlePointerLeave);
      root.removeEventListener("focusin", handleFocusIn);
      root.removeEventListener("focusout", handleFocusOut);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return null;
}
