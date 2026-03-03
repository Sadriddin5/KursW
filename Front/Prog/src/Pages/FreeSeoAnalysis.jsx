import { useState } from "react";
import axios from "axios";
import ilya2 from "../Img/ilya2.png";
import { Link } from 'react-router-dom'
const FreeSeoAnalysis = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    agreement: false,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.website) {
      setMessage("Заполните все поля");
      return;
    }

    if (!formData.agreement) {
      setMessage("Необходимо принять соглашение");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await axios.post(
        "http://localhost:5000/seo-request",
        formData
      );

      if (response.data.success) {
        setMessage("Заявка успешно отправлена!");
        setFormData({
          name: "",
          email: "",
          website: "",
          agreement: false,
        });
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Ошибка отправки"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="sec1B7DB">
      <div className="b7DBMain">
        <img src={ilya2} alt="SEO illustration" />

        <div className="b7right">
          <h2>Get a Free SEO Analysis!</h2>

          <form onSubmit={handleSubmit}>
            <div className="b7inputs">
              <div>
                <p>Name</p>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleInputChange}
                  disabled={loading}
                />
              </div>

              <div>
                <p>Email</p>
                <input
                  type="email"
                  name="email"
                  placeholder="Your working email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={loading}
                />
              </div>
            </div>

            <div className="biginputB7">
              <p>Your website URL</p>
              <input
                type="text"
                name="website"
                placeholder="http://yoursite.com"
                value={formData.website}
                onChange={handleInputChange}
                disabled={loading}
              />
            </div>

            <div className="textButB7">
              <div className="textb7">
                <input
                  type="checkbox"
                  name="agreement"
                  checked={formData.agreement}
                  onChange={handleInputChange}
                  disabled={loading}
                />
                <p>
                  I agree to receive communications from Createx SEO Agency
                </p>
              </div>

              <button type="submit" disabled={loading}>
                {loading ? "Sending..." : "Get a free analysis"}
              </button>
            </div>
          </form>

          {message && (
            <div
              style={{
                marginTop: "15px",
                padding: "10px",
                backgroundColor: message.includes("успешно")
                  ? "#d4edda"
                  : "#f8d7da",
                color: message.includes("успешно")
                  ? "#155724"
                  : "#721c24",
                borderRadius: "4px",
                textAlign: "center",
              }}
            >
              {message}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FreeSeoAnalysis;