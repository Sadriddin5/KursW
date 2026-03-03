


import hom from './Img/Home.png'
import ta1 from './Img/ta4.png'
import ta2 from './Img/ta6.png'
import ta3 from './Img/ic-computer.png'
import pr1 from './Img/pr1.png'
import pr2 from './Img/pr2.png'
import pr3 from './Img/pr3.png'
import pr4 from './Img/pr4.png'
import video from './Img/Video.png'
import icA from './Img/ic-like.png'
import icA2 from './Img/ic-view.png'
import icA3 from './Img/ic-checklist.png'
import icA4 from './Img/ic-management.png'
import gal from './Img/Gallery.png'
import im1 from './Img/im1.png'
import im2 from './Img/im2.png'
import im3 from './Img/im3.png'
import im4 from './Img/im4.png'
import ilya6 from './Img/ilya6.png'
import Add2  from './add2.jsx'
import { Link } from 'react-router-dom'
import pic from './Img/pic.png'
import pic2 from './Img/pic2.png'
import plus from './Img/plus.png'
import minus from './Img/minus.png'
import ilya3 from './Img/ilya3.png'
import ilya7 from './Img/ilya7.png'
import lo1 from './Img/lo1.png'
import lo2 from './Img/lo2.png'
import lo3 from './Img/lo3.png'
import lo4 from './Img/lo4.png'
import lo5 from './Img/lo5.png'
import lo6 from './Img/lo6.png'
import lo7 from './Img/lo7.png'
import lo8 from './Img/lo8.png'
import lo9 from './Img/lo9.png'
import lo10 from './Img/lo10.png'
import lo11 from './Img/lo11.png'
import lo12 from './Img/lo12.png'
import ro1 from './Img/ro1.png'
import ro2 from './Img/ro2.png'
import ro3 from './Img/ro3.png'
import ro4 from './Img/ro4.png'
import ro5 from './Img/ro5.png'
import ro6 from './Img/ro6.png'
import ro7 from './Img/ro7.png'
import ro8 from './Img/ro8.png'

