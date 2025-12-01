import React from 'react';
import { FaShieldAlt, FaTruck, FaHeadset, FaAward } from 'react-icons/fa';
import './WhyChooseUs.css';

const features = [
  {
    icon: <FaShieldAlt className="feature-icon" />,
    title: 'Quality Assurance',
    description: 'All our products undergo strict quality control to ensure they meet industry standards.'
  },
  {
    icon: <FaTruck className="feature-icon" />,
    title: 'Fast Delivery',
    description: 'We ensure timely delivery of all orders with reliable shipping partners.'
  },
  {
    icon: <FaHeadset className="feature-icon" />,
    title: '24/7 Support',
    description: 'Our dedicated support team is available round the clock to assist you.'
  },
  {
    icon: <FaAward className="feature-icon" />,
    title: 'Industry Expertise',
    description: 'Our team brings fresh perspectives and up-to-date knowledge to serve you better.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us" id="why-us">
      <div className="container">
        <div className="section-title">
          <h2>Why Choose Us</h2>
          <p>We provide the best laboratory solutions for your needs</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon-container">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
