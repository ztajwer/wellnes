import React, { useState } from "react";
import "../Css/LearnMoreModal.css";

const LearnMoreModal = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="btn-secondary" onClick={() => setOpen(true)}>
        Learn More
      </button>

      {open && (
        <div className="learn-modal-overlay" onClick={() => setOpen(false)}>
          <div
            className="learn-modal"
            onClick={(e) => e.stopPropagation()}
            data-aos="zoom-in"
          >
            <button className="close-btn" onClick={() => setOpen(false)}>
              ✖
            </button>
            <h2>About Wellnex Systems</h2>
            <p className="subtitle">Where Wellness Meets What’s Next</p>

            <p>
              At <strong>Wellnex Systems</strong>, we believe the future of health and
              fitness lies in intelligent, integrated, and deeply human-centered
              technology. Born from the fusion of <em>“Wellness”</em> and
              <em>“Next”</em>, our platform is designed to elevate how people
              connect with their bodies, minds, and communities — anytime,
              anywhere.
            </p>

            <p>
              We’re not just building apps. <strong>We’re building a movement.</strong>
            </p>

            <h3>Our Flagship Apps</h3>

            <h4>SoulWhispers</h4>
            <p>
              Your pocket-sized wellness companion. SoulWhispers is a mindfulness and
              emotional wellness app designed to help users reconnect with their inner
              calm through guided meditations, reflective journaling, and AI-powered
              mood tracking.
            </p>
            <ul>
              <li>Telehealth and diagnostics</li>
              <li>Mood journaling with AI insights</li>
              <li>Personalized providers</li>
              <li>Seamless booking & check-in for consultation sessions</li>
            </ul>

            <h4>GymKey</h4>
            <p>
              Smart access to fitness, anytime. GymKey is your digital passport to
              fitness freedom — connecting users with partner gyms, tracking workouts,
              and simplifying access for both gym owners and enthusiasts.
            </p>
            <ul>
              <li>Seamless check-in at partner gyms</li>
              <li>Workout tracking and performance analytics</li>
              <li>Membership management for gym owners</li>
              <li>Realtime class schedules and bookings</li>
            </ul>

            <h3>Why Wellnex?</h3>
            <ul>
              <li>Integrated wellness: Physical, mental, and emotional health in one ecosystem</li>
              <li>AI-driven personalization tailored to your goals</li>
              <li>Scalable for providers — from studios to national gym chains</li>
              <li>Cloud-native, mobile-first, and privacy-conscious</li>
            </ul>

            <h3>What’s Coming Next</h3>
            <p>
              We’re building a unified Wellnex Platform that brings together fitness,
              nutrition, mental health, and diagnostics into one intelligent dashboard.
              Whether you’re a user, trainer, or clinic — Wellnex will be your digital
              wellness command center.
            </p>
            <ul>
              <li>Wearable integration</li>
              <li>Nutrition and meal planning</li>
              <li>Corporate wellness dashboards</li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default LearnMoreModal;