import './About.css'
export default function About(){
    return(
        <>
        <section className="about-hero">
  <div className="about-hero__container">
    <div className="about-hero__breadcrumbs">
      <span><img src={hom} alt="" /></span>
      <span>></span>
      <span>About Us</span>
    </div>

    <h1 className="about-hero__title">About Us</h1>

    <p className="about-hero__text">
      Our agency has been successfully operating in digital marketing since 2012.
      We are proud to offer you quality and exemplary service. We help our clients
      get better results with our creative and data-driven approach to online advertising.
    </p>

    <div className="about-hero__features">
      <div className="about-hero__feature">
      
        <img src={ta1} alt="" />
        <p>SEO Content Strategy</p>
      </div>

      <div className="about-hero__divider" />

      <div className="about-hero__feature">
        <img src={ta2} alt="" />
        <p>Content Marketing</p>
      </div>

      <div className="about-hero__divider" />

      <div className="about-hero__feature">
        <img src={ta3} alt="" />
        <p>Website & Social Media Marketing</p>
      </div>
    </div>
  </div>
</section>
 <section className='b5s1'>
        <div className="b5s1Main">
          <div className="item1b5"> <img src={pr1} alt="" /> <p>Years of experience</p></div>
          <div className="item1b5"> <img src={pr2} alt="" /> <p>Awards</p></div>
          <div className="item1b5"> <img src={pr3} alt="" /> <p>Projects</p></div>
          <div className="item1b5"> <img src={pr4} alt="" /> <p>Happy clients</p></div>
        </div>
       </section>
       <section className='vido'><img src={video} alt="" /></section>
       <section className="values">
  <div className="values__container">
    <h2 className="values__title">
      The core values<br />we stand for
    </h2>

    <div className="values__grid">
      <div className="values__item">
        <img src={icA} alt="" />
        <h3>Respect</h3>
        <p>
          Odio posuere netus quisque faucibus lectus arcu donec. 
          Eget dictum eu viverra faucibus. Viverra scelerisque consequat.
        </p>
      </div>

      <div className="values__item">
        <img src={icA2} alt="" />
        <h3>Transparency</h3>
        <p>
          Adipiscing nunc arcu enim elit mattis eu placerat proin.
          Imperdiet elementum faucibus dignissim purus.
        </p>
      </div>

      <div className="values__item">
        <img src={icA3} alt="" />
        <h3>Commitment</h3>
        <p>
          Fusce parturient diam magna ullamcorper morbi semper massa
          ac facilisis. Viverra scelerisque consequat.
        </p>
      </div>

      <div className="values__item">
        <img src={icA4} alt="" />
        <h3>Cooperation</h3>
        <p>
          Porttitor diam consectetur aliquam vitae urna, pharetra,
          at ipsum. Pretium placerat turpis sed viverra consequat.
        </p>
      </div>
    </div>
  </div>
</section>
<section className='galer'><img src={gal} alt="" /></section>
<section className="awards">
  <div className="awards__container">
    <div className="awards__image">
      <img src={ilya6} alt="" />
    </div>

    <div className="awards__content">
      <h2>We are proud of our awards</h2>

      <div className="awards__list">
        <div className="award-item">
          <img src={im1} alt="" />
          <p>Top SEO Companies 2020 by Clutch</p>
        </div>

        <div className="award-item">
          <img src={im2} alt="" />
          <p>Top Digital Marketing Agency 2019 by UpCity</p>
        </div>

        <div className="award-item">
          <img src={im3} alt="" />
          <p>Official Member 2020 by Forbes Agency Council</p>
        </div>

        <div className="award-item">
          <img src={im4} alt="" />
          <p>Top SEO Companies 2020 by Top Developers</p>
        </div>
      </div>
    </div>
  </div>
</section>
<Add2/>
<section className="clients">
  <div className="clients__container">
    <h2>240+ satisfied clients</h2>

    <div className="clients__logos">
      <img src={lo1} alt="" />
      <img src={lo2} alt="" />
      <img src={lo3} alt="" />
      <img src={lo4} alt="" />
      <img src={lo5} alt="" />
      <img src={lo6} alt="" />
      <img src={lo7} alt="" />
      <img src={lo8} alt="" />
      <img src={lo9} alt="" />
      <img src={lo10} alt="" />
      <img src={lo11} alt="" />
      <img src={lo12} alt="" />
    </div>
  </div>
</section>
<section className="team">
  <div className="team__container">
    <h2 className="team__title">Meet our team</h2>

    <div className="team__grid">
      <div className="team-card">
        <img src={ro1} alt="Courtney Alexander" />
        <p className="team-card__name">Courtney Alexander</p>
        <p className="team-card__role">Founder and CEO</p>
      </div>

      <div className="team-card">
        <img src={ro2} alt="Johnny Lane" />
        <p className="team-card__name">Johnny Lane</p>
        <p className="team-card__role">Director of Client Services</p>
      </div>

      <div className="team-card ">
        <img src={ro3} alt="Diane Mccoy" />
        <p className="team-card__name">Diane Mccoy</p>
        <p className="team-card__role">Lead Digital PR Strategist</p>
      </div>

      <div className="team-card">
        <img src={ro4} alt="Judith Warren" />
        <p className="team-card__name">Judith Warren</p>
        <p className="team-card__role">Chief Marketing Officer</p>
      </div>

      <div className="team-card">
        <img src={ro5} alt="Floyd Simmons" />
        <p className="team-card__name">Floyd Simmons</p>
        <p className="team-card__role">Account Director</p>
      </div>

      <div className="team-card">
        <img src={ro6} alt="Shawn Edwards" />
        <p className="team-card__name">Shawn Edwards</p>
        <p className="team-card__role">Director of PPC</p>
      </div>

      <div className="team-card">
        <img src={ro7} alt="Jane Cooper" />
        <p className="team-card__name">Jane Cooper</p>
        <p className="team-card__role">Digital Marketing Manager</p>
      </div>

      <div className="team-card">
        <img src={ro8} alt="Soham Alexander" />
        <p className="team-card__name">Soham Alexander</p>
        <p className="team-card__role">Director of SEO</p>
      </div>
    </div>
  </div>
</section>
<section className='s1b8'>
        <div className="s1b8Main">
          <div className="b8left">
            <h2>Freequently Ask Questions</h2>
            <div className="queb8">
              <div className="minus"><img src={minus} alt="" /> <div><h3>Aliquet lectus urna viverra in odio?</h3><p>Adipiscing nunc arcu enim elit mattis eu placerat proin. Imperdiet elementum faucibus dignissim purus. Fusce parturient diam magna ullamcorper morbi semper massa ac facilisis.</p></div> </div>
              <div className="plus"> <img src={plus} alt="" /> <h3>Orci commodo, viverra orci mollis ut euismod?</h3></div>
              <div className="plus"> <img src={plus} alt="" /> <h3>Sagittis vitae facilisi rutrum amet mauris quisque vel convallis?</h3></div>
              <div className="plus"> <img src={plus} alt="" /> <h3>In id dolor quis nunc, urna hendrerit pharetra?</h3></div>
            </div>
            <button>Discover more-> </button>
          </div>
          <img src={ilya3} alt="" />
        </div>
       </section>
       <section className="careers">
  <div className="careers__container">
    <div className="careers__image">
      <img src={ilya7} alt="Careers illustration" />
    </div>

    <div className="careers__content">
      <h2 className="careers__title">Careers at Createx Agency</h2>
      <p className="careers__text">
        Ready to join us on our mission to deliver the best sales development
        services to businesses around the globe? We're hiring!
      </p>
      
        <Link className="careers__btn" to="/About/HeroCase"> See careers →</Link>
     
    </div>
  </div>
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