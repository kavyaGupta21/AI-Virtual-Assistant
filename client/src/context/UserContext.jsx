import React, { createContext, useEffect } from "react";
import { useState } from "react";
import axios from "axios";

export const userDataContext = createContext();

function UserContext({ children }) {
  const serverUrl = "https://ai-virtual-assistant-ocmt.onrender.com";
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
      // Silently handle unauthorized - user is not logged in yet
      if (error.response?.status !== 401) {
        console.error("Error fetching current user:", error);
      }
    }
  };
  const getGiminiResponse = async (command) => {
    try {
      const payload = { command };
      // Try to get browser geolocation and include it in the request
      if (typeof navigator !== "undefined" && navigator.geolocation) {
        try {
          const pos = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
              timeout: 5000,
            });
          });
          payload.lat = pos.coords.latitude;
          payload.lon = pos.coords.longitude;
        } catch (geoErr) {
          // If geolocation fails or user denies permission, continue without coords
          console.warn(
            "Geolocation not available or denied:",
            geoErr.message || geoErr,
          );
        }
      }

      const result = await axios.post(
        `${serverUrl}/api/user/asktoassistant`,
        payload,
        {
          withCredentials: true,
        },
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
