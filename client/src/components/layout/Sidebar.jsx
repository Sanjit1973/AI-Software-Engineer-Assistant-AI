import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../firebase";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  MessageSquare,
  Code2,
  Bug,
  FileText,
  Database,
  GitBranch,
  LogOut,
  User,
  History
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";


const Sidebar = () => {

  const navigate = useNavigate();
  const location = useLocation();


  const [user,setUser] = useState(null);


useEffect(()=>{

const unsubscribe = onAuthStateChanged(
auth,
(currentUser)=>{
  setUser(currentUser);
}
);


return unsubscribe;

},[]);


  const menu = [

    {
      name:"Dashboard",
      icon:<LayoutDashboard size={20}/>,
      path:"/dashboard"
    },

    {
      name:"AI Chat",
      icon:<MessageSquare size={20}/>,
      path:"/chat"
    },

    {
      name:"Code Generator",
      icon:<Code2 size={20}/>,
      path:"/code-generator"
    },

    {
      name:"Bug Fixer",
      icon:<Bug size={20}/>,
      path:"/bug-fixer"
    },

    {
      name:"Resume Analyzer",
      icon:<FileText size={20}/>,
      path:"/resume"
    },

    {
      name:"SQL Generator",
      icon:<Database size={20}/>,
      path:"/sql"
    },

    {
      name:"GitHub Analyzer",
      icon:<GitBranch size={20}/>,
      path:"/github"
    },

    {
      name:"Resume History",
      icon:<History size={20}/>,
      path:"/resume-history"
    }

  ];



  // const handleLogout = ()=>{


  //   localStorage.removeItem("user");
  //   localStorage.removeItem("token");


  //   navigate("/");


  // };

  const handleLogout = async()=>{

try{

await signOut(auth);

alert("Logout Successful 🚀");

navigate("/");


}
catch(error){

console.log(error);

}

};




  return (


<div className="
relative
w-72
min-h-screen
bg-slate-950
text-white
p-6
border-r
border-slate-800
flex
flex-col
">



{/* Logo */}

<h1 className="
text-2xl
font-bold
text-cyan-400
mb-10
">

🚀 CodePilot AI

</h1>





{/* Menu */}

<div className="space-y-3 flex-1">


{

menu.map((item,index)=>(


<button

key={index}

onClick={()=>navigate(item.path)}

className={`
w-full
flex
items-center
gap-3
p-3
rounded-xl
transition
duration-300

${
location.pathname === item.path

?

"bg-cyan-400 text-black shadow-lg shadow-cyan-400/20"

:

"hover:bg-slate-800 text-slate-300"

}

`}

>


{item.icon}

<span>

{item.name}

</span>


</button>


))

}


</div>





{/* User Profile */}

<div className="
bg-slate-900
border
border-slate-800
rounded-2xl
p-4
mb-4
">


<div className="
flex
items-center
gap-3
">


<div className="
bg-cyan-400
text-black
p-2
rounded-full
">

<User size={20}/>

</div>



<div>

<h3 className="
font-bold
">

{user?.email?.split("@")[0] || "Developer"}

</h3>

<p className="
text-xs
text-slate-400
">

AI Developer

</p>


</div>


</div>


</div>






{/* Logout */}

<button

onClick={handleLogout}

className="
flex
items-center
gap-3
p-3
rounded-xl
text-red-400
hover:bg-red-500/10
transition
w-full
"


>


<LogOut size={20}/>


Logout


</button>





</div>


  )

}


export default Sidebar;






