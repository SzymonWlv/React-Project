import React from "react";
import "./Aboutme.css";
import { Container, Row, Col } from 'react-bootstrap';
import { Fade } from "react-awesome-reveal"; // Importing the Fade component from react-awesome-reveal

const Aboutme = () => {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>
      <p>I am a passionate developer who loves building web applications... </p>
      <p>I am currently seeking a role where I can apply my skills, contribute to exciting projects, and continue growing as a developer. If you have any opportunities or would like to connect, please don't hesitate to reach out!</p>
      <p>Feel free to explore my projects and get in touch!</p>
      <hr></hr>
      {/* Using React Bootstrap's Container, Row, and Col for layout - Splitting content between 12 columns */}
      <Container>
        <Row>
          <Col md={3} className="border-end">
            <h5>Hobbies</h5>
            <ul className="list-unstyled">
              <Fade direction="up" duration={1000}> {/* Adding the Fade component to animate the list items */}
                <li>Gaming</li>
                <li>Gym</li>
                <li>Running</li>
              </Fade>
            </ul>
          </Col>
          <Col md={6} className="border-end border-top">
            <h5>Education</h5>
            <ul className="list-unstyled">
              <Fade direction="up" duration={1000}>
                <li>University of Wolverhampton</li>
                <li>Bachelor's Degree in Computer Science - Software Engineering</li>
                <li href="https://www.udemy.com/course/the-complete-web-development-bootcamp">The Complete Full-Stack Web Development Bootcamp</li>
              </Fade>
            </ul>
          </Col>
          <Col md={3}>
            <h5>Skills</h5>
            <ul className="list-unstyled">
              <Fade direction="up" duration={1000}>
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript - Learning</li>
                <li>React - Learning</li>
              </Fade>
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Aboutme;
