import React from 'react';
import { motion } from 'framer-motion'; 
import { businessPartnerIcon_04, B_O_01, B_O_02, B_O_03, B_O_04, B_O_05, B_O_06, B_O_07, B_O_08 } from '@components/Images'; 
import './index.css'; 

const TechnologyPartner = () => {
    // Array of profile data
    const profiles = [
        { name: 'Amanda', experience: '', image: B_O_01 },
        { name: 'John', experience: '', image: B_O_02 },
        { name: 'Sophia', experience: '', image: B_O_03 },
        { name: 'David', experience: '', image: B_O_04 },
        { name: 'Emma', experience: '', image: B_O_05 },
        { name: 'Michael', experience: '', image: B_O_06 },
        { name: 'Olivia', experience: '', image: B_O_07 },
        { name: 'James', experience: '', image: B_O_08 },
    ];

    return (
        <div className="BusinessPartner BusinessOwner">
            <div className="business-partner-header content">
                <img src={businessPartnerIcon_04} alt="Business Owner Icon" className="business-owner-icon" />
                <h2>Business Owner</h2>
                <p className="subtitle">Revolutionize Your Global Sales Strategy with Connect Souq</p>
                <p className="description">
                    Connect Souq (CS Network) transforms the global business landscape by connecting business owners with a vast
                    network of professionals focused on driving sales. Our platform enables you to appoint Business Partners who
                    leverage their networks to generate leads and close deals on your behalf.
                </p>
                <p className="description">
                    As a member of CS Network, you can engage multiple Business Partners across the world, 
                    creating a dynamic, globally distributed sales funnel. These skilled professionals earn 
                    commissions upon successful deals, ensuring a mutually beneficial, "win-win" partnership 
                    that propels your business to new heights.
                </p>
                <p className="description">
                    Join Connect Souq today and revolutionize your global sales strategy.
                </p>
            </div>

            <div className="Network_profile-section">
                <div className="Network_profile-cards">
                    {/* Generate profile cards based on the profiles array */}
                    {profiles.map((profile, index) => (
                        <div className="Network_profile-card" key={index}>
                            <img src={profile.image} alt={`Profile of ${profile.name}`} />
                            <div className="profile-info">
                                <p className="profile-name">{profile.name}</p>
                                <p className="profile-experience">{profile.experience} Experience</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TechnologyPartner;