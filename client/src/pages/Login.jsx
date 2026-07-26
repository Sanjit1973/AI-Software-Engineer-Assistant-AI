import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useState } from "react";
// import api from "../api/axios";
import { useNavigate } from "react-router-dom";


const Login = () => {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");


  const handleLogin = async(e)=>{
  e.preventDefault();

  try {

    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );


    alert("Login Successful 🚀");

    navigate("/dashboard");


  } 
  catch(error){

    alert(
      error.message
    );

  }

};

return (

<div className="
min-h-screen
bg-slate-950
flex
items-center
justify-center
text-white
">


<div className="
w-full
max-w-md
bg-slate-900
p-8
rounded-2xl
border
border-slate-700
shadow-xl
">


<h1 className="
text-3xl
font-bold
text-center
text-cyan-400
mb-2
">
🚀 CodePilot AI
</h1>


<p className="
text-center
text-gray-400
mb-8
">
AI Software Engineer Assistant
</p>



<form
onSubmit={handleLogin}
className="space-y-5"
>


<input

type="email"

placeholder="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

className="
w-full
p-3
rounded-xl
bg-slate-800
border
border-slate-700
outline-none
focus:border-cyan-400
"

/>



<input

type="password"

placeholder="Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

className="
w-full
p-3
rounded-xl
bg-slate-800
border
border-slate-700
outline-none
focus:border-cyan-400
"

/>



<button

type="submit"

className="
w-full
p-3
rounded-xl
bg-cyan-500
text-black
font-bold
hover:bg-cyan-400
transition
"

>

Login

</button>


</form>


</div>


</div>

)

}


export default Login;