import { motion } from "framer-motion";

function Testimonials() {

const reviews = [
{
name:"Mohamed Kamel",
branch:"Katihar Franchise",
review:"As a Fiery Pot Foods franchise owner, I'm thrilled by our success, driven by premium products, a welcoming ambiance, and attentive service. The support from our parent company has been invaluable, contributing significantly to our growth. I wholeheartedly recommend Fiery Pot Foods to entrepreneurs seeking a thriving food franchise."
},

{
name:"Varun Verma",
branch:"Faridabad Franchise",
review:"In just two months, we've experienced incredible growth, going from zero to hero! Our ROI with Fiery Rolls has been exceptionally promising, thanks to their authentic flavors that customers love. If you're seeking to own a successful franchise, Fiery Pot Foods is an excellent choice."
},

{
name:"Ranjit Singh",
branch:"Vikaspuri Franchise",
review:"बहुत से मोमो चेन हैं लेकिन मुझे खुशी है कि मैंने Fiery Pot Foods से जुड़ा। कंपनी का ध्यान गुणवत्ता वाले सामग्री और ग्राहक सेवा पर है, जो हमें रोजाना हमारे ग्राहकों के तरफ से प्राप्त सकारात्मक प्रतिक्रिया में प्रकट होता है।"
}
]

return(

<section className="py-32 px-16">

<h1 className="text-center text-6xl font-bold mb-20">
Success <span className="text-red-500">Stories</span>
</h1>

<div className="grid md:grid-cols-3 gap-8">

{
reviews.map((item,index)=>(

<motion.div
key={index}
whileHover={{ y:-8 }}
className="
relative
bg-red-600
rounded-[40px]
p-6
md:p-10
min-h-auto
overflow-hidden
flex
flex-col
"
>

<div className="absolute top-3 left-5 text-8xl opacity-20">
❝
</div>

<p className="
mt-10
text-sm
md:text-lg
leading-7
md:leading-9
flex-grow
break-words
">
{item.review}
</p>

<div className="
mt-8
flex
items-center
gap-4
">

<div className="
w-12
h-12
rounded-full
bg-white
shrink-0
">
</div>

<div>

<h3 className="
font-bold
text-base
md:text-xl
">
{item.name}
</h3>

<p className="text-sm">
{item.branch}
</p>

</div>

</div>

<div className="absolute bottom-5 right-5 text-8xl opacity-20">
❞
</div>

</motion.div>

))
}

</div>

</section>

)

}

export default Testimonials;