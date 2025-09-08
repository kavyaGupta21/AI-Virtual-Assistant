import React, { createContext, useEffect } from "react";
import { useState } from "react";
import axios from "axios";

export const userDataContext = createContext();

function UserContext({ children }) {
  const serverUrl = "http://localhost:5000";
  const [userData, setUserData] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [aiName, setAiName] = useState("");
  const handleCurrentUser = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/user/current`, {
        withCredentials: true,
      });
      setUserData(result.data);
      console.log(result.data);
    } catch (error) {
      console.error("Error fetching current user:", error);
    }
  };
  const getGiminiResponse = async (command) => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/user/asktoassistant`,
        { command },
        {
          withCredentials: true,
        }
      );
      console.log("gemini response:", result.data);
      return result.data;
    } catch (error) {
      console.log("error in getting gemini response", error);
    }
  };

  useEffect(() => {
    handleCurrentUser();
  }, []);
  const val = {
    serverUrl,
    userData,
    setUserData,
    selectedImage,
    setSelectedImage,
    aiName,
    setAiName,
    getGiminiResponse,
  };

  return (
    <userDataContext.Provider value={val}>{children}</userDataContext.Provider>
  );
}

export default UserContext;
