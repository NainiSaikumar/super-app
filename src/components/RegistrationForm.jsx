import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useStore from "../store/useStore";

function RegistrationForm() {
  const navigate = useNavigate();
  const { setUser } = useStore();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    if (
      !formData.name ||
      !formData.username ||
      !formData.email ||
      !formData.mobile
    ) {
      setError("All fields are required");
      return false;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Enter a valid email");
      return false;
    }

    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      setError("Enter a valid 10-digit mobile number");
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setUser(formData);

    localStorage.setItem("user", JSON.stringify(formData));

    navigate("/categories");
  };

  return (
    <div className="register-page">

      <div className="register-left">

        <div className="register-overlay">

          <h1>
            Discover New Movies,
            <br />
            Weather Updates,
            <br />
            Latest News &
            <br />
            Your Personal Dashboard
          </h1>

        </div>

      </div>

      <div className="register-right">

        <div className="register-box">

          <h1 className="logo">
            Super App
          </h1>

          <p className="tagline">
            Create your personal dashboard
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
            />

            {error && (
              <p className="error">
                {error}
              </p>
            )}

            <button type="submit">
              Continue
            </button>

            <p className="terms">
              By clicking Continue, you agree to our
              Terms of Service and Privacy Policy.
            </p>

          </form>

        </div>

      </div>

    </div>
  );
}

export default RegistrationForm;