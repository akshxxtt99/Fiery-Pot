import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  return (
<section
  id="home"
  className="
  relative
  min-h-screen
  pt-36
  md:pt-28
  px-4
  sm:px-6
  md:px-10
  flex
  flex-col
  justify-center
  items-center
  text-center
  overflow-hidden
  "
>

  {/* Background glow */}
  <div className="absolute w-[500px] h-[500px] bg-red-600/30 blur-[150px] rounded-full pointer-events-none"></div>

  {/* Floating items */}
  <motion.div
    animate={{ y: [0,-20,0] }}
    transition={{ repeat: Infinity, duration: 4 }}
    className="absolute top-40 left-20 text-6xl pointer-events-none z-0"
  >
    🌯
  </motion.div>

  <motion.div
    animate={{ y: [0,20,0] }}
    transition={{ repeat: Infinity, duration: 5 }}
    className="absolute bottom-40 right-20 text-6xl pointer-events-none z-0"
  >
    🥟
  </motion.div>

  {/* Main content */}
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="relative z-20"
  >
    {/* <h1 className="text-4xl md:text-7xl font-bold leading-tight">
      Taste The <span className="text-red-500">Fire</span> 🔥
    </h1> */}

      <h1 className="
          text-3xl
          sm:text-4xl
          md:text-6xl
          lg:text-7xl
          font-bold
          leading-tight
          ">
          Taste The <span className="text-red-500">Fire</span> 🔥
          </h1>

    <p className="mt-5 text-gray-400 text-sm md:text-lg">
      India's fastest growing food franchise
    </p>

    <h3 className="
text-xl
sm:text-2xl
md:text-3xl
font-semibold
text-white
leading-snug
">
  Be a part of <br />
  Fiery Pot Foods
</h3>

<h1 className="
text-4xl
sm:text-5xl
md:text-6xl
font-extrabold
text-red-500
leading-none
mt-4
">
  FAST- <br />
  TRACK <br />
  YOUR ROI
</h1>

<p className="mt-6 text-sm font-semibold text-white">
  Investment starts from 10 lakhs!
</p>

    <div className="
        mt-10
        flex
        flex-col
        md:flex-row
        gap-6
        justify-center
        items-center">

      <Link
        to="/franchise"
        className="
        min-w-[180px]
        h-[55px]
        px-12
        rounded-full
        bg-red-500
        flex items-center justify-center
        z-50 relative
        "
      >
        Become Partner
      </Link>

      <a
          href="#menu"
          className="
          min-w-[180px]
          h-[55px]
          px-8
          rounded-full
          border-2
          border-white
          text-white
          font-semibold
          text-lg
          hover:bg-white
          hover:text-black
          hover:scale-105
          transition-all
          duration-300
          flex items-center justify-center
          "
          >
          Explore Menu
        </a>

    </div>

  </motion.div>
</section>
  );
}

export default Hero;
