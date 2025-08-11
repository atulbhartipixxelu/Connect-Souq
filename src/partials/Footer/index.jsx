import React from 'react';
import { footerlogo, location_image, email_image, phone_image } from '@components/Images';
import { SocialIcon, BlueForm } from '@components';
import './index.css';
import './mobile.css'

function Index() {
    const quickLinks = [
        { name: "About Us", url: "/about" },
        { name: "Contact", url: "/contact" },
        { name: "Help Center", url: "/help" },
        { name: "Privacy Policy", url: "/privacy" },
    ];

    const contactDetails = {
        phone: "+97142285285",
        email: "info@connectsouq.com",
        location: "Connect Souq International - fzco",
        address: "Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, United Arab Emirates"
    };

    const content = {
        logo: footerlogo,
        paragraph: "Build connections to enhance opportunities and increase your net worth."
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="main-footer-class">
                    <div className="footer-logo-section">
                        <img src={content.logo} alt="Company Logo" />
                        <p>{content.paragraph}</p>
                    </div>
                    <div className="quick-links">
                        <h3>Quick Links</h3>
                        <ul>
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a href={link.url}>{link.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className='contact-us'>
                        <h3>Contact Us</h3>
                        <div className="contact-item">
                            <img src={phone_image} alt="Phone" />
                            <p>{contactDetails.phone}</p>
                        </div>
                        <div className="contact-item">
                            <img src={email_image} alt="Email" />
                            <p>{contactDetails.email}</p>
                        </div>
                        <div className="contact-item">
                            <img src={location_image} alt="Location" />
                            <p>{contactDetails.location}</p>
                        </div>
                        <div className="contact-item">
                            <img src={location_image} alt="Address" />
                            <p>{contactDetails.address}</p>
                        </div>
                    </div>
                    <div className="social-media">
                        <div>
                            <h3>Join a Newsletter</h3>
                            <BlueForm />
                        </div>
                        <div>
                            <h3>Social Media</h3>
                            <SocialIcon />
                        </div>
                    </div>
                </div>
                <div className="copyright">
                    <span>Copyrights@2024 ConnectSouq</span>
                </div>
            </div>
        </footer>
    );
}

export default Index;