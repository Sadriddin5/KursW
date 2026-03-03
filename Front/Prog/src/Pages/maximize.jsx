

import hom from './Img/Home.png'
import bg from './Img/team/bg.png'
import cal from './Img/team/Calendar.png'
import Clock from './Img/team/Clock.png'
import ocki from './Img/team/ocki.png'
import nout from './Img/team/nout.png'
import im1 from './Img/team/Image1.png'
import im2 from './Img/team/Image2.png'
import im3 from './Img/team/Image3.png'
import fc from './Img/Facebook.png'
import tw from './Img/Twitter.png'
import ln from './Img/link.png'
import ilya9 from  './Img/team/ilya9.png'
import pic1 from  './Img/team/pic.png'
import pic2 from  './Img/team/pic2.png'
import pic3 from  './Img/team/pic3.png'



import { Link } from 'react-router-dom'
import './Maxim.css'
export default function Maximize(){
    return(
        <>
        <section className="article-hero">
  <div className="article-hero__image">
    <div className="overlay"></div>
  </div>

  <div className="article-hero__content">
    <div className="breadcrumbs">
      <Link to="/"><img src={hom} alt="" /></Link>
       <p className="sep">></p>
      <p>Blog</p>
      
      <p className="sep">></p>
     <p>How to Increase Your ROI Through Scientific SEM?</p>
    </div>

    <h1>
      How to Maximize Your ROI Through
      <br />
      Scientific SEM?
    </h1>
  </div>
</section>
<section className="article-page">
  <div className="article-container">

    {/* LEFT CONTENT */}
    <div className="article-content">

      <div className="meta-info">

    <div className="meta-item">
      <p className="meta-label">Published</p>
      <div className="meta-value">
        <img src={cal} alt="" />
        <b>July 5, 2020</b>
      </div>
    </div>

    <div className="meta-item">
      <p className="meta-label">Reading time</p>
      <div className="meta-value">
        <img src={Clock} alt="" />
        <b>4 min</b>
      </div>
    </div>
    <div className="meta-share">
    <p>Share:</p>
    <a href="#"><img src={fc} alt="" /></a>
    <a href="#"><img src={tw} alt="" /></a>
    <a href="#"><img src={ln} alt="" /></a>
  </div>
    </div>

      <hr />

      <p className="lead">
        Vulputate vitae pellentesque scelerisque luctus consequat mattis pellentesque dui odio.
        Interdum aenean sit malesuada ornare sed gravida rhoncus, congue.
      </p>

      <p>
        At facilisi sapien posuere eget nunc senectus proin nullam.
        Tortor senectus in et sagittis, vitae diam cras dignissim.
        Varius adipiscing eget diam nisl.
      </p>

      <p>
        Amet, morbi sed pharetra, elit eget mi potenti.
        Condimentum orci interdum feugiat lectus libero duis.
      </p>

      <h2>Why SEM Without CRO Is Impossible?</h2>

      <p>
        Enim, vel massa odio diam. Blandit massa gravida feugiat elementum
        id nec sed leo. Nisi in ornare lectus eget.
      </p>

      <img src={nout} alt="" className="article-image" />

      <blockquote>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus  facilisi. Vitae id turpis tempus ornare turpis quis non. Congue tortor in tot euismod vulputate etiam eros. Vel accumsan at elit neque, ipsum.
      </blockquote>

    </div>

    {/* SIDEBAR */}
    <aside className="article-sidebar">

      <div className="sidebar-search">
        <input type="text" placeholder="Search the blog" />
      </div>

      <div className="sidebar-author">
        <h4>Author</h4>
        <div className="author-box">
          <img src={ocki} alt="" />
          <div>
            <b>Diane Mccoy</b>
            <p>Lead Digital PR Strategist</p>
          </div>
        </div>
      </div>

      <div className="sidebar-trending">
        <h4>Now Trending</h4>

        <div className="trend-item">
          <img src={im1} alt="" />
          <p>5 Surprising Ways to Combine Content Marketing with PPC</p>
        </div>

        <div className="trend-item">
          <img src={im2} alt="" />
          <p>Why SEO Is All About Content Marketing?</p>
        </div>

        <div className="trend-item">
          <img src={im3} alt="" />
          <p>10 Tips For a Small Business Digital Marketing Strategy</p>
        </div>
      </div>

      <div className="sidebar-tags">
        <h4>Tags</h4>
        <div className="tags">
          <span>#tips&tricks</span>
          <span>#strategy</span>
          <span className="active">#SMM</span>
          <span>#business</span>
          <span>#PPC</span>
          <span>#targeting</span>
        </div>
      </div>

    </aside>

  </div>
</section>
<section className="article-bottom">

  <div className="bottom-container">

    <h2>Check your conversion tracking</h2>

    <p className="bottom-lead">
      Mauris amet arcu nisl vel dictum tellus. Sed rhoncus,
      ut sed id ut erat mattis.
    </p>

    <ul className="bottom-list">
      <li>Dui, lectus at dui magna vitae vitae egestas sed.</li>
      <li>Vulputate placerat amet pulvinar lorem nisl.</li>
      <li>Consequat feugiat habitant gravida quisque elit bibendum.</li>
      <li>Etiam duis lobortis in fames ultrices commodo nibh.</li>
    </ul>

    <p>
      Enim, vel massa odio diam. Blandit massa gravida feugiat
      elementum id nec sed leo. Nisi in ornare lectus eget.
    </p>

    {/* TAGS + SHARE */}
    <div className="bottom-meta">

      <div className="bottom-tags">
        <p>Tags:</p>
        <a>#business</a>
        <a>#PPC</a>
        <a>#targeting</a>
      </div>

      <div className="bottom-share">
        <p>Share:</p>
        <img src={tw} alt="" />
        <img src={fc} alt="" />
        <img src={ln} alt="" />
      </div>

    </div>

    <hr />

    {/* PREV / NEXT */}
    <div className="bottom-nav">

      <div className="prev-post">
        <p className="nav-label">← Prev Post</p>

        <div className="nav-card">
          <img src={im3} alt="" />
          <div>
            <p className="nav-date">March 12, 2020</p>
            <b>10 Tips For a Small Business Digital Marketing Strategy</b>
          </div>
        </div>
      </div>

      <div className="next-post">
        <p className="nav-label">Next Post →</p>

        <div className="nav-card">
          <div>
            <p className="nav-date"> April 9, 2020</p>
            <b>Why SEO Is All About Content Marketing?</b>
          </div>
          <img src={im2} alt="" />
        </div>
      </div>

    </div>

  </div>

</section>
<section className="subscribe-dark">

  <div className="subscribe-container">

    {/* LEFT */}
    <div className="subscribe-content">
      <h2>Subscribe to our blog</h2>

      <p className="subscribe-text">
        And receive latest trends in search, marketing,
        digital and news.
      </p>

      <div className="subscribe-form">
        <label>Email</label>

        <div className="input-group">
          <input type="email" placeholder="Your working email" />
          <button>Subscribe</button>
        </div>

        <div className="checkbox">
          <input type="checkbox" id="agree" />
          <label htmlFor="agree">
            I agree to receive communications from Createx SEO Agency
          </label>
        </div>
      </div>
    </div>

    {/* RIGHT IMAGE */}
    <div className="subscribe-image">
      <img src={ilya9} alt="" />
    </div>

  </div>

</section>
<section className="also-like">

  <div className="also-container">

    <div className="also-header">
      <h2>You may also like</h2>

      <div className="also-arrows">
        <button className="arrow-left">←</button>
        <button className="arrow-right">→</button>
      </div>
    </div>

    <div className="also-grid">

      <div className="also-card">
        
        <img src={pic1} alt="" />
        <div className="card-meta">
          <p>SEO | May 1, 2020 | By Shawn Edwards</p>
        </div>
        <h3>The Best Practices to Optimize Your Website for Mobile.</h3>
        <p className="card-text">
          Pharetra, ullamcorper iaculis viverra parturient sed id sed.
        </p>
        <a className="read-more">Read more →</a>
      </div>

      <div className="also-card">
       
        <img src={pic2} alt="" />
        <div className="card-meta">
          <p>Paid Search | April 25, 2020 | By Diane Mccoy</p>
        </div>
        <h3>10 Seriously Underused Paid Search Strategies.</h3>
        <p className="card-text">
          Euismod congue faucibus diam etiam metus vitae.
        </p>
        <a className="read-more">Read more →</a>
      </div>

      <div className="also-card">
        <img src={pic3} alt="" />
        <div className="card-meta">
          <p>Media & Press | June 3, 2020 | By Shawn Edwards</p>
        </div>
        <h3>How to Create Content That Gets Linked and Shared.</h3>
        <p className="card-text">
          Eu donec pellentesque at aliquet.
        </p>
        <a className="read-more">Read more →</a>
      </div>

    </div>

  </div>

</section>
        </>
    )
}