'use client';

import React from 'react';

interface SubpageVideoHeroProps {
  videoSrc: string;
  ariaLabel: string;
  title: string;
  gradientTitle: string;
  description: string;
}

export default function SubpageVideoHero({
  videoSrc,
  ariaLabel,
  title,
  gradientTitle,
  description,
}: SubpageVideoHeroProps) {
  return (
    <section className="ps-hero-section" aria-label={ariaLabel}>
      <video
        className="ps-hero-bg-video"
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <div className="ps-hero-video-scrim" aria-hidden="true" />

      <div className="ps-container ps-hero-foreground">
        <div className="ps-hero-content">
          <h1 className="ps-hero-headline">
            {title}
            <span className="ps-gradient-text">{gradientTitle}</span>
          </h1>

          <p className="ps-hero-description">{description}</p>
        </div>
      </div>
    </section>
  );
}
