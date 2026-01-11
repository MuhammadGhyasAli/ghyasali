import React from "react";
import Swal from "sweetalert2";
import "../css/contact.css";

export default function Contact() {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "576bbacc-1b6a-4a7f-ae6b-273df5934c8f");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      Swal.fire({
        title: "Thank you for getting in touch!",
        text: "Your message has been successfully sent. I’ll get back to you shortly.",
        icon: "success",
      });
    }
  };
  return (
    <div className="contact-form-container">
      <form className="form" onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            className="form-input"
            type="text"
            name="name"
            id="name"
            placeholder="Enter your name"
            autocomplete="name"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            className="form-input"
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            autocomplete="email"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            className="form-input"
            name="message"
            id="message"
            rows="5"
            placeholder="Your message"
            autocomplete="off"
            required
          ></textarea>
        </div>
        <button className="btn" type="submit">
          Send Message
        </button>
      </form>
    </div>
  );
}
