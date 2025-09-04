
import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', address: '', subject: '', message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Form submitted successfully!');
    console.log(formData);
  };

  return (
    <div className="contact-container">
      {/* Left - Info */}
      <div className="contact-info">
        <h2>THE RICE WORLD</h2>
        <p><strong>The Ricebag, Raju Industry</strong></p>
        <p>📍 Block 1, KPHB Colony, Kukatpally, Hyderabad</p>
        <p><strong>Telangana - 500072</strong></p>
        <p>📧 <strong>Email:</strong></p>
        <p>riceapp@gmail.com / support@thericebag.com</p>
        <p>📞 <strong>Phone:</strong></p>
        <p>+91 72071 22200 /  +91 99889 98889</p>
      </div>

      {/* Right - Form */}
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input type="text" name="name" placeholder="Your Name" onChange={handleChange} required />
          <input type="email" name="email" placeholder="Your Email" onChange={handleChange} required />
        </div>
        <div className="form-row">
          <input type="tel" name="phone" placeholder="Your Phone" onChange={handleChange} />
          <input type="text" name="address" placeholder="Your Address" onChange={handleChange} />
        </div>
        <input type="text" name="subject" placeholder="Subject" onChange={handleChange} />
        <textarea name="message" placeholder="Type your message..." rows={5} onChange={handleChange}></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
