import React from 'react';
import { map, Eventform } from '@components/Images';
import './index.css';
import './mobile.css';

const WorldMap = () => {

    return (
        <div className={'world_map'}>
            <div className="container">
                <div className='world_description'>
                    <h2>World Map</h2>
                    <p>The world map is highlighting each active country, showcasing their growth, network reach, and global achievements.</p>
                </div>

                <div className='map_location'>
                    <img src={map} alt="World Map" className="world-map" />
                    <a 
                        href="http://souq-registration-finder.s3-website.ap-south-1.amazonaws.com/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        >
                        <img src={Eventform} alt="World Map" className="world-event" />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default WorldMap;