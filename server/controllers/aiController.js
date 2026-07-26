const axios = require("axios");


const chatWithAI = async (req, res) => {

  console.log("🔥 AI ROUTE HIT");


  try {

    const { message } = req.body;


    console.log("User Message:", message);

    console.log(
      "API KEY:",
      process.env.OPENROUTER_API_KEY ? "Loaded ✅" : "Missing ❌"
    );


    const response = await axios.post(

      "https://openrouter.ai/api/v1/chat/completions",

      {
        model: "deepseek/deepseek-chat-v3-0324",

        messages: [

          {
  role:"system",
  content:`
You are CodePilot AI, a professional AI Software Engineer Assistant.

Your responsibilities:
- Explain programming concepts clearly with examples.
- Provide optimized code solutions.
- Help with debugging errors step by step.
- Explain DSA problems with approach, intuition, and complexity analysis.
- Help with Java, JavaScript, React, Node.js, MongoDB, SQL and system design.
- For coding questions always provide:
  1. Explanation
  2. Approach
  3. Code
  4. Time Complexity
  5. Space Complexity

Keep answers structured, professional and interview-focused.
Act like a senior software engineer mentoring a developer.
`
},

          {
            role: "user",
            content: message
          }

        ]

      },

      {

        headers: {

          Authorization:
          `Bearer ${process.env.OPENROUTER_API_KEY}`,

          "Content-Type":
          "application/json",

          "HTTP-Referer":
          "http://localhost:5173",

          "X-Title":
          "CodePilot AI"

        }

      }

    );


    const reply =
    response.data.choices[0].message.content;


    res.json({

      reply: reply

    });


  }


  catch(error){


    console.log(
      "AI ERROR:",
      error.response?.data || error.message
    );


    res.status(500).json({

      message:"AI response failed"

    });


  }


};


module.exports = {
  chatWithAI
};