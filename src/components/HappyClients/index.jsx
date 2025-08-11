import React, { useState } from 'react';
import ClientCard from '../../components/HappyClients/ClientCard';
import './index.css';
import './mobile.css';
import { happy_image, happy_rating, happy_round } from '@components/Images';

const happyCards = [
    {
        image: happy_round,
        sign: "Guy Hawkins",
        span: "Guy Hawkins",
        icon: happy_image,
        para: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.",
        ratingImage: happy_rating
    },
    {
        image: happy_round,
        sign: "bad Hawkins",
        span: "bad Hawkins",
        icon: happy_image,
        para: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.",
        ratingImage: happy_rating
    },
    {
        image: happy_round,
        sign: "sad Hawkins",
        span: "sad Hawkins",
        icon: happy_image,
        para: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.",
        ratingImage: happy_rating
    },
    {
        image: happy_round,
        sign: "Guy Hawkins",
        span: "Guy Hawkins",
        icon: happy_image,
        para: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.",
        ratingImage: happy_rating
    },
    // Repeat for other cards...
];

const HappyClients = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Handle pagination click to go to specific slide
    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    return (
        <div className="HappyClients">
            <div className="container">
                <div className="two_columes_box">

                    {/* Vertical slider */}
                    <div className="testimonial_clients">
                        <div
                            className="slide-container"
                            style={{ transform: `translateY(-${currentIndex * 400}px)` }} /* Slide transition */
                        >
                            {happyCards.map((card, index) => (
                                <div
                                    key={index}
                                    className={`client-card ${index === currentIndex ? 'active' : ''}`}
                                >
                                    <ClientCard
                                        image={card.image}
                                        sign={card.sign}
                                        span={card.span}
                                        icon={card.icon}
                                        para={card.para}
                                        ratingImage={card.ratingImage}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Numeric Pagination */}
                    <div className="pagination">
                        {happyCards.map((_, index) => (
                            <span
                                key={index}
                                className={`pagination-number ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => goToSlide(index)}
                            >
                                {index + 1}
                            </span>
                        ))}
                    </div>

                    <div className="join_defination">
                        <h2>Our Happy Clients</h2>
                        <p>A happy customer is a repeat customer. To keep customers, businesses and enterprises are trying everything...</p>
                        <div className="test_but">
                            <button className="button explore-button" type="button">
                                Join Us
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HappyClients;