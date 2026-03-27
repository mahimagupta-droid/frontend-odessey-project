import { motion } from "framer-motion";

export default function Learning() {
  return (
    <section className="h-screen flex flex-col justify-center items-center">
      
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold">Learning Phase 📚</h2>
        <p className="mt-4 text-gray-400">
          HTML, CSS… everything seemed easy 😌
        </p>
      </motion.div>

    </section>
  );
}