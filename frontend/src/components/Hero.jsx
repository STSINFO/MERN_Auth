import React from "react";
import { Container, Card, Button } from "react-bootstrap";

function Hero() {
  return (
    <div className="py-5">
      <Container className="d-flex justify-content-center">
        <Card className="p-5 d-flex flex-column align-items-center hero-card bg-light w-75">
          <h1 className="text-center mb-4">MERN Auth</h1>
          <p className="text-center mb-4">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor
            architecto dolorum quidem temporibus. repellendus! Magnam nihil
            voluptate rerum necessitatibus amet saepe aut adipisci minima
            accusantium iure!
          </p>
          <div className="d-flex">
            <Button className="me-3" variant="primary" href="/login">
              Sign In
            </Button>
            <Button variant="secondary" href="/register">
              Sign Up
            </Button>
          </div>
        </Card>
      </Container>
    </div>
  );
}

export default Hero;
