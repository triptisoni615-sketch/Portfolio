function About() {
  return (
    <section
      id="about"
      className="
        relative overflow-hidden 
        bg-stone-50 text-stone-900
        transition-colors duration-500
        dark:bg-[#0b0a09] dark:text-white
        px-6 py-24
        lg:px-12 lg:py-32
      "
    >
      {/* Brown Glow - same style as Hero */}
      <div
        className="
          absolute
          -left-40
          top-15
          h-[450px]
          w-[450px]
          rounded-full
          bg-[#6f4e37]/10
          blur-[120px]
          dark:bg-[#6f4e37]/20
        "
      />

      <div
        className="
          absolute
          -right-40
          bottom-0
          h-[450px]
          w-[450px]
          rounded-full
          bg-[#8b5e3c]/10
          blur-[130px]
        "
      />

      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16">

          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#8b5e3c] dark:text-[#a67c52]">
            About Me
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Turning ideas into
            <br />

            <span className="text-[#8b5e3c] dark:text-[#a67c52]">
              digital experiences.
            </span>
          </h2>

        </div>

        {/* Content Grid */}
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left */}
          <div>

            <p className="text-lg leading-8 text-stone-600 dark:text-white/60">
              I'm Tripti Soni, a passionate MERN Stack Developer who enjoys
              creating modern and interactive web applications.
            </p>

            <p className="mt-6 text-lg leading-8 text-stone-600 dark:text-white/60">
              I love turning complex problems into simple, beautiful and
              intuitive interfaces. My goal is to build digital products
              that are visually appealing, fast and easy to use.
            </p>

            <p className="mt-6 text-lg leading-8 text-stone-600 dark:text-white/60">
              I continuously learn new technologies and improve my skills
              to create better digital experiences.
            </p>

            {/* Button */}
            <a
              href="#contact"
              className="
                mt-8 inline-flex items-center gap-2
                rounded-full
                bg-[#6f4e37]
                px-6 py-3
                font-medium text-white
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-[#8b5e3c]
                hover:shadow-lg
                hover:shadow-[#6f4e37]/20
              "
            >
              Let's Work Together
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">

            {/* Card */}
            <div
              className="
                rounded-3xl
                border border-stone-200
                bg-white/60
                p-6
                backdrop-blur-md
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#a67c52]/50

                dark:border-white/10
                dark:bg-[#151210]/70
              "
            >
              <p className="text-4xl font-semibold text-[#8b5e3c] dark:text-[#a67c52]">
                2+
              </p>

              <p className="mt-3 text-sm text-stone-500 dark:text-white/40">
                Years Experience
              </p>
            </div>

            {/* Card */}
            <div
              className="
                rounded-3xl
                border border-stone-200
                bg-white/60
                p-6
                backdrop-blur-md
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#a67c52]/50

                dark:border-white/10
                dark:bg-[#151210]/70
              "
            >
              <p className="text-4xl font-semibold text-[#8b5e3c] dark:text-[#a67c52]">
                20+
              </p>

              <p className="mt-3 text-sm text-stone-500 dark:text-white/40">
                Projects
              </p>
            </div>

            {/* Card */}
            <div
              className="
                rounded-3xl
                border border-stone-200
                bg-white/60
                p-6
                backdrop-blur-md
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#a67c52]/50

                dark:border-white/10
                dark:bg-[#151210]/70
              "
            >
              <p className="text-4xl font-semibold text-[#8b5e3c] dark:text-[#a67c52]">
                10+
              </p>

              <p className="mt-3 text-sm text-stone-500 dark:text-white/40">
                Technologies
              </p>
            </div>

            {/* Card */}
            <div
              className="
                rounded-3xl
                border border-stone-200
                bg-white/60
                p-6
                backdrop-blur-md
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#a67c52]/50

                dark:border-white/10
                dark:bg-[#151210]/70
              "
            >
              <p className="text-4xl font-semibold text-[#8b5e3c] dark:text-[#a67c52]">
                100%
              </p>

              <p className="mt-3 text-sm text-stone-500 dark:text-white/40">
                Passion
              </p>
            </div>

          </div>
        </div>

        {/* Technologies */}
        <div className="mt-24 border-t border-stone-200 pt-10 dark:border-white/10">

          <p className="mb-6 text-sm uppercase tracking-[0.25em] text-stone-400 dark:text-white/30">
            Technologies I Work With
          </p>

          <div className="flex flex-wrap gap-3">

            {[
              "React",
              "JavaScript",
              "Node.js",
              "Express",
              "MongoDB",
              "Tailwind CSS",
              "Git",
              "REST API",
            ].map((tech) => (
              <span
                key={tech}
                className="
                  rounded-full
                  border border-stone-200
                  bg-white/70
                  px-5 py-2.5
                  text-sm text-stone-600
                  backdrop-blur-md
                  transition

                  hover:border-[#a67c52]
                  hover:text-[#8b5e3c]

                  dark:border-white/10
                  dark:bg-[#151210]/50
                  dark:text-white/50
                  dark:hover:border-[#a67c52]
                  dark:hover:text-[#a67c52]
                "
              >
                {tech}
              </span>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;