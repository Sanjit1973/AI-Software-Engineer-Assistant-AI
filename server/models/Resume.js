const mongoose = require("mongoose");


const resumeSchema = new mongoose.Schema({

    userId:{
        type:String,
        required:false
    },


    fileName:{
        type:String
    },


    analysis:{
        type:String
    },


    createdAt:{
        type:Date,
        default:Date.now
    }


});


module.exports = mongoose.model(
    "Resume",
    resumeSchema
);