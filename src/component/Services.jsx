import React from "react";
import web from "../images/Web.jpg";
import ecomm from "../images/E-commerce.jpg";
import ai from "../images/AI.jpeg";
const services = () => {
  return (
    <>
      <div className="services">
        <div className="content">
          <h1>Our Services</h1>
          <p>
            At Softrixio AI, we provide modern digital solutions designed to
            help your business grow faster and work smarter. From branding to
            full-scale website development, our services are built to deliver
            performance, quality, and long-term value.
          </p>
        </div>
        <div className="cards">
          <div className="card">
            <div className="image">
              <img src={web} alt="" />
            </div>
            <div className="content">
              <h3>Website Development</h3>
              <p>
                Modern, responsive, and high-performance websites tailored to
                your business needs. From corporate sites to portfolio pages —
                we build experiences that leave an impression.
              </p>
              <button>Start Your Project</button>
            </div>
          </div>
          <div className="card">
            <div className="image">
              <img src={ecomm} alt="" />
            </div>
            <div className="content">
              <h3>E-Commerce Solutions</h3>
              <p>
                Whether Shopify or WordPress, we create powerful online stores
                that turn visitors into customers. Optimized for speed, sales,
                and smooth user experience.
              </p>
              <button>Start Your Project</button>
            </div>
          </div>
          <div className="card">
            <div className="image">
              <img src={ai} alt="" />
            </div>
            <div className="content">
              <h3>AI-Powered Tools</h3>
              <p>
                We integrate smart automation and AI features to help your
                business save time, reduce workload, and boost productivity.
              </p>
              <button>Start Your Project</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default services;
