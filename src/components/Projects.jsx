import React from "react";
import { Carousel, Container, Row, Col } from "react-bootstrap"; 
import "./Projects.css";
import project1 from "../assets/AccessibleWeb.webp";
import project2 from "../assets/GamingWeb.webp";

// Creating functional component for Projects | Array of projects with cmd, description, technologies used, and screenshot
const Projects = () => {
  const terminalProjects = [
    { 
      cmd: "C:\\Projects> AccessibleWeb.exe", 
      desc: "Accessible website built for a University Project.",
      tech: ["CodeIgniter", "HTML/CSS",  "PHP", "MySQL"],
      screenshot: project1,
    },
    { 
      cmd: "C:\\Projects> GamingWebsite.exe", 
      desc: "Gaming website built for a University Project." ,
      tech: ["CodeIgniter", "HTML/CSS",  "PHP", "MySQL"],
      screenshot: project2,
    },
  ];
  // Returning projects section with a carousel of terminal-style project boxes, each containing a screenshot, description, and technologies used 
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>
      <Carousel interval={3000}> {/* Carousel with 3 second interval between slides */}
        {terminalProjects.map((proj, index) => (
          <Carousel.Item key={index}>
            <div className="skill-box terminal-box">
              {/* Terminal Header */}
              <div className="skill-box-header">
                <span className="cmd-dot red"></span>
                <span className="cmd-dot yellow"></span>
                <span className="cmd-dot green"></span>
              </div>

              {/* Terminal Content */}
              <div className="skill-box-content">
                <Container>
                  <Row className="align-items-start flex-wrap">
                    {/* LEFT: Screenshot of project*/}
                    <Col md={4} className="d-flex flex-column align-items-start">
                      <img className="screenshot" src={proj.screenshot} alt="Project Screenshot"/>
                      <div className="project-tech">
                        {proj.tech.map((skill, techSkill) => (
                          <p key={techSkill}>• {skill}</p> // Each item from tech Array rendered as paragraph
                        ))}
                      </div>
                    </Col>
                    {/* RIGHT: Project Details */}
                    <Col md={8}>
                      <h3>{proj.cmd}</h3>
                      <p>{proj.desc}</p>
                    </Col>
                  </Row>
                </Container>
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  );
};

export default Projects;