import React from 'react';
import { motion } from 'framer-motion'; // Import motion from Framer Motion
import {
    businessPartnerIcon_02, flag_01, flag_02, flag_03, flag_04, flag_05, flag_06, flag_07,
    flag_08, flag_09, flag_10, flag_11, flag_12, flag_13, flag_14, flag_15, flag_16, flag_17,
    flag_18, flag_19, flag_20, flag_21, flag_22, flag_23, flag_24, flag_25, flag_26
} from '@components/Images';
import './index.css'; // Assuming your styles are in this file

const G_Pavilion = () => {
    // Array of images
    const allImages = [
        flag_01, flag_02, flag_03, flag_04, flag_05, flag_06, flag_07,
        flag_08, flag_09, flag_10, flag_11, flag_12, flag_13, flag_14,
        flag_15, flag_16, flag_17, flag_18, flag_19, flag_20, flag_21,
        flag_22, flag_23, flag_24, flag_25, flag_26,
    ];

    // Divide images into 3 rows (9 images in each row, 8 in the last row)
    const row1 = allImages.slice(0, 9);
    const row2 = allImages.slice(9, 18);
    const row3 = allImages.slice(18);

    return (
        <div className="BusinessPartner G_Pavilion">
            <div className="business-partner-header G_Pavilion_content">
                <img src={businessPartnerIcon_02} alt="Business Partner Icon" className="business-partner-icon" />
                <h2>G-Pavilion</h2>
                <p className="subtitle">Boost Your Country’s Export GDP with Connect Souq</p>
                <p className="description">
                    Connect Souq (CS Network) provides governments a unique platform to enhance their export GDP by connecting with over 30 countries and thousands of Business Partners eager to promote and sell national products.
                    Governments can integrate all their export businesses into the CS Network at no cost, unlocking new export opportunities.
                </p>
                <p className="description">
                    With access to SME and export funding support, as well as advanced technology to promote trade, Connect Souq helps drive national economic growth. Contact us today to learn how Connect Souq can support your country’s export initiatives and GDP growth.
                </p>
            </div>

            <div className="profile-sliders">
                {/* First Row - Scroll Right */}
                <div className="profile-slider flag_track">
                    <motion.div
                        className="slider-track flag_track_01"
                        animate={{ x: ['0%', '-100%'] }}
                        transition={{ repeat: Infinity, duration: 60, ease: 'linear' }} // Adjust speed here
                    >
                        {row1.concat(row1).map((image, index) => (
                            <motion.img
                                key={index}
                                src={image}
                                alt={`Flag ${index + 1}`}
                                className="profile-img"
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Second Row - Scroll Left */}
                <div className="profile-slider flag_track">
                    <motion.div
                        className="slider-track flag_track_02"
                        animate={{ x: ['0%', '100%'] }} // Now scrolling left to fix space issue
                        transition={{ repeat: Infinity, duration: 60, ease: 'linear' }} // Adjust speed here
                    >
                        {row2.concat(row2).map((image, index) => (
                            <motion.img
                                key={index}
                                src={image}
                                alt={`Flag ${index + 10}`}
                                className="profile-img"
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Third Row - Scroll Right */}
                <div className="profile-slider flag_track">
                    <motion.div
                        className="slider-track flag_track_03"
                        animate={{ x: ['0%', '-100%'] }}
                        transition={{ repeat: Infinity, duration: 60, ease: 'linear' }} // Adjust speed here
                    >
                        {row3.concat(row3).map((image, index) => (
                            <motion.img
                                key={index}
                                src={image}
                                alt={`Flag ${index + 19}`}
                                className="profile-img"
                            />
                        ))}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default G_Pavilion;