import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../Css/Apps.css";
import { FaApple, FaGooglePlay } from "react-icons/fa";

export default function Apps() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <section className="apps-section" id="apps">
      <div className="apps-container">
        <h2 className="about-heading" data-aos="fade-up">
          Our Flagship Apps
        </h2>
        <p className="apps-subtitle" data-aos="fade-up" data-aos-delay="200">
          Wellness, Reimagined for the Next Generation
        </p>

        <div className="apps-grid">
          {/* ================= SOULWHISPERS CARD ================= */}
          <div className="app-card" data-aos="fade-right">
            <img src="./apps1.png" alt="SoulWhispers App" className="app-img" />
            <div className="app-content">
              <h3 className="app-name">SoulWhispers</h3>
              <h4 className="app-tagline">Your Calm in Every Moment</h4>
              <p className="app-desc">
                SoulWhispers helps you find peace through guided meditations,
                reflections, and mood tracking — your wellness in your pocket.
              </p>
              <ul className="app-features">
                <li>Guided meditations</li>
                <li>AI mood insights</li>
                <li>Daily reflections</li>
              </ul>
              <br />
                            {/* Store Buttons */}
              <div
                className="store-buttons"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <a href="https://apps.apple.com/pk/app/soul-whispers/id6514315560" className="store-btn apple" data-aos="flip-left">
                  <FaApple className="store-icon" />
                  <div>
                    <span className="small-text">Download on the</span>
                    <span className="big-text">App Store</span>
                  </div>
                </a>

                <a href="https://play.google.com/store/apps/details?id=com.innovadorsolutions.soulwispers&hl=en" className="store-btn google" data-aos="flip-right">
                  <FaGooglePlay className="store-icon" />
                  <div>
                    <span className="small-text">GET IT ON</span>
                    <span className="big-text">Google Play</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* ================= GYMKEY CARD ================= */}
          <div className="app-card" data-aos="fade-left">
            <img src="./apps2.png" alt="GymKey App" className="app-img" />
            <div className="app-content">
              <h3 className="app-name">GymKey</h3>
              <h4 className="app-tagline">Fitness, Simplified</h4>
              <p className="app-desc">
                GymKey gives you smart access to gyms, tracks workouts, and
                manages memberships — all in one place.
              </p>
              <ul className="app-features">
                <li>Smart check-ins</li>
                <li>Workout tracking</li>
                <li>Class bookings</li>
              </ul>
              <br />

              {/* Store Buttons */}
              <div
                className="store-buttons"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <a href="https://apps.apple.com/pk/app/gymkey/id6742685233" className="store-btn apple" data-aos="flip-left">
                  <FaApple className="store-icon" />
                  <div>
                    <span className="small-text">Download on the</span>
                    <span className="big-text">App Store</span>
                  </div>
                </a>

                <a href="https://play.google.com/store/apps/details?id=com.innovadorsolutions.gymkey&hl=en" className="store-btn google" data-aos="flip-right">
                  <FaGooglePlay className="store-icon" />
                  <div>
                    <span className="small-text">GET IT ON</span>
                    <span className="big-text">Google Play</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
