import React, { useState } from 'react';
import './index.css'

const EmailForm = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Email submitted: ${email}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-container">
      <label className="form-label">
        <input 
          type="email" 

          placeholder='Enter Your Email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="email-input"
        />
      </label>
      <button className="button submit-button" type="submit">
        Subscribe
      </button>
      </div>
      
    </form>
  );
  
};

export default EmailForm;
