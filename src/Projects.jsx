import React, { useState } from "react";
import "./Projects.css";

const Projects = () => {

  const [showPopup, setShowPopup] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Bus Ticket Reservation System",
      tech: "Java | Spring Boot | React | MySQL",
      description:
        "Online bus booking platform with search, seat booking, cancellation and user login.",

      github:
        "https://github.com/yourusername/Bus-Ticket-Reservation-System",

      demo:
        "https://your-live-demo-url.com",

      details: [
        "User Registration and Login",
        "Search buses based on source and destination",
        "Check available seats",
        "Book bus tickets",
        "Cancel bookings",
        "View booking history",
        "REST API integration using Spring Boot",
        "Database management using MySQL and JPA"
      ]
    },

    {
      title: "Course Registration System",
      tech: "Java | Spring Boot | React | MySQL",
      description:
        "Web application for managing students, courses and registrations.",

      github:
        "https://github.com/yourusername/Course-Registration",

      demo:
        "https://your-live-demo-url.com",

      details: [
        "Student management",
        "Course management",
        "Student-course relationship",
        "CRUD operations",
        "REST API implementation"
      ]
    },
    {
  title: "E-Commerce Application",
  tech: "Java | Spring Boot | React | MySQL | Hibernate",

  description:
    "Full-stack e-commerce platform that allows users to browse products, manage carts, place orders, and track purchases.",

  github:
    "https://github.com/yourusername/E-Commerce-Application",

  demo:
    "https://your-live-demo-url.com",

  details: [
    "User registration and login",
    "Product listing and search",
    "Product category management",
    "Add products to cart",
    "Update and remove cart items",
    "Place and manage orders",
    "User order history",
    "REST API development using Spring Boot",
    "Database integration using MySQL and JPA",
    "Responsive React frontend"
  ]
},
{
  title: "Web Calculator",
  tech: "HTML | CSS | JavaScript",

  description:
    "Interactive web-based calculator that performs basic arithmetic operations with a clean and responsive user interface.",

  github:
    "https://github.com/yourusername/Web-Calculator",

  demo:
    "https://your-live-demo-url.com",

  details: [
    "Perform addition, subtraction, multiplication, and division",
    "Responsive calculator interface",
    "Dynamic button interactions using JavaScript",
    "Input validation and error handling",
    "Clean and user-friendly UI design",
    "Keyboard input support",
    "Implemented DOM manipulation concepts"
  ]
},
{
  title: "Number Guessing Game",
  tech: "HTML | CSS | JavaScript",

  description:
    "Interactive number guessing game where users try to guess a randomly generated number with hints and score tracking.",

  github:
    "https://github.com/yourusername/Number-Guessing-Game",

  demo:
    "https://your-live-demo-url.com",

  details: [
    "Generates random numbers dynamically",
    "Provides hints for higher or lower guesses",
    "Tracks user attempts",
    "Displays winning and losing messages",
    "Restart game functionality",
    "Interactive UI with JavaScript events",
    "Responsive design using CSS"
  ]
}
  ];


  return (
    <div className="projects">

      <h1>PROJECTS</h1>


      <div className="project-container">

        {projects.map((project) => (

          <section className="project-card" key={project.title}>

            <h2>{project.title}</h2>

            <h3>{project.tech}</h3>

            <p>{project.description}</p>


            <div className="buttons">

              <button
                onClick={() =>
                  window.open(project.demo, "_blank")
                }
              >
                Live Demo
              </button>


              <button
                onClick={() =>
                  window.open(project.github, "_blank")
                }
              >
                GitHub
              </button>


              <button
                onClick={() => {
                  setSelectedProject(project);
                  setShowPopup(true);
                }}
              >
                View Details
              </button>

            </div>

          </section>

        ))}

      </div>



      {/* POPUP */}

      {showPopup && selectedProject && (
        <div
          className="overlay"
          onClick={() => setShowPopup(false)}
        >
          <div
            className="popup"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>{selectedProject.title}</h2>
            <h3>{selectedProject.tech}</h3>
            <p>
              {selectedProject.description}
            </p>
            <h3>Features</h3>
            <ul>
              {selectedProject.details.map((detail, index) => (
                <li key={index}>
                  {detail}
                </li>
              ))}
            </ul>
            <button
              onClick={() => setShowPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


export default Projects;