import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sun, Moon } from "lucide-react";
import { useState } from "react";
import Navbar from "./components/ui/Navbar";
import HeroSection from "./components/ui/HeroSection";
import SkillsSection from "./components/ui/SkillsSection";
import Projects from "./components/pages/projects";

export default function PortfolioHero() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "bg-gray-900 text-white min-h-screen" : "bg-white text-gray-900 min-h-screen"}>
      <Navbar />
      <HeroSection />
      <SkillsSection />
      <Projects />   
       
      {/* <section className="flex flex-col items-center justify-center text-center px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-extrabold mb-4"
        >
          Full Stack <span className="text-blue-600">UI Engineer</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg md:text-xl max-w-2xl mb-8"
        >
          I build performant, scalable, and user-friendly digital experiences. With 7+ years in
          frontend and Shopify theme development, I help businesses boost conversions and create
          memorable interfaces.
        </motion.p>

        <div className="flex gap-4">
          <Button size="lg">View My Work</Button>
          <Button size="lg" variant="outline">
            Contact Me
          </Button>
        </div>
      </section>
      <section className="px-6 py-16 bg-gray-50 dark:bg-gray-800">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center mb-10"
        >
          Skills & Expertise
        </motion.h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
          <Badge className="text-lg px-4 py-2">React</Badge>
          <Badge className="text-lg px-4 py-2">Shopify (Liquid)</Badge>
          <Badge className="text-lg px-4 py-2">JavaScript</Badge>
          <Badge className="text-lg px-4 py-2">Tailwind CSS</Badge>
          <Badge className="text-lg px-4 py-2">Figma</Badge>
          <Badge className="text-lg px-4 py-2">UI/UX Design</Badge>
          <Badge className="text-lg px-4 py-2">REST APIs</Badge>
          <Badge className="text-lg px-4 py-2">Performance Optimization</Badge>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-center mt-10 text-base text-gray-600 dark:text-gray-300"
        >
          Currently exploring <span className="font-semibold">Next.js 14</span> and
          <span className="font-semibold"> Shopify Hydrogen</span> to build modern headless commerce experiences.
        </motion.p>
      </section> */}
    </div>
  );
}
