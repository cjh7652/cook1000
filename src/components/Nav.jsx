import React from 'react';
import {Link} from 'react-router-dom';
import "./nav.scss"

const Nav = () => {
    return (
        <div className='nav'>
            <ul>
                <li><Link to="/recommend">추천</Link></li>
                <li><Link to="/classification">분류</Link></li>
                <li><Link to="/ranking">랭킹</Link></li>
                <li><Link to="/magazine">매거진</Link></li>
            </ul>
        </div>
    );
};

export default Nav;