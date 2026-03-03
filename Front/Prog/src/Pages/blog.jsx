import './Blog.css'
import hom from './Img/Home.png'
import pic1 from './Img/team/pic.png'
import pic2 from './Img/team/pic2.png'
import pic3 from './Img/team/pic3.png'
import pic4 from './Img/team/pic4.png'
import pic5 from './Img/team/pic5.png'
import pic6 from './Img/team/pic6.png'
import p1 from './Img/team/image1.png'
import p2 from './Img/team/image2.png'
import p3 from './Img/team/image3.png'
import ilya8 from './Img/team/ilya8.png'
import { Link } from 'react-router-dom'
export default function Blog(){
return(
    <>
<section className="blog-hero">
  <div className="blog-hero__container">

    <div className="blog-breadcrumbs">
<Link to="/"><img src={hom} alt="" /></Link>
<span className="sep">›</span>
 
      <span>Blog</span>
    </div>

    <h1 className="blog-title">Blog</h1>

    <p className="blog-subtitle">
      Thoughts, trends and up-to-date news in search and digital marketing.
      Subscribe to our blog and receive latest news weekly.
    </p>

    <div className="blog-search">
      <input
        type="text"
        placeholder="Search the blog"
      />
      <button>Search</button>
    </div>

  </div>
</section>

<section className="blog-page">
  <div className="blog-container">

    {/* LEFT CONTENT */}
    <div className="blog-grid">

  <article className="blog-card">
    <div className="image-wrap">
      <img src={pic2} alt="" />
      <span className="badge">Latest Post</span>
    </div>
    <p className="meta">SEO • July 2, 2023</p>
    <h3>How to Maximize Your ROI Through Scientific SEM?</h3>
    <p className="excerpt">
      Nunc nulla vestibulum nunc quam arcu tristique convallis. 
      Posuere augue pellentesque mauris gravida...
    </p>
    <Link to="/Blog/Maxim">Read more →</Link>
  
  </article>

  <article className="blog-card">
    <div className="image-wrap">
      <img src={pic1} alt="" />
      <span className="badge">Latest Post</span>
    </div>
    <p className="meta">Marketing • July 2, 2023</p>
    <h3>The Basics of Blogging Search Engine Optimization</h3>
    <p className="excerpt">
      Eu donec pellentesque et aliquet. Fringilla morbi etiam turpis 
      nisl nunc, quis sagittis ut.
    </p>
    <a href="#">Read more →</a>
  </article>

  <article className="blog-card">
    <img src={pic3} alt="" />
    <p className="meta">Marketing • June 1, 2023</p>
    <h3>Digital Marketing Game: What You Need to Know to Stay Ahead</h3>
    <p className="excerpt">
      Nunc nulla vestibulum nunc quam arcu tristique convallis. 
      Posuere augue pellentesque mauris gravida...
    </p>
    <a href="#">Read more →</a>
  </article>

  <article className="blog-card">
    <img src={pic4} alt="" />
    <p className="meta">AI Tips • June 4, 2023</p>
    <h3>How to Evaluate and Compare Social Media Tools Today</h3>
    <p className="excerpt">
      Eu donec pellentesque et aliquet. Fringilla morbi etiam turpis 
      nisl nunc, quis sagittis ut.
    </p>
    <a href="#">Read more →</a>
  </article>

  <article className="blog-card">
    <img src={pic5} alt="" />
    <p className="meta">Marketing • June 1, 2023</p>
    <h3>Digital Marketing Game: What You Need to Know to Stay Ahead</h3>
    <p className="excerpt">
      Nunc nulla vestibulum nunc quam arcu tristique convallis. 
      Posuere augue pellentesque mauris gravida...
    </p>
    <a href="#">Read more →</a>
  </article>

  <article className="blog-card">
    <img src={pic6} alt="" />
    <p className="meta">AI Tips • June 4, 2023</p>
    <h3>How to Evaluate and Compare Social Media Tools Today</h3>
    <p className="excerpt">
      Eu donec pellentesque et aliquet. Fringilla morbi etiam turpis 
      nisl nunc, quis sagittis ut.
    </p>
    <a href="#">Read more →</a>
  </article>
<div className="blog-pagination">
  <span className="page active">1</span>
  <span className="page">2</span>
  <span className="page">3</span>
  <span className="page">4</span>
  <span className="next">
    Next <span className="arrow">→</span>
  </span>
</div>
</div>


    {/* SIDEBAR */}
    <aside className="blog-sidebar">

      <div className="sidebar-block">
        <h4>Blog Categories</h4>
        <ul>
          <li>All <span>25</span></li>
          <li>Media & Press <span>3</span></li>
          <li>Ad Tips <span>7</span></li>
          <li className="active">Marketing <span>4</span></li>
          <li>SEO <span>9</span></li>
          <li>Paid Search <span>2</span></li>
        </ul>
      </div>

      <div className="sidebar-block">
        <h4>Now Trending</h4>

        <div className="trend-item">
            <img src={p1} alt="" />
          <p>Startup Ways to Combine Content Marketing with PPC</p>
        </div>

        <div className="trend-item">
                     <img src={p2} alt="" />

          <p>Why SEO Is All About Content Marketing?</p>
        </div>

        <div className="trend-item">
                      <img src={p3} alt="" />

          <p>9 Tips for a Small Business Digital Marketing Strategy</p>
        </div>
      </div>

      <div className="sidebar-block">
        <h4>Tags</h4>
        <div className="tags">
          <span>#Marketing</span>
          <span>#SEO</span>
          <span>#Strategy</span>
          <span className="active">#SMM</span>
          <span>#Business</span>
          <span>#PPC</span>
        </div>
      </div>

    </aside>

  </div>
</section>
<section className="subscribe-section">
  <div className="subscribe-container">

    {/* LEFT */}
    <div className="subscribe-left">
      <h2>Subscribe to our blog</h2>

      <p>
        And receive latest trends in search, marketing,
        digital and news.
      </p>

      <div className="subscribe-form">
        <input type="email" placeholder="Your working email" />
        <button>Subscribe</button>
      </div>

      <label className="subscribe-checkbox">
        <input type="checkbox" />
        I agree to receive communications from Createx SEO Agency.
      </label>
    </div>

    {/* RIGHT */}
    <div className="subscribe-right">
      <img src={ilya8} alt="" />
    </div>

  </div>
</section>

    </>
)
}