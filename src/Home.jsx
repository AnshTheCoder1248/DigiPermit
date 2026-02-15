import React from "react";
import { Button } from "@mui/joy";
import Documentation from "./assets/Documentation.pdf";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="Home-section">
      <Button className="Login-btn">
        <Link to="/login" className="login-link">
          Login
        </Link>
      </Button>
      <Button className="Signup-btn">
        <Link to="/signup" className="signup-link">
          Sign Up
        </Link>
      </Button>
      <h1>
        Using this tool <br />
        you can make your learners
        <br />
        permit digital
      </h1>
      <Button className="docs-btn">
        <a
          href={Documentation}
          target="_blank"
          rel="noopener noreferrer"
          className="Docs"
        >
          Documentation
        </a>
      </Button>
      <section className="section2">
        <h1>Created with Claude AI</h1>
        <p>Created using the most reliable OCR model 3.5-sonnet</p>
        <p>
          With Digipermit you can solve the problems of not having your learners
          permit on your phone. Using Claude 3.5-sonnet, and its OCR abilities
          you can have the permit in your phone just like a driving license.
        </p>
      </section>
    </section>
  );
}

export default Home;
