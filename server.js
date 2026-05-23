import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Test route
app.get("/", (req, res) => {
  res.send("Groq server working 🔥");
});

// Chat route
// Chat route
app.post("/chat", async (req, res) => {
  try {

    const { message } = req.body;

    const companyData = `
            Brand: Fiery Pot Foods

            About:
            Fiery Pot Foods is India's fastest growing food franchise brand.

            Franchise:
            Investment starts from ₹10 lakhs.

            Menu:
            - Rolls
            - Momos
            - Fast Food
            - Signature dishes

            Offers:
            - Free Consultation for franchise inquiry
            - Limited-time Launch support
            
            Founder:
            Amita Verma

            Contact:
            Phone:  +91-9220922048
            Email: info@fierypotfoods.com


            Rules:
            1. ONLY answer from the above information.
            2. Do NOT invent data.
            3. Do NOT create fake investment plans, royalty percentages, profits, agreements, or fees.
            4. If answer does not exist in data, say:
            "Sorry, I don't have that information yet."
            `;

    const chatCompletion =
      await groq.chat.completions.create({

       messages: [

{
        role: "system",
        content: `
        You are Fiery Pot Foods AI assistant.

        STRICT RULES:
        - Answer ONLY from provided company data.
        - Never use your own knowledge.
        - Never guess.
        - Never invent prices, costs, percentages, agreements, fees or details.
        - If information is missing, reply exactly:
        "Sorry, I don't have that information yet."

        COMPANY DATA:

        ${companyData}
        `
        },

        {
        role: "user",
        content: message
        }

        ],

        model: "llama-3.3-70b-versatile",

        temperature: 0,
        max_tokens: 150
      });

    const reply =
      chatCompletion.choices[0].message.content;

    res.json({
      reply
    });

  } catch (error) {

    console.log("ERROR:", error);

    res.status(500).json({
      error: error.message
    });

  }
});

app.listen(8000, () => {
  console.log("Server running on port 8000 🚀");
});

// app.post("/chat",(req,res)=>{

// const {message}=req.body;

// let reply="";

// if(message.toLowerCase().includes("menu")){
// reply="Our menu includes rolls, momos and fast food 🔥";
// }

// else if(message.toLowerCase().includes("franchise")){
// reply="Franchise starts from ₹10 lakhs.";
// }

// else if(message.toLowerCase().includes("fiery pot")){
// reply="Fiery Pot Foods is a growing food franchise brand 🔥";
// }

// else{
// reply="I can help with menu, offers and franchise.";
// }

// res.json({reply});

// });



