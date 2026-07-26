const express = require("express");
const router = express.Router();
const axios = require("axios");

require("dotenv").config();



// ================= CODE GENERATOR =================

router.post("/code", async(req,res)=>{


    try{


        const {prompt, language} = req.body;



        const response = await axios.post(

        "https://openrouter.ai/api/v1/chat/completions",

        {

        model:"meta-llama/llama-3.1-8b-instruct",
        max_tokens:1000,
        temperature:0.7,


        messages:[

        {
        role:"system",

        content:
        `
You are an expert software developer.

Generate clean production level code.

Always provide:
1. Code
2. Explanation
3. Time Complexity
`
        },


        {
        role:"user",

        content:
        `
Generate ${language} code for:

${prompt}
`
        }

        ]

        },


        {

        headers:{

        Authorization:
        `Bearer ${process.env.OPENROUTER_API_KEY}`,

        "Content-Type":"application/json"

        }

        }

        );



        res.json({

            reply:
            response.data.choices[0].message.content

        });



    }
    catch(error){


        console.log(
            error.response?.data || error.message
        );


        res.status(500).json({

            message:"Code generation failed"

        });


    }


});







// ================= BUG FIXER =================


router.post("/bug-fix", async(req,res)=>{


    try{


        const {language, bug} = req.body;



        const response = await axios.post(

        "https://openrouter.ai/api/v1/chat/completions",

        {


        model:"deepseek/deepseek-chat-v3-0324",



        messages:[


        {

        role:"system",

        content:
        `
You are an expert debugging engineer.

Analyze the given bug or code.

Always provide:

1. Bug Explanation
2. Root Cause
3. Fixed Code
4. Solution Explanation
`
        },


        {

        role:"user",

        content:
        `
Programming Language:
${language}


Find and fix this bug:

${bug}
`
        }


        ]

        },


        {

        headers:{

        Authorization:
        `Bearer ${process.env.OPENROUTER_API_KEY}`,


        "Content-Type":"application/json"

        }

        }

        );




        res.json({

            reply:
            response.data.choices[0].message.content

        });



    }
    catch(error){


        console.log(
            error.response?.data || error.message
        );


        res.status(500).json({

            message:"Bug fixing failed"

        });


    }


});



// SQL GENERATOR ROUTE

router.post("/sql", async(req,res)=>{


try{


const {prompt,database} = req.body;



const response = await axios.post(


"https://openrouter.ai/api/v1/chat/completions",


{

model:"deepseek/deepseek-chat-v3-0324",


messages:[


{
role:"system",

content:
`
You are an expert SQL database engineer.

Generate professional database queries.

Always provide:

1. SQL Query
2. Explanation
3. Optimization tips

Database:
${database}
`
},



{
role:"user",

content:
`
Generate SQL for:

${prompt}
`
}



]


},



{

headers:{


Authorization:
`Bearer ${process.env.OPENROUTER_API_KEY}`,


"Content-Type":"application/json"


}


}


);



res.json({

reply:
response.data.choices[0].message.content

});



}
catch(error){


console.log(
error.response?.data || error.message
);



res.status(500).json({

message:"SQL generation failed"

});


}


});





module.exports = router;