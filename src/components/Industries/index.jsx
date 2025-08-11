import React from 'react';
import './index.css'; 
import './mobile.css'; 
import {user} from '@components/Images'

const industriesRow1 = [
  { name: 'Agro Business', image: user},
  { name: 'Apparels and Textiles', image: user},
  { name: 'Building Materials', image: user},
  { name: 'Construction Business', image: user},
  { name: 'Education Sector', image: user},
  { name: 'Electronics Business', image: user},
];

const industriesRow2 = [
  { name: 'Food Business', image: user},
  { name: 'Halal Finance', image: user},
  { name: 'Halal Banking', image: user},
  { name: 'Halal Retail Business', image: user},
  { name: 'Halal Start-ups', image: user},
  { name: 'Healthcare and Medicine', image: user},
];

const TwoRowsSliderWithImages = () => {
  return (
    <div className="two-rows-slider-container">
        <div className='title industry'>
            <h2>Industries  Professionals</h2>
        </div>
      <div className="slider-row">
        <div className="slider-track left-scroll">
          {industriesRow1.map((industry, index) => (
            <div key={index} className="industry-tile">
              <img src={industry.image} alt={industry.name} className="industry-image" />
              <span>{industry.name}</span>
            </div>
          ))}

          {industriesRow1.map((industry, index) => (
            <div key={index + industriesRow1.length} className="industry-tile">
              <img src={industry.image} alt={industry.name} className="industry-image" />
              <span>{industry.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Second row with right scroll */}
      <div className="slider-row">
        <div className="slider-track right-scroll">
          {industriesRow2.map((industry, index) => (
            <div key={index} className="industry-tile">
              <img src={industry.image} alt={industry.name} className="industry-image" />
              <span>{industry.name}</span>
            </div>
          ))}
          {/* Duplicate for infinite scrolling */}
          {industriesRow2.map((industry, index) => (
            <div key={index + industriesRow2.length} className="industry-tile">
              <img src={industry.image} alt={industry.name} className="industry-image" />
              <span>{industry.name}</span>
            </div>
          ))}
        </div>
      </div>
      <div className='explore_now'>
            <button className="button explore-button" type="explore">
                Explore More
            </button>
        </div>
    </div>
  );
};

export default TwoRowsSliderWithImages;