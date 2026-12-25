
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [signupSuccess, setSignupSuccess] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Signup function
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post(
        "/api/auth/register",
        formData
      );

      if (response.data.success) {
        setFormData({
          name: "",
          email: "",
          password: ""
        });

        setSignupSuccess(true);
      }

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Signup failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-green-600 text-center mb-6">
          FreshTrack
        </h1>

        {!signupSuccess ? (

          <>
            <h2 className="text-xl font-semibold text-center mb-6">
              Create Your Account
            </h2>

            {/* Signup Form */}
            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full border p-3 rounded-lg mb-5 focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <button
                type="submit"
                className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition"
              >
                Sign Up
              </button>

            </form>

            {/* Login Link */}
            <p className="text-center text-gray-600 mt-5">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-green-600 font-semibold"
              >
                Login
              </Link>
            </p>
          </>

        ) : (

          /* Signup Success Message */
          <div className="text-center">

            <div className="text-green-600 text-5xl mb-4">
              ✓
            </div>

            <h2 className="text-2xl font-bold text-green-700 mb-3">
              Registration Successful!
            </h2>

            <p className="text-gray-600 mb-6">
              Your FreshTrack account has been created successfully.
              Please login to continue.
            </p>

            <button
              onClick={() => navigate("/login")}
              className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition"
            >
              Go to Login
            </button>

          </div>

        )}

      </div>
    </div>
  );
}

export default Signup;
