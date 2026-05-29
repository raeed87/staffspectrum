"use client";

import { useState, useMemo } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Link from "next/link";
import styles from "./careers.module.css";

const jobsList = [
  {
    title: "HR Manager",
    department: "Human Resources",
    location: "InfoPark, Kochi",
    desc: "Hiring an HR Manager for the Kochi location with a minimum of 8 years of HR experience in the IT industry. People management experience is an added advantage.",
    linkSlug: "hr-manager"
  },
  {
    title: "Content Writer",
    department: "Creative & Editorial",
    location: "Kinfra Techno Park, Kakkanchery",
    desc: "We are looking to hire a dedicated content writer to create content for blogs, articles, product descriptions, social media, and the company website.",
    linkSlug: "content-writer"
  },
  {
    title: "Creative Graphic Designer",
    department: "Creative & Editorial",
    location: "Kinfra Techno Park, Kakkanchery",
    desc: "You will be designing a wide variety of assets across digital and offline media. Requires brilliant creative ideas, self-start attitude, and amazing attention to detail.",
    linkSlug: "creative-graphic-designer"
  },
  {
    title: "Recruitment Operations Manager / Recruitment Relationship Manager",
    department: "Human Resources",
    location: "Kinfra Techno Park, Kakkanchery",
    desc: "We are looking to employ an experienced recruiting manager to supervise our recruitment team and ensure that all recruiting operations run smoothly.",
    linkSlug: "recruitment-operations-manager"
  },
  {
    title: "AEM Technical Lead / Senior AEM Developer",
    department: "Engineering & IT",
    location: "Kerala (Hybrid mode)",
    desc: "If you are an experienced Adobe Experience Manager Technical Lead looking to drive innovation and contribute to exciting digital projects, join our team.",
    linkSlug: "aem-technical-lead"
  },
  {
    title: "Senior .Net Developer",
    department: "Engineering & IT",
    location: "Pune & Trivandrum",
    desc: "We are looking for experienced .Net developers with 12+ years of hands-on expertise who are ready to work on optimized international business schedules.",
    linkSlug: "senior-net-developer"
  },
  {
    title: "Java Lead",
    department: "Engineering & IT",
    location: "Pune",
    desc: "We are looking for a Java Lead with 8 to 11 years of experience in Java development who has successfully spearheaded software delivery projects.",
    linkSlug: "java-lead"
  },
  {
    title: "Senior .Net Lead",
    department: "Engineering & IT",
    location: "Pune & Trivandrum",
    desc: "We are seeking leaders with 8+ years of IT experience and strong command of .Net, .Net Core, Azure Cloud services, and Azure DevOps integration.",
    linkSlug: "senior-net-lead"
  },
  {
    title: "ASP .Net Core Developer",
    department: "Engineering & IT",
    location: "Pune & Bangalore",
    desc: "Hiring experienced developers with 7+ years of expertise in building enterprise-grade REST APIs and web applications using ASP.Net Core.",
    linkSlug: "asp-net-core-developer"
  }
];

const departments = [
  "All Departments",
  "Engineering & IT",
  "Human Resources",
  "Creative & Editorial"
];

export default function CareersContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState("All Departments");

  // Filtering Logic
  const filteredJobs = useMemo(() => {
    return jobsList.filter((job) => {
      const matchesSearch = 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDept = 
        selectedDept === "All Departments" || job.department === selectedDept;

      return matchesSearch && matchesDept;
    });
  }, [searchQuery, selectedDept]);

  return (
    <>
      <Navbar />
      <main className={styles.careersPage}>
        {/* Dark Premium Hero Section */}
        <section className={styles.heroSection} id="careers-hero">
          <div className={`container ${styles.heroContainer}`}>
            <span className={styles.heroTag}>Join Our Team</span>
            <h1 className={styles.heroTitle}>
              <span>Careers at Staff Spectrum</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Maintaining a strong candidate-centric recruitment strategy, Staff Spectrum has always been a deluge of opportunities. Let's work and grow together!
            </p>
          </div>
        </section>

        {/* Search and Filters Section */}
        <section className={`container ${styles.filterSection}`} id="careers-filters">
          <div className={styles.filterContainer}>
            {/* Search Input Bar */}
            <div className={styles.searchBox}>
              <input
                type="text"
                placeholder="Search jobs by title, description, or location..."
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <svg className={styles.searchIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>

            {/* Department Filter Pills */}
            <div className={styles.pillsRow}>
              {departments.map((dept, index) => (
                <button
                  key={index}
                  className={`${styles.filterPill} ${selectedDept === dept ? styles.activePill : ""}`}
                  onClick={() => setSelectedDept(dept)}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Dynamic Jobs Stack Section */}
        <section className={`container ${styles.jobsSection}`} id="careers-jobs">
          {filteredJobs.length > 0 ? (
            <div className={styles.jobsStack}>
              {filteredJobs.map((job, index) => (
                <div 
                  key={index} 
                  className={styles.jobCard}
                  id={`job-${job.linkSlug}`}
                >
                  <div className={styles.jobMeta}>
                    <h3 className={styles.jobTitle}>{job.title}</h3>
                    <p className={styles.jobDesc}>{job.desc}</p>
                    
                    {/* Location and Department Tag Indicators */}
                    <div className={styles.jobTags}>
                      <span className={styles.jobTag}>
                        <svg className={styles.tagIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                        {job.location}
                      </span>
                      <span className={styles.jobTag}>
                        <svg className={styles.tagIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                        </svg>
                        {job.department}
                      </span>
                    </div>
                  </div>

                  {/* Apply Navigation Link */}
                  <Link href={`/contact-us?job=${encodeURIComponent(job.title)}`}>
                    <button className={styles.applyBtn}>Apply Now</button>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.noJobs}>
              <h3 className={styles.noJobsTitle}>No openings matched your filters</h3>
              <p>Try searching for a different keyword or adjusting the selected department.</p>
            </div>
          )}
        </section>

        {/* Premium CTA Contact Bar */}
        <section className={`container ${styles.contactBarSection}`} id="careers-contact-cta">
          <div className={styles.contactBar}>
            <h2 className={styles.contactBarTitle}>Don't see your profile listed?</h2>
            <p className={styles.contactBarDesc}>
              We are constantly seeking outstanding, passionate individuals to join our talent database. Drop us your resume directly or give us a call, and let's explore opportunities together!
            </p>
            <div className={styles.buttonGrid}>
              <a href="mailto:info@staff-spectrum.com" className={styles.contactBtn}>
                <svg className={styles.btnIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                Mail Us
              </a>
              <a href="tel:+918594000720" className={styles.contactBtn}>
                <svg className={styles.btnIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                Call Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
