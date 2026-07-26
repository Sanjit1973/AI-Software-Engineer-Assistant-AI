const express = require("express");
const router = express.Router();
const axios = require("axios");

const Chat = require("../models/Chat");

require("dotenv").config();



// ===============================
// AI CHAT + SAVE CHAT
// POST /api/chat
// ===============================

router.post("/", async(req,res)=>{


try{


const {message,userId} = req.body;



if(!message){

return res.status(400).json({

message:"Message required"

});

}




const response = await axios.post(

"https://openrouter.ai/api/v1/chat/completions",

{

model:"meta-llama/llama-3.1-8b-instruct",

max_tokens:300,
temperature:0.7,

messages:[


{
role:"system",

content:
`
You are CodePilot AI.

You are an expert software engineer assistant.

Help users with:
- Programming
- Debugging
- DSA
- Projects
- Development questions

Give clear and useful answers.
`
},


{
role:"user",

content:message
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





const reply =
response.data.choices[0].message.content;





// SAVE CHAT IN MONGODB

// SAVE USER MESSAGE

await Chat.create({

userId:userId || "guest",

role:"user",

message:message

});


// SAVE AI RESPONSE

await Chat.create({

userId:userId || "guest",

role:"ai",

message:reply

});



res.json({

reply:reply

});



}
catch(error){


console.log(

error.response?.data || error.message

);



res.status(500).json({

message:"Server error"

});


}



});









// ===============================
// GET CHAT HISTORY
// GET /api/chat/:userId
// ===============================


router.get("/:userId", async(req,res)=>{


try{


const chats = await Chat.find({

userId:req.params.userId

})

.sort({

createdAt:1

});



res.json(chats);



}
catch(error){


res.status(500).json({

message:error.message

});


}


});








// ===============================
// DELETE CHAT HISTORY
// DELETE /api/chat/:userId
// ===============================


router.delete("/:userId", async(req,res)=>{


try{


await Chat.deleteMany({

userId:req.params.userId

});



res.json({

message:"Chat history deleted"

});


}
catch(error){


res.status(500).json({

message:error.message

});


}


});





module.exports = router;