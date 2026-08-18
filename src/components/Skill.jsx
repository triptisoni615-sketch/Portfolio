import React from "react";

export default function Skill() {
    const skills = [
        {
            title: "Cyber Security",
            description:
                "Cyber security, ethical hacking, web security, vulnerability assessment and security fundamentals.",
        },
        {
            title: "MERN Stack",
            description:
                "Building modern and responsive web applications using MongoDB, Express.js, React.js and Node.js.",
        },
        {
            title: "Prompt Engineering",
            description:
                "Creating effective AI prompts and workflows to improve AI results, automation and productivity.",
        },
    ];

    return (
        <section
            id="skills"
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
                        What I Do
                    </span>

                    <h2 className="mt-4 text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">
                        My{" "}
                        <span className="text-[#8b5e3c] dark:text-[#a67c52]">
                            Skills.
                        </span>
                    </h2>

                    <p className="mt-5 max-w-2xl text-base leading-7 text-stone-500 dark:text-white/45">
                        I combine cybersecurity, full-stack development and prompt
                        engineering to create secure, modern and intelligent digital
                        experiences.
                    </p>
                </div>

                {/* Skill Cards */}
                <div className="grid gap-6 md:grid-cols-3">
                    {skills.map((skill, index) => (
                        <div
                            key={skill.title}
                            className="
                group relative overflow-hidden
                rounded-3xl
                border border-stone-200
                bg-white/70
                p-8
                shadow-xl
                backdrop-blur-md
                transition-all duration-300
                hover:-translate-y-2
                hover:border-[#a67c52]/50
                hover:shadow-[0_20px_60px_rgba(111,78,55,0.15)]
                dark:border-white/10
                dark:bg-[#151210]/70
                dark:hover:border-[#a67c52]/40
              "
                        >
                            {/* Number */}
                            <span className="text-sm text-[#8b5e3c] dark:text-[#a67c52]">
                                0{index + 1}
                            </span>

                            {/* Icon */}
                            <div
                                className="
                  mt-8 flex h-14 w-14
                  items-center justify-center
                  rounded-2xl
                  bg-[#6f4e37]/10
                  text-2xl
                  text-[#8b5e3c]
                  transition-all duration-300
                  group-hover:scale-110
                  dark:bg-[#a67c52]/10
                  dark:text-[#a67c52]
                "
                            >
                                {index === 0 ? "🛡️" : index === 1 ? "</>" : "✦"}
                            </div>

                            <h3 className="mt-7 text-2xl font-semibold">
                                {skill.title}
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-stone-500 dark:text-white/45">
                                {skill.description}
                            </p>

                            {/* Bottom Line */}
                            <div
                                className="
                  mt-8 h-px w-12
                  bg-[#8b5e3c]
                  transition-all duration-300
                  group-hover:w-full
                  dark:bg-[#a67c52]
                "
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}