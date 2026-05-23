function Menu() {

const menuData = [
{
title:"Rumali Rolls",
items:[
["Chicken Rumali Roll","₹70"],
["Chicken Tikka Roll","₹80"],
["Chicken Seekh Roll","₹90"],
["Mutton Roll","₹110"],
]
},

{
title:"Rolls",
items:[
["Veg Roll","₹70"],
["Paneer Roll","₹90"],
["Chicken Roll","₹110"],
["Mutton Roll","₹150"],
]
},

{
title:"Momos",
items:[
["Steamed Momos","₹85"],
["Fried Momos","₹90"],
["Kurkure Momos","₹100"],
["Tandoori Momos","₹125"],
]
},

{
title:"Beverages",
items:[
["Soft Drink","₹40"],
["Lemonade","₹60"],
["Cold Coffee","₹90"],
["Water","MRP"],
]
}
]

return (

<section id="menu" className="py-32 px-16 bg-[#111]">

<h1 className="text-center text-6xl font-bold mb-20 ">
Our <span className="text-red-500">Menu</span>
</h1>

<div className="grid grid-cols-1 md:grid-cols-2 gap-10">

{
menuData.map((category,index)=>(

<div
key={index}
className="
bg-white/5
rounded-xl
border
border-white/10
backdrop-blur-md
p-10
shadow-lg
shadow-black/50

hover:-translate-y-3
hover:scale-105
hover:shadow-2xl
hover:shadow-red-500/30

transition-all
duration-500
cursor-pointer

"
>

<h2 className="text-4xl font-bold text-red-500 mb-8">
{category.title}
</h2>

<div className="space-y-4">

{
category.items.map((item,i)=>(

<div
key={i}
className="
flex
justify-between
items-center
px-4
py-4
rounded-xl
bg-black/20

hover:bg-red-500/20
hover:translate-x-2

transition-all
duration-300
"
>

<p className="text-gray-300 text-lg">
{item[0]}
</p>

<p className="font-bold text-xl">
{item[1]}
</p>

</div>

))
}

</div>

</div>

))
}

</div>

</section>

)

}

export default Menu;