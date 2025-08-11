import React from "react";
import { work_icon_1, work_icon_2, work_icon_3, work_icon_4, work_icon_5, hover_content_one, hover_content_two, hover_content_three, hover_content_four,hover_content_five } from '@components/Images'; 
import WorkCard from '@components/WorkCard';
import './index.css'
import './mobile.css'

const cardData = [
    {
        icon: work_icon_1,
        icon_2: hover_content_one,
        heading: 'Countries',
        type: 'list',  
        list: ['Business', 'Buyer Seller', 'Government', 'G-Pavilion'],
    },
    {
        icon: work_icon_2,
        icon_2: hover_content_two,
        heading: 'Requirement',
        type: 'paragraph',  
        paragraph: 'To join the Countries Network, you must submit your personal information, verify your identity, and accept our terms of service to ensure a secure experience.',
    },
    {
        icon: work_icon_3,
        icon_2: hover_content_three,
        heading: 'Match',
        type: 'paragraph',
        paragraph: 'Our AI-driven system connects you with compatible matches across countries, fostering global relationships and expanding opportunities in a worldwide network.',
    },
    {
        icon: work_icon_4,
        icon_2: hover_content_four,
        heading: 'Connect',
        type: 'paragraph',
        paragraph: 'Connect with compatible users globally through our AI-powered network, expanding your reach and fostering international relationships and opportunities.',
    },
    {
        icon: work_icon_5,
        icon_2: hover_content_five,
        heading: 'Sign Agreement',
        type: 'paragraph',
        paragraph: 'Sign the agreement to join our global network, allowing AI to connect you with compatible users and enhance international collaboration and opportunities.',
    },
];

const WorkCardContainer = () => { 
    return (
        <div className="workcard">
            <div className="container">
                <div className="workcard-main">
                    <div className="workcard-main-content">
                        <h2 className="text-center">How It Works</h2>
                        <span className="text-center">
                            Our seamless process helps you navigate from registration to global connections effortlessly. 
                            With AI-driven matchmaking, we ensure every user finds the right partners across international 
                            markets. Experience a secure, step-by-step journey to unlock new opportunities, collaborate 
                            globally, and grow your network with ease.
                        </span>
                    </div>
                    <div className="workcard-list">
                        {cardData.map((card, index) => (
                            <WorkCard key={index} icon={card.icon} icon_2={card.icon_2}heading={card.heading}>
                                {card.type === 'list' ? (
                                    <ul>
                                        {card.list.map((item, i) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p>{card.paragraph}</p>
                                )}
                            </WorkCard>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WorkCardContainer;
