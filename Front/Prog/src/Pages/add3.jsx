
import { useState } from "react";
import axios from "axios";
import "./careerRequest.css";
export default function Add3(){
    const [form, setForm] = useState({
    name: "",
    phone: "",
    email: ""
  });

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.phone) {
      setMsg("Name and phone are required");
      return;
    }

    try {
      setLoading(true);
      setMsg("");

      const res = await axios.post(
        "http://localhost:3000/career-request",
        form
      );

      if (res.data.success) {
        setMsg("Request sent ✅");
        setForm({ name: "", phone: "", email: "" });
      }
    } catch {
      setMsg("Send error ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="career-form">
      <div className="career-form__container">

        <div className="career-form__left">
          <h2>Didn’t find what you were looking for?</h2>
          <p>
            Send your contacts and we’ll get back to you.
          </p>
        </div>

       <form className="career-form__right" onSubmit={handleSubmit}>
  <div className="form-grid">

    {/* NAME */}
    <div className="field">
      <label>Name*</label>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Your name"
      />
    </div>

    {/* PHONE */}
    <div className="field">
      <label>Phone*</label>
      <input
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Your phone number"
      />
    </div>

    {/* EMAIL */}
    <div className="field">
      <label>Email</label>
      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Your working email"
      />
    </div>

    {/* INTEREST — просто визуал */}
    <div className="field">
      <label>I am interested in</label>
      <select defaultValue="">
        <option value="" disabled>Choose...</option>
        <option>Marketing</option>
        <option>Sales</option>
        <option>SEO</option>
      </select>
    </div>

    {/* COVER LETTER — просто визуал */}
    <div className="field field--full">
      <label>Cover letter</label>
      <textarea placeholder="Your cover letter" />
    </div>

  </div>

  {/* ATTACH — просто текст */}
  <div className="form-extra">
    <span className="attach">Attach your CV*</span>

    <label className="checkbox">
      <input type="checkbox" />
      I want to subscribe to receive information about new vacancies.
    </label>
  </div>

  <button className="submit-btn" disabled={loading}>
    {loading ? "Sending..." : "Send Resume"}
  </button>

  {msg && <p className="form-msg">{msg}</p>}
</form>

      </div>
    </section>
  
  )
}