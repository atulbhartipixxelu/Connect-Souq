import React from 'react';
import {overview_group,rotate_logo,rotate_content} from '@components/Images'; 
import './index.css'
import './mobile.css'

const QuestionComponent = () => {
  return (
    <div className='overview'>
      <div className='overview-1'>
        <h2>AI Matchmaking Overview</h2>
        <p>
        AI Matchmaking uses machine learning to analyze user data, delivering personalized, compatible connections for dating, networking, or recommendations, improving efficiency and user satisfaction.
        </p>
        <textarea defaultValue="High Quality Paper Bags Company"/>
        <button  className='button width-100'
          onClick={() => alert('Question submitted!')} 
        >
          Answer the Question
        </button>
      </div>

      <div className='overview-2'>
        <img 
          src={overview_group} 
          alt="Image" 
        />
          <img 
          src={rotate_logo} 
          alt="Rotate-Image" 
        />
         <img 
          src={rotate_content} 
          alt="Rotate-Image" 
        />
      </div>
    </div>
  );
};

export default QuestionComponent;
