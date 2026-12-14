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
    title: "ProSig Limited | GPS Tracking & Fleet Management",
    description:
      "ProSig Limited provides GPS vehicle tracking, fleet management, and automotive security solutions for businesses and individuals in Kenya.",
  },
  about: {
    source: "prosig-about.html",
    route: "/about-us/",
    title: "About Us",
    description:
      "Learn about ProSig Limited, its mission, values, and approach to vehicle security and fleet management.",
  },
  services: {
    source: "prosig-services.html",
    route: "/services/",
    title: "Services",
    description:
      "Explore GPS vehicle tracking, fleet management, fuel and axle monitoring, dashcams, alarms, and automotive security services from ProSig.",
  },
  industries: {
    source: "prosig-industries.html",
    route: "/industries-served/",
    title: "Industries Served",
    description:
      "GPS tracking and fleet solutions for transport, construction, security, institutions, agriculture, and private vehicle owners.",
  },
  why: {
    source: "prosig-why.html",
    route: "/why-choose-prosig/",
    title: "Why Choose ProSig",
    description:
      "Discover ProSig's experienced team, user-friendly tracking systems, tailored solutions, and focus on integrity and customer satisfaction.",
  },
  faqs: {
    source: "prosig-faqs.html",
    route: "/faqs/",
    title: "FAQs",
    description:
      "Answers to common questions about ProSig GPS tracking devices, installation, fleet monitoring, privacy, and support.",
  },
  contact: {
    source: "prosig-contact.html",
    route: "/contact-us/",
    title: "Contact Us",
    description:
      "Contact ProSig Limited in Nairobi for GPS tracking, fleet management, and automotive security enquiries.",
  },
} as const;

export type PageKey = keyof typeof pageContent;

function prepareMarkup(markup: string): string {
  const prepared = markup
    .replace(/<!--([\s\S]*?)-->/g, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, "")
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
