import React from "react";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
const footer = () => {
  return (
    <>
      <div className="footer">
        <div className="social">
          <h1>FirstWebUseReact</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. ratione
            quaerat, in delectus necessitatibus fugit dolores totam repudiandae
            eius maiores nesciunt quas. Dignissimos molestias quisquam, quis
            harum porro laboriosam quidem fuga dolore sit.
          </p>
          <div className="slinks">
            <FaSquareFacebook />
            <FaInstagramSquare />
            <FaTwitter />
            <FaGithub />
          </div>
        </div>
        <ul className="links">
          <li>
            <h1>Solutions</h1>
          </li>
          <li>Analytics</li>
          <li>Marketing</li>
          <li>Commerce</li>
          <li>Insights</li>
        </ul>
        <ul className="links">
          <li>
            <h1>Support</h1>
          </li>
          <li>Pricing</li>
          <li>Documentation</li>
          <li>Guides</li>
          <li>API Status</li>
        </ul>
        <ul className="links">
          <li>
            <h1>Company</h1>
          </li>
          <li>About</li>
          <li>Blogs</li>
          <li>Jobs</li>
          <li>Career</li>
        </ul>
      </div>
    </>
  );
};

export default footer;
