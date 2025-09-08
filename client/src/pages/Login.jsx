// import React, { useState, useContext } from "react";
// import astroImage from "../assets/astro.svg"; // Adjust the path as necessary
// import { IoEyeSharp } from "react-icons/io5";
// import { FaEyeSlash } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import { userDataContext } from "../context/UserContext";
// import axios from "axios";

// const Login = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const { serverUrl } = useContext(userDataContext);
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     try {
//       setError("");
//       let result = await axios.post(
//         `${serverUrl}/api/auth/signup`,
//         {
//           name,
//           email,
//           password,
//         },
//         { withCredentials: true }
//       );
//       console.log(result.data);
//     } catch (error) {
//       console.error("Signup error:", error);
//       setError(error.response.data.message);
//     }
//   };
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-pink-500 to-white px-4">
//       <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl flex overflow-hidden backdrop:blur  shadow-black">
//         {/* left side */}
//         <div
//           className="w-1/2 bg-cover bg-center p-8 text-white flex flex-col justify-center items-center"
//           style={{
//             backgroundImage: `url(${astroImage})`,
//             backgroundSize: "cover",
//             backgroundPosition: "center",
//             height: "70vh",
//             width: "50%",
//             backgroundColor: "lightgray", // fallback for test
//           }}
//         ></div>
//         <div className="w-1/2 p-10">
//           <h1 className="text-2xl font-bold mb-6">Create Account</h1>
//           <p className="text-sm text-gray-500 mb-4">
//             Fill in the details to Login
//           </p>
//           <form onSubmit={handleSignup}>
//             <input
//               type="email"
//               className="w-full p-3 border rounded-md mb-4"
//               placeholder="Email"
//               required
//               onChange={(e) => setEmail(e.target.value)}
//               value={email}
//             />
//             <div className="relative w-full h-[60px] rounded-full text-[18px]">
//               <input
//                 className="w-full p-3 border rounded-md mb-4"
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Password"
//                 required
//                 onChange={(e) => setPassword(e.target.value)}
//                 value={password}
//               />
//               {!showPassword && (
//                 <IoEyeSharp
//                   className="absolute right-3 top-3 text-gray-500 cursor-pointer"
//                   onClick={() => setShowPassword(true)}
//                 />
//               )}

//               {showPassword && (
//                 <FaEyeSlash
//                   className="absolute right-10 top-3 text-gray-500 cursor-pointer"
//                   onClick={() => setShowPassword(false)}
//                 />
//               )}
//             </div>
//             <div className="flex items-center mb-4">
//               <input type="checkbox" className="mr-2" />
//               <span className="text-sm text-gray-600">
//                 I agree to the terms & privacy policy
//               </span>
//             </div>
//             {error.length > 0 && (
//               <p className="text-red-700 text-4xl">*{error}</p>
//             )}
//             <button
//               type="submit"
//               className="w-full bg-purple-700 text-white py-3 rounded-md font-semibold hover:bg-purple-800 transition"
//             >
//               Login
//             </button>
//           </form>
//           <p
//             className="text-sm text-gray-500 mt-6 text-center"
//             onClick={() => navigate("/signup")}
//           >
//             Create account{" "}
//             <span className="text-purple-700 font-semibold cursor-pointer">
//               Signup
//             </span>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import { IoEyeSharp } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import astroImage from "../assets/astro.svg";
import { userDataContext } from "../context/UserContext";
import AuthLayout from "../components/AuthLayout";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { serverUrl, userData, setUserData } = useContext(userDataContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      setError("");
      const result = await axios.post(
        `${serverUrl}/api/auth/login`,
        { email, password },
        { withCredentials: true }
      );
      setUserData(result.data);

      setLoading(false);
      navigate("/");
    } catch (error) {
      setUserData(null);
      console.error("Login error:", error);
      setLoading(false);
      setError(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <AuthLayout image={astroImage} imageOnRight={true}>
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h1 className="text-2xl font-bold mb-6">Welcome Back</h1>
        <p className="text-sm text-gray-500 mb-4">
          Enter your credentials to login
        </p>

        <form onSubmit={handleLogin}>
          <motion.input
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            type="email"
            className="w-full p-3 border rounded-md mb-4"
            placeholder="Email"
            required
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />

          <motion.div
            className="relative w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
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
          </motion.div>

          <motion.div
            className="flex items-center mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <input type="checkbox" className="mr-2" />
            <span className="text-sm text-gray-600">Remember me</span>
          </motion.div>

          {error && (
            <motion.p
              className="text-red-700 text-sm mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              * {error}
            </motion.p>
          )}

          <motion.button
            type="submit"
            className="w-full bg-purple-700 text-white py-3 rounded-md font-semibold hover:bg-purple-800 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            disabled={loading}
          >
            {loading ? "Loading..." : "Login"}
          </motion.button>
        </form>

        <motion.p
          className="text-sm text-gray-500 mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Don’t have an account?{" "}
          <span
            className="text-purple-700 font-semibold cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Signup
          </span>
        </motion.p>
      </motion.div>
    </AuthLayout>
  );
};

export default Login;
