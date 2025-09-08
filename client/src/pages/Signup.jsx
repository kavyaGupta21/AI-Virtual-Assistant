// import React, { useState, useContext } from "react";
// import { IoEyeSharp } from "react-icons/io5";
// import { FaEyeSlash } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// import astroImage from "../assets/astro.svg"; // Make sure the image path is correct
// import { userDataContext } from "../context/UserContext";
// import AuthLayout from "../components/AuthLayout"; // Import the reusable layout

// const Signup = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const { serverUrl, userData, setUserData } = useContext(userDataContext);
//   const navigate = useNavigate();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const [loading, setLoading] = useState(false);

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       setError("");
//       const result = await axios.post(
//         `${serverUrl}/api/auth/signup`,
//         { name, email, password },
//         { withCredentials: true }
//       );
//       setUserData(result.data); // Set user data in context
//       setLoading(false);
//       navigate("/login"); // Navigate to login on success
//     } catch (error) {
//       console.error("Signup error:", error);
//       setUserData(null); // Clear user data on error
//       setLoading(false);
//       setError(error.response?.data?.message || "Signup failed");
//     }
//   };

//   return (
//     <AuthLayout image={astroImage} imageOnRight={false}>
//       <h1 className="text-2xl font-bold mb-6">Create Account</h1>
//       <p className="text-sm text-gray-500 mb-4">
//         Fill in the details to signup
//       </p>

//       <form onSubmit={handleSignup}>
//
//       </form>

//       <p className="text-sm text-gray-500 mt-6 text-center">
//         Already a member?{" "}
//         <span
//           className="text-purple-700 font-semibold cursor-pointer"
//           onClick={() => navigate("/login")}
//         >
//           Login
//         </span>
//       </p>
//     </AuthLayout>
//   );
// };

// export default Signup;

import React, { useState, useContext } from "react";
import { IoEyeSharp } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import astroImage from "../assets/astro.svg";
import { userDataContext } from "../context/UserContext";
import AuthLayout from "../components/AuthLayout";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { serverUrl, userData, setUserData } = useContext(userDataContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      setError("");
      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        { name, email, password },
        { withCredentials: true }
      );
      setUserData(result.data);
      setLoading(false);
      navigate("/create");
    } catch (error) {
      console.error("Signup error:", error);
      setUserData(null);
      setLoading(false);
      setError(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <AuthLayout image={astroImage} imageOnRight={false}>
      <h1 className="text-2xl font-bold mb-6">Create Account</h1>
      <p className="text-sm text-gray-500 mb-4">
        Fill in the details to signup
      </p>
      <form onSubmit={handleSignup}>
        <input
          type="text"
          className="w-full p-3 border rounded-md mb-4"
          placeholder="Full Name"
          required
          onChange={(e) => setName(e.target.value)}
          value={name}
        />

        <input
          type="email"
          className="w-full p-3 border rounded-md mb-4"
          placeholder="Email"
          required
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />

        <div className="relative w-full">
          <input
            className="w-full p-3 border rounded-md mb-4"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          {!showPassword ? (
            <IoEyeSharp
              className="absolute right-3 top-3 text-gray-500 cursor-pointer"
              onClick={() => setShowPassword(true)}
            />
          ) : (
            <FaEyeSlash
              className="absolute right-3 top-3 text-gray-500 cursor-pointer"
              onClick={() => setShowPassword(false)}
            />
          )}
        </div>

        <div className="flex items-center mb-4">
          <input type="checkbox" className="mr-2" required />
          <span className="text-sm text-gray-600">
            I agree to the terms & privacy policy
          </span>
        </div>

        {error && <p className="text-red-700 text-sm mb-4">* {error}</p>}

        <button
          type="submit"
          className="w-full bg-purple-700 text-white py-3 rounded-md font-semibold hover:bg-purple-800 transition"
          disabled={loading}
        >
          {loading ? "Signing up..." : "Sign up"}
        </button>
      </form>
      <p className="text-sm text-gray-500 mt-6 text-center">
        Already a member?{" "}
        <span
          className="text-purple-700 font-semibold cursor-pointer"
          onClick={() => navigate("/login")}
        >
          Login
        </span>
      </p>
    </AuthLayout>
  );
};

export default Signup;
