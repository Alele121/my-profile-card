import { motion } from "framer-motion";
import FadeInOnScroll from "@/components/FadeInOnScroll";

const skills = [
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "Tailwind CSS",
  "PostgreSQL",
  "GraphQL",
  "Docker",
  "AWS",
  "Figma",
  "Next.js",
  "Rust",
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <FadeInOnScroll>
          <div className="text-center mb-16">
            <p className="text-[#d4a853] text-sm tracking-[0.2em] uppercase mb-4">
              Expertise
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#f5f0e8]">
              Skills & Technologies
            </h2>
          </div>
        </FadeInOnScroll>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {skills.map((skill, index) => (
            <FadeInOnScroll key={skill} delay={index * 0.05}>
              <motion.span
                className="inline-block px-6 py-3 border border-[#2a2a2a] text-[#f5f0e8] text-sm md:text-base rounded-sm cursor-default transition-colors duration-300 hover:border-[#d4a853] hover:bg-[#d4a853]/10"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                {skill}
              </motion.span>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
