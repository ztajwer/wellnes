import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../Css/Stay.css";

const StayConnected = () => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", role: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, role } = formData;
    if (!name || !email || !role) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setFormData({ name: "", email: "", role: "" });
    alert("You’ve successfully joined the Wellnex waitlist!");
    setOpen(false);
  };

  return (
    <section className="connect-section" id="stay-connected">
      <div className="connect-container" data-aos="fade-up">
        <h2 className="connect-title">Stay Connected</h2>
        <p className="connect-sub">
          Be the first to experience the full <span>Wellnex</span> platform.
        </p>
        <div className="connect-buttons" data-aos="zoom-in">
  <button onClick={() => setOpen(true)} className="btn-primary">
    Join Our Waitlist
  </button>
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

      {open && (
        <div className="connect-modal-overlay" onClick={() => setOpen(false)}>
          <div
            className="connect-modal"
            onClick={(e) => e.stopPropagation()}
            data-aos="fade-up"
          >
            <h3>Join the Wellnex Waitlist</h3>
            <p className="mp">Get early access to our upcoming wellness innovations.</p>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="">Select Role</option>
                <option value="User">User</option>
                <option value="Trainer">Trainer</option>
                <option value="Clinic">Clinic / Provider</option>
              </select>
              {error && <p className="connect-error">{error}</p>}
              <button type="submit" className="btn-primary">
                Join Now
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default StayConnected;
