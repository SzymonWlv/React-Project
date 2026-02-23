import React from "react";
import "./Contact.css";

function Contact() {
  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the default form submission behaviour (page refresh)
    alert("Thank you! Your message has been sent."); // simple alert output message to confirm form submission
  };

  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      {/* Simple contact form with name, email, purpose, and message fields*/}
      <form className="contact-card" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Your name"/>
        <input type="email" name="email" placeholder="Your email"/>
        <input name="purpose" placeholder="Purpose of contact"/>
        <textarea name="message" placeholder="Your message"/>
        <button type="submit" className="contact-btn"> Send Message </button>
      </form>
    </section>
  );
}

export default Contact;