import { motion } from "framer-motion";

function Loader() {
  return (
    <div className="
    fixed inset-0
    bg-black
    flex flex-col
    justify-center
    items-center
    z-[999]
    ">

      <motion.div
        animate={{
          rotate:360,
          scale:[1,1.2,1]
        }}

        transition={{
          repeat:Infinity,
          duration:1.5
        }}

        className="text-7xl"
      >
        🔥
      </motion.div>

      <motion.h1
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{
          duration:1,
          repeat:Infinity,
          repeatType:"reverse"
        }}

        className="
        mt-6
        text-3xl
        font-bold
        text-red-500"
      >

        Fiery Pot Foods

      </motion.h1>

    </div>
  );
}

export default Loader;