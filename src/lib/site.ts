import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";

const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";
const normalizedBasePath = configuredBasePath.replace(/^\/+|\/+$/g, "");

export const BASE_PATH = normalizedBasePath ? `/${normalizedBasePath}` : "";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/+$/, "");
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export function sitePath(route: string): string {
  const pathname = route.startsWith("/") ? route : `/${route}`;
  return `${BASE_PATH}${pathname}` || "/";
}

export const pageContent = {
  home: {
    source: "prosig-home.html",
    route: "/",
    title: "ProSig Limited | Vehicle, Car Hire & Property Services",
    description:
      "ProSig Limited offers car wrapping, car tints, paint protection film, lost key programming, car hire, and real estate management in Kenya.",
  },
  about: {
    source: "prosig-about.html",
    route: "/about-us/",
    title: "About Us",
    description:
      "Learn about ProSig Limited and its vehicle styling, protection, car hire, and real estate management services.",
  },
  services: {
    source: "prosig-services.html",
    route: "/services/",
    title: "Services",
    description:
      "Explore car wrapping, car tints, paint protection film, lost key programming, car hire, and real estate management from ProSig.",
  },
  industries: {
    source: "prosig-industries.html",
    route: "/industries-served/",
    title: "Industries Served",
    description:
      "Services for vehicle owners, car hire customers, businesses, and residential and commercial property owners.",
  },
  why: {
    source: "prosig-why.html",
    route: "/why-choose-prosig/",
    title: "Why Choose ProSig",
    description:
      "Discover ProSig's approach to car styling, vehicle care, car hire, real estate management, and customer service.",
  },
  faqs: {
    source: "prosig-faqs.html",
    route: "/faqs/",
    title: "FAQs",
    description:
      "Answers to common questions about car wrapping, car tints, paint protection film, key programming, car hire, and property management.",
  },
  contact: {
    source: "prosig-contact.html",
    route: "/contact-us/",
    title: "Contact Us",
    description:
      "Contact ProSig Limited in Nairobi about car wrapping, car tints, paint protection film, key programming, car hire, and real estate management.",
  },
} as const;

export type PageKey = keyof typeof pageContent;

function prepareMarkup(markup: string): string {
  const prepared = markup
    .replace(/<!--([\s\S]*?)-->/g, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, "")
    .replace(/\/assets\/images\/([a-z0-9_.-]+)/gi, (_match, filename: string) =>
      sitePath(`/assets/images/${filename}`),
    )
    .replace(
      /https?:\/\/(?:drwashlaundromats\.co\.ke|afripixelprojects\.com)\/prosig\/wp-content\/uploads\/2026\/08\/([^\s"')]+)/gi,
      (_match, filename: string) => {
        const folder = filename.toLowerCase().startsWith("prosig-logo-")
          ? "logo"
          : "images";
        return sitePath(`/assets/${folder}/${filename}`);
      },
    )
    .replace(/href=(["'])\/prosig(?:\/([^"']*))?\1/gi, (_match, quote: string, suffix?: string) => {
      const route = suffix ? `/${suffix}` : "/";
      return `href=${quote}${sitePath(route)}${quote}`;
    });

  return prepared;
}

export function loadPageMarkup(page: PageKey): string {
  const source = pageContent[page].source;
  const sourcePath = path.join(process.cwd(), "src", "content", "pages", source);
  return prepareMarkup(readFileSync(sourcePath, "utf8"));
}

export function loadSharedMarkup(source: "prosig-header.html" | "prosig-footer.html"): string {
  const sourcePath = path.join(process.cwd(), "src", "content", source);
  const markup = prepareMarkup(readFileSync(sourcePath, "utf8"));

  if (source === "prosig-footer.html") {
    return markup.replace(
      '<span id="prosig-footer-year"></span>',
      `<span id="prosig-footer-year">${new Date().getFullYear()}</span>`,
    );
  }

  return markup;
}

export function createPageMetadata(page: PageKey): Metadata {
  const details = pageContent[page];
  const isHome = page === "home";
  const canonical = SITE_URL
    ? new URL(sitePath(details.route), `${SITE_URL}/`).toString()
    : undefined;
  const title = isHome
    ? { absolute: details.title }
    : details.title;

  return {
    title,
    description: details.description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type: "website",
      siteName: "ProSig Limited",
      title: details.title,
      description: details.description,
      ...(canonical ? { url: canonical } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: details.title,
      description: details.description,
    },
    robots: {
      index: ALLOW_INDEXING,
      follow: ALLOW_INDEXING,
    },
  };
}
