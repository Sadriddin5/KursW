import hom from './Img/Home.png'
import chat from './Img/team/Chat.png'
import out from './Img/team/outline.png'
import phone from './Img/iPhone.png'
import clock from './Img/team/Cl.png'
import ilya from './Img/team/ilya10.png'

import React, { useState } from "react";
import axios from "axios";
import { Link } from 'react-router-dom'
import './cont.css'

export default function Contact() {

  const [form, setForm] = useState({
    service: "Research",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    budget: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
   "http://localhost:5000/api/ready",
        form
      );

      if (res.data.success) {
        alert("Sent successfully");

        setForm({
          service: "Research",
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          company: "",
          budget: "",
          message: ""
        });
      }

    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <>
      <section className="contacts-hero">
        <div className="contacts-container">

          <div className="breadcrumbs">
            <a href="#">Home</a> / <p>Contacts</p>
          </div>

          <h1>Contacts</h1>

          <div className="contacts-info">

            <div className="contact-item">
              <img src={out} alt="" />
              <div>
                <p className="contact-title">Visit us</p>
                <p>2464 Royal Ln. Mesa,</p>
                <p>New Jersey 45463, USA</p>
                <a href="#">See on the map</a>
              </div>
            </div>

            <div className="divider"></div>

            <div className="contact-item">
              <img src={phone} alt="" />
              <div>
                <p className="contact-title">Call us</p>
                <p>(405) 555-0128</p>
                <p>(603) 555-0123</p>
              </div>
            </div>

            <div className="divider"></div>

            <div className="contact-item">
              <img src={chat} alt="" />
              <div>
                <p className="contact-title">Talk to us</p>
                <p>hello@createx.com</p>
              </div>
            </div>

            <div className="divider"></div>

            <div className="contact-item">
              <img src={clock} alt="" />
              <div>
                <p className="contact-title">Working Hours</p>
                <p>Mon-Fri: 9 am – 6 pm</p>
                <p>Sat-Sun: days off</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="ready-section">
        <div className="ready-container">

          <div className="ready-left">
            <h2>Ready to get started?</h2>

            <div className="services">
              {["Social Media", "SEO", "Research", "Content & PR", "Paid Traffic"].map((item) => (
                <button
                  key={item}
                  type="button"
                  className={form.service === item ? "active" : ""}
                  onClick={() =>
                    setForm(prev => ({
                      ...prev,
                      service: item
                    }))
                  }
                >
                  {item}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>

              <div className="grid-2">
                <input
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="First Name*"
                  required
                />
                <input
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Last Name*"
                  required
                />
              </div>

              <div className="grid-2">
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email*"
                  required
                />
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone*"
                  required
                />
              </div>

              <input
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="Company"
              />

              <input
                name="budget"
                value={form.budget}
                onChange={handleChange}
                placeholder="Approx. Budget"
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Additional Details"
              />

              <button type="submit" className="submit-btn">
                Request a proposal
              </button>

            </form>
          </div>

          <div className="ready-right">
            <img src={ilya} alt="" />
          </div>

        </div>
      </section>
    </>
  );
}