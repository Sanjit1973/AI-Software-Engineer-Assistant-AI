import { useState } from "react";
import axios from "axios";
import { Copy } from "lucide-react";


const BugFixer = () => {


  const [language,setLanguage] = useState("Java");

  const [bug,setBug] = useState("");

  const [result,setResult] = useState("");

  const [loading,setLoading] = useState(false);



  const fixBug = async()=>{


    if(!bug.trim()) return;


    try{

      setLoading(true);
      setResult("");


      const res = await axios.post(

        "http://localhost:5000/api/ai/bug-fix",

        {
          language,
          bug
        }

      );


      setResult(res.data.reply);


    }
    catch(error){

      console.log(error);

      setResult(
        "❌ Bug fixing failed"
      );

    }


    setLoading(false);


  };




  const copyCode = ()=>{

    navigator.clipboard.writeText(result);

    alert("Copied ✅");

  };




  return (

    <div className="text-white">


      <h1 className="
      text-4xl
      font-bold
      text-cyan-400
      ">
        🐛 Bug Fixer AI
      </h1>


      <p className="
      text-slate-400
      mt-3
      text-lg
      ">
        Find and fix coding errors using AI.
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

      value={language}

      onChange={(e)=>setLanguage(e.target.value)}

      className="
      w-full
      bg-slate-950
      border
      border-slate-700
      rounded-xl
      p-4
      "

      >

        <option>Java</option>
        <option>Python</option>
        <option>JavaScript</option>
        <option>C++</option>

      </select>




      <textarea

      value={bug}

      onChange={(e)=>setBug(e.target.value)}

      placeholder="Paste your error or buggy code here..."

      className="
      mt-5
      w-full
      h-40
      bg-slate-950
      border
      border-slate-700
      rounded-xl
      p-4
      outline-none
      "

      />




      <button

      onClick={fixBug}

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
        "Fixing..."
        :
        "Fix Bug 🚀"
      }

      </button>


      </div>





      {
        result && (

        <div className="
        mt-6
        bg-slate-900
        border
        border-slate-800
        rounded-2xl
        p-6
        relative
        ">


        <button

        onClick={copyCode}

        className="
        absolute
        right-5
        top-5
        bg-slate-700
        px-3
        py-2
        rounded-lg
        "

        >

        <Copy size={16}/>

        </button>



        <h2 className="
        text-xl
        font-bold
        text-cyan-400
        mb-4
        ">
        🤖 AI Fix Report
        </h2>



        <pre className="
        whitespace-pre-wrap
        text-slate-300
        ">
        {result}
        </pre>



        </div>

        )
      }



    </div>

  );

};


export default BugFixer;