"use client";

import { useState, useEffect } from "react";
import styles from "./Hero.module.css";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    ),
    title: "80+ Happy Clients",
    desc: "Leaders are being asked to be a speedy strategic partner in enabling."
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        <path d="M2 12h20"></path>
      </svg>
    ),
    title: "Best Recruitment Solutions",
    desc: "Helping businesses find the right talent quickly and efficiently."
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
      </svg>
    ),
    title: "Temporary & Permanent Staffing",
    desc: "Reliable staffing solutions for businesses worldwide."
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
        <polyline points="2 17 12 22 22 17"></polyline>
        <polyline points="2 12 12 17 22 12"></polyline>
      </svg>
    ),
    title: "Find Your Perfect Candidate",
    desc: "Connecting you with skilled talent for your business needs."
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Auto-slide every 5 seconds

    return () => clearInterval(timer);
  }, []);

  const handleCardClick = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className={styles.heroSection}>
      <Image
        src="/home.webp"
        alt="Staff Spectrum Office Background"
        fill
        sizes="100vw"
        priority
        className={`${styles.bgImage} ${styles.desktopBg}`}
      />
      <Image
        src="/home-mobile.png"
        alt="Staff Spectrum Office Background Mobile"
        fill
        sizes="100vw"
        priority
        className={`${styles.bgImage} ${styles.mobileBg}`}
      />

      {/* Brighter, less moody gradient overlay for readability while keeping the original image vibrant */}
      <div className={styles.overlay}></div>

      <div className={`container ${styles.contentContainer}`}>

        {/* Left Column: Subtitle and dynamic slideshow card */}
        <div className={styles.leftCol}>
          {/* Subtitle */}
          <div className={styles.subtitleContainer}>
            <p className={styles.subtitleText}>
              MODERN BRANDS NEED AN AGILE AGENCY PARTNER TO DRIVE CLARITY, GROWTH, AND DIGITAL IMPACT.
            </p>
            <div className={styles.subtitleLine}></div>
          </div>

          {/* Dynamic Slideshow Card - clickable to advance slides */}
          <div 
            className={styles.statCard} 
            onClick={handleCardClick}
            style={{ cursor: "pointer" }}
            title="Click card to see next slide"
          >
            {/* key={currentSlide} automates the keyframe transition reset instantly on slide change */}
            <div key={currentSlide} className={styles.statCardContent}>
              <div>
                {/* Stat Icon */}
                <div className={styles.statIconContainer}>
                  {slides[currentSlide].icon}
                </div>

                {/* Main Title */}
                <h3 className={styles.statCardTitle}>
                  {slides[currentSlide].title}
                </h3>

                <div className={styles.statDivider}></div>
              </div>

              {/* Description */}
              <p className={styles.statText}>
                {slides[currentSlide].desc}
              </p>
            </div>

            {/* Premium Slide Indicators */}
            <div className={styles.slideIndicators}>
              {slides.map((_, index) => (
                <button 
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation(); // Prevents double slide advances from card click bubbling
                    setCurrentSlide(index);
                  }}
                  className={`${styles.indicator} ${index === currentSlide ? styles.activeIndicator : ""}`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Giant Title, Description, and Action Button */}
        <div className={styles.rightCol}>
          <div className={styles.mainTitleGroup}>
            {/* Giant Bold Title */}
            <h1 className={styles.title}>
              Plan. Build.<br />
              <span className={styles.serifItalic}>Perform.</span>
            </h1>

            {/* Description */}
            <p className={styles.descriptionText}>
              Think strategically, and deliver measurable business results.
            </p>

            {/* Dark/White pill button matching Start Project button */}
            <Link href="/contact-us">
              <button className={styles.startBtn}>
                <span>Get in Touch</span>
                <span className={styles.arrowCircle}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </span>
              </button>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
