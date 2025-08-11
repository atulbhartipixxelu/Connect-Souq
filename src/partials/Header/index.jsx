import React, { useEffect, useState } from 'react';
import { logoWebsite } from '@components/Images';
import { Navbar, Logo } from '@components';
import './index.css';

function Index() {
    const [isSticky, setIsSticky] = useState(false);

    // Function to handle scroll event
    const handleScroll = () => {
        if (window.scrollY > 100) {  // Change 100 to any scroll threshold
            setIsSticky(true);
        } else {
            setIsSticky(false);
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
            <header className={`header ${isSticky ? 'sticky' : ''}`}>
                <div className="container">
                    <div className="main-header-class">
                        <Logo parentClass="website-logo" logoWebsite={logoWebsite} alt="Alternate Tag" childClass="logo-image" />
                        <Navbar />
                    </div>
                </div>
            </header>
        </>
    );
}

export default Index;