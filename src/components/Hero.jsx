import { useTheme } from "./ThemeContext.jsx";

function Hero() {
  const { theme } = useTheme();

  return (
    <section
      id="home"
      className="
        relative min-h-screen overflow-hidden
        bg-stone-50 text-stone-900
        transition-colors duration-500
        dark:bg-[#0b0a09] dark:text-white
      "
    >
      {/* ================= BACKGROUND GLOW ================= */}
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

      {/* ================= GRID BACKGROUND ================= */}
      <div
        className="
          absolute inset-0
          opacity-[0.04]
          dark:opacity-[0.04]
        "
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* ================= MAIN CONTENT ================= */}
      <div
        className="
          relative z-10
          mx-auto
          flex min-h-screen
          max-w-7xl
          items-center
          px-5
          py-20
          sm:px-6
          sm:py-24
          lg:px-8
          lg:py-30
        "
      >
        <div
          className="
            grid
            w-full
            items-center
            gap-14
            lg:grid-cols-[1.2fr_0.8fr]
            lg:gap-16
          "
        >
          {/* ================= LEFT SIDE ================= */}
          <div>
            {/* Availability */}
            <div className="mb-7 flex items-center gap-3 sm:mb-8">
              <span
                className="
                  h-2.5
                  w-2.5
                  animate-pulse
                  rounded-full
                  bg-[#a67c52]
                "
              />

              <span
                className="
                  text-xs
                  uppercase
                  tracking-[0.2em]
                  text-[#8b5e3c]
                  dark:text-[#a67c52]
                  sm:text-sm
                  sm:tracking-[0.25em]
                "
              >
                Available for work
              </span>
            </div>

            {/* Heading */}
            <h1
              className="
                text-5xl
                font-semibold
                leading-[0.95]
                tracking-[-0.04em]
                sm:text-6xl
                md:text-7xl
                lg:text-8xl
              "
            >
              Hi, I'm
              <br />

              <span
                className="
                  text-[#8b5e3c]
                  dark:text-[#a67c52]
                "
              >
                Tripti Soni.
              </span>
            </h1>

            {/* Subtitle */}
            <div className="mt-7 max-w-2xl sm:mt-8">
              <p
                className="
                  text-lg
                  font-light
                  leading-relaxed
                  text-stone-700
                  dark:text-white/80
                  sm:text-xl
                  md:text-2xl
                "
              >
                A{" "}
                <span
                  className="
                    font-medium
                    text-stone-950
                    dark:text-white
                  "
                >
                  MERN STACK Developer
                </span>{" "}
                crafting clean, modern and meaningful digital experiences.
              </p>
            </div>

            {/* Description */}
            <p
              className="
                mt-5
                max-w-xl
                text-sm
                leading-7
                text-stone-500
                dark:text-white/45
                sm:mt-6
                sm:text-base
              "
            >
              I transform ideas into elegant websites and applications
              with a focus on performance, simplicity and great user
              experiences.
            </p>

            {/* ================= BUTTONS ================= */}
            <div
              className="
                mt-8
                flex
                flex-wrap
                items-center
                gap-3
                sm:mt-10
                sm:gap-4
              "
            >
              {/* Primary Button */}
              <a
                href="#projects"
                className="
                  group
                  rounded-full
                  bg-[#6f4e37]
                  px-5
                  py-3
                  text-sm
                  font-medium
                  text-white
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-[#8b5e3c]
                  hover:shadow-[0_10px_40px_rgba(166,124,82,0.25)]
                  sm:px-7
                  sm:py-3.5
                  sm:text-base
                "
              >
                View My Work

                <span
                  className="
                    ml-2
                    inline-block
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                >
                  →
                </span>
              </a>

              {/* Secondary Button */}
              <a
                href="#contact"
                className="
                  rounded-full
                  border
                  border-stone-300
                  px-5
                  py-3
                  text-sm
                  font-medium
                  text-stone-800
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[#a67c52]
                  hover:text-[#8b5e3c]
                  dark:border-white/15
                  dark:text-white
                  dark:hover:border-[#a67c52]
                  dark:hover:text-[#a67c52]
                  sm:px-7
                  sm:py-3.5
                  sm:text-base
                "
              >
                Let's Talk
              </a>
            </div>

            {/* ================= SOCIAL LINKS ================= */}
            <div
              className="
                mt-10
                flex
                items-center
                gap-5
                sm:mt-14
                sm:gap-7
              "
            >
              {/* GitHub */}
              <a
                href="https://github.com/triptisoni615-sketch"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-xs
                  text-stone-400
                  transition
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                  sm:text-sm
                "
              >
                GitHub
              </a>

              <span
                className="
                  h-1
                  w-1
                  rounded-full
                  bg-stone-300
                  dark:bg-white/20
                "
              />

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/tripti-soni-6672b0429/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-xs
                  text-stone-400
                  transition
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                  sm:text-sm
                "
              >
                LinkedIn
              </a>

              <span
                className="
                  h-1
                  w-1
                  rounded-full
                  bg-stone-300
                  dark:bg-white/20
                "
              />

              {/* Telegram */}
              <a
                href="https://web.telegram.org/k/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-xs
                  text-stone-400
                  transition
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                  sm:text-sm
                "
              >
                Telegram
              </a>
            </div>
          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div
            className="
              relative
              mt-10
              flex
              justify-center
              lg:mt-0
              lg:block
            "
          >
            <div
              className="
                relative
                h-[290px]
                w-[290px]

                sm:h-[340px]
                sm:w-[340px]

                md:h-[380px]
                md:w-[380px]

                lg:mx-auto
                lg:h-[420px]
                lg:w-[420px]
              "
            >
              {/* ================= OUTER CIRCLE ================= */}
              <div
                className="
                  absolute
                  inset-0
                  rounded-full
                  border
                  border-[#a67c52]/30
                  dark:border-[#a67c52]/20
                "
              />

              {/* ================= INNER CIRCLE ================= */}
              <div
                className="
                  absolute
                  inset-6
                  rounded-full
                  border
                  border-stone-300
                  dark:border-white/10

                  sm:inset-7
                  lg:inset-8
                "
              />

              {/* ================= PHOTO CIRCLE ================= */}
              <div
                className="
                  absolute
                  inset-12
                  overflow-hidden
                  rounded-full
                  bg-gradient-to-br
                  from-[#e7ddd5]
                  to-[#f5f2ef]
                  shadow-[0_0_100px_rgba(111,78,55,0.12)]

                  dark:from-[#2a1d16]
                  dark:to-[#0d0c0b]
                  dark:shadow-[0_0_100px_rgba(166,124,82,0.12)]

                  sm:inset-14
                  lg:inset-16
                "
              >
                <img
                  src="/Tripti.png"
                  alt="Tripti Soni"
                  className="
                    h-full
                    w-full
                    object-cover

                    object-[center_20%]

                    transition-transform
                    duration-500

                    hover:scale-[1.03]
                  "
                />
              </div>

              {/* ================= EXPERIENCE BADGE ================= */}
              <div
                className="
                  absolute
                  right-[-8px]
                  top-5
                  rounded-xl
                  border
                  border-stone-200
                  bg-white/85
                  px-3
                  py-2
                  shadow-xl
                  backdrop-blur-md

                  dark:border-white/10
                  dark:bg-[#151210]/85

                  sm:right-[-10px]
                  sm:top-8
                  sm:rounded-2xl
                  sm:px-4
                  sm:py-3

                  lg:right-0
                  lg:top-12
                  lg:px-5
                  lg:py-4
                "
              >
                <p
                  className="
                    text-[10px]
                    text-stone-400
                    dark:text-white/40
                    sm:text-xs
                  "
                >
                  Experience
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    font-semibold
                    text-[#8b5e3c]
                    dark:text-[#a67c52]
                    sm:text-base
                    lg:text-lg
                  "
                >
                  1.5 Years
                </p>
              </div>

              {/* ================= PROJECTS BADGE ================= */}
              <div
                className="
                  absolute
                  bottom-5
                  left-[-8px]
                  rounded-xl
                  border
                  border-stone-200
                  bg-white/85
                  px-3
                  py-2
                  shadow-xl
                  backdrop-blur-md

                  dark:border-white/10
                  dark:bg-[#151210]/85

                  sm:bottom-8
                  sm:left-[-10px]
                  sm:rounded-2xl
                  sm:px-4
                  sm:py-3

                  lg:bottom-16
                  lg:left-0
                  lg:px-5
                  lg:py-4
                "
              >
                <p
                  className="
                    text-[10px]
                    text-stone-400
                    dark:text-white/40
                    sm:text-xs
                  "
                >
                  Projects
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    font-semibold
                    text-stone-900
                    dark:text-white
                    sm:text-base
                    lg:text-lg
                  "
                >
                  5+
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= SCROLL INDICATOR ================= */}
      <div
        className="
          absolute
          bottom-6
          left-1/2
          hidden
          -translate-x-1/2
          flex-col
          items-center
          gap-3
          md:flex
        "
      >
        <span
          className="
            text-[10px]
            uppercase
            tracking-[0.3em]
            text-stone-400
            dark:text-white/30
          "
        >
          Scroll
        </span>

        <div
          className="
            h-10
            w-px
            bg-gradient-to-b
            from-[#a67c52]
            to-transparent
          "
        />
      </div>
    </section>
  );
}

export default Hero;