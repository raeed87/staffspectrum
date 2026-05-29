import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footerSection}>
      <div className="container">
        <div className={styles.topContent}>
          <div className={styles.col}>
            <h4>Hours</h4>
            <p>Monday - Friday: 9am - 6pm</p>
            <p>Saturday - Sunday: Closed</p>
          </div>
          
          <div className={styles.col}>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about-us">About Us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/industries">Industries</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/contact-us">Contact</Link></li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Services</h4>
            <ul>
              <li><Link href="/market-intelligence">Market Intelligence</Link></li>
              <li><Link href="/exective-search">Executive Search</Link></li>
              <li><Link href="/permanent-staffing">Permanent Staffing</Link></li>
              <li><Link href="/contract-hiring">Contract Hiring</Link></li>
              <li><Link href="/hr-payroll">HR Payroll</Link></li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Contact</h4>
            <div className={styles.contactInfo}>
              <p>info@staff-spectrum.com</p>
              <p>+91 8594 000 720</p>
            </div>
            <div className={styles.socials}>
              <a href="#" aria-label="Facebook"><svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
              <a href="#" aria-label="Instagram"><svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
              <a href="#" aria-label="LinkedIn"><svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>
              <a href="#" aria-label="Twitter"><svg className={styles.socialIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg></a>
            </div>
          </div>
        </div>

        <div className={styles.watermark}>
          Staff Spectrum
        </div>

        <div className={styles.bottomBar}>
          <div>&copy; 2026 Staff Spectrum. All rights reserved.</div>
          <div className={styles.bottomLinks}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
