import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./industries.module.css";
import Link from "next/link";

export const metadata = {
  title: "Industries Served | Staff Spectrum",
  description: "We comprehend that every business has its own unique hiring needs. Explore our executive search, talent acquisition, and staffing solutions across 10 key global industries.",
};

const industriesList = [
  {
    title: "Automobile & Auto Component",
    slug: "automobile",
    desc: "Recruiting skilled mechanical engineers, design specialists, supply chain managers, and assembly experts for Tier-1 suppliers and global automotive giants.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2v20M2 12h20M12 12l7.07-7.07M12 12L4.93 19.07M12 12l-7.07-7.07M12 12l7.07 7.07" />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
      </svg>
    )
  },
  {
    title: "Technology",
    slug: "technology",
    desc: "Aligning top-tier software developers, cloud architects, cybersecurity engineers, and digital innovators with high-impact roles in tech firms and startups.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    )
  },
  {
    title: "Media Communication & Advertising",
    slug: "communication-advertising",
    desc: "Sourcing creative directors, brand strategists, digital marketing specialists, and communication professionals who shape modern brand identities and culture.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="22" />
      </svg>
    )
  },
  {
    title: "Banking & Financial Services",
    slug: "banking",
    desc: "Connecting financial analysts, risk managers, investment specialists, and executive leaders with premier banking institutions and wealth management firms.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    )
  },
  {
    title: "Hospitality",
    slug: "hospitality",
    desc: "Delivering high-caliber culinary masters, hotel operations directors, guest relations staff, and luxury travel managers who elevate guest experiences.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 22H2M18 22V8a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3v14M11 10h2M11 14h2M11 18h2" />
      </svg>
    )
  },
  {
    title: "Call Centers & Customer Service",
    slug: "customer-service",
    desc: "Providing empathetic support agents, call center operations managers, telecommunication experts, and technical support representatives for robust operational workflows.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M12 7h.01M8 10h8" />
      </svg>
    )
  },
  {
    title: "Logistics & Shipping",
    slug: "logistics",
    desc: "Hiring freight specialists, supply chain logisticians, warehouse managers, and marine transportation experts who keep the global supply chain moving efficiently.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    )
  },
  {
    title: "Infrastructure & Real Estate",
    slug: "infrastructure",
    desc: "Placing structural engineers, site managers, architects, real estate developers, and construction safety inspectors in career-defining structural projects.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
      </svg>
    )
  },
  {
    title: "Life Science & Healthcare",
    slug: "life-science",
    desc: "Connecting healthcare administrators, clinical researchers, biotechnology scientists, pharmacists, and medical practitioners with leading clinical organizations.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.25-2.5 3.5-2.5 5.5h20c0-2-1-4.25-2.5-5.5" />
        <circle cx="12" cy="7" r="5" />
      </svg>
    )
  },
  {
    title: "Retail & FMCG",
    slug: "retail",
    desc: "Acquiring brand managers, sales strategists, supply chain coordinators, retail store managers, and fast-moving consumer goods specialists for leading brands.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    )
  }
];

export default function IndustriesPage() {
  return (
    <>
      <Navbar />
      <main className={styles.industriesPage}>
        {/* Dark Premium Hero Banner */}
        <section className={styles.heroSection} id="industries-hero">
          <div className={`container ${styles.heroContainer}`}>
            <span className={styles.heroTag}>Expertise</span>
            <h1 className={styles.heroTitle}>
              <span>Industries We Serve</span>
            </h1>
            <p className={styles.heroSubtitle}>
              We comprehend that every business has its own unique hiring needs. As a pioneer recruitment agency, we align top-tier talent from entry-level to senior leadership positions across all sectors.
            </p>
          </div>
        </section>

        {/* Intro Highlight Section */}
        <section className={`container ${styles.introSection}`} id="industries-intro">
          <p className={styles.introText}>
            Our industry-focused recruiting squads are loaded with domain knowledge. By combing rigorous search analytics, specialized pipelines, and deep trust-based networking, we ensure your organization achieves its strategic hiring milestones swiftly.
          </p>
        </section>

        {/* Industries Grid Section */}
        <section className={`container ${styles.gridSection}`} id="industries-grid">
          <div className={styles.gridContainer}>
            <h2 className={styles.gridTitle}>Sector Specializations</h2>
            <div className={styles.industriesGrid}>
              {industriesList.map((industry, index) => (
                <Link 
                  href={`/${industry.slug}`} 
                  key={index} 
                  className={styles.industryCard}
                  id={`industry-${industry.slug}`}
                >
                  <div className={styles.iconContainer}>
                    {industry.icon}
                  </div>
                  <h3 className={styles.cardTitle}>{industry.title}</h3>
                  <p className={styles.cardDesc}>{industry.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className={`container ${styles.ctaSection}`} id="industries-cta">
          <div className={styles.ctaCard}>
            <div className={styles.ctaInfo}>
              <span className={styles.ctaTag}>Free Consultation</span>
              <h2 className={styles.ctaTitle}>Ready to consult with an industry expert?</h2>
              <p className={styles.ctaDesc}>
                Whether you are a startup scaling up or a multi-national conglomerate expanding operations, our targeted recruiting teams will build your premium leadership roster.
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
