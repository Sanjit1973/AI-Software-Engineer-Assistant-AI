// const express = require("express");

// const router = express.Router();

// const {
//   registerUser,
//   loginUser,
// } = require("../controllers/authController");


// // Register API
// router.post("/register", registerUser);


// // Login API
// router.post("/login", loginUser);


// module.exports = router;

const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");


router.post("/register", registerUser);

router.post("/login", loginUser);


router.get("/profile", protect, async (req,res)=>{
  res.json({
    message:"Profile fetched successfully",
    user:req.user
  });
});


// Delete Chat History

router.delete("/:userId", async(req,res)=>{

try{

await Chat.deleteMany({
 userId:req.params.userId
});


res.json({
message:"Chat deleted successfully"
});


}
catch(error){

res.status(500).json({
message:error.message
});

}

});


module.exports = router;