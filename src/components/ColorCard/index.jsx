import React from 'react';
import { icon_1, icon_2, icon_3, icon_4, icon_5, icon_6, hover_icon_one, hover_icon_two, hover_icon_three, hover_icon_four, hover_icon_five, hover_icon_six } from '@components/Images';
import Card from '@components/Card';
import CountUp from 'react-countup'; // Import CountUp for counter animation
import { useInView } from 'react-intersection-observer'; // Import useInView to detect scroll
import './mobile.css';
import './index.css';

const cardData = [
    { icon: icon_1, icon_two: hover_icon_one, count: 36, suffix: '+', name: 'Countries' },
    { icon: icon_2, icon_two: hover_icon_two, count: 20, suffix: '+', name: 'Sector' },
    { icon: icon_3, icon_two: hover_icon_three, count: 15, suffix: 'k', name: 'Active User' },
    { icon: icon_4, icon_two: hover_icon_four, count: 465, suffix: '+', name: 'Successful Matches' },
    { icon: icon_5, icon_two: hover_icon_five, count: 310, suffix: '+', name: 'E-Agreements Signed' },
    { icon: icon_6, icon_two: hover_icon_six, count: 36, suffix: '+', name: 'Transactions Completed' },
];

const HomeCard = () => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 }); // Trigger animation when the component is in view

    return (
        <div className="home-card">
            <div className="container">
                <div className="home-card-main" ref={ref}>
                    <div className="home-card-main-content">
                        <h2>Statistics and Achievements</h2>
                        <span>Achievements drive countries to expand their network process.</span>
                    </div>
                    <div className="card-list">
                        {cardData.map((card, index) => (
                            <Card
                                key={index}
                                icon={card.icon}
                                icon_two={card.icon_two}
                                name={card.name}
                                count={
                                    <CountUp
                                        start={0}
                                        end={inView ? card.count : 0} // Start counting when the component is in view
                                        duration={3}
                                        suffix={card.suffix} // Add suffix for numbers like '36+'
                                    />
                                }
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeCard;