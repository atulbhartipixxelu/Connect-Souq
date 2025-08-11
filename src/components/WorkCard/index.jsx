import React, { useState } from 'react';
import './index.css'

const WorkCard = ({ icon, icon_2, heading, children }) => {
    const [image,setImage] =useState(icon)
    return (
        <div className="workcard-sub"
        onMouseOver={() => setImage(icon_2)}
        onMouseLeave={() => setImage(icon)}>
            <div className="workcard-icon">
                <img src={image} alt={heading} />
            </div>
            <div className="workcard-content">
                <h3>{heading}</h3>
                {children}
            </div>
        </div>
    );
};

export default WorkCard;
