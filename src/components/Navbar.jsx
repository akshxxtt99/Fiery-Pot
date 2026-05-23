import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

const [open,setOpen] = useState(false);

const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 50);
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

return (

<nav
className={`
fixed
top-5
left-1/2
-transform
-translate-x-1/2
z-50
rounded-2xl
transition-all
duration-500
border
border-white/10

${
scrolled
? `
w-[70%]
md:w-[60%]
py-2
bg-black/90
backdrop-blur-xl
shadow-2xl
`
: `
w-[95%]
md:w-[80%]
py-4
bg-black/70
backdrop-blur-lg
`
}
`}
>

<div className="
px-4
md:px-8
py-3
flex
justify-between
items-center
">

<h1 className="text-3xl font-bold">
<span className="text-red-500">
Fiery
</span>
 Pot Foods
</h1>

{/* Desktop menu */}

<ul className="hidden md:flex gap-10">

<a href="#home"><li>Home</li></a>

<a href="#menu"><li>Menu</li></a>

<Link to="/franchise"><li>Franchise</li></Link>

<a href="#contact"><li>Contact</li></a>

</ul>


{/* Mobile icon */}

<div
className="md:hidden text-2xl cursor-pointer"
onClick={()=>setOpen(!open)}
>

{
open ? <FaTimes/> : <FaBars/>
}

</div>

</div>

{/* Mobile menu */}

{
open && (

<div className="
md:hidden
bg-black
mx-8
rounded-2xl
mt-2
p-6">

<ul className="space-y-6 text-center">

<a href="#home">
<li>Home</li>
</a>

<a href="#menu">
<li>Menu</li>
</a>

<Link to="/franchise">
<li>Franchise</li>
</Link>

<a href="#contact">
<li>Contact</li>
</a>

</ul>

</div>

)
}

</nav>

)

}

export default Navbar;