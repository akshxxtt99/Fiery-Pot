import { motion } from "framer-motion";

function Stats() {
  const data = [
    { number: "170+", title: "Outlets" },
    { number: "50K+", title: "Happy Customers" },
    { number: "25+", title: "Cities" },
    { number: "4.8★", title: "Ratings" },
  ];

  return (
    <section className="py-24 px-10 mt-20 mb-40">

      <h2 className="text-5xl font-bold text-center mb-16">
        Why <span className="text-red-500">Choose Us</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {data.map((item,index)=>(
          <motion.div
            key={index}
            whileHover={{ y: -8 }}
            className="bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-8 text-center"
          >
            <h1 className="text-4xl font-bold text-red-500">
              {item.number}
            </h1>

            <p className="mt-3 text-gray-300">
              {item.title}
            </p>

          </motion.div>
        ))}

      </div>

    </section>
  )
}

export default Stats;