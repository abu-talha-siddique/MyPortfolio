import React, { useState, useEffect } from 'react';
import { Mail, Phone, Linkedin, Github, Code, Briefcase, GraduationCap, Award, ChevronRight, Menu, X, ExternalLink } from 'lucide-react';
import './App.css';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(sectionId);
    setIsMenuOpen(false);
  };

  const projects = [
    {
      title: "Job Quest Application",
      tech: "MongoDB, Express.js, React.js, Node.js",
      date: "November 2024",
      points: [
        "Developed secure account creation and login functionality for recruiters and job seekers",
        "Implemented advanced search filters by keywords, location, salary, and industry",
        "Integrated recommendation system leveraging user profiles to suggest relevant job listings",
        "Developed robust email notification system for job listings and application updates",
        "Added application closing dates feature to maintain platform accuracy",
        "Incorporated conversational AI chatbot using Botpress for instant support"
      ]
    },
    {
      title: "E-commerce Website",
      tech: "MongoDB, Express.js, React.js, Node.js",
      date: "November 2023",
      points: [
        "Implemented user authentication framework with JWT Technology",
        "Designed advanced search and filtering options for products",
        "Integrated BrainTree payment gateway for secure transactions",
        "Facilitated communication channels with feedback messages and email notifications"
      ]
    }
  ];

  const skills = {
    "Languages": ["C/C++", "HTML", "CSS", "JavaScript", "SQL"],
    "Developer Tools": ["VSCode", "Postman", "Github"],
    "Technology": ["Git"],
    "Frameworks": ["Bootstrap", "Express.js"],
    "Libraries": ["React.js"],
    "Cloud/Databases": ["MongoDB", "MySQL"],
    "Soft Skills": ["Communication", "Collaboration", "Problem Solving", "Time Management"]
  };

  const achievements = [
    "Selected as Finalist and presented group project in Avishkar (May 2024)",
    "Certified in AI For Everyone by DeepLearning.AI, led by Andrew Ng",
    "Web Development Fundamentals Certification from IBM SkillBuild",
    "Solved 900+ coding problems across various platforms"
  ];

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-content">
            <div className="logo">MT</div>
            
            {/* Desktop Menu */}
            <div className="nav-menu">
              {['home', 'about', 'projects', 'skills', 'achievements', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`nav-link ${activeSection === section ? 'active' : ''}`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mobile-menu">
            {['home', 'about', 'projects', 'skills', 'achievements', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="mobile-menu-link"
              >
                {section}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="section hero-section">
        <div className="container text-center">
          <div className="profile-image-wrapper">
            <div className="profile-glow"></div>
            <img
              src="https://media.licdn.com/dms/image/v2/D5603AQHZQcHYxr27fQ/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1706199389519?e=1764806400&v=beta&t=r03ueb3wyQFmU20dkj9XlRxmB79oLMliUlFUaJjDCgA"
              alt="Md Talha"
              className="profile-image"
            />
          </div>
          
          <h1 className="hero-title">Md Talha</h1>
          <p className="hero-subtitle">Full Stack Developer | MERN Stack Enthusiast</p>
          <p className="hero-description">
            Electronics & Communication Engineering Student at MNNIT Allahabad
          </p>
          
          <div className="hero-buttons">
            <a href="mailto:talhaali384672@gmail.com" className="btn btn-primary">
              <Mail size={20} />
              Email Me
            </a>
            <a href="tel:6202966240" className="btn btn-secondary">
              <Phone size={20} />
              Call Me
            </a>
          </div>

          <div className="social-links">
            <a href="https://www.linkedin.com/in/md-talha222/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Linkedin size={28} />
            </a>
            <a href="https://github.com/abu-talha-siddique" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Github size={28} />
            </a>
            <a href="https://leetcode.com/u/md_talha_ali/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Code size={28} />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`section ${isVisible.about ? 'visible' : ''}`}>
        <div className="container">
          <h2 className="section-title">Education</h2>
          
          <div className="education-list">
            <div className="card">
              <div className="card-header">
                <GraduationCap className="card-icon" size={32} />
                <div className="card-content">
                  <h3 className="card-title">Bachelor of Technology</h3>
                  <p className="card-subtitle">Electronics and Communication Engineering</p>
                  <p className="card-text">Motilal Nehru National Institute of Technology, Allahabad</p>
                  <div className="card-meta">
                    <span>2022 - Present</span>
                    <span className="highlight">CPI: 8.02</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="education-grid">
              <div className="card">
                <h3 className="card-title">Intermediate (CBSE)</h3>
                <p className="card-text">Park Mount Public School, Bihar</p>
                <p className="card-meta-small">2021</p>
                <p className="highlight">Percentage: 81%</p>
              </div>

              <div className="card">
                <h3 className="card-title">Matriculation (CBSE)</h3>
                <p className="card-text">Park Mount Public School, Bihar</p>
                <p className="card-meta-small">2019</p>
                <p className="highlight">Percentage: 94%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`section ${isVisible.projects ? 'visible' : ''}`}>
        <div className="container">
          <h2 className="section-title">Projects</h2>
          
          <div className="projects-list">
            {projects.map((project, idx) => (
              <div key={idx} className="card project-card">
                <div className="card-header">
                  <Briefcase className="card-icon" size={28} />
                  <div className="card-content">
                    <h3 className="card-title">{project.title}</h3>
                    <p className="card-subtitle">{project.tech}</p>
                    <p className="card-meta-small">{project.date}</p>
                  </div>
                </div>
                <ul className="project-points">
                  {project.points.map((point, i) => (
                    <li key={i} className="project-point">
                      <ChevronRight className="point-icon" size={18} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`section ${isVisible.skills ? 'visible' : ''}`}>
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          
          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="card skill-card">
                <h3 className="skill-category">{category}</h3>
                <div className="skill-tags">
                  {items.map((skill, idx) => (
                    <span key={idx} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="card interests-card">
            <h3 className="card-title">Areas of Interest</h3>
            <div className="interest-tags">
              {["Full Stack Web Development", "OOPS", "Operating System", "DBMS", "Computer Networks", "Data Structures and Algorithms"].map((interest, idx) => (
                <span key={idx} className="interest-tag">{interest}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className={`section ${isVisible.achievements ? 'visible' : ''}`}>
        <div className="container">
          <h2 className="section-title">Achievements & Certifications</h2>
          
          <div className="achievements-grid">
            {achievements.map((achievement, idx) => (
              <div key={idx} className="card achievement-card">
                <Award className="card-icon" size={24} />
                <p className="achievement-text">{achievement}</p>
              </div>
            ))}
          </div>

          <div className="text-center" style={{marginTop: '3rem'}}>
            <a href="https://leetcode.com/u/md_talha_ali/" target="_blank" rel="noopener noreferrer" className="btn btn-gradient">
              View LeetCode Profile
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`section ${isVisible.contact ? 'visible' : ''}`}>
        <div className="container contact-container">
          <h2 className="section-title">Get In Touch</h2>
          
          <p className="contact-description">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="contact-grid">
            <a href="mailto:talhaali384672@gmail.com" className="card contact-card">
              <Mail className="contact-icon" size={32} />
              <p className="contact-label">Email</p>
              <p className="contact-value">talhaali384672@gmail.com</p>
            </a>

            <a href="tel:6202966240" className="card contact-card">
              <Phone className="contact-icon" size={32} />
              <p className="contact-label">Phone</p>
              <p className="contact-value">+91 6202966240</p>
            </a>

            <a href="https://www.linkedin.com/in/md-talha222/" target="_blank" rel="noopener noreferrer" className="card contact-card">
              <Linkedin className="contact-icon" size={32} />
              <p className="contact-label">LinkedIn</p>
              <p className="contact-value">md-talha222</p>
            </a>
          </div>

          <div className="card connect-card">
            <h3 className="card-title">Connect With Me</h3>
            <div className="connect-links">
              <a href="https://www.linkedin.com/in/md-talha222/" target="_blank" rel="noopener noreferrer" className="connect-icon">
                <Linkedin size={40} />
              </a>
              <a href="https://github.com/abu-talha-siddique" target="_blank" rel="noopener noreferrer" className="connect-icon">
                <Github size={40} />
              </a>
              <a href="https://leetcode.com/u/md_talha_ali/" target="_blank" rel="noopener noreferrer" className="connect-icon">
                <Code size={40} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p className="footer-text">
            © 2024 Md Talha. Built with React & CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}