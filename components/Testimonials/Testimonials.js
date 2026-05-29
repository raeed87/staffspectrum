import styles from "./Testimonials.module.css";

const testimonials = [
  {
    name: "Renjith Vinod",
    role: "Assistant HR Manager",
    text: "Staffspectrum sends me great candidates that I can't find elsewhere and is very knowledgeable about the industry. The hiring process is always clear and simple."
  },
  {
    name: "Ebin Chacko",
    role: "Manager HR",
    text: "Working with Staffspectrum has been so easy! They have found us several amazing new team members and are easy to connect with whenever I need them."
  },
  {
    name: "Ramzan Hamza",
    role: "Director, Loistava",
    text: "Staffspectrum provides a great service with a high level of professionalism, but also with a personal touch. They have a great talent pool, and brilliant candidates."
  }
];

export default function Testimonials() {
  return (
    <section className={styles.testimonialsSection}>
      <svg className={styles.globeBg} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
        <circle cx="50" cy="50" r="45" />
        <ellipse cx="50" cy="50" rx="20" ry="45" />
        <line x1="5" y1="50" x2="95" y2="50" />
        <line x1="15" y1="25" x2="85" y2="25" />
        <line x1="15" y1="75" x2="85" y2="75" />
      </svg>

      <div className={`container ${styles.container}`}>
        <div className={styles.label}>TESTIMONIALS</div>
        <h2 className={styles.title}>Partner with us to scale across your organization</h2>
        
        <div className={styles.grid}>
          {testimonials.map((t, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.authorInfo}>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={styles.authorRole}>{t.role}</div>
                </div>
              </div>
              <p className={styles.quote}>"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
