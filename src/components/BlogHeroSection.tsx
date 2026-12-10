'use client';

import React from 'react';

export default function BlogHeroSection() {
  return (
    <section className="ps-hero-section" aria-label="Blog & Insights Showreel Hero">
      <video
        className="ps-hero-bg-video"
        src="/vid1.mp4"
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
            Insights on Modern{' '}
            <span className="ps-gradient-text">Digital Craft</span>
          </h1>

          <p className="ps-hero-description">
            Deep dives, architectural perspectives, and growth engineering playbooks
            from the EliWeb technical and creative team.
          </p>
        </div>
      </div>
    </section>
  );
}
