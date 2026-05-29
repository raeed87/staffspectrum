import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./about.module.css";

export const metadata = {
  title: "About Us | Staff Spectrum",
  description: "Founded in 2016, Staffspectrum is a premier recruitment and human resource consultancy dedicated to aligning top-tier talent with business objectives.",
};

export default function AboutUs() {
  return (
    <>
      <Navbar />
      <main className={styles.aboutSection}>
        {/* Dark Premium Hero Section */}
        <section className={styles.heroSection} id="about-hero">
          <div className={`container ${styles.heroContainer}`}>
            <span className={styles.heroTag}>Who We Are</span>
            <h1 className={styles.heroTitle}>About<br />Staff Spectrum</h1>
          </div>
        </section>

        {/* Intro Section */}
        <section className={`container ${styles.introSection}`} id="about-intro">
          <div className={styles.introGrid}>
            <div>
              <div className={styles.introLabel}>OUR STORY</div>
              <h2 className={styles.introTitle}>Aligning top-tier talent with your objectives since 2016.</h2>
            </div>
            <div className={styles.introContent}>
              <p className={`${styles.introParagraph} ${styles.introParagraphHighlighted}`}>
                Founded in 2016, Staffspectrum is a premier recruitment and human resource consultancy dedicated to aligning top-tier talent with your business objectives. We provide quick, dependable, and seamless hiring solutions that give our clients a distinct competitive advantage.
              </p>
              <p className={styles.introParagraph}>
                From fast-growing startups and privately held family firms to the world’s largest corporations, we deliver executive search and professional management solutions (including CEO and MD roles) across a diverse range of industries.
              </p>
            </div>
          </div>
        </section>

        {/* Why Partner With Us */}
        <section className={`container ${styles.whySection}`} id="about-why">
          <div className={styles.sectionHeader}>
            <div className={styles.introLabel}>BENEFITS</div>
            <h2 className={styles.sectionTitle}>Why Partner With Us?</h2>
          </div>

          <div className={styles.whyGrid}>
            {/* Card 1 */}
            <div className={styles.whyCard} id="benefit-talent">
              <div className={styles.iconContainer}>
                <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>Where Requirement Meets Talent</h3>
              <p className={styles.cardDesc}>
                Whether you need short-term, temporary, or permanent staffing, our strategies are custom-tailored to your unique goals.
              </p>
            </div>

            {/* Card 2 */}
            <div className={styles.whyCard} id="benefit-data">
              <div className={styles.iconContainer}>
                <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>Data-Driven Expertise</h3>
              <p className={styles.cardDesc}>
                Our industry-specific teams leverage high-end trend analytics and market research to keep your hiring strategy ahead of the curve.
              </p>
            </div>

            {/* Card 3 */}
            <div className={styles.whyCard} id="benefit-track">
              <div className={styles.iconContainer}>
                <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>A Proven Track Record</h3>
              <p className={styles.cardDesc}>
                Built on a foundation of deep industry knowledge, we have spent years cultivating strong, trust-based relationships with an ever-expanding roster of satisfied clients.
              </p>
            </div>

            {/* Card 4 */}
            <div className={styles.whyCard} id="benefit-efficiency">
              <div className={styles.iconContainer}>
                <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>Efficiency First</h3>
              <p className={styles.cardDesc}>
                We value your time. Our streamlined, hassle-free recruitment processes ensure you get the right talent without the delay.
              </p>
            </div>
          </div>
        </section>

        {/* Our Philosophy */}
        <section className={`container ${styles.philosophySection}`} id="about-philosophy">
          <div className={styles.philosophyCard}>
            <div className={styles.philosophyGrid}>
              <div>
                <div className={styles.philosophyLabel}>OUR PHILOSOPHY</div>
                <h2 className={styles.philosophyTitle}>We measure our success entirely by yours.</h2>
              </div>
              <div>
                <p className={styles.philosophyText}>
                  By acting as a one-stop HR solution, we seamlessly connect our core competencies with your hiring needs to give wings to your corporate aspirations.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
