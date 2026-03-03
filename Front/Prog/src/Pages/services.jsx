import './services.css'
import phone from './Img/iPhone.png'
import { Link } from 'react-router-dom'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import fonb6 from './Img/pbB6.png'
import seoImg from './Img/pbB2.png'
import researchImg from './Img/pbB3.png'
import prImg from './Img/prImg.png'
import paidImg from './Img/paidImg.png'
import ca1 from './Img/ic-ca1.png'
import ca2 from './Img/ic-ca2.png'
import ca3 from './Img/ic-ca3.png'
import ca4 from './Img/ic-ca4.png'
import Swip from './slider1.jsx'
import Addddd from './FreeSeoAnalysis.jsx'
import lo1 from './Img/lo1.png'
import lo2 from './Img/lo2.png'
import lo3 from './Img/lo3.png'
import lo4 from './Img/lo4.png'
import lo5 from './Img/lo5.png'
import lo6 from './Img/lo6.png'

import pic from './Img/pic.png'
import pic2 from './Img/pic2.png'


export default function Services(){
    return(
        <>
        <section className="secServicesHero">
  <div className="servicesHeroMain">

    <div className="servicesBreadcrumbs">
    <Link to="/">  <span>Home</span></Link>
      <span>›</span>
      <span>Services</span>
    </div>

    <h1>Our services</h1>

    <p className="servicesDesc">
      We offer more than services. Our agency provides solutions to your
      top-priority concerns, involving customer targeting, email performance
      and sales growth. If there is no existing solution readily available,
      we create one, specifically to suit your business.
    </p>

    <div className="servicesHeroButtons">
      <button className="btnPrimary">Start now</button>

      <div className="servicesCall">
          <img src={phone} alt="" />
        <div>
          
          <span>Call us</span>
          <p>(405) 555-0128</p>
        </div>
      </div>
    </div>

  </div>
</section>
<section className="secSMM">
  <div className="smmMain">

    <div className="smmLeft">
      <h2>Social Media Marketing</h2>

      <p>
        Eleifend orci massa et facilisis orci feugiat ac. Congue in ut lacus,
        turpis accumsan gravida. Aliquet mattis dignissim massa sociis, a
        bibendum. Egestas lorem eros, mi cras amet, vel eget molestie. Turpis
        enim arcu, amet donec massa pellentesque nulla duis. Arcu dictum metus
        sed purus senectus faucibus eget elementum pretium.
      </p>

      <div className="smmButtons">
        <button className="smmBtnOutline">Learn more</button>
        <button className="smmBtnFill">Try SEO toolkit</button>
      </div>
    </div>

    <div className="smmRight">
      <div className="smmImage"><img src={fonb6} alt="" /></div>
    </div>

  </div>
</section>
<section className="seoSection">
      <div className="seoContainer">

        <div className="seoImage">
          <img src={seoImg} alt="SEO analytics" />
        </div>
        <div className="seoContent">
          <h2>Search Engine Optimization</h2>

          <p>
            Elementum ipsum dolor sit amet, consectetur adipiscing elit.
            Lacus sit viverra egestas nisl vitae lacus, eget pulvinar dui.
            Quis adipiscing nunc tristique viverra tincidunt nec.
          </p>

          <div className="seoButtons">
            <Link to="Search">
            <button className="seoBtnOutline">Learn more</button></Link>
            <button className="seoBtnFill">Try SEO toolkit</button>
          </div>
        </div>
      </div>
    </section>
     <section className="researchSection">
      <div className="researchContainer">

        <div className="researchLeft">
          <h2>Research Service</h2>

          <p>
            Volutpat tellus mauris sit sit. Posuere ut sit vestibulum amet
            viverra in. Est nulla lectus purus tincidunt massa tortor.
            Hendrerit vulputate elementum blandit massa vitae amet felis eget.
          </p>

          <div className="researchButtons">
            <button className="btnOutline">Learn more</button>
            <button className="btnFill">Try SEO toolkit</button>
          </div>
        </div>

        <div className="researchRight">
          <img src={researchImg} alt="Research analytics" />
        </div>

      </div>
    </section>

      <section className="contentPRSection">
      <div className="contentPRContainer">

        <div className="contentPRLeft">
          <img src={prImg} alt="Content & PR analytics" />
        </div>

        <div className="contentPRRight">
          <h2>Content & PR Service</h2>

          <p>
            Consequat pharetra elit posuere fringilla luctus sit.
            Curabitur accumsan fermentum magna amet. Sed nec amet posuere
            tellus pellentesque vitae. Pulvinar nulla sem risus diam volutpat.
            Amet, sit aliquet magna in viverra at elit nulla.
          </p>

          <div className="contentPRButtons">
            <button className="prBtn">Learn more</button>
            <button className="prBtn">Try SEO toolkit</button>
          </div>
        </div>

      </div>
    </section>

    <section className="paidTMSection">
  <div className="paidTMContainer">

    <div className="paidTMLeft">
      <h2>Paid Traffic Management</h2>

      <p>
        Tortor vitae orci hendrerit lobortis eu. Metus aliquam sem
        tellus ut fringilla purus nisl, consectetur netus. Velit ac
        feugiat mattis id ullam ultrices amet. Lacus eu neque arcu
        curabitur at sapien. Id sed aliquet id sit nibh ornare massa
        scelerisque.
      </p>

      <div className="paidTMButtons">
        <button className="paidTMBtn">Learn more</button>
        <button className="paidTMBtn">Try SEO toolkit</button>
      </div>
    </div>

    <div className="paidTMRight">
      <img src={paidImg} alt="Paid traffic analytics" />
    </div>

  </div>
</section>
<Addddd/>
  <section className="marketsSection">
      <div className="marketsContainer">
        <h2>Markets in which we operate</h2>

        <div className="marketsGrid">
          <div className="marketItem">
            <div className="marketIcon"><img src={ca1} alt="" /></div>
            <h3>E-commerce Websites</h3>
            <p>
              Aenean urna dictum adipiscing nec, cras quisque nunc.
            </p>
          </div>

          <div className="marketItem">
            <div className="marketIcon"><img src={ca2} alt="" /></div>
            <h3>Content-rich Websites</h3>
            <p>
              Culpa nostrud commodo ea consequat reprehenderit aliquip.
            </p>
          </div>

          <div className="marketItem">
            <div className="marketIcon"><img src={ca3} alt="" /></div>
            <h3>B2B / B2C Services</h3>
            <p>
              Viverra scelerisque consequat net. Adipiscing esse consequat.
            </p>
          </div>

          <div className="marketItem">
            <div className="marketIcon"><img src={ca4} alt="" /></div>
            <h3>Startup Projects</h3>
            <p>
              Aute eiusmod dolore dolore deserunt veniam ad deserunt.
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="secB9Cases">
          <div className="b9CasesMain">
             <Swip/>
           
            <div className="b9Bottom">
              <p>Explore more case studies</p>
              <button>View all case studies</button>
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

