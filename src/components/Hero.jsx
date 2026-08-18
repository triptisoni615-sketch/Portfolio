// import { useTheme } from "./ThemeContext.jsx";
// function Hero() {
//   return (
//     <section className="relative min-h-screen  overflow-hidden bg-[#0b0a09] text-white">

//       {/* Background decorative elements */}
//       <div className="absolute  left-[-150px] top-[-150px] h-[450px] w-[450px] rounded-full bg-[#6f4e37]/20 blur-[120px]" />

//       <div className="absolute  bottom-[-200px] right-[-100px] h-[500px] w-[500px] rounded-full bg-[#8b5e3c]/10 blur-[130px]" />

//       {/* Grid background */}
//       <div
//         className="absolute inset-0 opacity-[0.04]"
//         style={{
//           backgroundImage:
//             "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
//           backgroundSize: "70px 70px",
//         }}
//       />

//       {/* Main content */}
//       <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-30 lg:px-12">

//         <div className="grid w-full items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">

//           {/* LEFT CONTENT */}
//           <div>

//             {/* Availability */}
//             <div className="mb-8 flex items-center gap-3">
//               <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#a67c52]" />

//               <span className="text-sm uppercase tracking-[0.25em] text-[#a67c52]">
//                 Available for work
//               </span>
//             </div>

//             {/* Heading */}
//             <h1 className="text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-8xl">
//               Hi, I'm
//               <br />

//               <span className="text-[#a67c52]">
//                 Tripti Soni.
//               </span>
//             </h1>

//             {/* Subtitle */}
//             <div className="mt-8 max-w-2xl">
//               <p className="text-xl font-light leading-relaxed text-white/80 md:text-2xl">
//                 A{" "}
//                 <span className="font-medium text-white">
//                   MERN STACK Developer
//                 </span>{" "}
//                 crafting clean, modern and meaningful digital experiences.
//               </p>
//             </div>

//             {/* Description */}
//             <p className="mt-6 max-w-xl text-base leading-7 text-white/45">
//               I transform ideas into elegant websites and applications
//               with a focus on performance, simplicity and great user
//               experiences.
//             </p>

//             {/* Buttons */}
//             <div className="mt-10 flex flex-wrap items-center gap-4">

//               <a
//                 href="#projects"
//                 className="group rounded-full bg-[#a67c52] px-7 py-3.5 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#b8895d] hover:shadow-[0_10px_40px_rgba(166,124,82,0.25)]"
//               >
//                 View My Work
//                 <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
//                   →
//                 </span>
//               </a>

//               <a
//                 href="#contact"
//                 className="rounded-full border border-white/15 px-7 py-3.5 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#a67c52] hover:text-[#a67c52]"
//               >
//                 Let's Talk
//               </a>
//             </div>

//             {/* Social links */}
//             <div className="mt-14 flex items-center gap-7">
//               <a
//                 href="#"
//                 className="text-sm text-white/40 transition hover:text-[#a67c52]"
//               >
//                 GitHub
//               </a>

//               <span className="h-1 w-1 rounded-full bg-white/20" />

//               <a
//                 href="#"
//                 className="text-sm text-white/40 transition hover:text-[#a67c52]"
//               >
//                 LinkedIn
//               </a>

//               <span className="h-1 w-1 rounded-full bg-white/20" />

//               <a
//                 href="#"
//                 className="text-sm text-white/40 transition hover:text-[#a67c52]"
//               >
//                 Instagram
//               </a>
//             </div>
//           </div>

//           {/* RIGHT SIDE */}
//           <div className="relative hidden lg:block">

//             {/* Decorative frame */}
//             <div className="relative mx-auto aspect-square max-w-[420px]">

//               {/* Outer circle */}
//               <div className="absolute inset-0 rounded-full border border-[#a67c52]/20" />

//               {/* Inner circle */}
//               <div className="absolute inset-8 rounded-full border border-white/10" />

//               {/* Center */}
//               <div className="absolute inset-16 flex items-center justify-center rounded-full bg-gradient-to-br from-[#2a1d16] to-[#0d0c0b] shadow-[0_0_100px_rgba(166,124,82,0.12)]">

//                 <div className="text-center">
//                   <span className="block text-7xl font-semibold tracking-tight text-[#a67c52]">
//                     &lt;/&gt;
//                   </span>

//                   <span className="mt-3 block text-xs uppercase tracking-[0.35em] text-white/30">
//                     Build · Create · Inspire
//                   </span>
//                 </div>
//               </div>

//               {/* Floating badge */}
//               <div className="absolute right-0 top-12 rounded-2xl border border-white/10 bg-[#151210]/80 px-5 py-4 shadow-xl backdrop-blur-md">
//                 <p className="text-xs text-white/40">
//                   Experience
//                 </p>

//                 <p className="mt-1 text-lg font-semibold text-[#a67c52]">
//                   2+ Years
//                 </p>
//               </div>

//               {/* Floating badge */}
//               <div className="absolute bottom-16 left-0 rounded-2xl border border-white/10 bg-[#151210]/80 px-5 py-4 shadow-xl backdrop-blur-md">
//                 <p className="text-xs text-white/40">
//                   Projects
//                 </p>

//                 <p className="mt-1 text-lg font-semibold">
//                   20+
//                 </p>
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* Bottom scroll indicator */}
//       <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
//         <span className="text-[10px] uppercase tracking-[0.3em] text-white/30">
//           Scroll
//         </span>

//         <div className="h-10 w-px bg-gradient-to-b from-[#a67c52] to-transparent" />
//       </div>

//     </section>
//   );
// }

// export default Hero;













