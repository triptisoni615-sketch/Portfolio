import React from "react";

export default function Project() {
    const projects = [
        {
            number: "01",
            category: "Course Project",
            title: "E-Commerce (Basic)",
            tech: "MERN Stack",
            description:
                "Developed a basic e-commerce application while learning Cyber Security and Web Development, implementing authentication, CRUD operations, shopping cart, orders, MongoDB and REST APIs.",
            features: [
                "Authentication",
                "CRUD Operations",
                "Shopping Cart",
                "Orders",
                "MongoDB",
                "REST API",
            ],
        },

        {
            number: "02",
            category: "Course Project",
            title: "Real-Time Chat App",
            tech: "MERN + Socket.IO",
            description:
                "Built a real-time chat application as part of my web development learning journey with real-time messaging, online user status and typing indicators.",
            features: [
                "Real-Time Messaging",
                "Online Users",
                "Typing Indicator",
                "Socket.IO",
                "MERN Stack",
            ],
        },

        {
            number: "03",
            category: "Course Project",
            title: "Real-Time E-Commerce",
            tech: "MERN + Redux Toolkit + Socket.IO",
            description:
                "Created a real-time e-commerce application with live product updates, real-time cart functionality and an admin dashboard.",
            features: [
                "Live Product Updates",
                "Live Cart",
                "Admin Dashboard",
                "Redux Toolkit",
                "Socket.IO",
            ],
        },

        {
            number: "04",
            category: "Bonus Project",
            title: "Blockchain Basics",
            tech: "Web3",
            description:
                "Explored blockchain and Web3 fundamentals through wallet connection, smart contract basics and an introduction to decentralized application development.",
            features: [
                "Wallet Connection",
                "Smart Contract Basics",
                "Web3",
                "DApp Introduction",
            ],
        },

        {
            number: "05",
            category: "Freelance Project",
            title: "HARTRON India",
            tech: "MERN Stack",
            description:
                "Worked on a freelance web development project for HARTRON India, contributing to the development of a modern web application using the MERN Stack.",
            features: [
                "MERN Stack",
                "React",
                "Node.js",
                "MongoDB",
                "Express.js",
            ],
            link: "https://hartronindia.com",
        },

        {
            number: "06",
            category: "Professional Contribution",
            title: "HARTRON LMS",
            tech: "MERN Stack",
            description:
                "Contributed to the HARTRON LMS platform, working on the dashboard and web application using the MERN Stack. Also involved in Cyber Security and Web Application Penetration Testing.",
            features: [
                "MERN Stack",
                "LMS Dashboard",
                "Cyber Security",
                "Web App Security",
                "Penetration Testing",
            ],
            link: "https://dashboard.hartronindia.com",
        },
    ];

    return (
        <section
            id="projects"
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
                        My Work
                    </span>

                    <h2 className="mt-4 text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">
                        Featured{" "}
                        <span className="text-[#8b5e3c] dark:text-[#a67c52]">
                            Projects.
                        </span>
                    </h2>

                    <p className="mt-5 max-w-2xl text-base leading-7 text-stone-500 dark:text-white/45">
                        A collection of projects built during my Cyber Security &
                        Web Development learning journey, freelance work and
                        professional contributions.
                    </p>
                </div>

                {/* Project Cards */}
                <div className="grid gap-6 md:grid-cols-2">
                    {projects.map((project) => (
                        <div
                            key={project.number}
                            className="
                group relative overflow-hidden
                rounded-3xl
                border border-stone-200
                bg-white/70
                p-7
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
                            {/* Top */}
                            <div className="flex items-start justify-between gap-4">
                                <span
                                    className="
                    rounded-full
                    border border-[#a67c52]/30
                    bg-[#a67c52]/10
                    px-3 py-1.5
                    text-xs
                    uppercase
                    tracking-wider
                    text-[#8b5e3c]
                    dark:text-[#a67c52]
                  "
                                >
                                    {project.category}
                                </span>

                                <span className="text-sm text-stone-400 dark:text-white/25">
                                    {project.number}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="mt-7 text-2xl font-semibold">
                                {project.title}
                            </h3>

                            {/* Tech */}
                            <p className="mt-2 text-sm font-medium text-[#8b5e3c] dark:text-[#a67c52]">
                                {project.tech}
                            </p>

                            {/* Description */}
                            <p className="mt-5 text-sm leading-7 text-stone-500 dark:text-white/45">
                                {project.description}
                            </p>

                            {/* Features */}
                            <div className="mt-6 flex flex-wrap gap-2">
                                {project.features.map((feature) => (
                                    <span
                                        key={feature}
                                        className="
                      rounded-full
                      border border-stone-200
                      px-3 py-1.5
                      text-xs
                      text-stone-500
                      transition
                      group-hover:border-[#a67c52]/30
                      dark:border-white/10
                      dark:text-white/40
                    "
                                    >
                                        {feature}
                                    </span>
                                ))}
                            </div>

                            {/* Link */}
                            {project.link && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                    mt-7 inline-flex
                    items-center gap-2
                    text-sm font-medium
                    text-[#8b5e3c]
                    transition-all duration-300
                    hover:gap-3
                    dark:text-[#a67c52]
                  "
                                >
                                    Visit Project
                                    <span>→</span>
                                </a>
                            )}

                            {/* Bottom Line */}
                            <div
                                className="
                  mt-7 h-px w-12
                  bg-[#8b5e3c]
                  transition-all duration-500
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