import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import AnimatedText from "@/components/AnimatedText";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      <div className="text-center max-w-5xl mx-auto z-10">
        <motion.p
          className="text-[#8a8580] text-sm md:text-base tracking-[0.3em] uppercase mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Welcome to my portfolio
        </motion.p>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-[#f5f0e8] leading-[1.1] mb-4">
          <AnimatedText text="Alex Chen" staggerDelay={0.08} initialDelay={0.4} />
        </h1>

        <motion.p
          className="text-lg md:text-xl lg:text-2xl text-[#8a8580] font-light mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          Full Stack Developer & Creative Technologist
        </motion.p>

        <motion.div
          className="mt-12 flex justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          <a
            href="#about"
            className="group relative px-8 py-3 text-sm tracking-widest uppercase text-[#f5f0e8] overflow-hidden"
          >
            <span className="relative z-10">Explore</span>
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#d4a853] transform origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-[#8a8580]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
