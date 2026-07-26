import { useState } from "react";
import axios from "axios";
import { Copy, Download } from "lucide-react";


const SQLGenerator = () => {


const [prompt,setPrompt] = useState("");

const [database,setDatabase] = useState("MySQL");

const [result,setResult] = useState("");

const [loading,setLoading] = useState(false);





const generateSQL = async()=>{


if(!prompt.trim()) return;



try{


setLoading(true);

setResult("");



const res = await axios.post(

"http://localhost:5000/api/ai/sql",

{

prompt,
database

}

);



setResult(res.data.reply);



}
catch(error){


console.log(error);

setResult("❌ SQL generation failed");


}


setLoading(false);


};





const copySQL = ()=>{

navigator.clipboard.writeText(result);

alert("SQL copied ✅");

};





const downloadSQL = ()=>{


const blob = new Blob(

[result],

{
type:"text/plain"
}

);


const url = URL.createObjectURL(blob);



const a = document.createElement("a");

a.href=url;

a.download="generated-query.sql";

a.click();


};





return (

<div className="text-white">


<h1 className="
text-4xl
font-bold
text-cyan-400
">

🗄️ SQL Generator AI

</h1>



<p className="
text-slate-400
mt-3
text-lg
">

Generate SQL queries using Artificial Intelligence.

</p>





<div className="
mt-8
bg-slate-900
border
border-slate-800
rounded-2xl
p-6
">





<select

value={database}

onChange={(e)=>setDatabase(e.target.value)}

className="
w-full
bg-slate-950
border
border-slate-700
rounded-xl
p-4
"

>


<option>MySQL</option>

<option>PostgreSQL</option>

<option>MongoDB</option>


</select>





<textarea

value={prompt}

onChange={(e)=>setPrompt(e.target.value)}

placeholder="Example: Create student table with id, name and email"

className="
mt-5
w-full
h-32
bg-slate-950
border
border-slate-700
rounded-xl
p-4
outline-none
"

/>






<button

onClick={generateSQL}

className="
mt-5
bg-cyan-400
text-black
font-bold
px-6
py-3
rounded-xl
"

>

{
loading
?
"Generating..."
:
"Generate SQL 🚀"
}


</button>



</div>







{
result &&

<div className="
mt-6
bg-slate-900
border
border-slate-800
rounded-2xl
p-6
relative
">



<div className="
absolute
right-5
top-5
flex
gap-3
">


<button

onClick={copySQL}

className="
bg-slate-700
p-3
rounded-xl
"

>

<Copy size={18}/>

</button>



<button

onClick={downloadSQL}

className="
bg-cyan-400
text-black
p-3
rounded-xl
"

>

<Download size={18}/>

</button>


</div>





<h2 className="
text-xl
font-bold
text-cyan-400
mb-4
">

🤖 Generated SQL

</h2>



<pre className="
bg-slate-950
p-5
rounded-xl
overflow-x-auto
whitespace-pre-wrap
">

{result}

</pre>



</div>

}



</div>

);


};


export default SQLGenerator;