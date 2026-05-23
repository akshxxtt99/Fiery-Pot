import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import cart from "../assets/cart.jpg";
import cafe from "../assets/cafe.jpg";

function ModelSlider() {

const models = [

{
title:"Cart Model",
description:
"Cart model offers high visibility due to mobility with low operating and capital cost. It provides flexibility and scalability for entrepreneurs.",

image:cart
},

{
title:"Cafe Model",
description:
"Our cafe model is designed for malls, IT parks and high streets. It minimizes operational cost while maximizing ROI.",

image:cafe
}

]

return(

<section className="py-16 px-4 md:px-16">

        <h1 className="
        text-center
        text-3xl
        sm:text-4xl
        md:text-6xl
        font-bold
        mb-10
        md:mb-20
        mt-10
        md:mt-20
        ">

Franchise <span className="text-red-500">Models</span>

</h1>



<Swiper
modules={[Navigation]}
navigation={true}
spaceBetween={50}
slidesPerView={1}
loop={true}
>

{
models.map((item,index)=>(

<SwiperSlide key={index}>

    <div className="
    grid
    grid-cols-1
    md:grid-cols-2
    items-center
    gap-8
    md:gap-20
    bg-white/5
    rounded-3xl
    border
    border-white/10
    p-6
    md:p-14
    overflow-hidden
    ">

<div>

    <h2 className="
    text-3xl
    md:text-5xl
    font-bold
    text-red-500
    mb-4
    md:mb-8
    break-words
    ">

{item.title}

</h2>

    <p className="
    text-gray-300
    leading-7
    md:leading-10
    text-sm
    md:text-xl
    break-words
    ">

{item.description}

</p>

</div>

<div className="flex justify-center">

    <img
    src={item.image}
    alt={item.title}
    className="
    w-full
    max-w-[250px]
    md:max-w-[350px]
    h-auto
    object-cover
    rounded-3xl
    mx-auto
    "
    />

</div>

</div>

</SwiperSlide>

))

}

</Swiper>

</section>

)

}

export default ModelSlider;