function Hero() {
  return (
    <section
      id="home"
      className="
        relative min-height: 100vh overflow-hidden
        bg-stone-50 text-stone-900
        transition-colors duration-500
        dark:bg-[#0b0a09] dark:text-white
      "
    >
      {/* Background Glow */}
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

      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-30 lg:px-12">
        <div className="grid w-full items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">

          {/* LEFT */}
          <div>

            {/* Availability */}
            <div className="mb-8 flex items-center gap-3">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#a67c52]" />

              <span className="text-sm uppercase tracking-[0.25em] text-[#8b5e3c] dark:text-[#a67c52]">
                Available for work
              </span>
            </div>

            {/* Heading */}
            <h1
              className="
                text-5xl font-semibold
                leading-[0.95]
                tracking-[-0.04em]
                sm:text-6xl
                md:text-7xl
                lg:text-8xl
              "
            >
              Hi, I'm
              <br />

              <span className="text-[#8b5e3c] dark:text-[#a67c52]">
                Tripti Soni.
              </span>
            </h1>

            {/* Subtitle */}
            <div className="mt-8 max-w-2xl">
              <p className="text-xl font-light leading-relaxed text-stone-700 dark:text-white/80 md:text-2xl">
                A{" "}
                <span className="font-medium text-stone-950 dark:text-white">
                  MERN STACK Developer
                </span>{" "}
                crafting clean, modern and meaningful digital experiences.
              </p>
            </div>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-7 text-stone-500 dark:text-white/45">
              I transform ideas into elegant websites and applications
              with a focus on performance, simplicity and great user
              experiences.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4">

              {/* Primary */}
              <a
                href="#projects"
                className="
                  group rounded-full
                  bg-[#6f4e37]
                  px-7 py-3.5
                  font-medium text-white
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-[#8b5e3c]
                  hover:shadow-[0_10px_40px_rgba(166,124,82,0.25)]
                "
              >
                View My Work

                <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              {/* Secondary */}
              <a
                href="#contact"
                className="
                  rounded-full
                  border border-stone-300
                  px-7 py-3.5
                  font-medium
                  text-stone-800
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#a67c52]
                  hover:text-[#8b5e3c]

                  dark:border-white/15
                  dark:text-white
                  dark:hover:border-[#a67c52]
                  dark:hover:text-[#a67c52]
                "
              >
                Let's Talk
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-14 flex items-center gap-7">

              <a
                href="https://github.com/triptisoni615-sketch"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="
                  text-sm text-stone-400
                  transition
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                "
              >
                GitHub
              </a>

              <span className="h-1 w-1 rounded-full bg-stone-300 dark:bg-white/20" />

              <div className="flex flex-wrap gap-3">


                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/tripti-soni-6672b0429/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                  text-sm text-stone-400
                  transition
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                "
                >
                  LinkedIn
                </a>

              </div>

              <span className="h-1 w-1 rounded-full bg-stone-300 dark:bg-white/20" />

              <a
                href="https://web.telegram.org/k/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-sm text-stone-400
                  transition
                  hover:text-[#8b5e3c]
                  dark:text-white/40
                  dark:hover:text-[#a67c52]
                "
              >
                Telegram
              </a>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative hidden lg:block">

            <div className="relative mx-auto aspect-square max-w-[420px]">

              {/* Outer Circle */}
              <div
                className="
                  absolute inset-0 rounded-full
                  border border-[#a67c52]/30
                  dark:border-[#a67c52]/20
                "
              />

              {/* Inner Circle */}
              <div
                className="
                  absolute inset-8 rounded-full
                  border border-stone-300
                  dark:border-white/10
                "
              />

              {/* Center Circle */}
              <div
                className="
                  absolute inset-16
                  flex items-center justify-center
                  rounded-full
                  bg-gradient-to-br
                  from-[#e7ddd5] to-[#f5f2ef]
                  shadow-[0_0_100px_rgba(111,78,55,0.12)]

                  dark:from-[#2a1d16]
                  dark:to-[#0d0c0b]
                  dark:shadow-[0_0_100px_rgba(166,124,82,0.12)]
                "
              >

                <div className="text-center">

                  <span
                    className="
                      block text-7xl
                      font-semibold tracking-tight
                      text-[#8b5e3c]
                      dark:text-[#a67c52]
                    "
                  >
                    &lt;/&gt;
                  </span>

                  <span
                    className="
                      mt-3 block text-xs
                      uppercase tracking-[0.35em]
                      text-stone-500
                      dark:text-white/30
                    "
                  >
                    Build · Create · Inspire
                  </span>

                </div>
              </div>

              {/* Experience Badge */}
              <div
                className="
                  absolute right-0 top-12
                  rounded-2xl
                  border border-stone-200
                  bg-white/80
                  px-5 py-4
                  shadow-xl
                  backdrop-blur-md

                  dark:border-white/10
                  dark:bg-[#151210]/80
                "
              >
                <p className="text-xs text-stone-400 dark:text-white/40">
                  Experience
                </p>

                <p className="mt-1 text-lg font-semibold text-[#8b5e3c] dark:text-[#a67c52]">
                  1.5 Years
                </p>
              </div>

              {/* Projects Badge */}
              <div
                className="
                  absolute bottom-16 left-0
                  rounded-2xl
                  border border-stone-200
                  bg-white/80
                  px-5 py-4
                  shadow-xl
                  backdrop-blur-md

                  dark:border-white/10
                  dark:bg-[#151210]/80
                "
              >
                <p className="text-xs text-stone-400 dark:text-white/40">
                  Projects
                </p>

                <p className="mt-1 text-lg font-semibold text-stone-900 dark:text-white">
                  5+
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="text-[10px] uppercase tracking-[0.3em] text-stone-400 dark:text-white/30">
          Scroll
        </span>

        <div className="h-10 w-px bg-gradient-to-b from-[#a67c52] to-transparent" />
      </div>
    </section>
  );
}

export default Hero;