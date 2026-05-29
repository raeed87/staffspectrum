import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./services.module.css";
import Link from "next/link";

export const metadata = {
  title: "Our Services | Staff Spectrum",
  description: "Explore our range of premier recruitment, executive search, permanent staffing, contract hiring, HR payroll, and corporate outsourcing services.",
};

const servicesList = [
  {
    title: "Market Intelligence",
    slug: "market-intelligence",
    desc: "Gain deep analytical insights into the current employment landscape. In this ever-evolving world, organizations must be more assertive and decisive when hiring a new employee, backed by solid trend analytics and real-time market data.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20h20M5 20V10M12 20V4M19 20v-6" />
      </svg>
    )
  },
  {
    title: "Executive Search",
    slug: "exective-search",
    desc: "Finding your executive team—the leadership that guides you to greater heights—is a critical challenge. Our high-level executive search and tailor-made recruiting strategies produce unsurpassed, premium outcomes.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    title: "Permanent Staffing",
    slug: "permanent-staffing",
    desc: "Finding the ideal long-term employees for permanent positions requires both deeply understanding your goals and knowing precisely where to look. We deliver seamless matches built to foster organizational longevity.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M16 13H8M16 17H8M10 9H8" />
      </svg>
    )
  },
  {
    title: "Contract Hiring",
    slug: "contract-hiring",
    desc: "Do you need a highly competent professional for a short-term project or a temporary duration? We are a leading contract staffing agency, providing an agile, highly qualified workforce on a flexible schedule.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    )
  },
  {
    title: "HR Payroll",
    slug: "hr-payroll",
    desc: "Modern HR responsibilities extend beyond simple salary calculations. We provide robust, error-free payroll processing, tax compliance, benefits administration, and comprehensive, hassle-free reporting systems.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <line x1="12" y1="10" x2="18" y2="10" />
        <line x1="12" y1="14" x2="16" y2="14" />
        <circle cx="6.5" cy="12" r="2.5" />
      </svg>
    )
  },
  {
    title: "Recruitment Outsourcing",
    slug: "recruitment-outsourcing",
    desc: "Accelerate your corporate efficiency by outsourcing end-to-end recruitment functions. We act as a seamless extension of your HR, delivering a reliable, high-end competitive edge for your business.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    )
  },
  {
    title: "Recruitment Training Programmes",
    slug: "recruitment-training",
    desc: "Empower your in-house recruiters with cutting-edge talent acquisition skills. Our structured training programs walk participants through modern pipelines, active sourcing, and behavioral interview techniques.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
      </svg>
    )
  }
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className={styles.servicesPage}>
        {/* Dark Premium Hero Banner */}
        <section className={styles.heroSection} id="services-hero">
          <div className={`container ${styles.heroContainer}`}>
            <span className={styles.heroTag}>What We Do</span>
            <h1 className={styles.heroTitle}>Our Services</h1>
            <p className={styles.heroSubtitle}>
              Connecting top-tier talent with business objectives through data-driven, agile, and custom-tailored HR consultancy and executive solutions.
            </p>
          </div>
        </section>

        {/* Intro Highlight Section */}
        <section className={`container ${styles.introSection}`} id="services-intro">
          <p className={styles.introText}>
            We deliver exceptional value across the entire talent spectrum. Since 2016, we have established deep industry partnerships and trust-based relationships, empowering fast-growing startups and global corporations alike.
          </p>
        </section>

        {/* Services Grid Section */}
        <section className={`container ${styles.gridSection}`} id="services-grid">
          <div className={styles.servicesGrid}>
            {servicesList.map((service, index) => (
              <div className={styles.serviceCard} key={index} id={`service-${service.slug}`}>
                <div className={styles.iconContainer}>
                  {service.icon}
                </div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={service.cardDesc}>{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action Section */}
        <section className={`container ${styles.ctaSection}`} id="services-cta">
          <div className={styles.ctaCard}>
            <div className={styles.ctaInfo}>
              <span className={styles.ctaTag}>Collaborate</span>
              <h2 className={styles.ctaTitle}>Ready to accelerate your corporate aspirations?</h2>
              <p className={styles.ctaDesc}>
                Speak with our expert recruitment consultants today to craft a customized staffing strategy that gives your organization a distinct competitive edge.
              </p>
            </div>
            <Link href="/contact-us">
              <button className={styles.ctaBtn}>Get In Touch</button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
