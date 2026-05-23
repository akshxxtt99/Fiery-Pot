import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function BackToTop() {

const [show,setShow] = useState(false);

useEffect(()=>{

const handleScroll=()=>{

if(window.scrollY>500){
setShow(true)
}
else{
setShow(false)
}

}

window.addEventListener(
"scroll",
handleScroll
);

return()=>{

window.removeEventListener(
"scroll",
handleScroll
)

}

},[])

const scrollTop=()=>{

window.scrollTo({

top:0,
behavior:"smooth"

})

}

return(

show && (

<motion.button

initial={{
opacity:0,
scale:0
}}

animate={{
opacity:1,
scale:1
}}

exit={{
opacity:0
}}

whileHover={{
scale:1.15
}}

onClick={scrollTop}

className="
fixed
bottom-8
right-8

w-14
h-14

rounded-full

bg-red-500
text-white
text-2xl

shadow-lg
shadow-red-500/50

z-[999]
"
>

↑

</motion.button>

)

)

}

export default BackToTop;