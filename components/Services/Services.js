import styles from "./Services.module.css";
import Link from "next/link";

const services = [
  {
    title: "Market Intelligence",
    desc: "In this ever-evolving world, Organisations must be more assertive and decisive when hiring a new employee.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 20h20M5 20V10M12 20V4M19 20v-6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    title: "Executive Search",
    desc: "Finding your executive team, the one that leads you to greater heights is a challenge. Our tailor-made recruiting strategy has proven to produce an outcome that is unsurpassed.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    title: "Permanent Staffing",
    desc: "Finding the ideal employee for a permanent position requires both knowing your goals and knowing who to seek.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 2v6h6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 13H8M16 17H8M10 9H8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    title: "Contract Hiring",
    desc: "Do you need a quick hire for a short time period? We are among the top contract hiring companies, offering a competent workforce at a reasonable price.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    title: "HR Payroll",
    desc: "Streamline your administrative operations with our reliable, accurate, and fully compliant end-to-end payroll management solutions.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="20" height="16" rx="2" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="12" y1="10" x2="18" y2="10" strokeLinecap="round"/>
        <line x1="12" y1="14" x2="16" y2="14" strokeLinecap="round"/>
        <circle cx="6.5" cy="12" r="2.5" />
      </svg>
    )
  },
  {
    title: "Outsourcing Training",
    desc: "Empower and upskill your workforce with specialized custom training modules outsourced to industry professionals, boosting overall productivity.",
    icon: (
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
];

export default function Services() {
  return (
    <section className={styles.servicesSection}>
      <div className={`container ${styles.container}`}>
        <div className={styles.leftColumn}>
          <div className={styles.label}>SERVICES</div>
          <h2 className={styles.title}>What we do</h2>
          <p className={styles.description}>
            Are you looking to expand your staffing? We are committed to finding the right fit who can benefit your company the most. Our team of expert consultants is well inside the domains of our industry.
          </p>
          <Link href="/contact-us">
            <button className={styles.contactBtn}>Get In Touch</button>
          </Link>
        </div>

        <div className={styles.rightColumn}>
          {services.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              {service.icon}
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
