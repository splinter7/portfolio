"use client";

import Image, { type StaticImageData } from "next/image";
import type { ProjectMeta } from "../projects/content";
import shotJCarousel from "@/public/images/projects/jcarousel.jpg";
import shotWasps from "@/public/images/projects/react-wasps.jpg";
import shotBpm from "@/public/images/projects/audio-bpm-detector.jpg";
import shotAtlas from "@/public/images/projects/ATLAS-Financial-cover.jpg";
import shotPalate from "@/public/images/projects/palate.jpg";
import {
  StyledBrowser,
  StyledBrowserBar,
  StyledBrowserDots,
  StyledBrowserAddress,
  StyledBrowserView,
  StyledCodeView,
  StyledCodeFile,
  StyledCodeBody,
  StyledCodeLine,
  StyledTitleView,
} from "./styled/CoverStyles";

// Screenshots of each live site, by project slug (the content/projects
// filename). Sources live in public/images/projects: 2560×1600 (a 1280×800
// viewport at 2× density), captured from the live site. next/image serves
// each device a resized WebP/AVIF, so the large source costs nothing extra.
const SCREENSHOTS: Record<string, StaticImageData> = {
  jcarousel: shotJCarousel,
  "react-wasps": shotWasps,
  "audio-bpm-detector": shotBpm,
  "atlas-financial": shotAtlas,
  palate: shotPalate,
};

// Covers served from the project's own live site instead of a local file.
// Ronin Zero's cover is its hero key art, which the live site already hosts.
const REMOTE_SHOTS: Record<string, string> = {
  "ronin-zero": "https://ronin-zero-xi.vercel.app/assets/img/hero-poster.webp",
};

// How wide the image is drawn, so the browser picks the right file size.
// Spread: the cover column of the home page grid (~440px on desktop, full
// width when stacked). Hero: the right half of the case study's split header
// (~520px on desktop, full width once it stacks below 960px).
const SIZES = {
  spread: "(max-width: 768px) calc(100vw - 40px), (max-width: 960px) 55vw, 440px",
  hero: "(max-width: 768px) calc(100vw - 40px), (max-width: 960px) calc(100vw - 64px), 520px",
};

// Address bar text for projects with no public site or repo.
const LOCAL_ADDRESSES: Record<string, string> = {
  palate: "localhost:4321",
};

// "https://j-carousel.vercel.app/" -> "j-carousel.vercel.app"
const address = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");

// The project in a minimal browser window. The address bar shows the live
// site, or the repo when there isn't one. The view shows, in order of
// preference: a screenshot, the project's coverCode excerpt, its title.
type Props = {
  project: ProjectMeta;
  /** "hero" (case study page header): the screenshot preloads and loads
   *  eagerly as the page's main image. Every cover is 16:10. */
  variant?: "spread" | "hero";
};

export default function ProjectCover({ project, variant = "spread" }: Props) {
  const { slug, title, live, source, coverCode } = project;
  const shot = SCREENSHOTS[slug] ?? REMOTE_SHOTS[slug];

  return (
    <StyledBrowser>
      <StyledBrowserBar>
        <StyledBrowserDots>
          <span />
        </StyledBrowserDots>
        <StyledBrowserAddress>{address(live ?? source ?? LOCAL_ADDRESSES[slug] ?? "")}</StyledBrowserAddress>
      </StyledBrowserBar>
      <StyledBrowserView>
        {shot ? (
          <Image
            src={shot}
            alt={`Screenshot of ${title}`}
            fill
            sizes={SIZES[variant]}
            quality={85}
            // Static imports carry their own blur preview; remote URLs don't.
            placeholder={typeof shot === "string" ? "empty" : "blur"}
            // The case study hero is the page's main image: preload it and
            // load it immediately. Home page spreads lazy-load as you scroll.
            preload={variant === "hero"}
            loading={variant === "hero" ? "eager" : "lazy"}
            fetchPriority={variant === "hero" ? "high" : "auto"}
          />
        ) : coverCode ? (
          <StyledCodeView>
            <StyledCodeFile>{coverCode.file}</StyledCodeFile>
            <StyledCodeBody>
              {coverCode.lines.map((line, i) => (
                <StyledCodeLine
                  key={i}
                  $highlight={coverCode.highlight.includes(i)}
                  $comment={line.trimStart().startsWith("//")}
                >
                  {line || " "}
                </StyledCodeLine>
              ))}
            </StyledCodeBody>
          </StyledCodeView>
        ) : (
          <StyledTitleView>{title}</StyledTitleView>
        )}
      </StyledBrowserView>
    </StyledBrowser>
  );
}
