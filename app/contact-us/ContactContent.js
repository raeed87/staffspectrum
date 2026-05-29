"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Link from "next/link";
import styles from "./contact.module.css";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const jobTitle = searchParams.get("job");

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Pre-populate if job query parameter is found
  useEffect(() => {
    if (jobTitle) {
      setMessage(
        `Hi! I would like to apply for the "${decodeURIComponent(jobTitle)}" position at Staff Spectrum. Please find my details and contact parameters enclosed.`
      );
    }
  }, [jobTitle]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate high-end server submission latency
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset form fields
      setName("");
      setEmail("");
      setMobile("");
      setMessage("");
    }, 1200);
  };

  if (isSubmitted) {
    return (
      <div className={styles.successWrapper}>
        <div className={styles.successIconWrapper}>
          <svg className={styles.successIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        <h3 className={styles.successTitle}>Message Sent!</h3>
        <p className={styles.successText}>
          Thank you for reaching out. An expert consultant from our recruiting team will contact you shortly.
        </p>
        <button 
          className={styles.successBtn} 
          onClick={() => setIsSubmitted(false)}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <>
      <h3 className={styles.formTitle}>Feed Back & Inquiries</h3>
      <p className={styles.formDesc}>
        Perfection requires focus. Tell us more about your hiring goals or career objectives, and let's craft a customized roadmap.
      </p>

      <form className={styles.contactForm} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="contact-name" className={styles.inputLabel}>Name</label>
          <input
            id="contact-name"
            type="text"
            className={styles.textInput}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            required
            autoComplete="name"
            suppressHydrationWarning
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="contact-email" className={styles.inputLabel}>Email Address</label>
          <input
            id="contact-email"
            type="email"
            className={styles.textInput}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            required
            autoComplete="email"
            suppressHydrationWarning
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="contact-mobile" className={styles.inputLabel}>Mobile Number</label>
          <input
            id="contact-mobile"
            type="tel"
            className={styles.textInput}
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            required
            autoComplete="tel"
            suppressHydrationWarning
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="contact-message" className={styles.inputLabel}>Message</label>
          <textarea
            id="contact-message"
            className={styles.textareaInput}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Provide context regarding your hiring goals, skillset, or inquiries..."
            required
            suppressHydrationWarning
          ></textarea>
        </div>

        <button 
          type="submit" 
          className={styles.submitBtn}
          disabled={isSubmitting}
          suppressHydrationWarning
        >
          {isSubmitting ? "Sending..." : "Submit Inquiry"}
        </button>
      </form>
    </>
  );
}

export default function ContactContent() {
  return (
    <>
      <Navbar />
      <main className={styles.contactPage}>
        {/* Dark Premium Hero Section */}
        <section className={styles.heroSection} id="contact-hero">
          <div className={`container ${styles.heroContainer}`}>
            <span className={styles.heroTag}>Get In Touch</span>
            <h1 className={styles.heroTitle}>
              <span>Contact Staff Spectrum</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Speak with our expert recruiters to discover how our custom-tailored HR consultancy and executive search solutions can support your business objectives.
            </p>
            <Link href="/careers">
              <button className={styles.heroBtn} suppressHydrationWarning>Find Jobs</button>
            </Link>
          </div>
        </section>

        {/* Info Grid & Form block Section */}
        <section className="container" id="contact-details">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Recruiting Agency in Kerala</h2>
            <p className={styles.sectionDesc}>
              We help you build your winning team, make better decisions, and achieve exceptional corporate results.
            </p>
          </div>

          <div className={styles.contactGrid}>
            {/* Left Column - Core Info cards & Google Map */}
            <div className={styles.infoCol}>
              <div className={styles.cardsGrid}>
                {/* Location Card */}
                <div className={styles.infoCard} id="info-location">
                  <div className={styles.iconWrapper}>
                    <svg className={styles.cardIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <h4 className={styles.cardTitle}>Location</h4>
                  <p className={styles.cardText}>
                    Kinfra Techno Park,<br />
                    Neospace II, 2nd Floor,<br />
                    Kakkanchery, Kerala - 673635
                  </p>
                </div>

                {/* Email Card */}
                <div className={styles.infoCard} id="info-email">
                  <div className={styles.iconWrapper}>
                    <svg className={styles.cardIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <h4 className={styles.cardTitle}>Email Address</h4>
                  <p className={styles.cardText}>
                    <a href="mailto:info@staff-spectrum.com" className={styles.cardLink}>
                      info@staff-spectrum.com
                    </a>
                  </p>
                </div>

                {/* Phone Card */}
                <div className={styles.infoCard} id="info-phone">
                  <div className={styles.iconWrapper}>
                    <svg className={styles.cardIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                    </svg>
                  </div>
                  <h4 className={styles.cardTitle}>Phone Number</h4>
                  <p className={styles.cardText}>
                    <a href="tel:+918594000720" className={styles.cardLink}>
                      +91 8594 000 720
                    </a>
                  </p>
                </div>

                {/* Working Hours Card */}
                <div className={styles.infoCard} id="info-hours">
                  <div className={styles.iconWrapper}>
                    <svg className={styles.cardIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <h4 className={styles.cardTitle}>Working Hours</h4>
                  <p className={styles.cardText}>
                    Monday - Friday<br />
                    09:00 AM - 05:00 PM
                  </p>
                </div>
              </div>

              {/* Map Embed Frame */}
              <div className={styles.mapWrapper}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d74469.03619978791!2d75.81421550543308!3d11.20267986113089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6502f41ef4e8b%3A0xf4c653a7548cccd!2sKinfra%20Techno%20Industrial%20Park!5e0!3m2!1sen!2sin!4v1659531327794!5m2!1sen!2sin"
                  width="100%" 
                  height="450" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Staff Spectrum Kinfra Techno Industrial Park Location Map"
                ></iframe>
              </div>
            </div>

            {/* Right Column - Feedback & Application Form */}
            <div className={styles.formCol}>
              <Suspense fallback={<div>Loading form parameters...</div>}>
                <ContactFormInner />
              </Suspense>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
