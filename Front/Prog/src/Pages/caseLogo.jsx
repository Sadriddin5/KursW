
import hom from './Img/Home.png'
import Lgo from './Img/Client-logo.png'
import fb from './Img/FaceBook.png'
import tw from './Img/Twitter.png'
import ln from './Img/Linked-in.png'
import diag from './Img/diagram.png'
import diag2 from './Img/diag.png'
import mark from './Img/Mark.png'
import './LogoCase.css'
import Add1 from './FreeSeoAnalysis.jsx'
import Slid1 from './slider1.jsx'
import Slid2 from './slider2.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Link } from 'react-router-dom'
export default function CaseLogo(){
    return(
        <>
<section className="caseHeader">
  <div className="caseHeader__dark"></div>

  <div className="caseHeader__inner">
    <div className="caseHeader__breadcrumbs">
      <Link to="/"><img src={hom} alt="Home" /></Link>
      <Link to="/Case"><span>Case Studies</span></Link>
      <span>/</span>
      <span>200% increase in conversion rate for Lovato Company</span>
    </div>

    <img src={Lgo} alt="TorSale" className="caseHeader__brand" />

    <h1 className="caseHeader__title">
      200% increase in conversion rate for <br />
      Lovato Company
    </h1>
  </div>
</section>
<section className="caseStats">
  <div className="caseStats__grid">
    
    {/* LEFT */}
    <div className="caseStats__main">
      
      {/* top metrics */}
      <div className="caseStats__metrics">
        <div className="metricCard">
          <div className="metricCard__circle"></div>
          <div>
            
            <h1>70%</h1>
            
            <p>Open Rate</p>
          </div>
        </div>

        <div className="metricCard">
          <div className="metricCard__circle metricCard__circle--orange"></div>
          <div>
            <h1>200%</h1>
            
            <p>Growth in sales</p>
          </div>
        </div>

        <div className="metricCard">
          <div>
         
             
            <h1>8,000</h1>
            
            <p>DAU</p>
          </div>
        </div>
      </div>

      {/* description */}
      <div className="caseStats__text">
        <p>
         <b>The Company has been with us for 3 months. They are in our optimal package for SEO & our premium package for SEM plus Ad spend ($1,000). The client’s goal was to get growth in sales. We helped exceeding the client’s goals in generating new clients.</b>
        </p>

        <p>
        At facilisi sapien posuere eget nunc senectus proin nullam. Tortor senectus in et sagittis, vitae diam cras dignissim. Varius adipiscing eget diam nisi. Orci, consectetur vulputate metus ornare pharetra, neque, fermentum. Vel nec rhoncus, non nunc, neque in massa. Feugiat leo nam nisl lacinia amet, odio. Mi varius viverra risus vel.
        </p>
      </div>

      {/* chart */}
      <div className="caseStats__chart">
        <img src={diag} alt="" />
      </div>

    </div>

    {/* RIGHT */}
    <aside className="caseStats__aside">

      <div className="clientCard">
        <h3>About the client</h3>
        <p>
          At facilisi sapien posuere eget nunc senectus proin nullam.
          Tortor senectus in sagittis, vitae diam cras dignissim.
        </p>

        <div className="clientCard__info">
          <strong>Industry</strong>
          <span>Electric company - B2B</span>
        </div>

        <div className="clientCard__services">
          <strong>Services rendered</strong>
          <ul>
            <li>Marketing</li>
            <li>Conversion Rate Optimization</li>
            <li>User Testing</li>
            <li>PPC Management</li>
            <li>Usability Testing</li>
          </ul>
        </div>
      </div>

      <div className="caseStats__tags">
 <button className="tag-btn">#SEO</button>
  <button className="tag-btn">#research</button>
  <button className="tag-btn">#paid_traffic</button>
      </div>

      <div className="caseStats__share">
        <span>Share:</span>
        <img src={fb} alt="" />
        <img src={tw} alt="" />
        <img src={ln} alt="" />

      </div>

    </aside>
  </div>
</section>
<section className="strategies">
  <div className="strategies__content">
    <h2>Strategies</h2>
    <ul className="strategies__list">
      <li> <img src={mark} alt="" />Gravida elit sit libero, varius congue risus quisque enim.</li>
      <li> <img src={mark} alt="" />Sit quis vitae, gravida aliquam condimentum.</li>
      <li> <img src={mark} alt="" />Praesent et facilisis nam mus senectus massa dignissim.</li>
      <li> <img src={mark} alt="" />Fermentum diam elementum viverra proin.</li>
    </ul>

    <p className="strategies__text">
      Enim, vel massa odio diam. Blandit massa gravida feugiat elementum id nec sed leo. Nisi in ornare lectus est. Urna, risus, consectetur volutpat lorem purus. Vellit aliquet nibh vitae maecenas. Consectetur neque et aliquam eros, purus enim dignissim aenean vitae. Ullamcorper tristique tortor est justo, pharetra in euismod vulputate etiam eros. Facilisis at porttitor volutpat natoque prim amet, nulla. Vivamus ut lobortis sagittis curabitur tellus convallis eget netus vitae.
    </p>
  </div>

  <div className="strategies__diagram">
    <img
      src={diag2} 
      alt="Graphical Data"
    />
  </div>

  <div className="strategies__goals">
    <h2>Reviewed Goals</h2>
    <ul className="strategies__list">
      <li> <img src={mark} alt="" />Bibendum malesuada mauris, id nisl enim diam.</li>
      <li> <img src={mark} alt="" />Nam id in non sed cras purus nunc et.</li>
      <li> <img src={mark} alt="" />Neque tortor, pellentesque amet est eu, accumsan condimentum nulla.</li>
      <li> <img src={mark} alt="" />Mauris orci, cursus nisi odio est adipiscing gravida magna eget.</li>
      <li> <img src={mark} alt="" />Sit turpis sit ultrices viverra adipiscing malesuada.</li>
    </ul>
  </div>

  <div className="strategies__results">
    <h2>Results</h2>
    <ul>
        <li> <img src={mark} alt="" />Mauris dignissim blandit cursus imperdiet accumsan lorem vel, tortor.</li>
        <li> <img src={mark} alt="" />Quis mauris vel felis convallis nulla dignissim.</li>
        <li> <img src={mark} alt="" />Cursus sit platea ac posuere non interdum in.</li>
        <li> <img src={mark} alt="" />Mattis pellentesque vel, venenatis, urna, quis ut.</li>
    </ul>
  </div>
</section>
<Add1/>
<section className='swipe2 slid2sec'>
    <h2>What our clients say</h2>
<Slid2/>
</section>
 <section className="secB9Cases swiperSlide1">
      <div className="b9CasesMain">
         <Slid1/>
       
        <div className="b9Bottom">
          <p>Explore more case studies</p>
          <button>View all case studies</button>
        </div>

      </div>
    </section>

        </>
    )
}