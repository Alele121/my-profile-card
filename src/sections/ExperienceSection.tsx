import FadeInOnScroll from "@/components/FadeInOnScroll";

const experiences = [
  {
    period: "2022 - Present",
    title: "Senior Frontend Engineer",
    company: "TechVision Inc.",
    description:
      "Leading frontend architecture decisions and mentoring junior developers. Built design systems used across multiple products.",
  },
  {
    period: "2019 - 2022",
    title: "Full Stack Developer",
    company: "DigitalCraft Studio",
    description:
      "Developed web applications for clients in fintech and e-commerce. Improved performance by 40% through optimization.",
  },
  {
    period: "2017 - 2019",
    title: "Junior Web Developer",
    company: "StartUp Hub",
    description:
      "Started my professional journey building responsive websites and learning modern JavaScript frameworks.",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <FadeInOnScroll>
          <div className="text-center mb-16">
            <p className="text-[#d4a853] text-sm tracking-[0.2em] uppercase mb-4">
              Journey
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#f5f0e8]">
              Work Experience
            </h2>
          </div>
        </FadeInOnScroll>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-[#2a2a2a] md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <FadeInOnScroll key={index} delay={index * 0.15}>
              <div
                className={`relative flex flex-col md:flex-row gap-6 md:gap-12 mb-12 last:mb-0 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1 md:text-right">
                  <p className="text-[#d4a853] text-sm tracking-wider mb-2 md:hidden">
                    {exp.period}
                  </p>
                  <h3 className="text-xl md:text-2xl font-semibold text-[#f5f0e8] mb-1">
                    {exp.title}
                  </h3>
                  <p className="text-[#8a8580] text-sm mb-3">{exp.company}</p>
                  <p className="text-[#8a8580] leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                <div className="hidden md:flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-[#d4a853] border-4 border-[#0a0a0a] z-10 mt-2" />
                  <p className="text-[#8a8580] text-xs tracking-wider mt-2 whitespace-nowrap">
                    {exp.period}
                  </p>
                </div>

                <div className="flex-1" />
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
