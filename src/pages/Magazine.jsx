import React from 'react';
import './magazine.scss';
const Magazine = () => {
    return (
        <div className='magazine'>
            <div className="magazineImg">
                <img src="/img/m01.jpg" alt="mainimg" />
            </div>

            <div className="magazineText">
                <h2>한국인의 밥상</h2>

                <div className="magazineTextimg">
                    <div className="img1"></div>
                    <div className="img2"></div>
                    <div className="img3"></div>
                    <div className="img4"></div>
                    <div className="img5"></div>
                </div>
            </div>
        </div>
    );
};

export default Magazine;