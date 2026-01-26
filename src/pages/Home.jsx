import React, {useContext, useState} from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import {DataContext} from './../App';
import Classification from './Classification';
import Recommend from './Recommend';
import Ranking from './Ranking';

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
            <div className='mainSlider'>
               <Swiper
                    slidesPerView={1.4}
                    spaceBetween={30}
                    loop={true}
                    autoplay={{
                        delay:2000,
                        disableOnInteraction:true,
                    }}
                    pagination={{
                    clickable: true,
                    }}
                    modules={[Pagination, Autoplay]}
                    className="mySwiper"
                >
                    <SwiperSlide><img src="/img/main1.jpg" alt="main1" /></SwiperSlide>
                    <SwiperSlide><img src="/img/main2.jpg" alt="main2" /></SwiperSlide>
                    <SwiperSlide><img src="/img/main3.jpg" alt="main3" /></SwiperSlide>
                </Swiper>
            </div>
            <div className="recommend">
               <Recommend />
            </div>
            <div className="classification">
                <Classification />
            </div>
            <div className="ranking">
                <Ranking />
            </div>
        </>
    );
};

export default Home;