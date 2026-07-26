import { auth } from "../firebase";
import { useState } from "react";
import axios from "axios";


const ResumeAnalyzer = () => {


  const [file,setFile] = useState(null);
  const userId = auth.currentUser?.uid;

  const [result,setResult] = useState("");

  const [loading,setLoading] = useState(false);



  const analyzeResume = async()=>{


    if(!file) return;


    try{


      setLoading(true);

      setResult("");



      const formData = new FormData();


      formData.append(
        "resume",
        file
      );

      formData.append(
"userId",
userId
);



      const res = await axios.post(

        "http://localhost:5000/api/resume/analyze",

        formData,

        {
          headers:{
            "Content-Type":"multipart/form-data"
          }
        }

      );



      setResult(res.data.result);



    }
    catch(error){


      console.log(error);


      setResult(
        "❌ Resume analysis failed"
      );


    }


    setLoading(false);


  };





  return (


    <div className="text-white">


      <h1 className="
      text-4xl
      font-bold
      text-cyan-400
      ">
        📄 Resume Analyzer AI
      </h1>



      <p className="
      text-slate-400
      mt-3
      text-lg
      ">
        Analyze your resume and improve ATS score using AI.
      </p>






      <div className="
      mt-8
      bg-slate-900
      border
      border-slate-800
      rounded-2xl
      p-6
      ">



      <input

      type="file"

      accept=".pdf"

      onChange={(e)=>setFile(e.target.files[0])}

      className="
      bg-slate-950
      p-4
      rounded-xl
      "

      />




      {
        file && (

        <p className="
        mt-3
        text-slate-400
        ">
          Selected: {file.name}
        </p>

        )
      }





      <button

      onClick={analyzeResume}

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
        "Analyzing..."
        :
        "Analyze Resume 🚀"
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
        ">



        <h2 className="
        text-xl
        font-bold
        text-cyan-400
        mb-4
        ">
        🤖 AI Resume Report
        </h2>





        <pre className="
        whitespace-pre-wrap
        text-slate-300
        leading-7
        ">

        {
          result
        }


        </pre>



        </div>


        )
      }



    </div>


  );

};


export default ResumeAnalyzer;