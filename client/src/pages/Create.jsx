// import React, { useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";

// import professional from "../assets/ai1.png";
// import friendly from "../assets/ai2.png";
// import techy from "../assets/ai3.png";
// import cute from "../assets/ai4.png";
// import futuristic from "../assets/ai5.png";

// import { userDataContext } from "../context/UserContext";

// const assistants = [
//   { name: "Professional", img: professional },
//   { name: "Friendly", img: friendly },
//   { name: "Techy", img: techy },
//   { name: "Cute", img: cute },
//   { name: "Futuristic", img: futuristic },
// ];

// const Create = () => {
//   const { selectedImage, setSelectedImage, aiName, setAiName } =
//     useContext(userDataContext);
//   const [selectedIndex, setSelectedIndex] = useState(null);
//   const [showPopup, setShowPopup] = useState(false);
//   const [tempName, setTempName] = useState("");
//   const navigate = useNavigate();

//   // when user clicks on an assistant
//   const handleSelect = (index, assistant) => {
//     setSelectedIndex(index);
//     setSelectedImage(assistant.img); // save the chosen image in context
//   };

//   // when user clicks "Next"
//   const handleNext = () => {
//     if (selectedImage) {
//       setShowPopup(true); // open popup instead of navigating
//     } else {
//       alert("Please select an assistant first!");
//     }
//   };

//   // when user submits name
//   const handleSaveName = () => {
//     if (tempName.trim() === "") {
//       alert("Please enter a name for your AI.");
//       return;
//     }
//     setAiName(tempName); // save name in context
//     setShowPopup(false);
//     navigate("/dashboard"); // 👈 navigate after saving
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-700 via-pink-500 to-pink-400">
//       <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 drop-shadow-lg">
//         Select Your AI Assistant
//       </h1>

//       <div className="flex flex-wrap gap-6 justify-center">
//         {assistants.map((a, i) => (
//           <div
//             key={i}
//             onClick={() => handleSelect(i, a)}
//             className={`w-40 p-4 rounded-2xl cursor-pointer text-center transition transform hover:scale-105 shadow-lg
//               ${
//                 selectedIndex === i
//                   ? "border-4 border-white"
//                   : "border border-black/40 hover:shadow-amber-300 hover:w-44 hover:h-52"
//               }`}
//           >
//             <img
//               src={a.img}
//               alt={a.name}
//               className="rounded-xl w-full h-40 object-contain"
//             />
//             <p className="mt-3 text-lg font-semibold text-white">{a.name}</p>
//           </div>
//         ))}
//       </div>

//       <button
//         onClick={handleNext}
//         disabled={!selectedImage}
//         className={`min-w-[150px] h-[60px] mt-[30px] text-black font-semibold border-2 rounded-full text-[19px]
//           ${
//             !selectedImage
//               ? "bg-gray-400 cursor-not-allowed"
//               : "bg-purple-400 hover:shadow-amber-200"
//           }`}
//       >
//         Next
//       </button>

//       {/* ✅ Popup for AI name */}
//       {showPopup && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
//           <div className="bg-white rounded-2xl p-6 w-96 shadow-lg text-center">
//             <h2 className="text-2xl font-bold mb-4">Name Your AI</h2>
//             <img
//               src={selectedImage}
//               alt="Selected AI"
//               className="w-32 h-32 object-contain mx-auto mb-4"
//             />
//             <input
//               type="text"
//               value={tempName}
//               onChange={(e) => setTempName(e.target.value)}
//               placeholder="Enter AI name"
//               className="w-full border rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
//             />
//             <div className="flex justify-center gap-4">
//               <button
//                 onClick={() => setShowPopup(false)}
//                 className="px-6 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSaveName}
//                 className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Create;

// import React, { useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";

// import professional from "../assets/ai1.png";
// import friendly from "../assets/ai2.png";
// import techy from "../assets/ai3.png";
// import cute from "../assets/ai4.png";
// import futuristic from "../assets/ai5.png";

// import { userDataContext } from "../context/UserContext";

// const assistants = [
//   { name: "Professional", img: professional },
//   { name: "Friendly", img: friendly },
//   { name: "Techy", img: techy },
//   { name: "Cute", img: cute },
//   { name: "Futuristic", img: futuristic },
// ];

// const Create = () => {
//   const { selectedImage, setSelectedImage, aiName, setAiName } =
//     useContext(userDataContext);
//   const [selectedIndex, setSelectedIndex] = useState(null);
//   const [showPopup, setShowPopup] = useState(false);
//   const [tempName, setTempName] = useState("");
//   const navigate = useNavigate();

//   // when user clicks on an assistant
//   const handleSelect = (index, assistant) => {
//     setSelectedIndex(index);
//     setSelectedImage(assistant.img);
//   };

//   // when user clicks "Next"
//   const handleNext = () => {
//     if (selectedImage) {
//       setShowPopup(true);
//     } else {
//       alert("Please select an assistant first!");
//     }
//   };

//   // when user submits name
//   const handleSaveName = () => {
//     if (tempName.trim() === "") {
//       alert("Please enter a name for your AI.");
//       return;
//     }
//     setAiName(tempName);
//     setShowPopup(false);
//     navigate("/");
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-700 via-pink-500 to-pink-400">
//       <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 drop-shadow-lg">
//         Select Your AI Assistant
//       </h1>

