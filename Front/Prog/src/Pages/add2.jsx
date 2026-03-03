import { useState } from "react";
import axios from "axios";
import "./add2.css";

const Add2 = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.website) {
      setMessage("Fill in all fields");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const res = await axios.post(
        "http://localhost:5000/seo-request2",
        
        formData
      );

      if (res.data.success) {
        setMessage("Request sent");
        setFormData({ name: "", email: "", website: "" });
      }
    } catch {
      setMessage("Send error");
    } finally {
      setLoading(false);
    }
  };

  return (
   <section className="ad22">
     <section className="seo-banner">
      <h2>Get a Free SEO Analysis!</h2>

      <form onSubmit={handleSubmit} className="seo-form">
        <div className="field">
          <span>Name</span>
          <input
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Your name"
          />
        </div>

        <div className="field">
          <span>Email</span>
          <input
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Your working email"
          />
        </div>

        <div className="field wide">
          <span>Your website URL</span>
          <input
            name="website"
            value={formData.website}
            onChange={handleInputChange}
            placeholder="http://yoursite.com"
          />
        </div>

        <button type="submit" disabled={loading}>
          Analyse your site
        </button>
      </form>

      {message && <p className="form-msg">{message}</p>}
    </section>
   </section>
   
  );
};

export default Add2;