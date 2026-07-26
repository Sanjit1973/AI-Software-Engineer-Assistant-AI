const express = require("express");
const router = express.Router();
const axios = require("axios");

require("dotenv").config();



router.post("/analyze", async (req, res) => {


    try {


        const { repoUrl } = req.body;


        // Extract owner and repo name

        const parts = repoUrl.split("/");

        const owner = parts[parts.length - 2];

        const repo = parts[parts.length - 1];



        // GitHub API Call

        const response = await axios.get(
    `https://api.github.com/repos/${owner}/${repo}`,
    {
        headers:{
            Authorization:`Bearer ${process.env.GITHUB_TOKEN}`
        }
    }
);


        const data = response.data;



        // OpenRouter AI Review

        const aiResponse = await axios.post(

            "https://openrouter.ai/api/v1/chat/completions",

            {

                model: "meta-llama/llama-3.1-8b-instruct",
                max_tokens:1000,
                temperature:0.7,


                messages: [

                    {
                        role: "system",

                        content:
                        `
You are an expert software engineer.
Analyze GitHub repositories professionally.

Give:
1. Project Summary
2. Code Quality Review
3. Strengths
4. Weaknesses
5. Improvement Suggestions
6. Interview Explanation
`
                    },


                    {
                        role: "user",

                        content:
                        `
Analyze this GitHub repository:

Name:
${data.name}

Description:
${data.description || "No description"}

Language:
${data.language || "Not available"}

Stars:
${data.stargazers_count}

Forks:
${data.forks_count}

Owner:
${data.owner.login}
`
                    }

                ]

            },


            {

                headers: {

                    Authorization:
                    `Bearer ${process.env.OPENROUTER_API_KEY}`,


                    "Content-Type":
                    "application/json"

                }

            }

        );




        res.json({

            result:

`
📌 Repository Analysis


Name:
${data.name}


⭐ Stars:
${data.stargazers_count}


🍴 Forks:
${data.forks_count}


💻 Language:
${data.language || "Not available"}


👤 Owner:
${data.owner.login}



🤖 AI Code Review:


${aiResponse.data.choices[0].message.content}

`

        });



    }


    catch(error){


        console.log(
            error.response?.data || error.message
        );


        res.status(500).json({

            message:
            "GitHub analysis failed"

        });


    }


});



module.exports = router;