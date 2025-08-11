import React, { useState } from 'react';
import { NavLink, BrowserRouter } from 'react-router-dom';
import { iconPhone } from '@components/Images';
import './index.css';
import './mobile.css';

function Index() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [submenuOpen, setSubmenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen(!menuOpen);
    const closeMenu = () => {
        setMenuOpen(false);
        setSubmenuOpen(false); // close submenu when the menu closes
    };
    const toggleSubmenu = () => setSubmenuOpen(!submenuOpen);

    return (
        <>
            <BrowserRouter>
                <nav className={`navbar ${menuOpen ? 'open' : ''}`}>
                    <ul>
                        <li>
                            <NavLink to="/" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={closeMenu}>
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/about" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={closeMenu}>
                                About
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/about" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={closeMenu}>
                                Process
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/why-us" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={closeMenu}>
                                Why Us
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/ecommerce" className={({ isActive }) => (isActive ? 'active-link' : '')} onClick={closeMenu}>
                                Ecommerce
                            </NavLink>
                        </li>
                        <li>
                            <NavLink 
                                to="http://souq-registration-finder.s3-website.ap-south-1.amazonaws.com/" 
                                className={({ isActive }) => (isActive ? 'active-link' : '')} 
                                onClick={closeMenu} 
                                target="_blank" 
                                rel="noopener noreferrer">
                                Events
                            </NavLink>
                        </li>
                    </ul>
                </nav>
            </BrowserRouter>
            <button className="menu-icon" onClick={toggleMenu} aria-label="Toggle Menu">☰</button>
            <div className="call_button_align">
                <a href="tel:+97142285285" className="phone_call" aria-label="Call Us">
                    <img src={iconPhone} alt="Call Icon" className="phone-icon" />
                    <span>+97142285285</span>
                </a>
                <button className="button">Join Now</button>
            </div>
        </>
    );
}

export default Index;