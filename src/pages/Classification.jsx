import React, {useContext, useState} from 'react';
import {DataContext} from './../App';
import { LuCookingPot } from "react-icons/lu";
import { Link } from 'react-router-dom';
import './classification.scss'

const Classification = () => {
    const {data,isloading, search} = useContext(DataContext);
    const [category, setCategory] = useState("전체");
    const [visibleCount, setVisibleCount]= useState(8);
   /*  const {id} = useParams(); */
    const categorys=["전체", "찌기", "끓이기", "굽기","튀기기", "볶기", "기타"]

    const filterData = data
            .filter(item => category === "전체" ? true : item.RCP_WAY2 === category)
            .filter(item =>
                item.RCP_NM
                ?.includes((search || "").trim())
            );

    console.log("검색어:", search);
    const clickCategory= (tab) => {
        setCategory(tab)
        setVisibleCount(8)
    }
    return (
       <div className='classification'>
            <div className="listTab">
                {
                    categorys.map((tab) => (
                        <button key={tab} className={category===tab ? "active" : ""} onClick={() => clickCategory(tab)}>{tab}</button>
                    ))
                }
            </div>
            
            <div className="list">
                {
                    filterData.slice(0, visibleCount).map((item) => (
                        <div key={item.RCP_SEQ}>
                            <Link to={`/classification/${item.RCP_SEQ}`}>
                                <div className="item-img">
                                    <img src={item.ATT_FILE_NO_MAIN} alt={item.RCP_NM} />
                                </div>
                                <div className="list-text-wrap">
                                    <div className="list-title">{item.RCP_NM}</div>
                                    <div className="list-content">
                                        <div className="listKal">{item.INFO_ENG} kal</div>
                                        <div className="listWay"><LuCookingPot /> {item.RCP_WAY2} </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))
                }
            </div>
            {
                visibleCount < filterData.length && (
                    <div className="moreBtnWrap">
                        <button className="moreBtn" onClick={() => setVisibleCount(prev => prev+8)}>더보기</button>
                    </div>
                )
            }
       </div>
    );
};

export default Classification;