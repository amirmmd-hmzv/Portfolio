import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "System Design",
    description:
      "Designing scalable component architectures and maintainable front-end systems.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Building fast, optimized experiences with a focus on speed and reliability.",
  },
  {
    icon: Users,
    title: "Product Thinking",
    description:
      "Turning business requirements into intuitive and user-centered solutions.",
  },
  {
    icon: Lightbulb,
    title: "AI-Assisted Development",
    description:
      "Leveraging modern AI tools to accelerate delivery and improve engineering workflows.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Designing Systems.
              <span className="font-serif italic font-normal text-white">
                {" "}
                Engineering Experiences.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a Front-End Engineer with 4+ years of experience building
                modern web applications and digital products.
              </p>

              <p>
                My focus goes beyond creating interfaces. I enjoy designing
                scalable systems, building reusable component architectures, and
                transforming complex product requirements into intuitive user
                experiences. Whether it's a SaaS platform, a business dashboard,
                or a customer-facing application, I aim to create solutions that
                are maintainable, performant, and built for long-term growth.
              </p>

              <p>
                I primarily work with React, Next.js, TypeScript, and modern
                front-end technologies, while maintaining a strong understanding
                of backend concepts such as APIs, authentication, databases, and
                application architecture. This broader perspective helps me make
                better engineering decisions and collaborate effectively across
                the product lifecycle.
              </p>

              <p>
                I actively leverage AI-assisted development workflows to
                accelerate implementation, improve productivity, and focus more
                time on solving meaningful engineering challenges. Rather than
                replacing expertise, AI allows me to move faster while
                maintaining high standards for quality, scalability, and user
                experience.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My goal is to build products that balance engineering
                excellence, thoughtful design, and real business value —
                creating experiences that scale with both users and teams."
              </p>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>

                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};