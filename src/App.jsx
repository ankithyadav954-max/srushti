import { useState } from "react";
import "./App.css";

import portfolio from "./assets/myPhoto.jpg";

import certificate1 from "./assets/certificate1.jpeg";
import certificate2 from "./assets/certificate2.jpeg";


function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentCertificate, setCurrentCertificate] = useState(0);

  const certificates = [
    certificate1,
    certificate2,
    
  ];

  const slides = [
    "home",
    "about",
    "skills",
    "projects",
    "certificates",
    "contact",
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextCertificate = () => {
    setCurrentCertificate(
      (prev) => (prev + 1) % certificates.length
    );
  };

  const previousCertificate = () => {
    setCurrentCertificate(
      (prev) =>
        (prev - 1 + certificates.length) %
        certificates.length
    );
  };

  return (
    <div className="portfolio">

      {/* BACKGROUND EFFECTS */}
      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>
      <div className="glow glow-three"></div>

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">CS</h2>

        <div className="nav-links">
          {slides.map((slide, index) => (
            <button
              key={slide}
              className={
                currentSlide === index ? "active-nav" : ""
              }
              onClick={() => goToSlide(index)}
            >
              {slide.charAt(0).toUpperCase() + slide.slice(1)}
            </button>
          ))}
        </div>

        <button
          className="nav-btn"
          onClick={() => goToSlide(5)}
        >
          Let's Talk
        </button>
      </nav>

      {/* SLIDE COUNTER */}
      <div className="slide-counter">
        <span>0{currentSlide + 1}</span>
        <span>/</span>
        <span>0{slides.length}</span>
      </div>

      {/* SLIDE DOTS */}
      <div className="slide-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={
              currentSlide === index
                ? "active-dot"
                : ""
            }
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>

      {/* HOME */}
      {currentSlide === 0 && (
        <section className="slide hero">

          <div className="hero-content">
            <p className="small-title">
              HELLO, I'M
            </p>

            <h1>
              Srushtishree N
              <br />

              <span>
                Data Analyst & AIML Student
              </span>
            </h1>

            <p className="hero-description">
              A passionate Computer Science student interested
              in Data Analytics, Artificial Intelligence,
              Machine Learning and Full Stack Development.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => goToSlide(3)}
              >
                View My Work →
              </button>

              <button
                className="secondary-btn"
                onClick={() => goToSlide(5)}
              >
                Contact Me
              </button>
            </div>
          </div>

          <div className="hero-card">
            <div className="photo-circle">
              <img
                src={portfolio}
                alt="Srushtishree N"
              />
            </div>
          </div>
        </section>
      )}

      {/* ABOUT */}
      {currentSlide === 1 && (
        <section className="slide about">

          <div className="section-label">
            01 — ABOUT ME
          </div>

          <div className="about-content">

            <div>
              <h2>
                Turning ideas into
                <span>
                  {" "}useful digital experiences.
                </span>
              </h2>
            </div>

            <div className="about-text">

              <p>
                I'm Srushtishree, a Computer Science student
                specializing in Artificial Intelligence and
                Machine Learning.
              </p>

              <p>
                I enjoy working with Python, Data Analytics,
                Artificial Intelligence and building practical
                projects that solve real-world problems.
              </p>

              <p>
                I'm also interested in Full Stack Development
                and continuously improving my technical skills.
              </p>

              <div className="stats">

                <div>
                  <h3>3+</h3>
                  <p>Projects</p>
                </div>

                <div>
                  <h3>10+</h3>
                  <p>Technologies</p>
                </div>

                <div>
                  <h3>100%</h3>
                  <p>Passion</p>
                </div>

              </div>
            </div>
          </div>
        </section>
      )}

      {/* SKILLS */}
      {currentSlide === 2 && (
        <section className="slide skills">

          <div className="section-label">
            02 — MY SKILLS
          </div>

          <h2>
            Technologies I work with.
          </h2>

          <div className="skills-grid">

            <div className="skill">Python</div>
            <div className="skill">Java</div>
            <div className="skill">HTML</div>
            <div className="skill">CSS</div>
            <div className="skill">JavaScript</div>
            <div className="skill">React</div>
            <div className="skill">Node.js</div>
            <div className="skill">SQL</div>
            <div className="skill">Pandas</div>
            <div className="skill">Machine Learning</div>
            <div className="skill">RAG</div>
            <div className="skill">LangChain</div>

          </div>
        </section>
      )}

      {/* PROJECTS */}
      {currentSlide === 3 && (
        <section className="slide projects">

          <div className="section-label">
            03 — MY WORK
          </div>

          <div className="projects-heading">
            <h2>
              Selected Projects.
            </h2>

            <p>
              A few things I've built recently.
            </p>
          </div>

          <div className="project-grid">

            <div className="project-card">
              <div className="project-number">
                01
              </div>

              <h3>
                PDF RAG Chatbot
              </h3>

              <p>
                An AI-powered chatbot that allows users to
                upload PDF documents and ask questions about
                their content.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>Streamlit</span>
                <span>RAG</span>
              </div>

              <a
                href="https://github.com/ajiet2719-ctrl/pdf-rag-chatbot"
                target="_blank"
                rel="noreferrer"
              >
                View Project ↗
              </a>
            </div>

            <div className="project-card">
              <div className="project-number">
                02
              </div>

              <h3>
                Student Attendance System
              </h3>

              <p>
                A system designed to manage student attendance,
                track attendance records and provide useful
                attendance information.
              </p>

              <div className="project-tags">
                <span>Java</span>
                <span>MySQL</span>
                <span>HTML</span>
                <span>CSS</span>
              </div>

              <button
                onClick={() => goToSlide(5)}
              >
                View Project ↗
              </button>
            </div>

            <div className="project-card">
              <div className="project-number">
                03
              </div>

              <h3>
                Data Analytics Dashboard
              </h3>

              <p>
                An interactive dashboard for analyzing datasets
                and discovering useful business insights through
                data visualization.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>Pandas</span>
                <span>SQL</span>
              </div>

              <button
                onClick={() => goToSlide(5)}
              >
                View Project ↗
              </button>
            </div>

          </div>
        </section>
      )}

      {/* CERTIFICATES */}
      {currentSlide === 4 && (
        <section className="slide certificates">

          <div className="section-label">
            04 — MY CERTIFICATES
          </div>

          <h2>
            My Certificates.
          </h2>

          <p className="certificate-description">
            Certificates and achievements I've earned during
            my learning journey.
          </p>

          <div className="certificate-slider">

            <button
              className="slider-btn"
              onClick={previousCertificate}
            >
              ←
            </button>

            <div className="certificate-card">

              <img
                src={certificates[currentCertificate]}
                alt={`Certificate ${currentCertificate + 1}`}
              />

              <h3>
                Certificate {currentCertificate + 1}
              </h3>

              <a
                href={certificates[currentCertificate]}
                target="_blank"
                rel="noreferrer"
              >
                View Certificate ↗
              </a>

            </div>

            <button
              className="slider-btn"
              onClick={nextCertificate}
            >
              →
            </button>

          </div>

          <div className="slider-dots">

            {certificates.map((_, index) => (
              <button
                key={index}
                className={
                  currentCertificate === index
                    ? "dot active"
                    : "dot"
                }
                onClick={() =>
                  setCurrentCertificate(index)
                }
              />
            ))}

          </div>

        </section>
      )}

      {/* CONTACT */}
      {currentSlide === 5 && (
        <section className="slide contact">

          <p className="small-title">
            05 — CONTACT
          </p>

          <h2>
            Let's build something
            <span> amazing.</span>
          </h2>

          <p>
            Have a project or an idea?
            I'd love to hear about it.
          </p>

          <a
            href="mailto:srushtishreekptcs53@gmail.com"
            className="contact-btn"
          >
            📧 srushtishreekptcs53@gmail.com
          </a>

          <a
            href="tel:7483603951"
            className="contact-btn"
          >
            📱 7483603951
          </a>

          <div className="socials">

            <a
              href="https://github.com/ajiet2719-ctrl"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

          </div>

        </section>
      )}

      {/* PAGE ARROWS */}
      <button
        className="page-arrow previous"
        onClick={previousSlide}
      >
        ←
      </button>

      <button
        className="page-arrow next"
        onClick={nextSlide}
      >
        →
      </button>

      {/* FOOTER */}
      <footer>
        <p>
          © 2026 Srushtishree N. All rights reserved.
        </p>

        <p>
          Designed & Built with React.
        </p>
      </footer>

    </div>
  );
}

export default App;