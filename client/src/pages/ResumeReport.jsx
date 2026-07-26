import { useLocation } from "react-router-dom";


const ResumeReport = () => {


const {state} = useLocation();


const resume = state?.resume;



if(!resume){

return (

<div className="text-white">

<h1 className="text-3xl text-red-400">

No Report Found ❌

</h1>

</div>

);

}




let analysis = resume.analysis;



try{

analysis = analysis
.replace(/```json/g,"")
.replace(/```/g,"")
.trim();


analysis = JSON.parse(analysis);


}

catch(error){

console.log(error);

}




return (

<div className="text-white">


<h1 className="
text-4xl
font-bold
text-cyan-400
">

🤖 Resume AI Report

</h1>




<div className="
mt-8
space-y-5
">



<div className="
bg-slate-900
border
border-slate-800
rounded-xl
p-5
">


<h2 className="text-cyan-400 text-xl font-bold">

📊 ATS Score

</h2>


<p className="text-5xl font-bold mt-3">

{analysis.atsScore}/100

</p>


</div>





<div className="
bg-slate-900
border
border-slate-800
rounded-xl
p-5
">

<h2 className="text-green-400 text-xl font-bold">

🛠 Skills Found

</h2>


<ul className="mt-3 list-disc ml-5">

{
analysis.skillsFound?.map((skill,index)=>(

<li key={index}>
{skill}
</li>

))
}

</ul>


</div>





<div className="
bg-slate-900
border
border-slate-800
rounded-xl
p-5
">

<h2 className="text-red-400 text-xl font-bold">

⚠️ Missing Skills

</h2>


<ul className="mt-3 list-disc ml-5">

{
analysis.missingSkills?.map((skill,index)=>(

<li key={index}>
{skill}
</li>

))
}

</ul>


</div>





<div className="
bg-slate-900
border
border-slate-800
rounded-xl
p-5
">

<h2 className="text-cyan-400 text-xl font-bold">

💪 Strengths

</h2>


<ul className="mt-3 list-disc ml-5">

{
analysis.strengths?.map((item,index)=>(

<li key={index}>
{item}
</li>

))
}

</ul>


</div>





<div className="
bg-slate-900
border
border-slate-800
rounded-xl
p-5
">

<h2 className="text-yellow-400 text-xl font-bold">

🚀 Suggestions

</h2>


<ul className="mt-3 list-disc ml-5">

{
analysis.suggestions?.map((item,index)=>(

<li key={index}>
{item}
</li>

))
}

</ul>


</div>



</div>


</div>

);

};


export default ResumeReport;