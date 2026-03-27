import { motion } from "framer-motion";

export default function Conclusion() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-4xl font-bold"
      >
        Still Learning... 🚀
      </motion.h2>

      <p className="mt-4 text-gray-400">
        And the journey continues...
      </p>

    </section>
  );
}