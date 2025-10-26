import { motion } from "framer-motion";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-32 bg-gray-50 dark:bg-gray-900">
      <motion.h1
        className="text-5xl md:text-6xl font-bold text-indigo-600 dark:text-indigo-400"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Hi, I’m Sazzad Islam 👋
      </motion.h1>
      <motion.p
        className="mt-6 text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        A passionate React & .NET developer crafting modern web experiences.
      </motion.p>
      <a
        href="#projects"
        className="mt-10 inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-indigo-700 transition-all"
      >
        View My Work
      </a>
    </section>
  );
}
