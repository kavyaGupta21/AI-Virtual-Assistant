import User from '../models/userModel.js';
import geminiResponse from '../gemini.js';
import moment from 'moment/moment.js';
import axios from 'axios';
import { json } from 'express';


export const getCurrentUser=async(req,res)=>
{
    try{
        const userId=req.userId
        const user=await User.findById(userId).select("-password")
        if(!user)
        {
            return res.status(404).json({message:"User not found"})
        }
        return res.status(200).json(user)

    }
    catch(error)
    {
        return res.status(500).json({message:"getCurrent user error"})

    }
}
export const updateAssistant = async (req, res) => {
  try {
    const { assistantName, imageUrl } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        assistantName,
        assistantImage: imageUrl,
      },
      { new: true } // return updated document
    ).select("-password");
    return res.status(200).json(user);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Unable to update assistant" });
  }
};

export const askToAssistant=async(req,res)=>
{
  try{
    const{command}=req.body;
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    const userName = user.name;
    const assistantName = user.assistantName;
    const result=await geminiResponse(command,assistantName,userName);
    console.log("gemini response:",result);

    if (!result || typeof result !== 'string') {
      console.error('Invalid response from gemini:', result);
      return res.status(502).json({ message: 'Invalid response from assistant' });
    }

    const jsonMatch = result.match(/{[\s\S]*}/);
    console.log("json match:",jsonMatch);
    if( jsonMatch === undefined || jsonMatch===null || jsonMatch.length===0 )
    {
      return res.status(400).json({message:"sorry, I couldn't understand that. Could you please rephrase?"})  
    }
    
    const gemResult=JSON.parse(jsonMatch[0]);
    console.log(gemResult);
    const type=gemResult.type


    switch(type)
    {
      case 'weather':
      case 'weather-show':
        try {
          // Prefer coordinates provided by the client (browser geolocation).
          // Fallback to IP-based geolocation only when client coords are not supplied.
          let latitude = req.body?.lat ?? req.body?.latitude;
          let longitude = req.body?.lon ?? req.body?.longitude;
          let city, region, country_name;

          if (!latitude || !longitude) {
            // Try to get user's approximate location from
            //  an IP geolocation service
            console.log("no client coords,try using ip geolocations");
            const geoRes = await axios.get('https://ipapi.co/json/');
            latitude = geoRes.data?.latitude;
            longitude = geoRes.data?.longitude;
            city = geoRes.data?.city;
            region = geoRes.data?.region;
            country_name = geoRes.data?.country_name;
            console.log("IP geolocation:", { city, region, country_name, latitude, longitude });
          }

          const apiKey = process.env.OPENWEATHER_API_KEY;
          if (!apiKey || !latitude || !longitude) {
            // Fallback to assistant's reply if we don't have a weather API key or location
            return res.json({
              type: 'weather',
              userInput: gemResult.userInput,
              response: gemResult.response||"I couldnt fetch the weather right now plz check your location  permission and try again",
            });
          }

          const weatherRes = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
            params: {
              lat: latitude,
              lon: longitude,
              units: 'metric',
              appid: apiKey,
            }
          });

          const w = weatherRes.data;
          const desc = w.weather && w.weather[0] ? w.weather[0].description : '';
          const temp = w.main ? Math.round(w.main.temp) : '';
          const feels = w.main ? Math.round(w.main.feels_like) : '';
          const humidity=w.main?.humidity || 'N/A';
          const windspeed=w.wind?.speed ||'N/A';
          const locationName = city || (w.name ? w.name : 'your area');

          const message = `The current weather in ${locationName} is ${desc} with a temperature of ${temp}°C, feels like ${feels}°C.Humidity is ${humidity}%, and wind  speed is ${windspeed} m/s`;
          return res.json({
            type: 'weather',
            userInput: gemResult.userInput,
            response: message,
          });
        } catch (err) {
          console.error('Error fetching weather:', err.message);
          return res.json({
            type: 'weather',
            userInput: gemResult.userInput,
            response: gemResult.response || "I couldn't fetch the weather right now.",
          });
        }

      
      case 'get-date':
        return res.json({
          type,
          userInput:gemResult.userInput,
          response:`Today is ${moment().format("MMMM Do YYYY")}`,
         
        });
      case 'get-time':
        return res.json({
          type,
          userInput:gemResult.userInput,
          response:`The current time is ${moment().format("h:mm:ss a")}`,
        });
        case 'get-day':
        return res.json({
          type,
          userInput:gemResult.userInput,
          response:`Today is ${moment().format("dddd")}`,
        });
        case 'get-month':
        return res.json({
          type,
          userInput:gemResult.userInput,
          response:`This month is ${moment().format("MMMM")}`,
        });
        case 'general':
      case 'google-search':
        try{

        }
        catch(error)
        {
          
        }
      case 'youtube-search':
      case 'wikipedia-search':
      case 'news-search':
      case 'youtube-play':
      case 'advice':
      case 'quote':
      case 'calculator-open':
      case 'instagram-open':
      case 'facebook-open':
      case 'story-tell':
      case 'snapchat-open':
      case 'email-open':
      case 'whatsapp-open':
      case 'poem-tell':
      case 'spotify-open':
      case 'google-maps':
      case 'spotify-play':
      case 'linkedin-open':
      case 'twitter-open':
      case 'github-open':
      case 'pinterest-open':
      case 'call-contact':
      case 'send-message':
      case 'read-messages':
      case 'open-app':
      case 'alarm-set':
      case 'talk-to-me':
      case 'test':
      case 'fluency-test':
      case 'interview-practice':
return res.json({
  type,
  userInput:gemResult.userInput,
   response:gemResult.response,

});
default: 
    return res.status(400).json({response:"sorry, I couldn't understand that. Could you please rephrase?"});
    }
  }
  catch(error)
  {
    console.error("Error in askToAssistant:", error.message);
    return res.status(500).json({message:"Internal server error"})
  }
}