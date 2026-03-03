
import './CareersHero.css';
import hom from './Img/Home.png'
import Chat from './Img/Chat.png'
import phon from './Img/iPhone.png'
import { Link } from 'react-router-dom'
import Add3 from './add3.jsx'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
export default function CareersHero() {
  return (<>
    <section className="careers-hero">
      <div className="careers-hero__container">

        {/* breadcrumbs */}
        <div className="careers-hero__breadcrumbs">
          <Link to="/"><img src={hom} alt="" /></Link>
          <span>About us</span>
          <span className="sep">›</span>
          <span>Careers at Createx Agency</span>
        </div>

        {/* title */}
        <h1 className="careers-hero__title">
          Careers at Createx Agency
        </h1>

        {/* subtitle */}
        <p className="careers-hero__subtitle">
          We’re looking for extraordinary talents! If you’re passionate about SEO and digital marketing,
          we want to hear from you.
        </p>

        {/* contacts */}
        <div className="careers-hero__contacts">
          <div className="contact-item">
           <img src={Chat} alt="" />
            <div className="contact-item__content">
              <span className="label">Talk to us</span>
              <a href="mailto:hello@createx.com">hello@createx.com</a>
            </div>
          </div>

          <div className="divider" />

          <div className="contact-item">
          <img src={phon} alt="" />
            <div className="contact-item__content">
              <span className="label">Call us</span>
              <a href="tel:4055550128">(405) 555-0128</a>
            </div>
          </div>
        </div>

      </div>
    </section>
     <section className="vacancies">
      <div className="vacancies__container">

        {/* OPEN VACANCY */}
        <div className="vacancy vacancy--open">
          <div className="vacancy__header">
            <div className="vacancy__title">
              <span className="sign">-</span>
              <h3>Digital Marketing Strategist</h3>
            </div>
            <button className="apply-btn">Apply now</button>
          </div>

          <div className="vacancy__content">
            <p className="vacancy__desc">
              Blandit quam eget fames nisl. Vel vestibulum dictum morbi risus.
              Mauris dictumst vitae convallis aliquam ullamcorper.
            </p>

            <div className="vacancy__block">
              <h4>Requirements:</h4>
              <ul>
                <li>- Vitae luctus et arcu vitae eu tellus orci.</li>
                <li>- Vel morbi nunc ullamcorper nisl, quis varius ultricies blandit.</li>
                <li>- Purus cursus nascetur leo diam.</li>
                <li>- Nascetur id turpis facilisis faucibus vel, iaculis etiam.</li>
              </ul>
            </div>

            <div className="vacancy__block">
              <h4>Responsibilities:</h4>
              <ul>
                <li>- Dui, lectus at dui magna vitae vitae egestas sed.</li>
                <li>- Vulputate placerat amet pulvinar lorem nisl.</li>
                <li>- Consequat feugiat habitant gravida quisque elit bibendum id.</li>
                <li>- Etiam duis lobortis in fames ultrices commodo nibh.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CLOSED VACANCIES */}
        <div className="vacancy">
          <div className="vacancy__header">
            <div className="vacancy__title">
              <span className="sign">+</span>
              <h3>Sales Executive</h3>
            </div>
            <button className="apply-btn">Apply now</button>
          </div>
        </div>

        <div className="vacancy">
          <div className="vacancy__header">
            <div className="vacancy__title">
              <span className="sign">+</span>
              <h3>Social Media Content Manager</h3>
            </div>
            <button className="apply-btn">Apply now</button>
          </div>
        </div>

        <div className="vacancy">
          <div className="vacancy__header">
            <div className="vacancy__title">
              <span className="sign">+</span>
              <h3>Digital Marketing Account Manager</h3>
            </div>
            <button className="apply-btn">Apply now</button>
          </div>
        </div>

        <div className="vacancy">
          <div className="vacancy__header">
            <div className="vacancy__title">
              <span className="sign">+</span>
              <h3>SEO Strategist</h3>
            </div>
            <button className="apply-btn">Apply now</button>
          </div>
        </div>

      </div>
    </section>
    <Add3/>
    </>
  );
}