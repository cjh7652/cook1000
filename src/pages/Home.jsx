import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './home.scss';

// import required modules
import { Pagination } from 'swiper/modules';


const Home = () => {
    return (
        <div className='mainSlider'>
           <Swiper
                slidesPerView={1.4}
                spaceBetween={30}
                pagination={{
                clickable: true,
                }}
                modules={[Pagination]}
                className="mySwiper"
            >
                <SwiperSlide><img src="/img/main1.jpg" alt="main1" /></SwiperSlide>
                <SwiperSlide><img src="/img/main2.jpg" alt="main2" /></SwiperSlide>
                <SwiperSlide><img src="/img/main3.jpg" alt="main3" /></SwiperSlide>
            </Swiper>
        </div>
    );
};

export default Home;