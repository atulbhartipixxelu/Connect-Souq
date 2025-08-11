import React, { useState } from 'react';
import './index.css'


const Card = ({ icon,icon_two, count, name }) => {
   const [image,setImage] =useState(icon)
    return (
        <div className="card"
        onMouseOver={() => setImage(icon_two)}
        onMouseLeave={() => setImage(icon)}>

            <div className="card-icon">
                <img src={image} alt={name}
                />
            </div>
            <div className="card-body">
                <span className="card-count">{count}</span>
                <span className="card-name">{name}</span>
            </div>
        </div>
    );
};

export default Card;
