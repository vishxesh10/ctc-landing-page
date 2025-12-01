import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="section-title">
          <h2>Contact Us</h2>
          <p>Get in touch with our team</p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>Feel free to reach out to us for any inquiries or questions.</p>
            
            <div className="info-item">
              <div className="info-icon">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4>Address</h4>
                <p>Shop no. 1104, Village Paploha, Kalka, Distt Panchkula, Haryana - 133302, India</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <FaPhone />
              </div>
              <div>
                <h4>Mobile</h4>
                <p>+91 98965 91945</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <FaEnvelope />
              </div>
              <div>
                <h4>Email</h4>
                <p>sachindev1515@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="contact-message">
            <p>For any inquiries, please contact us using the information provided.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
