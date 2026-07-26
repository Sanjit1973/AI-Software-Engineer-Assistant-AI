const resumeRoutes = require("./routes/resumeRoutes");
const aiCodeRoutes = require("./routes/aiCodeRoutes");
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const chatRoutes = require("./routes/chatRoutes");
const githubRoutes = require("./routes/githubRoutes");


dotenv.config();


connectDB();


const app = express();


app.use(cors());

app.use(express.json());



// Routes

app.use("/api/auth", authRoutes);

app.use("/api/chat", chatRoutes);

app.use("/api/github", githubRoutes);
app.use("/api/ai", aiCodeRoutes);
app.use("/api/resume", resumeRoutes);



app.get("/", (req,res)=>{

    res.send("🚀 AI Software Engineer Assistant API Running...");

});



const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{

    console.log(`✅ Server running on http://localhost:${PORT}`);

});