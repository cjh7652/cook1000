import React from 'react';
import {Link} from 'react-router-dom'
import { PiCookingPotDuotone } from "react-icons/pi";
import { IoSearchOutline } from "react-icons/io5";
import './header.scss'
const Header = () => {
    return (
        <div className='header'>
            <h1>
                <Link to="/"><PiCookingPotDuotone /><span>천개의 레시피</span></Link>
            </h1>
            <div className="search">
                <input type="search" />
                <IoSearchOutline className='searchIcon' />
            </div>
        </div>
    );
};

export default Header;