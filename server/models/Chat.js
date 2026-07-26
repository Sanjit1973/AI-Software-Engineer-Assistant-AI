const mongoose = require("mongoose");


const chatSchema = new mongoose.Schema({

    userId:{
        type:String,
        required:true
    },


    role:{
        type:String,
        required:true
    },


    message:{
        type:String,
        required:true
    },


    reply:{
        type:String
    }

},
{
    timestamps:true
});


module.exports = mongoose.model(
"Chat",
chatSchema
);