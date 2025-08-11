import React from 'react';
import { map } from '@components/Images';
import './index.css';
import './mobile.css';
import BusinessPartner from'../../components/Networks/BusinessPartner/index.jsx'
import G_Pavilion from'../../components/Networks/G-Pavilion/index.jsx'
import TechnologyPartner from'../../components/Networks/TechnologyPartner/index.jsx'
import BusinessOwner from'../../components/Networks/BusinessOwner/index.jsx'
const Network = () => {
    return (
        <div className={'Network'}>
            <div className="container">
               <div className='network_heading'>
                    <h2>Join Connect Souq Networks</h2>
                    <p>Explore four distinct ways to become part of the Connect Souq (CS) Network and tap into global opportunities:</p>
               </div>
               <div className='interView_Network'>
                    <BusinessPartner/>
                    <G_Pavilion/>
               </div>
               <div className='interView_Network'>
                    <TechnologyPartner/>
                    <BusinessOwner/>
               </div>
            </div>    
        </div>
    );
};

export default Network;