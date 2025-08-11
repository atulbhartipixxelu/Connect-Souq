import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import './index.css'; 
import { case_slide_01, case_slide_02 } from '@components/Images'; // Update your image paths

// Case study data
const caseStudies = [
    {
        title: 'Scalable Network',
        description: 'Our scalable network adapts to growing demands, providing seamless connectivity and efficient resource management.',
        image: case_slide_01,
    },
    {
        title: 'International Collaboration',
        description: 'How a scalable network solution connected 40+ countries to drive seamless international collaboration.',
        image: case_slide_02,
    },
    {
        title: 'Innovative Solutions',
        description: 'Driving innovation through scalable and reliable tech solutions.',
        image: case_slide_01,
    },
    {
        title: 'Seamless Connectivity',
        description: 'Achieve seamless connectivity in international markets with cutting-edge network technologies.',
        image: case_slide_02,
    },
    {
        title: 'Global Reach',
        description: 'Expand your technology\'s global reach with our interconnected network infrastructure.',
        image: case_slide_01,
    },
    {
        title: 'Innovative Solutions',
        description: 'Driving innovation through scalable and reliable tech solutions.',
        image: case_slide_02,
    },
    {
        title: 'Seamless Connectivity',
        description: 'Achieve seamless connectivity in international markets with cutting-edge network technologies.',
        image: case_slide_01,
    },
];

const CaseStudiesSlider = () => {
    const [activeIndex, setActiveIndex] = useState(0); // To track the active slide index
    const [slidesToShow, setSlidesToShow] = useState(5); // Track how many slides are visible

    useEffect(() => {
        const updateSlidesToShow = () => {
            if (window.innerWidth >= 1024) {
                setSlidesToShow(5);
            } else if (window.innerWidth >= 768) {
                setSlidesToShow(3);
            } else if (window.innerWidth >= 600) {
                setSlidesToShow(2);
            } else {
                setSlidesToShow(1);
            }

        };

        window.addEventListener('resize', updateSlidesToShow);
        updateSlidesToShow(); // Initial call to set slides on load

        return () => window.removeEventListener('resize', updateSlidesToShow);
    }, []);

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: slidesToShow, 
        slidesToScroll: 1,
        autoplay: true,
        centerMode: true,
        centerPadding: '0', // No padding on the sides
        beforeChange: (current, next) => setActiveIndex(next),
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            },
        ],
    };

    return (
        <div className='case_studies_slider'>
            <Slider {...settings}>
                {caseStudies.map((caseStudy, index) => {
                    const isActive = index === activeIndex; 
                    const uniqueClassName = `case_slide_${index + 1}`; 
                    const activeClassName = isActive ? `case_slide_active_${index + 1} slides_ftt` : ''; 
                    
                    return (
                        <div 
                            key={index} 
                            className={`case_slide ${uniqueClassName} ${activeClassName}`} 
                        >
                            <img src={caseStudy.image} alt={caseStudy.title} className='slide-image' />
                            {isActive && (
                                <div className={`slide-content`}>
                                    <h2>{caseStudy.title}</h2>
                                    <p>{caseStudy.description}</p>
                                </div>
                            )}
                        </div>
                    );
                })}
            </Slider>
        </div>
    );
};

export default CaseStudiesSlider;