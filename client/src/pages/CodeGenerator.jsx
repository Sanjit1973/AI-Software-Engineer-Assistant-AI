import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { Copy, Download } from "lucide-react";
import { useState } from "react";
import axios from "axios";
// import { Copy } from "lucide-react";


const CodeGenerator = () => {


  const [prompt,setPrompt] = useState("");

  const [language,setLanguage] = useState("Java");

  const [result,setResult] = useState("");

  const [loading,setLoading] = useState(false);



  const generateCode = async()=>{


    if(!prompt.trim()) return;


    try{

      setLoading(true);
      setResult("");


      const res = await axios.post(

        "http://localhost:5000/api/ai/code",

        {
          prompt,
          language
        }

      );


      setResult(res.data.reply);


    }
    catch(error){

      console.log(error);

      setResult("❌ Code generation failed");

    }


    setLoading(false);


  };




  const copyCode = ()=>{

    navigator.clipboard.writeText(result);

    alert("Code copied ✅");

  };

  const downloadCode = () => {

  let extension = "txt";

  if(language === "Java")
    extension = "java";

  else if(language === "Python")
    extension = "py";

  else if(language === "JavaScript")
    extension = "js";

  else if(language === "C++")
    extension = "cpp";


  const blob = new Blob(
    [result],
    {
      type:"text/plain"
    }
  );


  const url = URL.createObjectURL(blob);


  const a = document.createElement("a");

  a.href = url;

  a.download = `generated-code.${extension}`;

  a.click();


};




  return (

    <div className="text-white">


      <h1 className="
      text-4xl
      font-bold
      text-cyan-400
      ">
        💻 Code Generator AI
      </h1>


      <p className="
      text-slate-400
      mt-3
      text-lg
      ">
        Generate clean code using Artificial Intelligence.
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
        p-4
        rounded-xl
        "

        >

          <option>Java</option>
          <option>Python</option>
          <option>JavaScript</option>
          <option>C++</option>


        </select>



        <textarea

        value={prompt}

        onChange={(e)=>setPrompt(e.target.value)}

        placeholder="Example: Create binary search algorithm"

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

        onClick={generateCode}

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
          "Generate Code 🚀"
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

        <button

onClick={downloadCode}

className="
absolute
right-20
top-5
bg-cyan-500
text-black
px-3
py-2
rounded-lg
"

>

<Download size={16}/>

</button>



        <h2 className="
        text-xl
        font-bold
        text-cyan-400
        mb-4
        ">
        🤖 Generated Code
        </h2>


        <SyntaxHighlighter

language={
language.toLowerCase()
}

showLineNumbers

>

{result}

</SyntaxHighlighter>



        </div>

        )
      }



    </div>

  );

};


export default CodeGenerator;