import React from "react";

export default function Experience() {
    return (
        <section
            id="experience"
            className="
        relative overflow-hidden
        bg-stone-50 text-stone-900
        px-6 py-24
        transition-colors duration-500
        dark:bg-[#0b0a09] dark:text-white
        lg:px-12
      "
        >
            {/* Background Glow */}
            <div
                className="
          absolute left-[-150px] top-[-150px]
          h-[400px] w-[400px]
          rounded-full
          bg-[#6f4e37]/10
          blur-[120px]
          dark:bg-[#6f4e37]/20
        "
            />

            <div
                className="
          absolute bottom-[-200px] right-[-100px]
          h-[450px] w-[450px]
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
                <div className="mb-14">
                    <span className="text-sm uppercase tracking-[0.25em] text-[#8b5e3c] dark:text-[#a67c52]">
                        My Journey
                    </span>

                    <h2 className="mt-4 text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">
                        Work{" "}
                        <span className="text-[#8b5e3c] dark:text-[#a67c52]">
                            Experience.
                        </span>
                    </h2>

                    <p className="mt-5 max-w-2xl text-base leading-7 text-stone-500 dark:text-white/45">
                        My professional journey in cybersecurity, web development,
                        and freelance projects.
                    </p>
                </div>

                {/* Experience Timeline */}
                <div className="relative max-w-4xl">
                    {/* Timeline Line */}
                    <div
                        className="
              absolute left-[7px] top-2 bottom-0
              w-px
              bg-gradient-to-b
              from-[#a67c52]
              via-[#a67c52]/40
              to-transparent
              md:left-[11px]
            "
                    />

                    {/* Hartron */}
                    <div className="relative pl-10 md:pl-14">
                        {/* Timeline Dot */}
                        <div
                            className="
                absolute left-0 top-2
                h-4 w-4
                rounded-full
                border-4
                border-stone-50
                bg-[#8b5e3c]
                shadow-[0_0_20px_rgba(166,124,82,0.5)]
                dark:border-[#0b0a09]
                dark:bg-[#a67c52]
              "
                        />

                        <div
                            className="
                group
                rounded-3xl
                border border-stone-200
                bg-white/70
                p-7
                shadow-xl
                backdrop-blur-md
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#a67c52]/50
                hover:shadow-[0_20px_60px_rgba(111,78,55,0.15)]
                dark:border-white/10
                dark:bg-[#151210]/70
                dark:hover:border-[#a67c52]/40
              "
                        >
                            <div className="flex flex-col justify-between gap-4 md:flex-row">
                                <div>
                                    <span className="text-xs uppercase tracking-[0.2em] text-[#8b5e3c] dark:text-[#a67c52]">
                                        Cyber Security & Web Development
                                    </span>

                                    <h3 className="mt-2 text-2xl font-semibold">
                                        Hartron Advance Skill Center
                                    </h3>
                                </div>

                                <span
                                    className="
                    h-fit w-fit rounded-full
                    border border-[#a67c52]/30
                    bg-[#a67c52]/10
                    px-4 py-2
                    text-xs
                    text-[#8b5e3c]
                    dark:text-[#a67c52]
                  "
                                >
                                    02 Feb 2026 – Present
                                </span>
                            </div>

                            <p className="mt-5 text-sm leading-7 text-stone-500 dark:text-white/45">
                                Working and developing skills in cybersecurity and modern
                                web development. Gaining practical experience in secure
                                web applications, frontend development, backend development,
                                and full-stack technologies.
                            </p>

                            {/* Skills */}
                            <div className="mt-6 flex flex-wrap gap-2">
                                {[
                                    "Cyber Security",
                                    "Web Development",
                                    "MERN Stack",
                                    "JavaScript",
                                    "React",
                                    "Node.js",
                                ].map((skill) => (
                                    <span
                                        key={skill}
                                        className="
                      rounded-full
                      border border-stone-200
                      px-3 py-1.5
                      text-xs
                      text-stone-500
                      dark:border-white/10
                      dark:text-white/40
                    "
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Freelance */}
                    <div className="relative mt-10 pl-10 md:pl-14">
                        {/* Timeline Dot */}
                        <div
                            className="
                absolute left-0 top-2
                h-4 w-4
                rounded-full
                border-4
                border-stone-50
                bg-[#8b5e3c]
                shadow-[0_0_20px_rgba(166,124,82,0.5)]
                dark:border-[#0b0a09]
                dark:bg-[#a67c52]
              "
                        />

                        <div
                            className="
                group
                rounded-3xl
                border border-stone-200
                bg-white/70
                p-7
                shadow-xl
                backdrop-blur-md
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#a67c52]/50
                hover:shadow-[0_20px_60px_rgba(111,78,55,0.15)]
                dark:border-white/10
                dark:bg-[#151210]/70
                dark:hover:border-[#a67c52]/40
              "
                        >
                            <div className="flex flex-col justify-between gap-4 md:flex-row">
                                <div>
                                    <span className="text-xs uppercase tracking-[0.2em] text-[#8b5e3c] dark:text-[#a67c52]">
                                        Freelance
                                    </span>

                                    <h3 className="mt-2 text-2xl font-semibold">
                                        Freelance Web Developer
                                    </h3>
                                </div>

                                <span
                                    className="
                    h-fit w-fit rounded-full
                    border border-[#a67c52]/30
                    bg-[#a67c52]/10
                    px-4 py-2
                    text-xs
                    text-[#8b5e3c]
                    dark:text-[#a67c52]
                  "
                                >
                                    March 2026 – Present
                                </span>
                            </div>

                            <p className="mt-5 text-sm leading-7 text-stone-500 dark:text-white/45">
                                Working independently on freelance web development projects,
                                creating responsive and modern websites while focusing on
                                clean UI, performance, usability, and client requirements.
                            </p>

                            {/* Skills */}
                            <div className="mt-6 flex flex-wrap gap-2">
                                {[
                                    "Freelancing",
                                    "React",
                                    "MERN Stack",
                                    "Frontend",
                                    "Responsive Design",
                                    "UI Development",
                                ].map((skill) => (
                                    <span
                                        key={skill}
                                        className="
                      rounded-full
                      border border-stone-200
                      px-3 py-1.5
                      text-xs
                      text-stone-500
                      dark:border-white/10
                      dark:text-white/40
                    "
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}