import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";


function Franchise() { 
  return (
    <section className="py-32 px-16">

      <h1 className="text-center text-6xl font-bold mb-5">
        Become A <span className="text-red-500">Partner</span>
      </h1>

      <p className="text-center text-gray-400 mb-16">
        Franchise Initial Inquiry Form
      </p>

      <div className="
      max-w-7xl
      mx-auto
      bg-white/5
      backdrop-blur-md
      border
      border-white/10
      rounded-3xl
      p-10">

        <div className="grid md:grid-cols-2 gap-10">

          {/* First Name */}
          <div>
            <label className="block mb-3 text-lg">
              First Name *
            </label>

            <input
              type="text"
              className="
              w-full
              p-5
              rounded-xl
              bg-black
              border
              border-gray-700
              outline-none
              focus:border-red-500"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block mb-3 text-lg">
              Last Name *
            </label>

            <input
              type="text"
              className="
              w-full
              p-5
              rounded-xl
              bg-black
              border
              border-gray-700
              outline-none
              focus:border-red-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-3 text-lg">
              Email *
            </label>

            <input
              type="email"
              className="
              w-full
              p-5
              rounded-xl
              bg-black
              border
              border-gray-700
              outline-none
              focus:border-red-500"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-3 text-lg">
              Phone Number *
            </label>

            <input
              type="text"
              className="
              w-full
              p-5
              rounded-xl
              bg-black
              border
              border-gray-700
              outline-none
              focus:border-red-500"
            />
          </div>

          {/* City */}
          <div>
            <label className="block mb-3 text-lg">
              City *
            </label>

            <input
              type="text"
              className="
              w-full
              p-5
              rounded-xl
              bg-black
              border
              border-gray-700"
            />
          </div>

          {/* Budget */}
          <div>
            <label className="block mb-3 text-lg">
              Investment Budget *
            </label>

            <select
            className="
            w-full
            p-5
            rounded-xl
            bg-black
            border
            border-gray-700"
            >

              <option>Below 10 Lakhs</option>
              <option>10-20 Lakhs</option>
              <option>20-50 Lakhs</option>

            </select>

          </div>

          {/* Space */}
          <div>
            <label className="block mb-3 text-lg">
              Do you have space?
            </label>

            <select
            className="
            w-full
            p-5
            rounded-xl
            bg-black
            border
            border-gray-700"
            >

              <option>Yes - Own Space</option>
              <option>Yes - Rented Space</option>
              <option>No</option>

            </select>

          </div>

          {/* Start */}
          <div>
            <label className="block mb-3 text-lg">
              Start Plan *
            </label>

            <select
            className="
            w-full
            p-5
            rounded-xl
            bg-black
            border
            border-gray-700"
            >

              <option>Within 30 Days</option>
              <option>30 to 60 Days</option>
              <option>More than 60 Days</option>

            </select>

          </div>

        </div>

<div className="flex justify-center mt-14">

  <button
    className="
    relative
    px-14
    py-5
    min-w-[220px]
    rounded-2xl
    bg-gradient-to-r
    from-red-600
    to-red-500
    text-white
    text-xl
    font-bold
    overflow-hidden
    shadow-lg
    shadow-red-500/40
    hover:-translate-y-2
    hover:shadow-red-500/70
    transition-all
    duration-300
    "
  >

    <span className="relative z-10">
      Submit →
    </span>

    <div
      className="
      absolute
      inset-0
      opacity-0
      hover:opacity-100
      bg-white/10
      transition"
    ></div>

  </button>

</div>

      </div>

    </section>
  )
}

export default Franchise;