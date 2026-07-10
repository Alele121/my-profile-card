import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import FadeInOnScroll from "@/components/FadeInOnScroll";

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <FadeInOnScroll>
          <p className="text-[#d4a853] text-sm tracking-[0.2em] uppercase mb-4">
            Get in Touch
          </p>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.1}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#f5f0e8] mb-12">
            Let&apos;s work together
          </h2>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.2}>
          <a
            href="mailto:hello@alexchen.dev"
            className="group inline-block text-2xl md:text-4xl lg:text-5xl text-[#f5f0e8] font-light mb-16 relative"
          >
            hello@alexchen.dev
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#d4a853] transition-all duration-500 group-hover:w-full" />
          </a>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.3}>
          <div className="flex justify-center gap-8">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8a8580] hover:text-[#d4a853] transition-colors duration-300"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
