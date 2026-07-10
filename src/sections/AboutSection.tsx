import FadeInOnScroll from "@/components/FadeInOnScroll";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <FadeInOnScroll direction="left">
            <div className="relative">
              <div className="aspect-[4/5] bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] rounded-sm overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-[#d4a853] to-[#8a6d3b] flex items-center justify-center text-[#0a0a0a] font-semibold text-4xl md:text-5xl font-['Playfair_Display']">
                    AC
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-[#d4a853] opacity-30" />
              <div className="absolute -top-4 -left-4 w-16 h-16 border border-[#d4a853] opacity-20" />
            </div>
          </FadeInOnScroll>

          <div>
            <FadeInOnScroll delay={0.1}>
              <p className="text-[#d4a853] text-sm tracking-[0.2em] uppercase mb-4">
                About Me
              </p>
            </FadeInOnScroll>

            <FadeInOnScroll delay={0.2}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#f5f0e8] leading-tight mb-8">
                Crafting digital
                <br />
                experiences with
                <br />
                <span className="italic text-[#d4a853]">passion</span>
              </h2>
            </FadeInOnScroll>

            <FadeInOnScroll delay={0.3}>
              <p className="text-[#8a8580] text-base md:text-lg leading-relaxed mb-6">
                I am a full-stack developer with over 6 years of experience building
                web applications and digital products. I specialize in creating
                performant, accessible, and visually compelling interfaces that
                users love to interact with.
              </p>
            </FadeInOnScroll>

            <FadeInOnScroll delay={0.4}>
              <p className="text-[#8a8580] text-base md:text-lg leading-relaxed">
                When I am not coding, you can find me exploring new design trends,
                contributing to open-source projects, or capturing moments through
                photography. I believe in the power of technology to solve real-world
                problems elegantly.
              </p>
            </FadeInOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
