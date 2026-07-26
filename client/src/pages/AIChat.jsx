import { auth } from "../firebase";
import { useState, useEffect } from "react";
import { Send, Bot, User, Trash2, Copy } from "lucide-react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";


const AIChat = () => {

  const userId = auth.currentUser?.uid;
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [history,setHistory] = useState([]);

  const [chats, setChats] = useState([
    {
      role:"ai",
      text:"Hello 👋 I am CodePilot AI. How can I help you today?"
    }
  ]);

  useEffect(()=>{

const loadChats = async()=>{

try{

const res = await axios.get(
`http://localhost:5000/api/chat/${userId}`
);


setHistory(res.data);


}
catch(error){

console.log(error);

}

};


loadChats();


},[]);
  const copyCode = (code) => {

  navigator.clipboard.writeText(code);

  alert("Code copied ✅");

};
const newChat = async()=>{

try{

await axios.delete(
`http://localhost:5000/api/chat/${userId}`
);


setChats([
{
role:"ai",
text:"Hello 👋 I am CodePilot AI. How can I help you today?"
}
]);


}
catch(error){

console.log(error);

}

};

  const sendMessage = async () => {

  if(!message.trim()) return;


  const userMessage = {
    role:"user",
    text:message
  };


  setChats(prev => [
    ...prev,
    userMessage
  ]);




  try {
    setLoading(true);


    const res = await axios.post(
"http://localhost:5000/api/chat",
{
 message: message,
 userId:userId
}
);


    const aiMessage = {
      role:"ai",
      text:res.data.reply
    };


    setChats(prev => [
      ...prev,
      aiMessage
    ]);


 
    setLoading(false);


  }
  catch(error){

    setChats(prev=>[
      ...prev,
      {
        role:"ai",
        text:"Server error ❌"
      }
    ]);

  }


  setMessage("");

};



  const clearChat = () => {

    setChats([
      {
        role:"ai",
        text:"Chat cleared. How can I help you? 🤖"
      }
    ]);

  };



  return (

    <div className="text-white">


      {/* Header */}

      

      <div className="
      flex
      justify-between
      items-center
      mb-6
      ">


        <div>

          <h1 className="
          text-3xl
          font-bold
          text-cyan-400
          ">
            🤖 AI Chat Assistant
          </h1>


          <p className="
          text-slate-400
          mt-2
          ">
            Ask coding, debugging and development questions
          </p>

        </div>



        <button

        onClick={newChat}

        className="
        flex
        items-center
        gap-2
        bg-red-500/10
        text-red-400
        px-4
        py-2
        rounded-xl
        hover:bg-red-500/20
        "

        >

          <Trash2 size={18}/>

          New Chat

        </button>


      </div>



      



      {/* Chat Box */}

      <div className="
      bg-slate-900
      border
      border-slate-800
      rounded-2xl
      p-5
      h-[500px]
      overflow-y-auto
      ">



      {
        chats.map((chat,index)=>(


          <div
          key={index}
          className={`
          flex
          gap-3
          mb-5
          ${
            chat.role==="user"
            ?
            "justify-end"
            :
            "justify-start"
          }
          `}
          >



          {
            chat.role==="ai" &&
            <div className="
            bg-cyan-500
            text-black
            p-2
            rounded-full
            h-fit
            ">
              <Bot size={20}/>
            </div>
          }



          <div
          className={`
          max-w-[70%]
          p-4
          rounded-2xl
          ${
            chat.role==="user"
            ?
            "bg-cyan-500 text-black"
            :
            "bg-slate-800"
          }
          `}
          >

          <ReactMarkdown

components={{

code({node, inline, className, children, ...props}){

return !inline ? (
<div className="relative">

<button

onClick={() =>
copyCode(String(children))
}

className="
absolute
right-2
top-2
bg-slate-700
text-white
px-3
py-1
rounded-lg
text-xs
hover:bg-slate-600
"

>

<Copy size={14}/>

Copy

</button>


<SyntaxHighlighter

language="javascript"

{...props}

>

{children}

</SyntaxHighlighter>


</div>

)

:

(

<code {...props}>
{children}
</code>

)

}

}}

>

{chat.text}

</ReactMarkdown>

          </div>



          {
            chat.role==="user" &&
            <div className="
            bg-slate-700
            p-2
            rounded-full
            h-fit
            ">
              <User size={20}/>
            </div>
          }



          </div>


        ))
      }

      {
loading && (

<div className="flex gap-3 mb-5">

<div className="
bg-cyan-500
text-black
p-2
rounded-full
">
🤖
</div>

<div className="
bg-slate-800
p-4
rounded-xl
animate-pulse
">
AI is thinking...
</div>

</div>

)
}


      </div>




      {/* Input */}

      <div className="
      flex
      gap-3
      mt-5
      ">


      <input

      value={message}

      onChange={(e)=>setMessage(e.target.value)}

      onKeyDown={(e)=>{
        if(e.key==="Enter")
          sendMessage();
      }}

      placeholder="Ask AI anything..."

      className="
      flex-1
      bg-slate-900
      border
      border-slate-700
      rounded-xl
      p-4
      outline-none
      focus:border-cyan-400
      "


      />



      <button

      onClick={sendMessage}

      className="
      bg-cyan-400
      text-black
      px-6
      rounded-xl
      font-bold
      flex
      items-center
      gap-2
      "

      >

        <Send size={20}/>

        Send

      </button>


      </div>



    </div>

  );

};


export default AIChat;