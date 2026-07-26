import { useState } from "react";
import axios from "axios";


const GithubAnalyzer = () => {


  const [repoUrl, setRepoUrl] = useState("");

  const [result, setResult] = useState("");

  const [loading, setLoading] = useState(false);



  const analyzeRepo = async () => {


    if(!repoUrl.trim()) return;


    try {

      setLoading(true);
      setResult("");


      const res = await axios.post(

        "http://localhost:5000/api/github/analyze",

        {
          repoUrl
        }

      );


      setResult(res.data.result);


    }
    catch(error){

      console.log(error);

      setResult(
        "❌ GitHub analysis failed"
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
        🔗 GitHub Analyzer AI
      </h1>


      <p className="
      text-slate-400
      mt-3
      text-lg
      ">
        Analyze GitHub repositories using AI.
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


        value={repoUrl}


        onChange={(e)=>setRepoUrl(e.target.value)}


        placeholder="Enter GitHub Repository URL"


        className="
        w-full
        bg-slate-950
        border
        border-slate-700
        rounded-xl
        p-4
        text-white
        outline-none
        focus:border-cyan-400
        "


        />



        <button


        onClick={analyzeRepo}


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
          "Analyze Repository 🚀"
        }


        </button>


      </div>




      {
        loading && (

          <div className="
          mt-6
          bg-slate-900
          p-5
          rounded-xl
          animate-pulse
          ">

          🤖 AI is analyzing repository...

          </div>

        )
      }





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
          text-2xl
          font-bold
          text-cyan-400
          mb-4
          ">
            📊 AI Repository Report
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


export default GithubAnalyzer;