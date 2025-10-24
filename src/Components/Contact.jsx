import React, { useState } from "react";
import "../Css/Contact.css";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);

  const regexRules = {
    name: /^[A-Za-z]+(?: [A-Za-z]+)*$/,
    email: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
  };

  const validateField = (name, value) => {
    let error = "";
    if (name === "name" && !regexRules.name.test(value)) error = "Enter a valid name.";
    if (name === "email" && !regexRules.email.test(value)) error = "Enter a valid email.";
    if (name === "message" && value.trim() === "") error = "Message cannot be empty.";
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    const errorMsg = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const validateAll = () => {
    let newErrors = {};
    Object.keys(formData).forEach((key) => {
      const errorMsg = validateField(key, formData[key]);
      if (errorMsg) newErrors[key] = errorMsg;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateAll()) {
      setShowModal(true);
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <h2>Contact Us</h2>
        <p className="cp">Have questions or feedback? Send us a message below.</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
            />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@mail.com"
            />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message..."
              rows={4}
            ></textarea>
            {errors.message && <p className="error">{errors.message}</p>}
          </div>

          <button type="submit" className="btn-primary" style={{width:"80%"}}>Send Message</button>
        </form>
      </div>

      {showModal && (
        <div className="contact-modal-overlay">
          <div className="contact-modal">
            <h3>Message sent successfully ✅</h3>
            <button className="btn-primary" onClick={() => setShowModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactSection;
