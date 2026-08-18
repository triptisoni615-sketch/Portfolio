import React, { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const subject = encodeURIComponent(
            `Portfolio Contact from ${formData.name}`
        );

        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );

        window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
    };

    return (
        <section
            id="contact"
            className="
        relative overflow-hidden
        bg-stone-50
        px-6 py-24
        text-stone-900
        transition-colors duration-500
        dark:bg-[#0b0a09]
        dark:text-white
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

            {/* ================= Content ================= */}

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Heading */}

                <div className="mb-14">

                    <span
                        className="
              text-sm
              uppercase
              tracking-[0.25em]
              text-[#8b5e3c]
              dark:text-[#a67c52]
            "
                    >
                        Get In Touch
                    </span>

                    <h2
                        className="
              mt-4
              text-5xl
              font-semibold
              tracking-[-0.04em]
              sm:text-6xl
            "
                    >
                        Let's{" "}
                        <span className="text-[#8b5e3c] dark:text-[#a67c52]">
                            Connect.
                        </span>
                    </h2>

                    <p
                        className="
              mt-5
              max-w-2xl
              text-base
              leading-7
              text-stone-500
              dark:text-white/45
            "
                    >
                        Have a project, opportunity or idea in mind?
                        Feel free to get in touch with me.
                    </p>

                </div>

                {/* ================= Main Grid ================= */}

                <div className="grid gap-8 lg:grid-cols-2">

                    {/* ================= Contact Information ================= */}

                    <div
                        className="
              rounded-3xl
              border border-stone-200
              bg-white/60
              p-8
              backdrop-blur-md
              dark:border-white/10
              dark:bg-[#151210]/70
              md:p-10
            "
                    >

                        <h3 className="text-2xl font-semibold">
                            Let's work together.
                        </h3>

                        <p
                            className="
                mt-4
                text-sm
                leading-7
                text-stone-500
                dark:text-white/45
              "
                        >
                            I am interested in Cyber Security, MERN Stack
                            development, web application security and
                            freelance opportunities.
                        </p>

                        {/* Email */}

                        <div className="mt-10">

                            <span
                                className="
                  text-xs
                  uppercase
                  tracking-[0.2em]
                  text-[#8b5e3c]
                  dark:text-[#a67c52]
                "
                            >
                                Email
                            </span>

                            <a
                                href="mailto:your-email@example.com"
                                className="
                  mt-3
                  block
                  text-lg
                  font-medium
                  text-stone-800
                  transition
                  hover:text-[#8b5e3c]
                  dark:text-white
                  dark:hover:text-[#a67c52]
                "
                            >
                                triptisoni615@gmail.com
                            </a>

                        </div>

                        {/* GitHub */}

                        <div className="mt-8">

                            <span
                                className="
                  text-xs
                  uppercase
                  tracking-[0.2em]
                  text-[#8b5e3c]
                  dark:text-[#a67c52]
                "
                            >
                                GitHub
                            </span>

                            <a
                                href="https://github.com/triptisoni615-sketch"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                  mt-3
                  block
                  text-lg
                  font-medium
                  text-stone-800
                  transition
                  hover:text-[#8b5e3c]
                  dark:text-white
                  dark:hover:text-[#a67c52]
                "
                            >
                                github.com/triptisoni615-sketch ↗
                            </a>

                        </div>

                        {/* Availability */}

                        <div
                            className="
                mt-10
                flex
                items-center
                gap-3
                rounded-2xl
                border border-[#8b5e3c]/20
                bg-[#8b5e3c]/5
                p-4
                dark:border-[#a67c52]/20
                dark:bg-[#a67c52]/5
              "
                        >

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
                  text-sm
                  text-stone-600
                  dark:text-white/50
                "
                            >
                                Available for freelance opportunities
                            </span>

                        </div>

                    </div>

                    {/* ================= Contact Form ================= */}

                    <div
                        className="
              rounded-3xl
              border border-stone-200
              bg-white/60
              p-8
              backdrop-blur-md
              dark:border-white/10
              dark:bg-[#151210]/70
              md:p-10
            "
                    >

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >

                            {/* Name */}

                            <div>

                                <label
                                    htmlFor="name"
                                    className="
                    mb-2
                    block
                    text-sm
                    font-medium
                  "
                                >
                                    Your Name
                                </label>

                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    className="
                    w-full
                    rounded-2xl
                    border border-stone-200
                    bg-stone-50
                    px-5 py-4
                    text-sm
                    outline-none
                    transition
                    placeholder:text-stone-400
                    focus:border-[#8b5e3c]
                    dark:border-white/10
                    dark:bg-white/[0.03]
                    dark:text-white
                    dark:placeholder:text-white/25
                    dark:focus:border-[#a67c52]
                  "
                                />

                            </div>

                            {/* Email */}

                            <div>

                                <label
                                    htmlFor="email"
                                    className="
                    mb-2
                    block
                    text-sm
                    font-medium
                  "
                                >
                                    Email Address
                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    className="
                    w-full
                    rounded-2xl
                    border border-stone-200
                    bg-stone-50
                    px-5 py-4
                    text-sm
                    outline-none
                    transition
                    placeholder:text-stone-400
                    focus:border-[#8b5e3c]
                    dark:border-white/10
                    dark:bg-white/[0.03]
                    dark:text-white
                    dark:placeholder:text-white/25
                    dark:focus:border-[#a67c52]
                  "
                                />

                            </div>

                            {/* Message */}

                            <div>

                                <label
                                    htmlFor="message"
                                    className="
                    mb-2
                    block
                    text-sm
                    font-medium
                  "
                                >
                                    Message
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows="6"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message..."
                                    className="
                    w-full
                    resize-none
                    rounded-2xl
                    border border-stone-200
                    bg-stone-50
                    px-5 py-4
                    text-sm
                    outline-none
                    transition
                    placeholder:text-stone-400
                    focus:border-[#8b5e3c]
                    dark:border-white/10
                    dark:bg-white/[0.03]
                    dark:text-white
                    dark:placeholder:text-white/25
                    dark:focus:border-[#a67c52]
                  "
                                />

                            </div>

                            {/* Submit */}

                            <button
                                type="submit"
                                className="
                  group
                  inline-flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  bg-[#6f4e37]
                  px-7 py-4
                  text-sm
                  font-medium
                  text-white
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-[#8b5e3c]
                  hover:shadow-[0_15px_40px_rgba(111,78,55,0.25)]
                "
                            >
                                Send Message

                                <span
                                    className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                                >
                                    →
                                </span>

                            </button>

                        </form>

                    </div>

                </div>

            </div>
        </section>
    );
}