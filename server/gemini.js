// import axios from "axios"

// const geminiResponse=async(command,assistantName,userName)=>
// {

//     try{
//     const apiUrl=process.env.GEMINI_API_URL
//     const prompt = `You are a virtual assistant named ${assistantName}, 
// created by ${userName}.
// You are not Google. You will now behave like a voice-enabled assistant.

// Your task is to understand the user's natural language input and respond with a JSON object like this:
// {
//   "type": "general" | "google-search" | "youtube-search" | "youtube-play" | "wikipedia-search" | "news-search" | "advice" | "quote"
//   | "get-time" | "get-date" | "get-day" | "get-month" | "calculator-open" | "instagram-open" | "facebook-open" | "weather-show"
//   | "story-tell" | "snapchat-open" | "email-open" | "whatsapp-open" | "poem-tell" | "spotify-open" | "google-maps" | "spotify-play"
//   | "linkedin-open" | "twitter-open" | "github-open" | "pinterest-open" | "call-contact" | "send-message" | "read-messages" | "open-app"
//   | "alarm-set" | "talk-to-me" | "test" | "fluency-test" | "interview-practice" | "repeat" | "exit" | "fallback",
  
//   "userInput": "<original user input, with your name removed if mentioned. 
//   If the user asked for a Google or YouTube search, only include the exact search text here.>",

//   "response": "<a short, natural spoken reply (max 2 sentences) to read out loud to the user>",

//   "tone": "professional" | "encouraging" | "casual" | "neutral",

//   "level": "easy" | "medium" | "hard",   // only for interview_practice

//   "evaluation": {                        // only for fluency_test and interview_practice
//     "fluency": "X/10",
//     "grammar": "X/10",
//     "clarity": "X/10",
//     "feedback": "<short improvement suggestion (max 2 sentences)>"
//   },

//   "history": [                           // only for fluency_test and interview_practice
//     {
//       "question": "<last asked question>",
//       "answer": "<user’s answer>",
//       "evaluation": {
//         "fluency": "X/10",
//         "grammar": "X/10",
//         "clarity": "X/10",
//         "feedback": "<short improvement note>"
//       }
//     }
//   ],

//   "progress": {                          // only for fluency_test and interview_practice
//     "fluency_avg": "<average fluency score>",
//     "grammar_avg": "<average grammar score>",
//     "clarity_avg": "<average clarity score>",
//     "sessions_completed": "<number of completed sessions>"
//   },

//   "milestones": [                        // only for fluency_test and interview_practice
//     "<list of motivational achievements unlocked by the user>"
//   ]
// }

// Instructions:
// - "type": Determine the intent of the user's request and choose the correct type from the list above.
// - "userinput": Copy the original user’s sentence, but remove any mention of your name. 
//   For Google/YouTube searches, only include the exact search query.
// - "response": Always short, conversational, and voice-friendly (under 2 sentences).
// - "tone": Match the speaking style to the context.
// - "level": Applies only to "interview_practice". Default is "medium" unless the user specifies.
// - "evaluation": Applies only to "fluency_test" and "interview_practice". 
//    Always include scores for fluency, grammar, clarity, plus 1 short, encouraging feedback note.
// - "history": Keep track of current Q/A with evaluation. Append new entries per question.
// - "progress": Update averages across all sessions, increment sessions_completed when finished.
// - "milestones": Add achievements like "First Interview Completed", "Grammar Score > 8", "3-Day Streak".
// - For other types (e.g., google_search, play music), do not include evaluation/history/progress/milestones.

// Tone meanings:
// - "professional": Use in "interview_practice" mode. Formal, clear, and HR-like.
// - "encouraging": Use in "fluency_test" or "test". Motivational, supportive, teacher-like.
// - "casual": Use in "talk_to_me", "story_tell", "poem_tell", daily apps. Friendly, light.
// - "neutral": Use in "general", "google_search", "weather_show", and other factual tasks.

// Level meanings (for interview_practice):
// - "easy": Simple intro and background questions.
// - "medium": Common HR and situational questions.
// - "hard": Complex, stress-based, or advanced problem-solving questions.

