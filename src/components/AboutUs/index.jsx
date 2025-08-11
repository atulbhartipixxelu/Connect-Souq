import React, { useState } from 'react';
    import {Aboutgroup} from '@components/Images'
    import './index.css'
    import './mobile.css'

const Index = () => {

    return (
        <div className={'about-us'}>
            <div className="container">
                <div className="about-us-main">
                    <div className="about-us-1">
                        <span>About Us</span>
                        <h2>Why choose <span>Connect Souq?</span></h2>
                        <p>Welcome to Connect Souq, the leading B2B professional networking marketplace dedicated to empowering entrepreneurs, traders, and professionals to unlock new business opportunities globally. We offer a unique platform to monetize networks and forge meaningful partnerships across over 36 countries. With a fast-growing community of 15,000+ entrepreneurs and professionals, our network thrives 24/7/365, providing continuous support and growth.</p>
                        <p>At Connect Souq, our mission is to simplify and expand the way businesses connect, collaborate, and grow on a global scale. Whether you're aiming to enter new markets, scale your business, or build lasting partnerships, Connect Souq is your trusted read more</p>
                        <a>  <button className="button">Register Now</button></a>
                    </div>
                    <div className="about-us-2">
                        <img src={Aboutgroup} alt="group-image" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Index;

