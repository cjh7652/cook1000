import React from 'react';
import './footer.scss';
import {Link} from "react-router-dom"
import { FaInstagram } from "react-icons/fa";
import { RiFacebookBoxLine } from "react-icons/ri";
import { CiYoutube } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
import { PiCookingPotDuotone } from "react-icons/pi";


const Footer = () => {
    return (
        <div className='footer'>
            <div className="footerTop">
                <div className="footerInner">
                    <div className="footerLink">
                        <ul>
                            <li>
                                <Link to="">회사소개 · 광고/제휴</Link>
                            </li>
                            <li>
                                <Link to="">개인정보처리방침</Link>
                            </li>
                            <li>
                                <Link to="">이용약관</Link>
                            </li>
                            <li>
                                <Link to="">고객센터</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="footerSns">
                        <ul>
                            <li>
                                <Link to=""><FaInstagram /></Link>
                            </li>
                             <li>
                                <Link to=""><RiFacebookBoxLine /></Link>
                            </li>
                             <li>
                                <Link to=""><CiYoutube /></Link>
                            </li>
                             <li>
                                <Link to=""><FaXTwitter /></Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="footerBottom">
                <div className="footerBottomInner">
                    <h2 className="f_logo">
                         <Link to="/"><PiCookingPotDuotone /><span>천개의 레시피</span></Link>
                    </h2>
                    <div className="f_info">
                        <address>
                            (주)천개의레시피 / 사업자등록번호 291-81-02485 / 통신판매업신고 <br />2022-서울금천-3089 / 사업자정보확인 <br />
                            서울지방중소기업청 제 031134233-1-01643호
                        </address>

                        <div className='copyright'>Copyright 천개의레시피 Inc. All Rights Reserved</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;