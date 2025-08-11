import React from 'react';
import CaseStudiesSlider from'../../components/CaseStudies/SliderCaseStudies/index.jsx'
import './index.css';
import './mobile.css'

const CaseStudies = () => {
    return (
        <div className='case_studies'>
            <div className='case_studies-ft Conatiner'>
                <div className='case_studies-content'>
                    <h2>Case Studies</h2>
                    <p>How a Scalable Network Solution Connected 40+ Countries to Drive Seamless International Collaboration and Growth.</p>
                </div>
                <div className='slider_case_studies'>
                    <CaseStudiesSlider/>
                </div>
            </div>
        </div>
    );
};

export default CaseStudies;
