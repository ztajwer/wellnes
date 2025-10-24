import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../Css/test.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Testimonials() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const testimonials = [
    {
      text: "SoulWhispers helped me find calm in chaos. It’s like therapy in my pocket.",
      name: "Ayesha R.",
      location: "Karachi",
      img: "./t1.jpeg",
    },
    {
      text: "GymKey has transformed how I manage my gym. My members love the convenience.",
      name: "Imran M.",
      location: "Gym Owner, Lahore",
      img: "./t2.jpeg",
    },
    {
      text: "With Wellnex, I finally found a single space to track my body, mind, and progress together.",
      name: "Sara N.",
      location: "Islamabad",
      img: "./t3.jpeg",
    },
    {
      text: "HealthHub keeps me motivated and accountable. Love the insights!",
      name: "Zara S.",
      location: "Rawalpindi",
      img: "./t4.jpeg",
    },
    {
      text: "The Wellnex ecosystem makes fitness simple and fun again.",
      name: "Ahmed K.",
      location: "Karachi",
      img: "./t5.jpeg",
    },
  ];

  const [index, setIndex] = useState(0);

  const prevTestimonial = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="wellnexTestimonialsSection" id="testimonials">
      <div className="wellnexTestimonialsContainer">
        <h2 className="wellnexTestimonialsTitle" data-aos="fade-up">
          Testimonials
        </h2>
        <p
          className="wellnexTestimonialsSubtitle"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          “Real stories from people transforming their wellness journey with Wellnex Systems.”
        </p>

        <div className="wellnexSlider" data-aos="fade-up">
          <button className="wellnexNavButton left" onClick={prevTestimonial}>
            <FaChevronLeft />
          </button>

          <div className="wellnexTestimonialCard active">
            <div className="wellnexQuoteIcon">❝</div>
            <p className="wellnexTestimonialText">
              {testimonials[index].text}
            </p>
            <div className="wellnexAuthorBox">
              <img
                src={testimonials[index].img}
                alt={testimonials[index].name}
                className="wellnexAuthorImg"
              />
              <div>
                <h4 className="wellnexAuthorName">
                  {testimonials[index].name}
                </h4>
                <p className="wellnexAuthorLocation">
                  {testimonials[index].location}
                </p>
              </div>
            </div>
          </div>

          <button className="wellnexNavButton right" onClick={nextTestimonial}>
            <FaChevronRight />
          </button>
        </div>

        {/* Dots below for navigation */}
        <div className="wellnexDots">
          {testimonials.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === index ? "active" : ""}`}
              onClick={() => setIndex(i)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
}
