import React from 'react'

export default function Contact() {
  return (
    <div className="contact-page">
      <h2>Contact Me</h2>

      <div className="contact-card">

        <input
          type="text"
          placeholder="Syed Akeeb Ahamed"
        />

        <input
          type="email"
          placeholder="akeebsentinal@gmail.com"
        />

        <textarea
          placeholder="Your Message"
          rows="5"
        ></textarea>

        <button>Send Message</button>

      </div>
    </div>
  )
}