import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../Css/Why.css";

export default function WhyWellnex() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <section className="whywellnex-section" id="why-wellnex">
      <div className="whywellnex-container">
        <h2 className="about-heading" data-aos="fade-up">
          Why Wellnex?
        </h2>
        <p className="whywellnex-subheading" data-aos="fade-up" data-aos-delay="150">
          Discover how Wellnex integrates physical, mental, and emotional health into one smart ecosystem.
        </p>

        <div className="whywellnex-grid">
          <div className="whywellnex-card" data-aos="zoom-in" data-aos-delay="200">
           <center><img src="./w1.png" alt="Integrated Wellness" className="whywellnex-icon" /></center> 
            <h3>Integrated Wellness</h3>
            <p>
              Physical, mental, and emotional health brought together in a single connected experience — for balanced living.
            </p>
          </div>

          <div className="whywellnex-card" data-aos="zoom-in" data-aos-delay="300">
            <center><img src="./w2.png" alt="AI-Driven Personalization" className="whywellnex-icon" /></center>
            <h3>AI-Driven Personalization</h3>
            <p>
              Smart insights and adaptive recommendations designed uniquely for your goals and lifestyle.
            </p>
          </div>

          <div className="whywellnex-card" data-aos="zoom-in" data-aos-delay="400">
            <center><img src="./w3.png" alt="Scalable for Providers" className="whywellnex-icon" /></center>
            <h3>Scalable for Providers</h3>
            <p>
              From boutique wellness studios to large gym chains, Wellnex scales with your ambitions effortlessly.
            </p>
          </div>

          <div className="whywellnex-card" data-aos="zoom-in" data-aos-delay="500">
            <center><img src="./w4.png" alt="Built for the Future" className="whywellnex-icon" /></center>
            <h3>Built for the Future</h3>
            <p>
              Cloud-native, mobile-first, and privacy-focused — crafted for the next era of intelligent HealthTech.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
