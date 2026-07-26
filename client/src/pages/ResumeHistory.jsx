import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const ResumeHistory = () => {


const [resumes,setResumes] = useState([]);

const [loading,setLoading] = useState(true);
const navigate = useNavigate();




const fetchHistory = async()=>{


try{


const res = await axios.get(

"http://localhost:5000/api/resume/history"

);

axios.get(
`http://localhost:5000/api/resume/history?userId=${userId}`
)


setResumes(res.data);



}
catch(error){

console.log(error);

}


setLoading(false);


};




useEffect(()=>{

fetchHistory();

},[]);






return (

<div className="text-white">


<h1 className="
text-4xl
font-bold
text-cyan-400
">

📄 Resume History

</h1>


<p className="
text-slate-400
mt-3
text-lg
">

Previous AI resume analysis reports.

</p>






<div className="
mt-8
space-y-5
">



{

loading ?

<h2>
Loading...
</h2>


:

resumes.length===0 ?

<h2 className="text-slate-400">
No Resume History Found
</h2>


:


resumes.map((resume,index)=>(


<div

key={resume._id}

className="
bg-slate-900
border
border-slate-800
rounded-2xl
p-6
"


>


<h2 className="
text-xl
font-bold
text-cyan-400
">

📄 {resume.fileName}

</h2>



<p className="
text-slate-400
mt-2
">

Date:
{" "}
{
new Date(resume.createdAt)
.toLocaleDateString()
}

</p>




<button

onClick={()=>{

navigate("/resume-report",{
state:{
resume:resume
}
})

}}

className="
mt-4
bg-cyan-400
text-black
font-bold
px-5
py-2
rounded-xl
"

>
View Report 🚀
</button>



</div>



))


}



</div>




</div>

);


};


export default ResumeHistory;




























