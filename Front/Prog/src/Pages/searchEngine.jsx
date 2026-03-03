
import { Link } from 'react-router-dom'
import home from './Img/Home.png'
import pen from './Img/pencil.png'

import lo1 from './Img/lo1.png'
import lo2 from './Img/lo2.png'
import lo3 from './Img/lo3.png'
import lo4 from './Img/lo4.png'
import lo5 from './Img/lo5.png'
import lo6 from './Img/lo6.png'
import ta1 from './Img/ta1.png'
import ta2 from './Img/ta2.png'
import ta3 from './Img/ta3.png'
import ta4 from './Img/ta4.png'
import ta5 from './Img/ta5.png'
import ta6 from './Img/ta6.png'
import Sliders from './slider1.jsx'
import './SearchEn.css'
import Add2 from './add2.jsx'
import mark from './Img/Mark.png'
import fonb6 from './Img/pbB6.png'
export default function SearchEngine(){

    return(
        <>
 <section className="seoHeroCenter">
      <div className="seoHeroInner">

        <div className="seoBreadcrumbs">
          <span className="homeIcon">
          <Link to="/">  <img src={home} alt="" /></Link>
          </span>
          <span>Services</span>
          <span className="sep">›</span>
          <span className="current">Search Engine Optimization</span>
        </div>
        <h1>Search Engine Optimization</h1>

        <p className="seoSubtitle">
          Ipsum blandit etiam nunc vitae. Duis lobortis odio vel morbi dui
          pellentesque enim integer facilisi. Ultrices vitae tempor amet nec
          euismod non.
        </p>
        <div className="seoHeroForm">
          <div className="seoInput">
            <label>Your website URL</label>
            <input type="text" placeholder="http://yoursite.com" />
          </div>

          <button>Analyse your site</button>
        </div>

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
     <section className="seoAboveSection">
      <div className="seoAboveContainer">

        <div className="seoAboveImage">
          <img src={pen} alt="SEO analytics" />
        </div>

        <div className="seoAboveContent">
          <h2>
            We go above and beyond to ensure successful SEO
          </h2>

          <p>
            Lacus ac mollis vitae viverra. Tincidunt est, feugiat montes,
            viverra ullamcorper mi dui, nulla pharetra. Sapien urna nullam
            elit diam mauris orci. Volutpat quam tempus justo, aliquam.
            Tortor ultrices mattis eget orci et nisi sed augue odio.
          </p>

          <p>
            Et senectus risus, pharetra, tristique libero. Dolor risus ac
            quam dictum mattis ultrices laoreet sapien. Feugiat lacus,
            suscipit eu sociis et quis hendrerit. Cras at ac magna ultrices
            orci.
          </p>
        </div>

      </div>
    </section>
<section className="seoInclude">
      <div className="seoIncludeWrap">
        <h2>SEO services include</h2>

        <div className="seoIncludeGrid">
          <div className="seoIncludeItem">
            <img src={ta2} alt="" />
            <h3>SEO Strategy</h3>
            <p>
              Culpa nostrud commodo ea consequat aliquip reprehenderit. Veniam
              velit nostrud aliquip sunt.
            </p>
          </div>

          <div className="seoIncludeItem">
            <img src={ta2} alt="" />
            <h3>Competitor Analysis</h3>
            <p>
              Nulla id egestas accumsan consequat tincidunt. Urna nisi, nec sed
              massa pharetra duis ut porttitor.
            </p>
          </div>

          <div className="seoIncludeItem">
            <img src={ta3} alt="" />
            <h3>Technical Audit</h3>
            <p>
              Congue viverra in quis urna lectus proin massa. Aliquam, justo nisl
              sed diam nibh vehicula.
            </p>
          </div>

          <div className="seoIncludeItem">
            <img src={ta4} alt="" />
            <h3>Content Strategy</h3>
            <p>
              Posuere sed quam etiam semper id id euismod. Feugiat cras donec
              elementum interdum in.
            </p>
          </div>

          <div className="seoIncludeItem">
            <img src={ta5} alt="" />
            <h3>Media Promotion</h3>
            <p>
              Aliquam turpis viverra quam sit interdum blandit posuere
              pellentesque. Nisl, imperdiet gravida massa neque.
            </p>
          </div>

          <div className="seoIncludeItem">
            <img src={ta6} alt="" />
            <h3>SEO Reports</h3>
            <p>
              Congue phasellus est, amet sem bibendum sollicitudin arcu
              scelerisque senectus.
            </p>
          </div>
        </div>
      </div>
    </section>
    <Add2/>
    <section className="how">
  <div className="how__container">
    <h2 className="how__title">That’s how it works</h2>

    <div className="how__timeline">
      <span className="how__line" />

      <div className="how__item how__item--right">
        <span className="how__step">STEP 1</span>
        <h3>Off-Site SEO Analysis</h3>
        <p>
          Aliquam turpis viverra quam sit interdum blandit posuere pellentesque.
          Nisl, imperdiet gravida massa neque.
        </p>
      </div>

      <div className="how__item how__item--left">
        <span className="how__step">STEP 2</span>
        <h3>Technical SEO Optimizations</h3>
        <p>
          Facilisis pellentesque quis accumsan ultricies. Eu egestas eget feugiat
          lacus, amet, sollicitudin egestas lorem etiam.
        </p>
      </div>

      <div className="how__item how__item--right">
        <span className="how__step">STEP 3</span>
        <h3>Usability Check</h3>
        <p>
          Eget amet, enim pharetra leo egestas nisi, odio imperdiet facilisis.
          Aliquet orci varius volutpat egestas facilisis.
        </p>
      </div>

      <div className="how__item how__item--left">
        <span className="how__step">STEP 4</span>
        <h3>Content Marketing</h3>
        <p>
          Non tempor pulvinar tincidunt aliquam. Placerat ultrices malesuada dui
          auctor. Faucibus in leo, nulla odio.
        </p>
      </div>
    </div>
  </div>
</section>
  <section className="secB11Pricing">
  <div className="b11PricingMain">

    <h2>Flexible pricing plans</h2>

    <div className="b11Toggle">
      <button >Monthly</button>
      <button>Yearly <span>-12% Off</span></button>
    </div>

    <div className="b11PricingCards">

     
      <div className="b11Card">
        <h3>Basic</h3>
        <div className="b11Price">
          <span>$24</span>
          <p>/mon</p>
        </div>

        <ul>
          <li>Advanced Analytics</li>
          <li>Change Management</li>
          <li>Corporate Finance</li>
          <li>One Way Link Building</li>
          <li>Social Media Marketing</li>
          <li className="disabled">Strategy & Marketing</li>
          <li className="disabled">Information Technology</li>
        </ul>

        <button className="b11Btn">Choose plan</button>
      </div>

      <div className="b11Card">
        <h3>Optimal</h3>
        <div className="b11Price">
          <span>$64</span>
          <p>/mon</p>
        </div>

        <ul>
          <li>Advanced Analytics</li>
          <li>Change Management</li>
          <li>Corporate Finance</li>
          <li>One Way Link Building</li>
          <li>Social Media Marketing</li>
          <li>Strategy & Marketing</li>
          <li className="disabled">Information Technology</li>
        </ul>

        <button className="b11Btn">Choose plan</button>
      </div>

      <div className="b11Card">
        <h3>Premium</h3>
        <div className="b11Price">
          <span>$98</span>
          <p>/mon</p>
        </div>

        <ul>
          <li>Advanced Analytics</li>
          <li>Change Management</li>
          <li>Corporate Finance</li>
          <li>One Way Link Building</li>
          <li>Social Media Marketing</li>
          <li>Strategy & Marketing</li>
          <li>Information Technology</li>
        </ul>

        <button className="b11Btn">Choose plan</button>
      </div>

    </div>
  </div>
</section> 
<section className="secB9Cases">
      <div className="b9CasesMain">
         <Sliders/>
       
        <div className="b9Bottom">
          <p>Explore more case studies</p>
          <button>View all case studies</button>
        </div>

      </div>
    </section>
     <section className='b6s1'>
        <div className="b6s1Main">
          <h2>Our services</h2>
          <div className="butsb6">
            <div><p>Social Media</p></div>
            <div><p>SEO</p></div>
            <div><p>Research</p></div>
            <div><p>Content & PR</p></div>
            <div><p>Payed Traffic</p></div>
          </div>
          <div className="s1b6img">
          <div className="b6left">
            <h3>Complete Worflow For Any SEO Professional</h3>
            <div className="ptickab6">
              <div><img src={mark} alt="" /><p>Aenean enim tellus morbi nisl vulputate dictumst.</p></div>
              <div><img src={mark} alt="" /><p>Nibh sapien volutpat lacus augue.</p></div>
              <div><img src={mark} alt="" /><p>Vel in amet, placerat adipiscing est pharetra.</p></div>
              <div><img src={mark} alt="" /><p>Gravida ornare sit in et ut sit sem id.</p></div>
              <div><img src={mark} alt="" /><p>Ultrices pellentesque dictum enim egestas ac diam.</p></div>
              <div><img src={mark} alt="" /><p>Sit semper enim senectus integer ut turpis et.</p></div>
            </div>
            <div className="butsb6s1">
              <button className='but1s1b6'>Learn more</button>
              <button className=' but2s1b6'>Try SEO toolkit</button>
            </div>
          </div>
          <img src={fonb6}className="b6right" alt="" />

          </div>
        </div>
       </section>
        </>
    )
}