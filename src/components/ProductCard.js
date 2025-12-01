import React from 'react';
import { FaArrowRight, FaTag } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ title, description, image, category }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img 
          src={image} 
          alt={title} 
          className="product-image"
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = '/images/placeholder.jpg';
          }}
        />
        <div className="product-category">
          <FaTag className="category-icon" />
          <span>{category}</span>
        </div>
      </div>
      <div className="product-content">
        <h3>{title}</h3>
        <p className="product-description">{description}</p>
        <Link to={`/products/${title.toLowerCase().replace(/\s+/g, '-')}`} className="learn-more">
          View Details <FaArrowRight className="arrow-icon" />
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
