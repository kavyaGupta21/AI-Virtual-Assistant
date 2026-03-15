import React, { use, useContext, useEffect, useState, useRef } from "react";
import { userDataContext } from "../context/UserContext";

const HomePage = () => {
  const { userData, serverUrl, setUserData, getGiminiResponse } =
    useContext(userDataContext);
  // const navigate = useNavigate();
  const [listening, setListening] = useState(false);
  const isSpeaking = useRef(false);

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };
  const handleCommand = (data) => {
    const { type, userInput, response } = data;
    if (type === "google-search") {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
      speak("Here are the Google search results for " + userInput);
    } else if (type === "youtube-search") {
      const query = encodeURIComponent(userInput);
      window.open(
        `https://www.youtube.com/results?search_query=${query}`,
        "_blank",
      );
      speak("Here are the YouTube search results for " + userInput);
    } else if (type === "youtube-play") {
      const query = encodeURIComponent(userInput);
      window.open(
        `https://www.youtube.com/results?search_query=${query}`,
        "_blank",
      );
      speak("Playing " + userInput + " on YouTube");
    } else if (type === "whatsaap-open") {
      const query = encodeURIComponent(userInput);
      window.open(`https://web.whatsapp.com/send?phone=${query}`, "_blank");
      speak("Opening WhatsApp chat with " + userInput);
    } else if (type === "spotify-play") {
      const query = encodeURIComponent(userInput);
      window.open(`https://open.spotify.com/search/${query}`, "_blank");
      speak("Playing " + userInput + " on Spotify");
    } else if (type === "time") {
      const now = new Date();
      const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      speak("The current time is " + time);
    } else if (type === "date") {
      const now = new Date();
      const date = now.toLocaleDateString();
      speak("Today's date is " + date);
    } else if (type === "joke") {
      speak(response);
    } else if (type === "weather") {
      speak(response);
      // Optionally also show it on UI
      alert("Weather Update: " + response);
    } else if (type === "news") {
      speak("Here are the latest news headlines.");
      alert("News Headlines: " + response);
    } else if (type === "wikipedia") {
      speak(response);
      alert("Wikipedia Info: " + response);
    } else if (type === "calculator-open") {
      window.open("https://www.online-calculator.com/", "_blank");
      speak("Opening calculator.");
    } else if (type === "instagram-open") {
      window.open("https://www.instagram.com/", "_blank");
      speak("Opening Instagram.");
    } else if (type === "facebook-open") {
      window.open("https://www.facebook.com/", "_blank");
      speak("Opening Facebook.");
    } else if (type === "story-tell") {
      speak(response);
    } else if (type === "email-open") {
      window.open("https://mail.google.com/", "_blank");
      speak("checking  email.");
    } else if (type === "poem-tell") {
      speak(response);
    } else if (type === "linkedin-open") {
      window.open("https://www.linkedin.com/", "_blank");
      speak("Opening LinkedIn.");
    } else if (type === "twitter-open") {
      window.open("https://www.twitter.com/", "_blank");
      speak("Opening Twitter.");
    } else if (type === "github-open") {
      window.open("https://www.github.com/", "_blank");
      speak("Opening GitHub.");
    } else if (type === "pinterest-open") {
      window.open("https://www.pinterest.com/", "_blank");
      speak("Opening Pinterest.");
    } else if (type === "call-contact") {
      const query = encodeURIComponent(userInput);
      window.open(`tel:${query}`, "_blank");
      speak("Calling " + userInput);
    } else if (type === "send-message") {
      const query = encodeURIComponent(userInput);
      window.open(`sms:${query}`, "_blank");
      speak("Sending message to " + userInput);
    } else if (type === "read-messages") {
      speak(response);
      alert("Unread Messages: " + response);
    } else if (type === "open-app") {
      // Parse the app name from userInput
      const appName = userInput.toLowerCase();
      const appUrls = {
        youtube: "https://www.youtube.com/",
        instagram: "https://www.instagram.com/",
        facebook: "https://www.facebook.com/",
        twitter: "https://www.twitter.com/",
        linkedin: "https://www.linkedin.com/",
        github: "https://www.github.com/",
        gmail: "https://mail.google.com/",
        google: "https://www.google.com/",
        pinterest: "https://www.pinterest.com/",
        spotify: "https://www.spotify.com/",
        whatsapp: "https://web.whatsapp.com/",
        maps: "https://maps.google.com/",
      };

      let opened = false;
      for (const [app, url] of Object.entries(appUrls)) {
        if (appName.includes(app)) {
          window.open(url, "_blank");
          opened = true;
          break;
        }
      }

      if (opened) {
        speak(response);
      } else {
        speak("Sorry, I couldn't find that app. Please try a different one.");
      }
    } else if (type === "general") {
      speak(response);
    } else {
      speak(response);
    }
  };

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";

    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim();
      console.log("listening:", transcript);
      // Here, you would typically send 'transcript' to your backend for processing
      // and handle the response accordingly. For demonstration, we'll just log it.
      if (
        transcript.toLowerCase().includes(userData.assistantName.toLowerCase())
      ) {
        const data = await getGiminiResponse(transcript);
        console.log("response from gemini:", data);
        handleCommand(data);
      }
    };
    recognition.start();
  }, []);
  return (
    <div className="w-full h-[100vh] flex flex-col justify-center items-center bg-gradient-to-b from-purple-400 via-pink-500 to-red-500 text-white text-3xl font-bold">
      <div className="w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded gap-[80px]">
        <img
          src={userData?.assistantImage}
          alt="assistant"
          className="h-full object-cover"
        />
      </div>
      <h1>I'm {userData?.assistantName}</h1>
    </div>
  );
};

export default HomePage;
