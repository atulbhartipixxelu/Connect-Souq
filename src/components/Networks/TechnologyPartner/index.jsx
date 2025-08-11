import React from 'react';
import {
    businessPartnerIcon, Company_01, Company_02, Company_03, Company_04, Company_05, Company_06,
    Company_07, Company_08, Company_09,
} from '@components/Images';
import './index.css'; 

const TechnologyPartner = () => {
    // Array of images
    const allImages = [
        Company_01, Company_02, Company_03, Company_04, Company_05, Company_06, 
        Company_07, Company_08, Company_09,
    ];

    // Divide images into rows of 3 images each
    const rows = [];
    const imagesPerRow = 5; // Number of images per row
    for (let i = 0; i < allImages.length; i += imagesPerRow) {
        rows.push(allImages.slice(i, i + imagesPerRow)); // Create subarrays for each row
    }

    return (
        <div className="BusinessPartner technology_partner">
            <div className="business-partner-header G_Pavilion_content">
                <img src={businessPartnerIcon} alt="Business Partner Icon" className="business-partner-icon" />
                <h2>Technology Partner</h2>
                <p className="subtitle">Expand Your Innovation Globally</p>
                <p className="description">
                    Are you a technology innovator ready to scale your impact across 30+ countries? Connect Souq is excited to explore White Label partnership opportunities with tech companies. If you're interested in partnering with us, click here to share your technology and explain why we should consider white-labeling your solution.
                </p>
                <p className="description">
                    Join us in revolutionizing global connectivity and innovation today!
                </p>
                <p className="description">
                    Look at Sourcebae for the matchmaking phase – where we replace verified developers with verified Business Partners.
                </p>
            </div>

            <div className="profile-sliders">
                {rows.map((row, rowIndex) => (
                    <div className="profile-slider" key={rowIndex}>
                        <div className="slider-track">
                            {row.map((image, index) => (
                                <img
                                    key={index}
                                    src={image}
                                    alt={`Company ${index + rowIndex * imagesPerRow + 1}`} // Unique alt text for accessibility
                                    className="profile-img"
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TechnologyPartner;