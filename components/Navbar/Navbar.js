"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""} ${menuOpen ? styles.navbarExpanded : ""}`}>
      <Link href="/" className={styles.logo}>
        <Image
          src="/logo.png"
          alt="Staff Spectrum logo"
          width={28}
          height={28}
          className={styles.logoIcon}
        />
        <span className={styles.logoText}>
          <strong className={styles.logoBrand}>Staff</strong>
          <span className={styles.logoSub}>spectrum</span>
        </span>
      </Link>
      
      <div className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ""}`}>
        <Link href="/" className={`${styles.navLink} ${pathname === "/" ? styles.active : ""}`}>Home</Link>
        <Link href="/about-us" className={`${styles.navLink} ${pathname === "/about-us" ? styles.active : ""}`}>About Us</Link>
        <Link href="/services" className={`${styles.navLink} ${pathname.startsWith("/services") ? styles.active : ""}`}>Services</Link>
        <Link href="/industries" className={`${styles.navLink} ${pathname === "/industries" ? styles.active : ""}`}>Industries</Link>
        <Link href="/careers" className={`${styles.navLink} ${pathname === "/careers" ? styles.active : ""}`}>Careers</Link>
        {menuOpen && (
          <Link href="/contact-us" className={styles.mobileContactBtnWrapper}>
            <button className={styles.contactBtn}>Contact Us</button>
          </Link>
        )}
      </div>

      <Link href="/contact-us" className={styles.desktopContactLink}>
        <button className={styles.contactBtn}>Contact Us</button>
      </Link>

      <button 
        className={`${styles.menuBtn} ${menuOpen ? styles.menuBtnActive : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle Navigation Menu"
        suppressHydrationWarning
      >
        {menuOpen ? "✕" : "☰"}
      </button>
    </nav>
  );
}
