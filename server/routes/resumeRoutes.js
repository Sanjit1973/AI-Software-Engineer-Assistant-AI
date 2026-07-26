const Resume = require("../models/Resume");
const express = require("express");
const router = express.Router();

const multer = require("multer");
const pdf = require("pdf-parse");
const axios = require("axios");

require("dotenv").config();



const upload = multer({
    storage: multer.memoryStorage()
});





router.post(
"/analyze",
upload.single("resume"),
async(req,res)=>{


try{

    const userId = req.body.userId;
    const data = await pdf(req.file.buffer);


    const resumeText = data.text;



    const aiResponse = await axios.post(

    "https://openrouter.ai/api/v1/chat/completions",

    {

    model:"deepseek/deepseek-chat-v3-0324",

    messages:[


    {
    role:"system",

    content:
`
You are a professional ATS Resume Analyzer.

Analyze only:
- Technical skills
- Projects
- Internship
- Education
- Experience
- Certifications

Ignore:
- Declaration
- Personal information
- Footer text
- Signature

Do NOT rewrite the resume.
Do NOT create a new resume.

Return ONLY valid JSON.

Use exactly this format:

{
  "atsScore": "0-100",
  "skillsFound": [],
  "missingSkills": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": [],
  "interviewQuestions": []
}
`
},


{
role:"user",

content:
`
Analyze this resume for ATS evaluation.

IMPORTANT:
- Ignore declaration section.
- Ignore personal statements.
- Ignore signatures.
- Do not rewrite resume.
- Only analyze skills, projects, education and experience.

Resume Content:

${resumeText}

Return ONLY JSON.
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



let aiText = aiResponse.data.choices[0].message.content;




// Save Resume Analysis in MongoDB

await Resume.create({

userId:userId,

fileName:req.file.originalname,

analysis:aiText

});





res.json({

    result:aiText

});



}
catch(error){


console.log(
error.response?.data || error.message
);


res.status(500).json({

message:"Resume analysis failed"

});


}



});







// GET RESUME HISTORY

router.get(
"/history",
async(req,res)=>{


try{


const userId = req.query.userId;


const resumes = await Resume.find({

userId:userId

})
.sort({

createdAt:-1

});


res.json(resumes);


}
catch(error){


console.log(error);


res.status(500).json({

message:"History fetch failed"

});


}


});





module.exports = router;