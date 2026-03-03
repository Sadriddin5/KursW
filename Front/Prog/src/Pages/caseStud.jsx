

import { Link } from 'react-router-dom'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import hom from './Img/Home.png'
import ca2 from './Img/ca2.png'
import ca1 from './Img/ca1.png'
import ca3 from './Img/ca2.png'
import ca4 from './Img/ca1.png'
import ca5 from './Img/ca2.png'
import ca6 from './Img/ca1.png'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Swip2 from './slider2.jsx'
import avatar from "./Img/avatar1.png";
import avatar2 from "./Img/avatar1.png";
import "swiper/css";
import "swiper/css/navigation";

import pic from './Img/pic.png'
import pic2 from './Img/pic2.png'
import lo1 from './Img/lo1.png'
import lo2 from './Img/lo2.png'
import lo3 from './Img/lo3.png'
import lo4 from './Img/lo4.png'
import lo5 from './Img/lo5.png'
import lo6 from './Img/lo6.png'

import './Case.css'
export default function CaseStud(){
    return(
        <>
<section className="case-hero">
  <div className="case-hero__container">
    <nav className="case-hero__breadcrumbs">
        <Link to="/"><img src={hom} alt="" /></Link>
      <span>></span>
      <span>Case Studies</span>
    </nav>

    <h1 className="case-hero__title">Case Studies</h1>

    <p className="case-hero__text">
      We help our clients get better results with our creative and data-driven
      approach to online advertising. View our case study portfolio and learn
      more about the process that sets us apart.
    </p>

    <form className="case-hero__form">
      <label className="case-hero__label">
        Email
        <input
          type="email"
          placeholder="Your working email"
          className="case-hero__input"
        />
      </label>
      <button type="submit" className="case-hero__btn">
        Subscribe
      </button>
    </form>
  </div>
</section>
<section className="cases">
  {/* TABS */}
  <div className="cases__tabs">
    <button className="cases__tab">All case studies</button>
    <button className="cases__tab">Social Media</button>
    <button className="cases__tab">SEO</button>
    <button className="cases__tab">Research</button>
    <button className="cases__tab">Content & PR</button>
    <button className="cases__tab">Paid Traffic</button>
  </div>

  {/* GRID */}
  <div className="cases__grid">
    {/* CARD 1 */}
    <article className="case-card">
      <div className="case-card__img" style={{ backgroundImage: `url(${ca1})` }} />
      <div className="case-card__body">
        <div className="case-card__stats">
          <div className="stat">
            <span className="stat__circle orange" />
            <div>
              <b>90%</b>
              <small>Engagement</small>
            </div>
          </div>
          <div className="stat">
            <span className="stat__circle green" />
            <div>
              <b>100%</b>
              <small>Deliverability</small>
            </div>
          </div>
        </div>
        <p>Createx SEO Agency helped National Inc. increase their MQL to SQL conversion rate by 300%.</p>
        <a href="#">View case →</a>
      </div>
    </article>

    {/* CARD 2 */}
    <article className="case-card">
      <div className="case-card__img" style={{ backgroundImage: `url(${ca2})` }} />
      <div className="case-card__body">
        <div className="case-card__stats">
          <div className="stat">
            <span className="stat__circle blue" />
            <div>
              <b>200%</b>
              <small>Growth in sales</small>
            </div>
          </div>
          <div className="stat">
            <div>
              <b>1,400</b>
              <small>Target investors</small>
            </div>
          </div>
        </div>
        <p>With advanced A/B testing and usability analysis, Createx SEO Agency helped Del Mar see a 400% increase in conversion rate.</p>
        <a href="#">View case →</a>
      </div>
    </article>

    {/* CARD 3 */}
    <article className="case-card">
      <div className="case-card__img" style={{ backgroundImage: `url(${ca3})` }} />
      <div className="case-card__body">
        <div className="case-card__stats">
          <div className="stat">
            <span className="stat__circle orange" />
            <div>
              <b>80%</b>
              <small>Open Rate</small>
            </div>
          </div>
          <div className="stat">
            <div>
              <b>1,840</b>
              <small>Target investors</small>
            </div>
          </div>
        </div>
        <p>With an advanced A/B testing and usability analysis, Createx SEO Agency helps Lovato see a 200% increase in conversion rate.</p>
        <a href="#">View case →</a>
      </div>
    </article>

    {/* CARD 4 */}
    <article className="case-card">
      <div className="case-card__img" style={{ backgroundImage: `url(${ca4})` }} />
      <div className="case-card__body">
        <div className="case-card__stats">
          <div className="stat">
            <span className="stat__circle red" />
            <div>
              <b>70%</b>
              <small>Open Rate</small>
            </div>
          </div>
          <div className="stat">
            <span className="stat__circle orange" />
            <div>
              <b>200%</b>
              <small>Growth in sales</small>
            </div>
          </div>
        </div>
        <p>We helped Sunset company break through a noisy industry and better understand their buyer’s journey.</p>
        <Link to="LogoCase">View case →</Link>
      </div>
    </article>

    {/* CARD 5 */}
    <article className="case-card">
      <div className="case-card__img" style={{ backgroundImage: `url(${ca5})` }} />
      <div className="case-card__body">
        <div className="case-card__stats">
          <div className="stat">
            <span className="stat__circle blue" />
            <div>
              <b>70%</b>
              <small>Increase in leads</small>
            </div>
          </div>
          <div className="stat">
            <div>
              <b>190+</b>
              <small>Projects</small>
            </div>
          </div>
        </div>
        <p>We helped Dove company break through a noisy industry and better understand their buyer’s journey.</p>
        <a href="#">View case →</a>
      </div>
    </article>

    {/* CARD 6 */}
    <article className="case-card">
      <div className="case-card__img" style={{ backgroundImage: `url(${ca6})` }} />
      <div className="case-card__body">
        <div className="case-card__stats">
          <div className="stat">
            <span className="stat__circle green" />
            <div>
              <b>200%</b>
              <small>ROI</small>
            </div>
          </div>
          <div className="stat">
            <div>
              <b>$12,000</b>
              <small>Increase per month</small>
            </div>
          </div>
        </div>
        <p>We helped Dove company break through a noisy industry and better understand their buyer’s journey.</p>
        <a href="#">View case →</a>
      </div>
    </article>
  </div>

  {/* LOAD MORE */}
  <div className="cases__load">
    <span>Load more</span>
    <svg width="16" height="16">
      <circle cx="8" cy="8" r="7" stroke="#7772f1" fill="none" />
    </svg>
  </div>
</section>
  <section className='b3S1'>
        <div className="b3Main">
        <img src={lo1} alt="" />
        <img src={lo2} alt="" />
        <img src={lo3} alt="" />
        <img src={lo4} alt="" />
        <img src={lo5} alt="" />
        <img src={lo6} alt="" />
        </div>
      </section>
<section className='swipe2'>
    <h2>What our clients say</h2>
<Swip2/>
</section>
<section className="secB12News">
  <div className="b12NewsMain">

    <div className="b12NewsLeft">
      <h2>Latest news</h2>
      <p>
        Check more posts in our blog for
        featured news and advertising insights
      </p>
      <button>Go to blog</button>
    </div>

    <div className="b12NewsRight">

      
      <div className="b12Card">
        <div className="b12Img">
          <img src={pic2} alt="" />
        </div>

        <div className="b12Meta">
          <span>SEO</span>
          <span>•</span>
          <span>July 5, 2020</span>
          <span>•</span>
          <span>By Diane McCoy</span>
        </div>

        <h3>The Basics of Blogging Search Engine Optimization.</h3>

        <p className="b12Desc">
          Mauris tincidunt sollicitudin tristique odio eget
          volutpat. Fringilla viverra amet, mi interdum blandit...
        </p>

        <a href="#">Read more →</a>
      </div>

      <div className="b12Card">
        <div className="b12Img">
         <img src={pic} alt="" />
        </div>

        <div className="b12Meta">
          <span>Marketing</span>
          <span>•</span>
          <span>July 2, 2020</span>
          <span>•</span>
          <span>By Diane McCoy</span>
        </div>

        <h3>The Basics of Blogging Search Engine Optimization.</h3>

        <p className="b12Desc">
          Mauris tincidunt sollicitudin tristique odio eget
          volutpat. Fringilla viverra amet, mi interdum blandit...
        </p>

        <a href="#">Read more →</a>
      </div>

    </div>
  </div>
</section>

        </>
    )
}