//       {/* Cards */}
//       <div className="flex flex-wrap gap-6 justify-center">
//         {assistants.map((a, i) => (
//           <div
//             key={i}
//             onClick={() => handleSelect(i, a)}
//             className={`w-40 p-4 rounded-2xl cursor-pointer text-center transition transform hover:scale-105 shadow-lg relative
//               ${
//                 selectedIndex === i
//                   ? "border-4 border-transparent bg-clip-padding bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-300 p-[2px]"
//                   : "border border-black/40 hover:shadow-amber-300"
//               }`}
//           >
//             <div className="bg-white/20 backdrop-blur-lg rounded-xl p-2">
//               <img
//                 src={a.img}
//                 alt={a.name}
//                 className="rounded-xl w-full h-40 object-contain"
//               />
//               <p className="mt-3 text-lg font-semibold text-white drop-shadow">
//                 {a.name}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Next Button */}
//       <button
//         onClick={handleNext}
//         disabled={!selectedImage}
//         className={`min-w-[150px] h-[60px] mt-[30px] text-white font-semibold rounded-full text-[19px] transition
//           ${
//             !selectedImage
//               ? "bg-gray-400 cursor-not-allowed"
//               : "bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 hover:shadow-xl hover:scale-105"
//           }`}
//       >
//         Next
//       </button>

//       {/* ✅ Popup for AI name */}
//       {showPopup && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
//           <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-6 w-96 shadow-2xl border-2 border-transparent bg-clip-padding ">
//             <h2 className="text-2xl font-bold mb-4 text-white drop-shadow">
//               Name Your AI
//             </h2>
//             <img
//               src={selectedImage}
//               alt="Selected AI"
//               className="w-32 h-32 object-contain mx-auto mb-4 drop-shadow-lg"
//             />
//             <input
//               type="text"
//               value={tempName}
//               onChange={(e) => setTempName(e.target.value)}
//               placeholder="Enter AI name"
//               className="w-full border border-white/40 rounded-lg px-4 py-2 mb-4 bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
//             />
//             <div className="flex justify-center gap-4">
//               <button
//                 onClick={() => setShowPopup(false)}
//                 className="px-6 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSaveName}
//                 className="px-6 py-2 bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 text-white rounded-lg hover:scale-105 transition"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Create;

import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import professional from "../assets/ai1.png";
import friendly from "../assets/ai2.png";
import techy from "../assets/ai3.png";
import cute from "../assets/ai4.png";
import futuristic from "../assets/ai5.png";

import { userDataContext } from "../context/UserContext";

const assistants = [
  { name: "Professional", img: professional },
  { name: "Friendly", img: friendly },
  { name: "Techy", img: techy },
  { name: "Cute", img: cute },
  { name: "Futuristic", img: futuristic },
];

const Create = () => {
  const { setUserData } = useContext(userDataContext); // ✅ we’ll save aiName + aipic here
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [tempName, setTempName] = useState("");
  const navigate = useNavigate();

  // when user clicks on an assistant
  const handleSelect = (index, assistant) => {
    setSelectedIndex(index);
    setSelectedImage(assistant.img);
  };

  // when user clicks "Next"
  const handleNext = () => {
    if (selectedImage) {
      setShowPopup(true);
    } else {
      alert("Please select an assistant first!");
    }
  };

  // when user submits name
  const handleSaveName = () => {
    if (tempName.trim() === "") {
      alert("Please enter a name for your AI.");
      return;
    }

    // ✅ save into context so App.jsx detects it
    setUserData((prev) => ({
      ...prev,
      assistantName: tempName,
      assistantImage: selectedImage,
    }));

    setShowPopup(false);

    // ✅ redirect to homepage
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-700 via-pink-500 to-pink-400">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 drop-shadow-lg">
        Select Your AI Assistant
      </h1>

      {/* Cards */}
      <div className="flex flex-wrap gap-6 justify-center">
        {assistants.map((a, i) => (
          <div
            key={i}
            onClick={() => handleSelect(i, a)}
            className={`w-40 p-4 rounded-2xl cursor-pointer text-center transition transform hover:scale-105 shadow-lg relative
              ${
                selectedIndex === i
                  ? "border-4 border-transparent bg-clip-padding bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-300 p-[2px]"
                  : "border border-black/40 hover:shadow-amber-300"
              }`}
          >
            <div className="bg-white/20 backdrop-blur-lg rounded-xl p-2">
              <img
                src={a.img}
                alt={a.name}
                className="rounded-xl w-full h-40 object-contain"
              />
              <p className="mt-3 text-lg font-semibold text-white drop-shadow">
                {a.name}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={!selectedImage}
        className={`min-w-[150px] h-[60px] mt-[30px] text-white font-semibold rounded-full text-[19px] transition
          ${
            !selectedImage
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 hover:shadow-xl hover:scale-105"
          }`}
      >
        Next
      </button>

      {/* Popup for AI name */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-6 w-96 shadow-2xl border-2 border-transparent bg-clip-padding ">
            <h2 className="text-2xl font-bold mb-4 text-white drop-shadow">
              Name Your AI
            </h2>
            <img
              src={selectedImage}
              alt="Selected AI"
              className="w-32 h-32 object-contain mx-auto mb-4 drop-shadow-lg"
            />
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              placeholder="Enter AI name"
              className="w-full border border-white/40 rounded-lg px-4 py-2 mb-4 bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowPopup(false)}
                className="px-6 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveName}
                className="px-6 py-2 bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 text-white rounded-lg hover:scale-105 transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Create;
