import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import avatar from './Img/avatar1.png'
import { Navigation } from 'swiper/modules';

import './slider2.css'
export default function Slider2(){
    return(
        <section className='swip2'> 
        <Swiper navigation={true} modules={[Navigation]}   
  slidesPerView={1}
  centeredSlides={true}
  spaceBetween={0}
  allowTouchMove={true} className="my">
        <SwiperSlide>
  <div className="testimonial">
    <div className="testimonial__text">
      <span className="testimonial__quote">“</span>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet
        lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed
        purus facilisi. Vitae id turpis tempus ornare turpis quis non. Congue
        tortor in euismod vulputate etiam eros. Pulvinar neque pharetra arcu
        diam maecenas diam integer in. Aenean sed orci nec lacus suscipit
        posuere. Curabitur vitae sapien ut libero dictum interdum vitae nec
        lorem.
      </p>
    </div>

    <div className="testimonial__author">
      <img src={avatar} alt="Courtney Alexander" />
      <div>
        <strong>Courtney Alexander</strong>
        <span>Position, Company name</span>
      </div>
    </div>
  </div>
</SwiperSlide>

<SwiperSlide>
  <div className="testimonial">
    <div className="testimonial__text">
      <span className="testimonial__quote">“</span>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod,
        nunc sit amet varius dignissim, urna erat facilisis tortor, vitae
        tincidunt justo lorem sed nunc. Justo, amet lectus quam viverra mus
        lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Congue
        tortor in euismod vulputate etiam eros. Pulvinar neque pharetra arcu
        diam maecenas diam integer in. Donec at magna vitae purus efficitur
        volutpat.
      </p>
    </div>

    <div className="testimonial__author">
      <img src={avatar} alt="Dianne Russell" />
      <div>
        <strong>Dianne Russell</strong>
        <span>Marketing Director, Agency</span>
      </div>
    </div>
  </div>
</SwiperSlide>

<SwiperSlide>
  <div className="testimonial">
    <div className="testimonial__text">
      <span className="testimonial__quote">“</span>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet
        lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed
        purus facilisi. Vitae id turpis tempus ornare turpis quis non. Congue
        tortor in euismod vulputate etiam eros. Pulvinar neque pharetra arcu
        diam maecenas diam integer in. Integer non lorem vel augue posuere
        gravida. Sed at nunc nec justo tristique facilisis.
      </p>
    </div>

    <div className="testimonial__author">
      <img src={avatar} alt="Albert Flores" />
      <div>
        <strong>Albert Flores</strong>
        <span>CEO, Startup Company</span>
      </div>
    </div>
  </div>
</SwiperSlide>
      </Swiper></section>
    )
}