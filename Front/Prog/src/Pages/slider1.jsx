import React, { useEffect, useState, useRef } from 'react';
import axios from "axios";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import './slider.css'; // переименуйте ваш файл в slider1.css

import lo4 from './Img/lo4.png';
import cir1 from './Img/circle1.png';
import cir2 from './Img/circle2.png';

export default function Slider1() {
  const [data, setData] = useState([]);
  const [error, setError] = useState('');
  const swiperRef = useRef(null);

  useEffect(() => {
    axios.get("http://localhost:5000/table1")
      .then(response => {
        setData(response.data);
      })
      .catch(error => {
        console.error("Error fetching data:", error);
        setError('Failed to load data. Please try again later.');
      });
  }, []);

  const goNext = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };

  const goPrev = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  return (
    <div className="slider1-container">
      <div className="slider1-header">
        <h2 className="slider1-title">Read our clients' case studies</h2>
        <div className="slider1-navigation">
          <button 
            className="slider1-prev" 
            onClick={goPrev}
            aria-label="Предыдущий слайд"
          >
            ←
          </button>
          <button 
            className="slider1-next" 
            onClick={goNext}
            aria-label="Следующий слайд"
          >
            →
          </button>
        </div>
      </div>

      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        slidesPerView={3}
        spaceBetween={50}
        pagination={{
          clickable: true,
          el: '.slider1-pagination'
        }}
        modules={[Pagination]}
        className="slider1-swiper "
      >
        {data.map((item) => (
          <SwiperSlide key={item.id}>
            <div className='slider1-card'>
              <img className='slider1-logo' src={item.photo || lo4} alt="" />
              <h5>{item.name1}</h5>
              <hr />
              <p className='slider1-description'>
                {item.desc}
              </p>
              <div className='slider1-circles'> 
                <div className='slider1-circle-item'>
                  <img src={cir2} alt="" />
                  <div>
                    <h2>{item.cir1}</h2> 
                    <p>{item.qu1}</p>
                  </div>
                </div>
                <div className='slider1-circle-item'>
                  <img src={cir1} alt="" />
                  <div>
                    <h2>{item.cir2}</h2> 
                    <p>{item.qu1}</p>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="slider1-pagination"></div>
    </div>
  );
}