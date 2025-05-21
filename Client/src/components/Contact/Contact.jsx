import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import './Contact.css';
import axios from 'axios';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  const { details } = useSelector((state) => state.contact);

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setIsSuccess(false);

    try {
      const response = await axios.post('http://localhost:5000/contact/send-message', form);
      setIsLoading(false);
      setIsSuccess(true);
      setForm({ name: '', email: '', message: '' });

      setTimeout(() => setIsSuccess(false), 3000); // Reset after 3s
    } catch (err) {
      console.error('Error sending message:', err);
      alert('Something went wrong. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="contact-container">
      <h1>Contact Us</h1>

      <div className="contact-grid">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p><strong>📍 Address:</strong> {details.address}</p>
          <p><strong>📞 Phone:</strong> {details.phone}</p>
          <p><strong>✉️ Email:</strong> {details.email}</p>
          <p><strong>⏰ Hours:</strong> {details.hours}</p>

          <div className="contact-extra">
            <h3>Need Help With?</h3>
            <ul>
              <li>Booking a table</li>
              <li>Custom event or catering</li>
              <li>Delivery support</li>
              <li>Feedback or suggestions</li>
              <li>Business partnership</li>
            </ul>
          </div>

          <div className="contact-socials">
            <h3>Follow Us:</h3>
            <a href={details.socials.facebook} target="_blank" rel="noreferrer">
              <FaFacebookF /> Facebook
            </a>
            <a href={details.socials.instagram} target="_blank" rel="noreferrer">
              <FaInstagram /> Instagram
            </a>
            <a href={details.socials.twitter} target="_blank" rel="noreferrer">
              <FaTwitter /> Twitter
            </a>
          </div>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
            />
            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
            />
            <button type="submit" disabled={isLoading || isSuccess}>
              {isLoading ? (
                <div className="spinner"></div>
              ) : isSuccess ? (
                <span>&#10003; Sent</span>
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="contact-faq">
        <h2>Frequently Asked Questions</h2>
        <ul>
          <li><strong>Do you offer catering services?</strong> Yes! We cater weddings, corporate events, and parties.</li>
          <li><strong>Do you have parking?</strong> Ample free parking is available for guests.</li>
          <li><strong>Is online ordering available?</strong> Yes, you can order via our website or mobile app.</li>
          <li><strong>Are pets allowed?</strong> Yes! We are a pet-friendly restaurant.</li>
        </ul>
      </div>

      <div className="contact-team">
        <h2>Contact Our Team</h2>
        <ul>
          <li><strong>Manager:</strong> Riya Kapoor – <a href="mailto:riya@tastehaven.com">riya@tastehaven.com</a></li>
          <li><strong>Chef Queries:</strong> Chef Aryan – <a href="mailto:chefaryan@tastehaven.com">chefaryan@tastehaven.com</a></li>
          <li><strong>Customer Support:</strong> Sonal Sharma – <a href="mailto:support@tastehaven.com">support@tastehaven.com</a></li>
        </ul>
      </div>

      <div
        className="contact-map"
        dangerouslySetInnerHTML={{ __html: details.mapEmbed }}
      />
    </div>
  );
};

export default Contact;
