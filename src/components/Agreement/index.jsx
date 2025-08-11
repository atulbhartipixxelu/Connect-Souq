import React from 'react';
import agreement_video from '@assets/Video/Agreement-video.mp4'; 
import './index.css';
import './mobile.css'

const EAgreement = () => {
  const handleStartAgreement = () => {
    console.log('E-Agreement Started!');
  };

  return (
    <div className='Agreement'>
      <div className='Agreement-1'>
        <video 
          controls 
          width="600" 
          loop
          autoPlay
        >
          <source src={agreement_video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className='Agreement-2'>
        <h2>Effortless E-Agreements For Digital Transactions</h2>
        <p>
          Implementing secure and efficient e-agreements on your platform simplifies digital transactions, enhances user experience, and ensures compliance with legal standards for seamless contract management worldwide.
        </p>
        <ul>
          <li>
            Verify user identity through secure login methods like two-factor authentication to ensure the validity of the agreement process.
          </li>
          <li>
            Users review the contract and sign electronically using digital signatures or other compliant e-signature tools.
          </li>
          <li>
            Store signed agreements securely in a digital repository with tracking capabilities for auditing, version control, and easy access for future reference.
          </li>
        </ul>
        <button className='button' onClick={handleStartAgreement}>
          E-Agreement Start
        </button>
      </div>
    </div>
  );
};

export default EAgreement;