import React from 'react';
import './index.css';

const BlogCard = ({ image, title, description, link }) => {
  return (
    <div className="blog-card">
      <img src={image} alt={title} className="blog-image" />
      <div className="blog-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <a href={link} className="read-more">Read More</a>
      </div>
    </div>
  );
};

export default BlogCard;
