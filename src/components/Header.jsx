import React,{useContext} from 'react';
import {DataContext} from "./../App"
import {Link} from 'react-router-dom'
import { PiCookingPotDuotone } from "react-icons/pi";
import { IoSearchOutline } from "react-icons/io5";
import './header.scss'
const Header = () => {
    const {search, setSearch} = useContext(DataContext)
    return (
        <div className='header'>
            <h1>
                <Link to="/"><PiCookingPotDuotone /><span>천개의 레시피</span></Link>
            </h1>
            <div className="search">
                <input type="search" value={search} onChange={(e) => setSearch(e.target.value)}/>
                <IoSearchOutline className='searchIcon' />
            </div>
        </div>
    );
};

export default Header;