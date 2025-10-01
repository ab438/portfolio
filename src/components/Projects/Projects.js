import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";
import emotion from "../../Assets/Projects/emotion.png";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import suicide from "../../Assets/Projects/suicide.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Social App"
              description="Personal can register account and login by email and password and he can add posts or see another user 's posts and he can add comment or delete comment and he can change password or upload another photo"
              ghLink="https://ab438.github.io/Social-app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Fresh-cart"
              description="Personal can register account and login by email and password and he can add product in cart and buy it by cash or online and he can add product to wishlist or delete."
              ghLink="https://fresh-ecommerce-alpha.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Book-Marker"
              description="Bookmarker is a website where you can save your bookmarks and manage them easily. You can add by site-name and site-url, delete and view your bookmarks."
              ghLink="https://ab438.github.io/crud-system/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title="Login-Register System"
              description="Login-Register System is a web application that allows users to create an account, login."
              ghLink="https://ab438.github.io/Login/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={suicide}
              isBlog={false}
              title="Daniels"
              description="This project contains sections for person is ui/ux design , show his services , his portfolio , testiomonials , their team and final setion contact"
              ghLink="https://ab438.github.io/Daniels/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title="Devfolio"
              description="This project contains sections for person , show about him, his services , his portfolio, his pricing , testiomonials , their team and final setion contact."
              ghLink="https://ab438.github.io/DevFolio/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
