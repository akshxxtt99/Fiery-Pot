import { useState } from "react";
import { motion } from "framer-motion";

function ChatBot() {

const [open,setOpen] = useState(false);
const [message,setMessage]=useState("");
const [reply,setReply]=useState("");

const sendMessage = async() => {

try{

const response = await fetch(
"http://localhost:8000/chat",
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
message
})

}
);

const data = await response.json();

setReply(data.reply);

}

catch(error){

console.log(error);

setReply("Something went wrong 🔥");

}

};

return(

<>

<button
onClick={()=>setOpen(!open)}
className="
fixed
bottom-8
left-8
w-16
h-16
rounded-full
bg-red-500
text-3xl
z-[999]
shadow-lg"
>
💬
</button>

{
open && (

<motion.div
initial={{opacity:0,y:50}}
animate={{opacity:1,y:0}}

className="
fixed
bottom-28
left-8
w-[400px]
h-[500px]
bg-zinc-900
rounded-3xl
border
border-white/10
z-[999]
p-5
"
>

<div className="p-4 font-bold mb-5">
Fiery AI Assistant 🔥
</div>

<p className="text-gray-400 mb-5">
Hi Ask me about franchise, menu or offers.
</p>

<input
type="text"
value={message}
onChange={(e)=>setMessage(e.target.value)}

onKeyDown={(e)=>{
if(e.key==="Enter"){
sendMessage();
}
}}

placeholder="Ask Fiery AI..."
className="
w-80
h-10
p-3
rounded-xl
bg-black
border
border-gray-700
text-white"
/>

<button
onClick={sendMessage}
className="
w-20
mt-4
bg-red-500
p-3
rounded-xl
font-bold"
>
Send
</button>

<div className="
mt-5
text-gray-300
break-words
whitespace-normal
overflow-y-auto
max-h-[250px]
pr-2
">
{reply}
</div>

</motion.div>

)

}

</>

)

}

export default ChatBot;