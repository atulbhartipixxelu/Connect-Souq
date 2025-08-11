import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faFilter, faCaretDown } from '@fortawesome/free-solid-svg-icons';
import './index.css';
import './mobile.css'

const SearchFilter = () => {
    const [showDropdown, setShowDropdown] = useState(false);

    // Toggle dropdown visibility
    const toggleDropdown = () => {
        setShowDropdown(!showDropdown);
    };

    return (
        <div className="search-filter">
            <div className="container">
                <div className="info_filter_ftt">
                    {/* Search Box */}
                    <div className="search-box">
                        <input 
                            type="text" 
                            placeholder="Search to hear..." 
                            className="search-input" 
                        />
                        <button className="search-button">
                            <FontAwesomeIcon icon={faSearch} />
                        </button>
                    </div>

                    {/* Filter Dropdown Button */}
                    <div className="filter-button">
                        <button className="filter-dropdown" onClick={toggleDropdown}>
                            <FontAwesomeIcon icon={faFilter} /> Filter
                            <FontAwesomeIcon icon={faCaretDown} />
                        </button>

                        {/* Dropdown Menu */}
                        {showDropdown && (
                            <div className="dropdown-menu">
                                <ul>
                                    <li><button>Option 1</button></li>
                                    <li><button>Option 2</button></li>
                                    <li><button>Option 3</button></li>
                                    <li><button>Option 4</button></li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>    
        </div>
    );
};

export default SearchFilter;