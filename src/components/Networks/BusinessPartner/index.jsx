import React from 'react';
import { motion } from 'framer-motion';
import { businessPartnerIcon, network_01, network_02, network_03, network_04, network_05, network_06 } from '@components/Images';
import './index.css';

const BusinessPartner = () => {
    const allImages = [
        network_01, network_02, network_03, network_04, network_05, network_06, network_01, network_02, network_03,
        network_04, network_05, network_06, network_01, network_02, network_03, network_04, network_05, network_06,
        network_01, network_02, network_03, network_04, network_05, network_06,
    ];

    return (
        <div className="BusinessPartner">
            <div className="business-partner-header">
                <img src={businessPartnerIcon} alt="Business Partner Icon" className="business-partner-icon" />
                <h2>Business Partner</h2>
                <p className="subtitle">Maximize Your Earnings by Managing Deals Seamlessly</p>
                <p className="description">
                    As a Business Partner, you can effortlessly secure commissions by managing your transactions through the CS Network.
                    Follow these three simple steps:
                </p>
            </div>

            <div className="business-partner-steps">
                <ul>
                    <li>If you have a seller interested in partnering with you, register on the CS Network and utilize our E-Agreement feature to formalize the contract.</li>
                    <li>Leverage the CS Network to discover new opportunities for partnering and managing deals.</li>
                    <li>Earn commissions effortlessly by managing transactions with our platform.</li>
                </ul>
            </div>

            <div className="profile-slider">
                <motion.div 
                    className="slider-track" 
                    animate={{ x: ['0%', '-100%'] }}
                    transition={{ repeat: Infinity, duration: 10, ease: 'linear' }} 
                >
                    {allImages.concat(allImages).map((image, index) => (
                        <motion.img 
                            key={index} 
                            src={image} 
                            alt={`Profile ${index + 1}`} 
                            className="profile-img"
                        />
                    ))}
                </motion.div>
            </div>

            <div className="business-partner-footer">
                <p>
                    These straightforward steps guarantee your payment every time. Plus, leverage the power of CS Network’s AI Global Search
                    to discover new opportunities and further increase your earnings.
                </p>
            </div>
        </div>
    );
};

export default BusinessPartner;