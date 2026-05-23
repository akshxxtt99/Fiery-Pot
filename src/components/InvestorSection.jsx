function InvestorSection() {
  return (

    <section
        className="
        relative
        py-20
        px-4
        sm:px-8
        md:px-16
        bg-[#111]
        overflow-hidden
        "
        >

      {/* Left dots */}
      <div className="absolute left-0 top-20 opacity-20">

        <div className="grid grid-cols-7 gap-5">

          {[...Array(35)].map((_,i)=>(
            <div
            key={i}
            className="w-2 h-2 bg-gray-400 rounded-full"
            />
          ))}

        </div>

      </div>


      {/* Bottom curves */}
      <div className="absolute bottom-0 left-0 w-[250px] h-[120px] bg-red-600 rounded-tr-full"></div>

      <div className="absolute bottom-0 right-0 w-[250px] h-[120px] bg-red-600 rounded-tl-full"></div>


      <div className="
        max-w-7xl
        mx-auto
        grid
        md:grid-cols-2
        gap-24
        px-10
        md:px-16
        relative
        z-10
        mt-20
       ">

        {/* Left Heading */}

        <div className="flex items-start gap-8 pl-8">

          <div className="w-5 h-28 bg-red-600"></div>

          <h1
className="
text-5xl
sm:text-4xl
md:text-6xl
font-bold
leading-tight
"
>

            Investors <br/>

            <span className="text-white">
              Approach
            </span>

          </h1>

        </div>


        {/* Right Content */}

        <div className="pr-8">

          <p className="text-gray-300 mb-10 text-3xl">
            Dear Investor,
          </p>

          <p className="text-gray-400 leading-7">

          We are thrilled to introduce Fiery Pot Foods, led by entrepreneur Amita Verma. Our restaurant features a delightful menu of momos, rolls, and biryani, prepared with dedication and attention to detail. With more than 15 years of entrepreneurial expertise, Amita is dedicated to providing topnotch quality at competitive rates. Come join us in our endeavor to grow and position Fiery Pot Food as a leading culinary destination. Invest in Fiery Pot Food today and embark on a flavorful and lucrative venture with us.

          </p>

          <div className="mt-14 text-xl">

            <p className="text-gray-300 ">
              Warm regards,
            </p>

            <p className="mt-3 font-bold text-xl">
              Fiery Pot Foods
            </p>

          </div>

        </div>

      </div>


      {/* Bottom text */}

      <div className="text-center mt-28 px-8 mb-20">

        <p className="font-bold text-xl">
          Serving up deliciousness at
        </p>

        <p className="font-bold text-xl">
          every nook and cranny
        </p>

      </div>

    </section>

  )
}

export default InvestorSection;