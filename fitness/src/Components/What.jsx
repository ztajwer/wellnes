import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../Css/What.css";

export default function WhatNext() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <section className="wn-section" id="what-next">
      <div className="wn-wrap">
        <div className="wn-top" data-aos="fade-up">
          <h2 className="about-heading">What’s Coming Next</h2>
          <p className="wn-lead">
            We’re building a unified Wellnex Platform that brings together
            fitness, nutrition, mental health, and diagnostics into a single
            intelligent dashboard — your digital wellness command center.
          </p>
        </div>

        <div className="wn-main">
          <div className="wn-illus" data-aos="fade-right" data-aos-delay="150">
            <img
              src="./i1.png"
              alt="Coming soon illustration"
              className="wn-illus-img"
            />
          </div>

          <div className="wn-cards" data-aos="fade-left" data-aos-delay="200">
            <article
              className="wn-card wn-card-1"
              data-aos="zoom-in"
              data-aos-delay="250"
            >
              <div className="wn-card-icon" aria-hidden>
                {/* wearable svg */}
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="9"
                    y="11"
                    width="30"
                    height="26"
                    rx="4"
                    stroke="#1d7a52"
                    strokeWidth="2"
                    fill="#eaf8f0"
                  />
                  <circle cx="24" cy="24" r="4" fill="#1d7a52" />
                </svg>
              </div>
              <h3 className="wn-card-title">Wearable integration</h3>
              <p className="wn-card-desc">
                Seamless sync with smartwatches and wearables for real-time
                health telemetry and personalized feedback.
              </p>
            </article>

            <article
              className="wn-card wn-card-2"
              data-aos="zoom-in"
              data-aos-delay="300"
            >
              <div className="wn-card-icon" aria-hidden>
                {/* nutrition svg */}
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 34c0-6.627 10-12 16-12s8 5.373 8 12"
                    stroke="#1d7a52"
                    strokeWidth="2"
                    fill="#f0fff7"
                  />
                  <rect
                    x="8"
                    y="10"
                    width="32"
                    height="12"
                    rx="3"
                    stroke="#1d7a52"
                    strokeWidth="2"
                    fill="#e8fdf2"
                  />
                </svg>
              </div>
              <h3 className="wn-card-title">Nutrition & meal planning</h3>
              <p className="wn-card-desc">
                Smart meal plans, grocery lists, and nutrition tracking tailored
                to user goals and preferences.
              </p>
            </article>

            <article
              className="wn-card wn-card-3"
              data-aos="zoom-in"
              data-aos-delay="350"
            >
              <div className="wn-card-icon" aria-hidden>
                {/* corporate svg */}
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 38h36v-6a6 6 0 00-6-6H12a6 6 0 00-6 6v6z"
                    stroke="#1d7a52"
                    strokeWidth="2"
                    fill="#f7fff9"
                  />
                  <rect
                    x="14"
                    y="14"
                    width="8"
                    height="6"
                    rx="1.5"
                    stroke="#1d7a52"
                    strokeWidth="1.6"
                    fill="#e8fff3"
                  />
                  <rect
                    x="26"
                    y="14"
                    width="8"
                    height="6"
                    rx="1.5"
                    stroke="#1d7a52"
                    strokeWidth="1.6"
                    fill="#e8fff3"
                  />
                </svg>
              </div>
              <h3 className="wn-card-title">Corporate wellness dashboards</h3>
              <p className="wn-card-desc">
                Enterprise-grade analytics and dashboards for corporate wellness
                programs and organizational insights.
              </p>
            </article>

            <div className="wn-cta" data-aos="fade-up" data-aos-delay="400">
              <p className="wn-cta-text">
                Be among the first to try the unified Wellnex Platform.
              </p>
              <br />
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
