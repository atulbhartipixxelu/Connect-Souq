import React from 'react';
import BlogCard from '../BlogCard';  
import Slider from 'react-slick';
import './index.css';
import './mobile.css';
import { blog_2 } from '@components/Images';

const blogPosts = [
  {
    id: 1,
    title: 'Why Small Businesses Need..',
    description: 'Our scalable network adapts to growing demands, providing seamless connectivity and efficient resource management to support..',
    image: blog_2,
    link: '#'
  },
  {
    id: 2,
    title: 'Why Small Businesses Need..',
    description: 'Our scalable network adapts to growing demands, providing seamless connectivity and efficient resource management to support..',
    image: blog_2,
    link: '#'
  },
  {
    id: 3,
    title: 'Why Small Businesses Need..',
    description: 'Our scalable network adapts to growing demands, providing seamless connectivity and efficient resource management to support..',
    image: blog_2,
    link: '#'
  },
  {
    id: 4,
    title: 'Why Small Businesses Need..',
    description: 'Our scalable network adapts to growing demands, providing seamless connectivity and efficient resource management to support..',
    image: blog_2,
    link: '#'
  },
  {
    id: 5,
    title: 'Why Small Businesses Need..',
    description: 'Our scalable network adapts to growing demands, providing seamless connectivity and efficient resource management to support..',
    image: blog_2,
    link: '#'
  },
  {
    id: 6,
    title: 'Why Small Businesses Need..',
    description: 'Our scalable network adapts to growing demands, providing seamless connectivity and efficient resource management to support..',
    image: blog_2,
    link: '#'
  },
  {
    id: 7,
    title: 'Why Small Businesses Need..',
    description: 'Our scalable network adapts to growing demands, providing seamless connectivity and efficient resource management to support..',
    image: blog_2,
    link: '#'
  },
];

// Slider settings
const settings = {
  dots: false,                // Show navigation dots
  infinite: true,            // Loop through slides
  speed: 500,                // Transition speed in ms
  slidesToShow: 4,           // Show 4 slides at a time
  slidesToScroll: 1,         // Scroll 1 slide at a time
  autoplay: true,            // Enable autoplay
  autoplaySpeed: 3000,       // Autoplay speed in ms (3 seconds)
  responsive: [              // Responsive breakpoints for mobile
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        initialSlide: 1
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
};

const BlogSection = () => {
  return (
    <section className="blog-section">
      <h2>Blog Posts</h2>
      <p className='width_bloger'>
        Expanding globally, countries leverage their networks to create opportunities, foster collaborations,
        and transform connections into economic success.
      </p>

      {/* Implementing the Slider */}
      <Slider {...settings} className="blog-slider">
        {blogPosts.map((post) => (
          <div key={post.id} className="blog-card-wrapper">
            <BlogCard
              image={post.image}
              title={post.title}
              description={post.description}
              link={post.link}
            />
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default BlogSection;