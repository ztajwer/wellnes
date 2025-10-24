import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../Css/About.css";
import LearnMore from "./LearnMore";

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="about-section">
      <div className="about-container">
        <h2 className="about-heading" data-aos="fade-down">
          About Us
        </h2>
        <div className="about-content">
          <div className="about-image" data-aos="fade-right">
            <img src="./about.png" alt="About" />
          </div>
          <div className="about-text" data-aos="fade-left">
            <h3>Empowering a Healthier Tomorrow</h3>
            <p>
              At Wellnex Systems, we integrate innovative technology and health
              solutions to make wellness accessible for everyone.
            </p>
            <p>
              Our mission is to provide smart, sustainable, and effective tools
              for a healthier lifestyle, empowering individuals and communities
              alike.
            </p>
            <div className="about-buttons">
              <LearnMore />
              <button
                className="btn-primary"
                onClick={() => {
                  const contactForm = document.getElementById("contact-form");
                  if (contactForm) {
                    contactForm.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
