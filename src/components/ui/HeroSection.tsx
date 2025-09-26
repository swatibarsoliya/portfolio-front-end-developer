import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold"
      >
        Hi, I'm Swati Barsoliya
      </motion.h1>
      <p className="mt-4 text-xl text-gray-600">
        Front-End & UI Developer | 7+ Years Experience
      </p>
    </section>
  );
}
