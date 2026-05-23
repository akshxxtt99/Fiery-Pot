import { motion } from "framer-motion";

function Reveal({ children }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 100,
        scale: 0.85,
        filter: "blur(10px)"
      }}
      
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)"
      }}

      viewport={{
        once: false,
        amount: 0.2
      }}

      transition={{
        duration: 1,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;