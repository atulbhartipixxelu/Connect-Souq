import React from "react";
import './index.css'
import './mobile.css'

const HappyCard = ({ image, sign, span, icon, para, ratingImage }) => {
    return (
        <div className="happycard">
            <div className="happycard-1">
                <div className="happycard-info">
                    <img src={image} alt="Round image" className="happycard-image" />
                 <div className="happy-span"><h4>{sign}</h4>
                 <span>{span}</span></div>
                </div>
                <div>
                    <img src={icon} alt="Icon" className="happycard-icon" />
                </div>
            </div>
            <div className="happycard-2">
                <p>{para}</p>
              <div className="star-rating">   <img src={ratingImage} alt="Rating" className="happycard-rating-image" />
                <img src={ratingImage} alt="Rating" className="happycard-rating-image" />
                <img src={ratingImage} alt="Rating" className="happycard-rating-image" />
                <img src={ratingImage} alt="Rating" className="happycard-rating-image" />
                <img src={ratingImage} alt="Rating" className="happycard-rating-image" /></div>
            </div>
        </div>
    );
};

export default HappyCard;



