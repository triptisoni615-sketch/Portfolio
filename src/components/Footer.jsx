import React from "react";

export default function Footer() {
    return (
        <footer
            className="
        relative overflow-hidden
        bg-stone-50 text-stone-900
        px-6 py-16
        transition-colors duration-500
        dark:bg-[#0b0a09] dark:text-white
        lg:px-12
      "
        >
            {/* ================= Background Glow ================= */}

            <div
                className="
          absolute left-[-150px] top-[-150px]
          h-[450px] w-[450px]
          rounded-full
          bg-[#6f4e37]/10
          blur-[120px]
          dark:bg-[#6f4e37]/20
        "
            />

            <div
                className="
          absolute bottom-[-200px] right-[-100px]
          h-[500px] w-[500px]
          rounded-full
          bg-[#8b5e3c]/10
          blur-[130px]
        "
            />

            {/* ================= Grid Background ================= */}

            <div
                className="
          absolute inset-0
          opacity-[0.04]
          text-stone-900
          dark:text-white
        "
                style={{
                    backgroundImage:
                        "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
                    backgroundSize: "70px 70px",
                }}
            />

            {/* ================= Main Content ================= */}

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* ================= Top Section ================= */}

                <div
                    className="
            flex flex-col
            justify-between
            gap-12
            md:flex-row
            md:items-start
          "
                >

                    {/* ================= Logo / About ================= */}

                    <div className="max-w-md">

                        <h2
                            className="
                text-3xl
                font-semibold
                tracking-[-0.03em]
              "
                        >
                            Tripti{" "}
                            <span className="text-[#8b5e3c] dark:text-[#a67c52]">
                                Soni.
                            </span>
                        </h2>

                        <p
                            className="
                mt-5
                text-sm
                leading-7
                text-stone-500
                dark:text-white/45
              "
                        >
                            Cyber Security & MERN Stack Developer focused on
                            building secure, modern and meaningful digital
                            experiences.
                        </p>

                        {/* Availability */}

                        <div className="mt-7 flex items-center gap-3">

                            <span
                                className="
                  h-2.5
                  w-2.5
                  animate-pulse
                  rounded-full
                  bg-[#8b5e3c]
                  dark:bg-[#a67c52]
                "
                            />

                            <span
                                className="
                  text-xs
                  uppercase
                  tracking-[0.25em]
                  text-[#8b5e3c]
                  dark:text-[#a67c52]
                "
                            >
                                Available for work
                            </span>

                        </div>
                    </div>

                    {/* ================= Navigation ================= */}

                    <div>

                        <h3
                            className="
                text-xs
                font-semibold
                uppercase
                tracking-[0.25em]
                text-[#8b5e3c]
                dark:text-[#a67c52]
              "
                        >
                            Navigation
                        </h3>

                        <div className="mt-6 flex flex-col gap-4">

                            <a
                                href="#home"
                                className="
                  text-sm
                  text-stone-500
                  transition-all
                  duration-300
                  hover:translate-x-1
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                "
                            >
                                Home
                            </a>

                            <a
                                href="#about"
                                className="
                  text-sm
                  text-stone-500
                  transition-all
                  duration-300
                  hover:translate-x-1
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                "
                            >
                                About
                            </a>

                            <a
                                href="#skills"
                                className="
                  text-sm
                  text-stone-500
                  transition-all
                  duration-300
                  hover:translate-x-1
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                "
                            >
                                Skills
                            </a>

                            <a
                                href="#experience"
                                className="
                  text-sm
                  text-stone-500
                  transition-all
                  duration-300
                  hover:translate-x-1
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                "
                            >
                                Experience
                            </a>

                            <a
                                href="#projects"
                                className="
                  text-sm
                  text-stone-500
                  transition-all
                  duration-300
                  hover:translate-x-1
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                "
                            >
                                Projects
                            </a>

                            <a
                                href="#contact"
                                className="
                  text-sm
                  text-stone-500
                  transition-all
                  duration-300
                  hover:translate-x-1
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                "
                            >
                                Contact
                            </a>

                        </div>
                    </div>

                    {/* ================= Social Links ================= */}

                    <div>

                        <h3
                            className="
                text-xs
                font-semibold
                uppercase
                tracking-[0.25em]
                text-[#8b5e3c]
                dark:text-[#a67c52]
              "
                        >
                            Connect
                        </h3>

                        <div className="mt-6 flex flex-col gap-4">

                            {/* GitHub */}

                            <a
                                href="https://github.com/triptisoni615-sketch"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                  text-sm
                  text-stone-500
                  transition-all
                  duration-300
                  hover:translate-x-1
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                "
                            >
                                GitHub ↗
                            </a>

                            {/* LinkedIn */}

                            <a
                                href="https://www.linkedin.com/in/tripti-soni-6672b0429/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                  text-sm
                  text-stone-500
                  transition-all
                  duration-300
                  hover:translate-x-1
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                "
                            >
                                LinkedIn ↗
                            </a>

                            {/* Telegram */}

                            <a
                                href="https://web.telegram.org/k/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                  text-sm
                  text-stone-500
                  transition-all
                  duration-300
                  hover:translate-x-1
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                "
                            >
                                Telegram ↗
                            </a>

                        </div>
                    </div>
                </div>

                {/* ================= Divider ================= */}

                <div
                    className="
            my-12
            h-px
            bg-stone-200
            dark:bg-white/10
          "
                />

                {/* ================= Bottom Section ================= */}

                <div
                    className="
            flex
            flex-col
            items-center
            justify-between
            gap-5
            text-center
            md:flex-row
            md:text-left
          "
                >

                    <p
                        className="
              text-xs
              text-stone-400
              dark:text-white/30
            "
                    >
                        © {new Date().getFullYear()} Tripti Soni.
                        All rights reserved.
                    </p>

                    <p
                        className="
              text-xs
              text-stone-400
              dark:text-white/30
            "
                    >
                        Built with{" "}
                        <span className="text-[#8b5e3c] dark:text-[#a67c52]">
                            React
                        </span>{" "}
                        & MERN Stack
                    </p>

                </div>

            </div>
        </footer>
    );
}