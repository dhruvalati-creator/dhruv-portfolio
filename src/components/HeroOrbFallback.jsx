import React from 'react';

export default function HeroOrbFallback() {
  return (
    <div className="hero-visual-stage" aria-hidden="true">
      <div className="hero-visual-aura" />
      <div className="hero-orbit-ring hero-orbit-ring--1">
        <span className="hero-orbit-sat" />
      </div>
      <div className="hero-orbit-ring hero-orbit-ring--2">
        <span className="hero-orbit-sat hero-orbit-sat--pink" />
      </div>
      <div className="hero-orbit-ring hero-orbit-ring--3" />
      <div className="hero-fallback-orb" />
    </div>
  );
}
