import momos from "../assets/momos.png";
import rolls from "../assets/rolls.png";
import biryani from "../assets/biryani.png";

function Gallery(){

const foods = [
{
image:momos,
name:"Fiery Momos"
},

{
image:rolls,
name:"Fiery Rolls"
},

{
image:biryani,
name:"Fiery Biryani"
}
]

return(

<section className="py-32 px-16">

<h1 className="text-center text-6xl font-bold mb-20">
Popular <span className="text-red-500">Fiery Dishes</span>
</h1>

<div className="flex flex-wrap justify-center gap-8">

{foods.map((item,index)=>(

<div
key={index}
className="
w-[320px]
overflow-hidden
rounded-3xl
bg-white/5
border
border-white/10
shadow-lg
shadow-black/50
hover:-translate-y-3
transition-all
duration-300"
>

<img
src={item.image}
alt={item.name}
className="
w-full
h-[280px]
object-cover"
/>

<div
className="
bg-red-600
text-center
py-4"
>

<h2 className="text-xl font-bold">
{item.name}
</h2>

</div>

</div>

))}

</div>

</section>

)

}

export default Gallery;