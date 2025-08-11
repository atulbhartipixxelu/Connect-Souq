import React from "react";
import { social_icon_1, social_icon_2, social_icon_3 } from '@components/Images';

const socialIcons = [
    { name: 'Facebook', icon: social_icon_1, url: 'https://www.facebook.com' },
    { name: 'Instagram', icon: social_icon_2, url: 'https://www.instagram.com' },
    { name: 'LinkedIn', icon: social_icon_3, url: 'https://www.linkedin.com' }
];

const SocialMediaIcons = () => {
    return (
        <div className="social-icons">
            {socialIcons.map((social, index) => (
                <a key={index} href={social.url} target="_blank" rel="noopener noreferrer">
                    <img src={social.icon} alt={social.name} className="social-icon" />
                </a>
            ))}
        </div>
    );
};

export default SocialMediaIcons;
