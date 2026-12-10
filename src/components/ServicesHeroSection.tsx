'use client';

import React from 'react';

export default function ServicesHeroSection() {
  return (
    <section className="ps-hero-section" aria-label="Services Showreel Hero">
      <video
        className="ps-hero-bg-video"
        src="/vid0.mp4"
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
            Engineering Scalable{' '}
            <span className="ps-gradient-text">Digital Systems</span>
          </h1>

          <p className="ps-hero-description">
            From high-performance Next.js platforms and mobile apps to cinematic brand
            storytelling and growth marketing — crafted end-to-end to scale your business.
          </p>
        </div>
      </div>
    </section>
  );
}
