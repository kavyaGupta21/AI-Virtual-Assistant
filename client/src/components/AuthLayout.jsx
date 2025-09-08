// import React from "react";
// import astroImage from "../assets/astro.svg"; // Adjust the path as necessary

// const AuthLayout = ({ children, imageOnRight = false, image }) => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-pink-500 to-white px-4">
//       <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl flex overflow-hidden shadow-black">
//         {!imageOnRight && (
//           <div
//             className="w-1/2 bg-cover bg-center p-8"
//             style={{
//               backgroundImage: `url(${image})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               height: "70vh",
//               backgroundColor: "lightgray",
//             }}
//           ></div>
//         )}

//         <div className="w-1/2 p-10">{children}</div>

//         {imageOnRight && (
//           <div
//             className="w-1/2 bg-cover bg-center p-8"
//             style={{
//               backgroundImage: `url(${astroImage})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               height: "70vh",
//               backgroundColor: "lightgray",
//             }}
//           ></div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AuthLayout;

import React from "react";
import { motion } from "framer-motion";

const AuthLayout = ({ children, imageOnRight = false, image }) => {
  const imageBlock = (
    <motion.div
      initial={{ opacity: 0, x: imageOnRight ? 80 : -80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-1/2 bg-cover bg-center p-8"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "70vh",
        backgroundColor: "lightgray",
      }}
    ></motion.div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-pink-500 to-white px-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl flex overflow-hidden shadow-black">
        {!imageOnRight && imageBlock}
        <div className="w-1/2 p-10">{children}</div>
        {imageOnRight && imageBlock}
      </div>
    </div>
  );
};

export default AuthLayout;
