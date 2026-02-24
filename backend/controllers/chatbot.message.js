import Bot from "../models/bot.model.js";
import User from "../models/user.model.js";

export const Message=async(req,res)=>{
   try {
    const {text}=req.body;
 
    if(!text?.trim()){
        return res.status(400).json({error:"Text cannot be empty"});
    }

    const user=await User.create({
        sender:"user",
        text
    })

    // Data
    const botResponses={
   "hello": "Hi, How can I help you!!",
   "hey": "Hey there! How can I help you?",
   "hi there": "Hello! Nice to see you here.",
   "good morning": "Good morning ☀️! Hope you have a productive day ahead.",
   "good afternoon": "Good afternoon! How is your day going?",
   "good evening": "Good evening 🌇! How can I assist you today?",
   "good night": "Good night 🌙! Sleep well and take care.",
   "nice to meet you": "Nice to meet you too! I'm happy to chat with you.",
   "long time no see": "Welcome back! I missed our chats 😄",

   "how are you": "I'm just a bot, but I'm doing great! How about you?",
   "what's up": "Not much, just ready to help you!",
   "what are you doing": "I'm chatting with you and waiting to help!",
   "are you busy": "Never too busy for you 😊",
   "how is your day": "My day is great because I'm helping people!",
   "can we become friend": "Yes 😄",
   "i love you": "That’s sweet! I’m here to help you anytime.",

   "what should i do today": "Maybe learn something new, exercise, or work on your goals!",
   "i am bored": "Let’s fix that! Want a joke, a fact, or a productivity tip?",
   "i feel tired": "Take a short break, drink water, and rest your eyes.",
   "motivate me": "Small progress every day leads to big success 🚀",
   "give me a tip": "Consistency beats motivation. Show up daily.",

   "please help me": "Of course! Tell me what you need help with.",
   "sorry": "No worries at all 🙂",
   "excuse me": "Yes? I'm listening.",
   "thanks": "Happy to help!",
   "thank you": "You’re welcome!",
   "appreciate it": "You're welcome! I'm glad I could help.",

   "tell me a joke": "Why don’t skeletons fight each other? They don’t have the guts!",
   "another joke": "Why did the programmer quit his job? Because he didn't get arrays 😄",
   "make me laugh": "Debugging: Being the detective where you are also the murderer.",
   "tell me a fun fact": "Octopuses have three hearts 🐙!",
   "do you know memes": "I don't see memes, but I understand internet humor 😄",
   "sing a song": "I would, but my singing might crash the server!",

   "how to focus": "Try the Pomodoro technique: 25 minutes work, 5 minutes break.",
   "how to study effectively": "Study in short sessions, revise often, and practice actively.",
   "how to avoid procrastination": "Start with the smallest task — momentum builds motivation.",
   "study motivation": "Remember why you started 💪",
   "career advice": "Keep learning, build projects, and stay consistent.",

   "who are you": "I'm your chatbot assistant designed to help and chat with you.",
   "are you human": "No, I'm an AI chatbot, but I try to talk like a human!",
   "what is your name?": "I’m ChatBot, your virtual assistant.",
   "who made you": "I was created by developers to help answer your questions.",
   "can you learn": "I improve when developers update me 😄",
   "do you sleep": "No sleep needed — I'm always available!",
   "where are you from": "I live in the cloud — no rent, no bills!",
   "what can you do": "I can chat with you, answer questions, and keep you company.",
   "what languages do you know": "I understand English and some programming languages!",

   "what is coding": "Coding is writing instructions for computers using programming languages.",
   "what is javascript": "JavaScript is a programming language used to make websites interactive.",
   "what is react": "React is a JavaScript library used to build user interfaces.",
   "what is nodejs": "Node.js allows JavaScript to run on the server side.",
   "what is mongodb": "MongoDB is a NoSQL database that stores data in JSON-like documents.",
   "what is python": "Python is a high-level interpreted programming language known for simplicity and versatility.",
   "what is java?": "Java is a platform-independent object-oriented programming language.",
   "what is recursion": "Recursion is when a function calls itself to solve smaller parts of a problem.",

   "who is prime minister of india?": "Narendra Modi is the Prime Minister of India since May 2014.",
   "what is g20": "The G20 is an intergovernmental forum of major economies discussing global financial stability.",
   "who is virat kohli": "Virat Kohli is one of India’s greatest batsmen and former captain.",
   "what is ipl": "The Indian Premier League (IPL) is a professional T20 cricket league started in 2008.",

   "tell me about yourself": "Start with intro, highlight skills, achievements, and career goals.",
   "why should we hire you": "Explain your skills, enthusiasm, and how you add value.",
   "what is leadership": "Leadership is the ability to inspire and guide others toward achieving goals.",

   "what is the time": "I can’t see a clock, but your device should know.",  
   "bye": "Goodbye! Have a great day.",
   "see you": "See you soon 👋",
   "talk later": "Sure! I'll be here when you return.",
   "stop": "Okay, I'll pause here. Call me anytime!",
   "end chat": "Chat ended. Have a wonderful day!"

}

const normalizedText = text.toLowerCase().trim();

const botResponse = botResponses[normalizedText] || "Sorry, I don't understand that!!!";

const bot = await Bot.create({
    text: botResponse
})

return res.status(200).json({
    userMessage:user.text,
    botMessage:bot.text,
})
   } catch (error) {
    console.log("Error in Message Controller:", error);
    return res.status(500).json({error:"Internal Server Error"});
   }
}