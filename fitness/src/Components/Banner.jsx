import React, { useEffect } from "react";
import "../Css/Banner.css";
import AOS from "aos";
import "aos/dist/aos.css";

const Banner = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <section className="banner" data-aos="fade-in">
      <div className="banner-overlay">
        <div className="banner-content">
          <h1 data-aos="fade-up" data-aos-delay="200">
            Empowering Wellness Through Innovation
          </h1>

          <p data-aos="fade-up" data-aos-delay="300">
            At Wellnex Systems, we integrate technology and health to create
            smarter, sustainable, and accessible wellness solutions for everyone.
          </p>

          <div
            className="banner-buttons"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <a href="#apps" style={{textDecoration:"none"}}>
            <button className="btn-primary" data-aos="zoom-in-right">
              Explore Our Apps
            </button>
            </a>
            <a href="#next" style={{textDecoration:"none"}}>
            <button className="btn-secondary" data-aos="zoom-in-left">
              Join the Movement
            </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
