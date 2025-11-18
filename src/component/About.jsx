import React from "react";
import imge from "../images/about.png";
import "../App.css";
const About = () => {
  return (
    <>
      <div className="about">
        <div className="content">
          <h1>About Us</h1>
          <p>
            At Softrixio AI, we help businesses grow smarter with powerful AI
            tools and modern digital solutions. Our mission is simple: transform
            your ideas into fast, efficient, and beautifully designed digital
            experiences. We believe technology should make life easier—not
            complicated. That’s why we focus on building solutions that are
            clean, user-friendly, and built for real results. Whether it’s
            automation, smart AI integrations, or digital platforms, we deliver
            systems that help you work faster and grow bigger. With a blend of
            creativity, strategy, and innovation, Softrixio AI turns complex
            technology into simple, impactful solutions for businesses of all
            sizes. Your growth is our priority — and your success is our
            mission.
          </p>
          <button>Learn More</button>
        </div>
        <div className="image">
          <img src={imge} alt="" />
        </div>
      </div>
    </>
  );
};

export default About;
