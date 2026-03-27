import { motion } from "framer-motion";

export default function Deadline() {
  return (
    <section className="h-screen flex flex-col justify-center items-center">

      <h2 className="text-4xl font-bold">Deadline Mode ☕</h2>

      <div className="w-1/2 bg-gray-700 mt-6 h-4 rounded">
        <motion.div
          initial={{ width: "0%" }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 2 }}
          className="bg-green-400 h-4 rounded"
        />
      </div>

      <p className="mt-4 text-gray-400">
        Submitting at 11:59 PM 💀
      </p>

    </section>
  );
}