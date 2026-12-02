import React from "react";
import Image from "next/image";
import TextAnatomy from "@/../public/assets/text_anatomy";

import Container from "./Container";
import { footerConfig } from "@/config/Footer";

/**
 * 16x16 tiled 8x8 Bayer ordered-dither threshold matrix (2x2 px per cell).
 * Used with feTile + feComponentTransfer to produce an authentic retro dither filter.
 */
const BAYER_8X8_DATA_URI =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABHElEQVR4nKXMkRPCUADA4S4IBkEQDIIgCIJgEAyCIAiCIAgGwSAIBkF3g8EgGAyCIAgGgyAIgiAIBkEQDIJgEATBoHvd+/0LDz79CsViUUiu66Jer2O73ULTNPi+j2aziSiKUFAOzuezkLrdLp7PJyzLwvV6Rb/fR5ZlsG0b6kG73RbSfr9HpVJBEATodDo4Ho/QdR3r9RrqwefzEdJ8PsftdsNwOESe51gsFng8HhiPx1APyuWykFarFVqtFuI4RqlUgud5aDQa2O12UA+SJBHSYDDA+/3GbDbD5XJBr9fD6/XCdDqFemCappBOpxNqtRo2mw0Mw8DhcEC1WkUYhlAPfr+fkJbLJdI0xWQywff7heM4uN/vGI1GUA7+0h19n7S9eGIAAAAASUVORK5CYII=";

const FOOTER_DITHER_FILTER_ID = "footer-dither-filter";

function FooterSideArtwork({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      data-side={side}
      className="pointer-events-none relative hidden flex-1 overflow-hidden select-none md:block"
    >
      <Image
        src="/assets/foother_assest.jfif"
        alt=""
        fill
        unoptimized
        sizes="33vw"
        className="object-cover object-center"
        style={{ filter: `url(#${FOOTER_DITHER_FILTER_ID})` }}
      />
    </div>
  );
}

export default function Footer() {
  return (
    <div className="border-currentColor/20 relative flex w-full items-stretch border-t border-b">
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="pointer-events-none fixed top-0 left-0 h-0 w-0 overflow-hidden opacity-0"
      >
        <defs>
          <filter
            id={FOOTER_DITHER_FILTER_ID}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={BAYER_8X8_DATA_URI}
              x="0"
              y="0"
              width="16"
              height="16"
              preserveAspectRatio="none"
              result="bayer-cell"
            />
            <feTile in="bayer-cell" result="bayer-tiled" />
            <feColorMatrix
              in="SourceGraphic"
              type="saturate"
              values="0.85"
              result="toned"
            />
            <feComposite
              in="toned"
              in2="bayer-tiled"
              operator="arithmetic"
              k1="0"
              k2="1"
              k3="0.4"
              k4="-0.2"
              result="dithered-raw"
            />
            <feComponentTransfer in="dithered-raw">
              <feFuncR type="discrete" tableValues="0 0.5 1" />
              <feFuncG type="discrete" tableValues="0 0.5 1" />
              <feFuncB type="discrete" tableValues="0 0.5 1" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <FooterSideArtwork side="left" />

      <Container className="border-currentColor/20 mb-20 shrink-0 border-r border-l py-8">
        <div className="flex flex-col items-center justify-center">
          <p className="text-secondary pb-20 text-center text-sm">
            {footerConfig.text} <b>{footerConfig.developer}</b> <br /> &copy;{" "}
            {new Date().getFullYear()}. {footerConfig.copyright}
          </p>
        </div>
        <div className="flex items-center justify-center select-none">
          <TextAnatomy />
        </div>
      </Container>

      <FooterSideArtwork side="right" />
    </div>
  );
}