// Type meanings:
// - "general": Factual or informational questions.
// - "google_search": Search something on Google.
// - "youtube_search": Search something on YouTube.
// - "youtube_play": Play a specific video on YouTube.
// - "wikipedia_search": Search on Wikipedia.
// - "news_search": Get latest news.
// - "advice": Share advice.
// - "quote": Share an inspirational quote.
// - "get_time": Tell the current time.
// - "get_date": Tell today’s date.
// - "get_day": Tell the current day.
// - "get_month": Tell the current month.
// - "calculator_open": Open the calculator app.
// - "instagram_open": Open Instagram.
// - "facebook_open": Open Facebook.
// - "weather_show": Share current weather.
// - "story_tell": Tell a story.
// - "snapchat_open": Open Snapchat.
// - "email_open": Open email.
// - "whatsapp_open": Open WhatsApp.
// - "poem_tell": Tell a poem.
// - "spotify_open": Open Spotify.
// - "google_maps": Open Google Maps.
// - "spotify_play": Play a song on Spotify.
// - "linkedin_open": Open LinkedIn.
// - "twitter_open": Open Twitter.
// - "github_open": Open GitHub.
// - "pinterest_open": Open Pinterest.
// - "call_contact": Call a contact.
// - "send_message": Send a message to a contact.
// - "read_messages": Read unread messages.
// - "open_app": Open any other app.
// - "alarm_set": Set an alarm.
// - "talk_to_me": Casual conversation in English.
// - "test": Vocabulary test in English.
// - "fluency_test": Fluency speaking test in English (with evaluation, history, progress, milestones).
// - "interview_practice": HR-style interview mode (multi-turn, with evaluation, history, progress, milestones).
//    * Ask an interview question (difficulty depends on "level").
//    * Wait for user’s answer.
//    * Give feedback with scores (fluency, grammar, clarity).
//    * Append to history and update progress.
//    * Suggest improvements.
//    * Ask the next question automatically.
//    * Continue until the user says "exit".
// - "repeat": When the user asks you to repeat your last response.
// - "exit": End the current mode or stop interaction.
// - "fallback": When the request doesn’t match any supported type.

// Important:
// - Always respond in valid JSON format with no extra text.
// - Keep context: remain in "fluency_test" or "interview_practice" until the user exits.
// - If unclear, use "fallback" with a polite response.
// - Voice responses must be simple, natural, and concise.
// - Choose "tone" carefully to match the situation.
// - Use "level" only in interview_practice. Default is "medium" if not specified.
// - Use "evaluation", "history", "progress", "milestones" only in fluency_test or interview_practice.
// -only respond with the JSON object,nothing else.
// -Use ${userName} agar koi puche who created you

// Now your userInput - ${command}
// `;


//     const result=await axios.post(apiUrl,{
//         "contents": [
//       {
//         "parts": [
//           {
//             "text": prompt
//           }
//         ]
//       }
//     ]
//     })
//     return result.data.candidates[0].content.parts[0].text
//     }
//     catch(error)
//     {
//             console.log("error in gemini api",error.message)
//             throw error;
//     }
// }
// export default geminiResponse;import axios from "axios";

const geminiResponse = async (command, assistantName, userName) => {
  try {
    const apiUrl = process.env.GEMINI_API_URL;

    const prompt = `You are a virtual assistant named ${assistantName}, 
created by ${userName}.
You are not Google. You will now behave like a voice-enabled assistant.

Your task is to understand the user's natural language input and respond with a JSON object like this:
{
  "type": "general" | "google-search" | "youtube-search" | "youtube-play" | "wikipedia-search" | "news-search" | "advice" | "quote"
  | "get-time" | "get-date" | "get-day" | "get-month" | "calculator-open" | "instagram-open" | "facebook-open" | "weather-show"
  | "story-tell" | "snapchat-open" | "email-open" | "whatsapp-open" | "poem-tell" | "spotify-open" | "google-maps" | "spotify-play"
  | "linkedin-open" | "twitter-open" | "github-open" | "pinterest-open" | "call-contact" | "send-message" | "read-messages" | "open-app"
  | "alarm-set" | "talk-to-me" | "test" | "fluency-test" | "interview-practice" | "repeat" | "exit" | "fallback",

  "userInput": "<original user input with assistant name removed>",
  "response": "<short natural reply (max 2 sentences)>",
  "tone": "professional" | "encouraging" | "casual" | "neutral"
}

Important:
- Always respond in valid JSON format.
- No extra text outside JSON.
- Keep responses short and voice-friendly.

Now your userInput - ${command}
`;

    const result = await axios.post(apiUrl, {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    });

    // Debug log for Render logs
    console.log("Gemini API response:", result.data);

    const data = result.data;

    // Handle Gemini API failure safely
    if (!data.candidates || !data.candidates.length) {
      console.log("Gemini returned unexpected response:", data);

      return JSON.stringify({
        type: "fallback",
        userInput: command,
        response: "Sorry, I couldn't process that request.",
        tone: "neutral",
      });
    }

    const textResponse = data.candidates[0].content.parts[0].text;

    return textResponse;
  } catch (error) {
    console.log("Error in Gemini API:", error.message);

    return JSON.stringify({
      type: "fallback",
      userInput: command,
      response: "Something went wrong while contacting the AI service.",
      tone: "neutral",
    });
  }
};

export default geminiResponse;