import React, {useContext, useState} from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import {DataContext} from './../App';


import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import {Link} from "react-router-dom";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './home.scss';

// import required modules
import { Pagination, Autoplay, Navigation} from 'swiper/modules';


const Home = () => {
    const {data, loading} = useContext(DataContext);
    const [swiper, setSwiper] = useState(null);
  

    if(loading){
        return <h1 className='loading'>데이터 로딩중</h1>
    }

   
    return (
        <>
            <div className="recommend">
                <h2 className='title'>추천 레시피</h2>
                <div className="lists">
                    <Swiper
                        slidesPerView={1}
                        spaceBetween={20}
                        modules={[Navigation]}

                        breakpoints={{
                                    
                            768:{
                            slidesPerView:2             
                            },
                            1024:{
                            slidesPerView:3
                            },
                            1440:{
                                slidesPerView:4
                            }

                        }}
                        onSwiper={(swiper) => setSwiper(swiper)}
                        className="listSwiper"
                    >
                      {
                        data.slice(0,10).map((item) => (
                              <SwiperSlide  key={item.RCP_SEQ} className='list'>
                                     <img src={item.ATT_FILE_NO_MAIN} alt={item.HASH_TAG} />
                                     <div className="hashTag">{item.HASH_TAG ? `# ${item.HASH_TAG}` : `# ${item.RCP_NM}`}</div>
                                     <div className="name">{item.RCP_NM}</div>
                                     <Link to={`/recommend/${item.RCP_SEQ}`}><div className='btn'>레시피보기</div></Link>
                              </SwiperSlide>
                        ))
                      }
                    </Swiper>
                    <div className="swiperBtn">
                        <div className="swiperPrevBtn"  onClick={()=>{swiper?.slidePrev()}}><IoIosArrowBack /></div>
                        <div className="swiperNextBtn" onClick={()=>{swiper?.slideNext()}}><IoIosArrowForward /></div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Home;