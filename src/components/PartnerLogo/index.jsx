import React, { useEffect, useRef } from 'react';
import { partner, truest } from '@components/Images';
import './index.css';
import './mobile.css';

const PartnerLogo = () => {
    const scrollRef = useRef(null);
    
    // Function to start infinite scrolling animation
    const startAutoScroll = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: 1, behavior: 'smooth' });
        }
    };

    // Use effect to trigger infinite scroll
    useEffect(() => {
        const scrollInterval = setInterval(() => {
            if (scrollRef.current) {
                // Check if scrolled to the end, if yes, reset to the start
                if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth - scrollRef.current.clientWidth) {
                    scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    // Scroll a small amount each interval for continuous movement
                    scrollRef.current.scrollBy({ left: 2, behavior: 'smooth' });
                }
            }
        }, 20); // Adjust interval timing to control speed

        // Cleanup the interval on unmount
        return () => clearInterval(scrollInterval);
    }, []);

    return (
        <div className={'PartnerLogo'}>
            <div className="container">
                <div className="row_title_image">
                    <div className="partner_heading">
                        <img src={truest} alt="group-image" />
                    </div>
                    <div className="slide_partner_wrapper">
                        {/* Scrollable container */}
                        <div
                            className="slide_partner"
                            ref={scrollRef}
                        >
                            <img src={partner} alt="group-image" />
                            {/* Add more images if needed */}
                            <img src={partner} alt="group-image" />
                            <img src={partner} alt="group-image" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PartnerLogo;