import { auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router-dom";


const Dashboard = () => {


const navigate = useNavigate();
const [user] = useAuthState(auth);



const features = [

{
title:"AI Chat",
desc:"Chat with AI Software Engineer Assistant",
icon:"🤖",
path:"/chat"
},

{
title:"Code Generator",
desc:"Generate production ready code",
icon:"💻",
path:"/code-generator"
},

{
title:"Bug Fixer",
desc:"Debug and fix programming errors",
icon:"🐞",
path:"/bug-fixer"
},

{
title:"Resume Analyzer",
desc:"Analyze ATS score and improve resume",
icon:"📄",
path:"/resume-analyzer"
},

{
title:"SQL Generator",
desc:"Generate optimized database queries",
icon:"🗄️",
path:"/sql-generator"
},

{
title:"GitHub Analyzer",
desc:"Review repositories using AI",
icon:"🔗",
path:"/github"
}

];



const stats=[

{
title:"AI Tools",
value:"6+",
desc:"Available Features",
icon:"⚡"
},

{
title:"AI Models",
value:"AI",
desc:"Powered Assistant",
icon:"🧠"
},

{
title:"Status",
value:"Online",
desc:"All Systems Running",
icon:"🟢"
}

];



return (

<div className="text-white">



{/* Welcome */}

<div className="
bg-gradient-to-r
from-slate-900
via-slate-900
to-cyan-950
border
border-slate-800
rounded-3xl
p-8
shadow-xl
">


<h1 className="
text-4xl
font-bold
text-cyan-400
">

Welcome back, {user?.email?.split("@")[0] || "Developer"} 🚀

</h1>


<p className="
text-slate-400
mt-3
text-lg
">

Your AI Software Engineer Assistant is ready to build, debug and analyze.

</p>


<div className="
mt-5
inline-flex
bg-cyan-400/10
text-cyan-400
px-4
py-2
rounded-xl
text-sm
">

✨ AI System Active

</div>


</div>





{/* Stats */}

<div className="
grid
grid-cols-1
md:grid-cols-3
gap-6
mt-8
">


{
stats.map((item,index)=>(


<div

key={index}

className="
bg-slate-900
border
border-slate-800
rounded-2xl
p-6
hover:border-cyan-400
hover:shadow-lg
hover:shadow-cyan-400/10
transition
duration-300
"

>


<div className="text-4xl">

{item.icon}

</div>


<h2 className="
text-3xl
font-bold
text-cyan-400
mt-4
">

{item.value}

</h2>


<h3 className="
font-semibold
mt-2
">

{item.title}

</h3>


<p className="
text-slate-400
text-sm
">

{item.desc}

</p>


</div>


))

}


</div>






{/* Workspace */}


<h2 className="
text-2xl
font-bold
mt-10
mb-5
">

🚀 AI Workspace

</h2>




<div className="
grid
grid-cols-1
md:grid-cols-2
xl:grid-cols-3
gap-6
">


{

features.map((item,index)=>(


<div

key={index}

onClick={()=>navigate(item.path)}

className="
bg-slate-900
border
border-slate-800
rounded-2xl
p-6
cursor-pointer
hover:border-cyan-400
hover:-translate-y-2
hover:shadow-xl
hover:shadow-cyan-400/10
transition
duration-300
"


>



<div className="
text-5xl
">

{item.icon}

</div>



<h3 className="
text-xl
font-bold
mt-5
">

{item.title}

</h3>



<p className="
text-slate-400
mt-2
">

{item.desc}

</p>



<button

onClick={(e)=>{

e.stopPropagation();

navigate(item.path);

}}

className="
mt-5
bg-cyan-400/10
text-cyan-400
px-4
py-2
rounded-lg
text-sm
font-semibold
hover:bg-cyan-400
hover:text-black
transition
"

>

Open Tool →

</button>



</div>


))


}


</div>







{/* Activity */}


<div className="
mt-10
bg-slate-900
border
border-slate-800
rounded-2xl
p-6
">


<h2 className="
text-2xl
font-bold
mb-5
">

📌 Recent Activity

</h2>



<div className="
space-y-4
">


<div className="
bg-slate-800/70
border
border-slate-700
p-4
rounded-xl
hover:border-cyan-400
transition
">

🤖 AI Chat session completed

</div>



<div className="
bg-slate-800/70
border
border-slate-700
p-4
rounded-xl
hover:border-cyan-400
transition
">

📄 Resume analyzed successfully

</div>



<div className="
bg-slate-800/70
border
border-slate-700
p-4
rounded-xl
hover:border-cyan-400
transition
">

🔗 GitHub repository reviewed

</div>


</div>


</div>



</div>

);


};


export default Dashboard;