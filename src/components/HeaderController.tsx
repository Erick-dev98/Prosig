"use client";

import { useEffect } from "react";

export function HeaderController() {
  useEffect(() => {
    const header = document.getElementById("prosig-header");
    const toggle = header?.querySelector<HTMLButtonElement>(
      ".prosig-header__toggle",
    );
    const nav = header?.querySelector<HTMLElement>(".prosig-header__nav");

    if (!header || !toggle || !nav) return;

    const links = Array.from(
      header.querySelectorAll<HTMLAnchorElement>(".prosig-header__link"),
    );

    const updateScrollState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };

    const closeMenu = () => {
      header.classList.remove("is-open");
      document.body.classList.remove("prosig-menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    };

    const toggleMenu = (event: MouseEvent) => {
      event.stopPropagation();
      if (header.classList.contains("is-open")) {
        closeMenu();
      } else {
        header.classList.add("is-open");
        document.body.classList.add("prosig-menu-open");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close menu");
      }
    };

    const closeOnBackdrop = (event: MouseEvent) => {
      if (header.classList.contains("is-open") && event.target === header) {
        closeMenu();
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    const closeOnDesktopResize = () => {
      if (window.innerWidth > 1100) closeMenu();
    };

    const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
    for (const link of links) {
      const linkPath = new URL(link.href).pathname.replace(/\/$/, "") || "/";
      link.classList.toggle("is-active", linkPath === currentPath);
      link.addEventListener("click", closeMenu);
    }

    toggle.addEventListener("click", toggleMenu);
    header.addEventListener("click", closeOnBackdrop);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", closeOnDesktopResize);
    document.addEventListener("keydown", closeOnEscape);
    updateScrollState();

    return () => {
      toggle.removeEventListener("click", toggleMenu);
      header.removeEventListener("click", closeOnBackdrop);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", closeOnDesktopResize);
      document.removeEventListener("keydown", closeOnEscape);
      for (const link of links) link.removeEventListener("click", closeMenu);
      document.body.classList.remove("prosig-menu-open");
    };
  }, []);

  return null;
}
