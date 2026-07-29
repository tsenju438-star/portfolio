import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-left">

          <p className="greeting">Hello, I'm</p>

          <h1>Kishore P</h1>

          <h2>Java Full Stack Developer</h2>

          <p className="hero-description">
            I build scalable, responsive, and user-friendly web applications
            using Java, Spring Boot, React, and MySQL. Passionate about solving
            real-world problems through clean code and modern technologies.
          </p>

          <div className="hero-buttons">
            <Link to="/projects">
              <button>View Projects</button>
            </Link>

            <a
              href="/Kishore_Resume.pdf"
              download
            >
              <button>Download Resume</button>
            </a>

            <Link to="/contact">
              <button>Contact Me</button>
            </Link>
          </div>

        </div>

        <div className="hero-right">

          {/* Replace with your own image */}
          <img
            src="./myimg.png"
            alt="Kishore"
          />

        </div>

      </section>



      {/* Short Introduction */}

      <section className="intro">

        <h2>Who Am I?</h2>

        <p>
          I'm a passionate Java Full Stack Developer dedicated to creating
          efficient, responsive, and scalable web applications. I enjoy learning
          new technologies and transforming ideas into real-world software
          solutions that deliver a great user experience.
        </p>

      </section>



      {/* What I Build */}

      <section className="services">

        <h2>What I Build</h2>

        <div className="service-container">

          <div className="service-card">
            <h3>Backend Development</h3>
            <p>
              RESTful APIs using Java, Spring Boot, Hibernate, and MySQL.
            </p>
          </div>

          <div className="service-card">
            <h3>Frontend Development</h3>
            <p>
              Responsive user interfaces using React, HTML, CSS, and JavaScript.
            </p>
          </div>

          <div className="service-card">
            <h3>Database Design</h3>
            <p>
              Designing relational databases and integrating them with JPA and
              Hibernate.
            </p>
          </div>

          <div className="service-card">
            <h3>Full Stack Applications</h3>
            <p>
              Complete web applications from frontend to backend with REST APIs.
            </p>
          </div>

        </div>

      </section>



      {/* Featured Projects */}

      <section className="featured-projects">

        <h2>Featured Projects</h2>

        <div className="project-container">

          <div className="project-card">
            <h3>Bus Ticket Reservation System</h3>

            <p>
              Search buses, reserve seats, cancel bookings, and manage travel
              information.
            </p>

            <span>Java • Spring Boot • React • MySQL</span>
          </div>

          <div className="project-card">
            <h3>E-Commerce Application</h3>

            <p>
              Browse products, manage shopping carts, place orders, and track
              purchases.
            </p>

            <span>Java • Spring Boot • React • MySQL</span>
          </div>

          <div className="project-card">
            <h3>Course Registration System</h3>

            <p>
              Manage students, courses, and registrations with CRUD operations.
            </p>

            <span>Java • Spring Boot • React • MySQL</span>
          </div>

        </div>

        <Link to="/projects">
          <button className="view-all-btn">
            View All Projects
          </button>
        </Link>

      </section>



      {/* Quick Stats */}

      <section className="stats">

        <div className="stat-card">
          <h2>5+</h2>
          <p>Projects Completed</p>
        </div>

        <div className="stat-card">
          <h2>10+</h2>
          <p>Technologies</p>
        </div>

        <div className="stat-card">
          <h2>2025</h2>
          <p>Graduate</p>
        </div>

        <div className="stat-card">
          <h2>100%</h2>
          <p>Passion for Learning</p>
        </div>

      </section>



      {/* Why Choose Me */}

      <section className="why-me">

        <h2>Why Work With Me?</h2>

        <div className="why-container">

          <div className="why-card">
            Clean & Maintainable Code
          </div>

          <div className="why-card">
            Responsive Web Design
          </div>

          <div className="why-card">
            REST API Development
          </div>

          <div className="why-card">
            Strong Problem Solving
          </div>

          <div className="why-card">
            Continuous Learning
          </div>

          <div className="why-card">
            Team Collaboration
          </div>

        </div>

      </section>



      {/* Call To Action */}

      <section className="cta">

        <h2>Let's Build Something Amazing Together!</h2>

        <p>
          I'm currently looking for Java Full Stack Developer opportunities,
          internships, and exciting projects where I can contribute and grow as
          a software developer.
        </p>

        <Link to="/contact">
          <button>Get In Touch</button>
        </Link>

      </section>



      {/* Footer */}

      <footer className="footer">

        <p>© {new Date().getFullYear()} Kishore P. All Rights Reserved.</p>

      </footer>

    </div>
  );
};

export default Home;