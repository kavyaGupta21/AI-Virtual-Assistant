// import React, { useContext } from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import Signup from "./pages/Signup";
// import Login from "./pages/Login";
// import Create from "./pages/Create";
// import { userDataContext } from "./context/UserContext";
// import HomePage from "./pages/HomePage"; // Import HomePage component

// const App = () => {
//   const { userData, setUserData } = useContext(userDataContext);
//   return (
//     <Routes>
//       <Route
//         path="/"
//         element={
//           userData?.aipic && userData.aiName ? (
//             <HomePage />
//           ) : (
//             <Navigate to={"/create"} />
//           )
//         }
//       />
//       <Route
//         path="/signup"
//         element={!userData ? <Signup /> : <Navigate to={"/"} />}
//       />
//       <Route
//         path="/login"
//         element={!userData ? <Login /> : <Navigate to={"/"} />}
//       />
//       <Route
//         path="/create"
//         element={userData ? <Create /> : <Navigate to={"/signup"} />}
//       />
//     </Routes>
//   );
// };

// export default App;

import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Create from "./pages/Create";
import { userDataContext } from "./context/UserContext";
import HomePage from "./pages/HomePage"; // Import HomePage component

const App = () => {
  const { userData, setUserData } = useContext(userDataContext);

  return (
    <Routes>
      <Route
        path="/"
        element={
          userData?.assistantImage && userData.assistantName ? (
            <HomePage /> 
          ) : (
            <Navigate to="/create" />
          )
        }
      />
      <Route
        path="/signup"
        element={!userData ? <Signup /> : <Navigate to="/" />}
      />
      <Route
        path="/login"
        element={!userData ? <Login /> : <Navigate to="/" />}
      />
      <Route
        path="/create"
        element={userData ? <Create /> : <Navigate to="/signup" />}
      />
    </Routes>
  );
};

export default App;
