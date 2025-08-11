import React from 'react';
import './index.css';

function Index(props) {
    const { parentClass, logoWebsite, alt, childClass } = props;
    return (<>
        <div className={parentClass}>
            <img src={logoWebsite} alt={alt} className={childClass} />
        </div>
    </>);
}

export default Index;