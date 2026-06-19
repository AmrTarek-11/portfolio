"use client";

import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.appContainer}>
      {/* Header & Navbar */}
      <header className={styles.header}>
        <div className={`${styles.nav} container`}>
          <div className={styles.logo}></div>
          <nav>
            <ul className={styles.navLinks}>
              <li><a href="#about" className={styles.navLink}>About</a></li>
              <li><a href="#skills" className={styles.navLink}>Skills</a></li>
              <li><a href="#experience" className={styles.navLink}>Experience</a></li>
              <li><a href="#projects" className={styles.navLink}>Projects</a></li>
              <li><a href="#contact" className={styles.navLink}>Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`${styles.heroSection} container`} id="home">
        <div className={styles.heroContent}>
          <span className={styles.heroGreeting}>Hello, I'm</span>
          <h1 className={styles.heroTitle}>Amr Tarek Ammar.</h1>
          <h2 className={styles.heroSubtitle}>Designing & developing robust software systems.</h2>
          <p className={styles.heroDesc}>
            I am a Computer Science graduate from Ain Shams University with a strong foundation in software engineering, object-oriented programming, data structures, and algorithms. I am passionate about backend development and creating clean, scalable, and adaptable end-to-end web solutions.
          </p>
          <div className={styles.ctaGroup}>
            <a href="#projects" className={styles.btnPrimary}>View Projects</a>
            <a href="#contact" className={styles.btnSecondary}>Get In Touch</a>
          </div>
        </div>
      </section>

      {/* About & Education Section */}
      <section className={`${styles.section} container`} id="about">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionNum}>01.</span>About & Education
          </h2>
        </div>
        
        <div className={styles.aboutGrid}>
          <div className={styles.aboutText}>
            <p>
              I am a passionate software engineer based in Cairo, Egypt. Having recently graduated from <span className={styles.aboutHighlight}>Ain Shams University (2026)</span> with a degree in Computer Science, I possess a rigorous academic background in data structures, algorithms, object-oriented design, and design patterns.
            </p>
            <p>
              My journey into development has led me to specialize in both Backend (PHP Laravel) and Frontend (React/JavaScript/TypeScript) technologies. I enjoy solving complex architectural problems, optimizing databases, and building smooth, responsive interfaces that deliver excellent user experiences.
            </p>
            <p>
              Beyond coding, I'm dedicated to teaching. As a freelancer, I have worked as a coding instructor helping university students master fundamentals like OOP, data structures, and algorithmic problem-solving.
            </p>
          </div>

          <div className={styles.educationCard}>
            <h3 className={styles.eduTitle}>Education & Training</h3>
            
            <div className={styles.eduItem}>
              <div className={styles.eduMeta}>
                <span>Ain Shams University</span>
                <span>2026</span>
              </div>
              <p className={styles.eduSchool}>Bachelor of Computer Science</p>
              <p className={styles.eduMajor}>Focused on Software Engineering</p>
            </div>

            <div className={styles.eduItem}>
              <div className={styles.eduMeta}>
                <span>AMIT Learning</span>
                <span>Grade: 95%</span>
              </div>
              <p className={styles.eduSchool}>Back End-Development Certificate</p>
            </div>

            <div className={styles.eduItem}>
              <div className={styles.eduMeta}>
                <span>AMIT Learning</span>
                <span>Completed</span>
              </div>
              <p className={styles.eduSchool}>Front End-Development Certificate</p>
            </div>

            <div className={styles.eduItem}>
              <div className={styles.eduMeta}>
                <span>MAM ASU</span>
                <span>Summer Training</span>
              </div>
              <p className={styles.eduSchool}>MAM Front-End Development</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className={`${styles.section} container`} id="skills">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionNum}>02.</span>Skills & Technologies
          </h2>
        </div>

        <div className={styles.skillsGrid}>
          <div className={styles.skillsCategory}>
            <h3 className={styles.categoryTitle}>Languages</h3>
            <div className={styles.skillList}>
              <span className={styles.skillTag}>JavaScript</span>
              <span className={styles.skillTag}>TypeScript</span>
              <span className={styles.skillTag}>PHP</span>
              <span className={styles.skillTag}>Python</span>
              <span className={styles.skillTag}>C++</span>
              <span className={styles.skillTag}>Java</span>
            </div>
          </div>

          <div className={styles.skillsCategory}>
            <h3 className={styles.categoryTitle}>Frontend</h3>
            <div className={styles.skillList}>
              <span className={styles.skillTag}>React</span>
              <span className={styles.skillTag}>JavaScript</span>
              <span className={styles.skillTag}>HTML5</span>
              <span className={styles.skillTag}>CSS3</span>
            </div>
          </div>

          <div className={styles.skillsCategory}>
            <h3 className={styles.categoryTitle}>Backend</h3>
            <div className={styles.skillList}>
              <span className={styles.skillTag}>Java Spring Boot</span>
              <span className={styles.skillTag}>Spring Framework</span>
              <span className={styles.skillTag}>PHP Laravel</span>
              <span className={styles.skillTag}>Laravel Blade</span>
              <span className={styles.skillTag}>REST APIs</span>
            </div>
          </div>

          <div className={styles.skillsCategory}>
            <h3 className={styles.categoryTitle}>Databases</h3>
            <div className={styles.skillList}>
              <span className={styles.skillTag}>MySQL</span>
              <span className={styles.skillTag}>MongoDB</span>
              <span className={styles.skillTag}>SQL Optimization</span>
            </div>
          </div>

          <div className={styles.skillsCategory}>
            <h3 className={styles.categoryTitle}>Fundamentals</h3>
            <div className={styles.skillList}>
              <span className={styles.skillTag}>OOP</span>
              <span className={styles.skillTag}>Data Structures</span>
              <span className={styles.skillTag}>Algorithms</span>
              <span className={styles.skillTag}>Design Patterns</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className={`${styles.section} container`} id="experience">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionNum}>03.</span>Work Experience
          </h2>
        </div>

        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>
            <div className={styles.timelineCard}>
              <div className={styles.timelineHeader}>
                <div>
                  <h3 className={styles.timelineTitle}>Coding Instructor</h3>
                  <span className={styles.timelineCompany}>Freelance</span>
                </div>
                <span className={styles.timelineDate}>Present</span>
              </div>
              <div className={styles.timelineBody}>
                <p>Delivered programming and computer science instruction to university-level Computer Science students.</p>
                <ul>
                  <li>Taught core programming topics including Object-Oriented Programming (OOP), Data Structures, Algorithms, and problem-solving techniques.</li>
                  <li>Assisted students in understanding complex software concepts through practical coding exercises, debugging labs, and project guidance.</li>
                  <li>Designed practice materials and guided students in building clean, optimized code architectures.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className={`${styles.section} container`} id="projects">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionNum}>04.</span>Projects I've Built
          </h2>
        </div>

        <div className={styles.projectsGrid}>
          <div className={styles.projectCard}>
            <div className={styles.projectHeader}>
              <svg className={styles.projectFolder} width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className={styles.projectLinks}>
                <a href="https://github.com/AmrTarek-11" target="_blank" rel="noopener noreferrer" aria-label="GitHub Link">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
              </div>
            </div>
            <h3 className={styles.projectTitle}>Restaurant Management System</h3>
            <p className={styles.projectDesc}>
              A full-stack restaurant management web application enabling customers to browse menus, customize orders, and place orders. Includes a full administrative dashboard for staff to track status and manage inventory.
            </p>
            <div className={styles.projectTech}>
              <span>Laravel</span>
              <span>MySQL</span>
              <span>Blade</span>
              <span>CSS Modules</span>
            </div>
          </div>

          <div className={styles.projectCard}>
            <div className={styles.projectHeader}>
              <svg className={styles.projectFolder} width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className={styles.projectLinks}>
                <a href="https://github.com/AmrTarek-11" target="_blank" rel="noopener noreferrer" aria-label="GitHub Link">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
              </div>
            </div>
            <h3 className={styles.projectTitle}>E-Commerce Platform</h3>
            <p className={styles.projectDesc}>
              A full-featured shopping solution with dynamic product management, responsive checkout, shopping cart state retention, and robust multi-role user authentication.
            </p>
            <div className={styles.projectTech}>
              <span>React</span>
              <span>Laravel</span>
              <span>MySQL</span>
              <span>Rest APIs</span>
            </div>
          </div>

          <div className={styles.projectCard}>
            <div className={styles.projectHeader}>
              <svg className={styles.projectFolder} width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className={styles.projectLinks}>
                <a href="https://github.com/AmrTarek-11" target="_blank" rel="noopener noreferrer" aria-label="GitHub Link">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
              </div>
            </div>
            <h3 className={styles.projectTitle}>E-Wallet System</h3>
            <p className={styles.projectDesc}>
              A secure digital wallet system that manages user accounts, tracks transactions, and simulates instant transfers. Uses clean OOP design principles and rigid database integrity checks to prevent data anomalies.
            </p>
            <div className={styles.projectTech}>
              <span>PHP</span>
              <span>OOP</span>
              <span>MySQL</span>
              <span>Database Transactions</span>
            </div>
          </div>

          <div className={styles.projectCard}>
            <div className={styles.projectHeader}>
              <svg className={styles.projectFolder} width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className={styles.projectLinks}>
                <a href="https://github.com/AmrTarek-11" target="_blank" rel="noopener noreferrer" aria-label="GitHub Link">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
              </div>
            </div>
            <h3 className={styles.projectTitle}>Gym Management System</h3>
            <p className={styles.projectDesc}>
              A comprehensive system handling member onboarding, custom subscription tier management, and real-time attendance logs. Includes visual reporting charts on dashboard metrics.
            </p>
            <div className={styles.projectTech}>
              <span>React</span>
              <span>PHP Laravel</span>
              <span>MySQL</span>
              <span>Dashboard Analytics</span>
            </div>
          </div>

          <div className={styles.projectCard}>
            <div className={styles.projectHeader}>
              <svg className={styles.projectFolder} width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className={styles.projectLinks}>
                <a href="https://github.com/AmrTarek-11" target="_blank" rel="noopener noreferrer" aria-label="GitHub Link">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
              </div>
            </div>
            <h3 className={styles.projectTitle}>Flight Reservation System</h3>
            <p className={styles.projectDesc}>
              A flight searching and booking reservation app implementing optimized MySQL search queries, filtering parameters (destinations, schedule dates, pricing tiers), and booking history logs.
            </p>
            <div className={styles.projectTech}>
              <span>PHP Laravel</span>
              <span>MySQL</span>
              <span>Bootstrap</span>
              <span>MVC Architecture</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className={`${styles.contactSection} container`} id="contact">
        <h2 className={styles.contactTitle}>Get In Touch</h2>
        <p className={styles.contactDesc}>
          I'm currently looking for new opportunities in full-stack development, backend engineering, or software engineering. If you have a question, want to collaborate, or just say hi, feel free to reach out!
        </p>
        <div className={styles.contactInfo}>
          <a href="mailto:amrtarekmahfouz@gmail.com" className={styles.contactEmail}>
            amrtarekmahfouz@gmail.com
          </a>
          <span>Phone: +20 1129519915</span>
          <span>Cairo, Egypt</span>
        </div>
        <div className={styles.ctaGroup}>
          <a href="https://www.linkedin.com/in/amrtarekammar" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
            LinkedIn Profile
          </a>
          <a href="https://github.com/AmrTarek-11" target="_blank" rel="noopener noreferrer" className={styles.btnSecondary}>
            GitHub Profile
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={`${styles.footerCredits} container`}>
          <p>Designed & Built by Amr Tarek Ammar</p>
          <p>© 2026. Ain Shams University graduate.</p>
        </div>
      </footer>
    </div>
  );
}
