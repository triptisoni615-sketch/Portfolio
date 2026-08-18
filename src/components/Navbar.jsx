import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import { useState } from "react";
import { useTheme } from "./ThemeContext.jsx";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Skills", href: "#skills" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { dark, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-5 left-0 right-0 z-50 px-4"
    >
      <nav
        className="
          mx-auto max-w-6xl
          flex items-center justify-between
          rounded-full border
          border-stone-300/60 dark:border-stone-700/60
          bg-white/80 dark:bg-black/80
          backdrop-blur-xl
          px-5 py-3
          shadow-lg shadow-black/5
        "
      >
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 text-lg font-bold tracking-tight"
        >
          <span
            className="
              flex h-9 w-9 items-center justify-center
              rounded-full
              bg-[#6F4E37]
              text-white
            "
          >
            T
          </span>

          <span className="hidden sm:block text-stone-900 dark:text-white">
            TRIPTI
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="
                rounded-full px-4 py-2
                text-sm font-medium
                text-stone-600 dark:text-stone-300
                transition-all duration-200
                hover:bg-[#6F4E37]
                hover:text-white
              "
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">

          {/* GitHub */}
          <a
            href="https://github.com/triptisoni615-sketch"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="
              flex h-10 items-center justify-center
              rounded-full
              border border-stone-300 dark:border-stone-700
              px-4
              text-stone-700 dark:text-stone-200
              transition-all duration-200
              hover:bg-[#6F4E37]
              hover:border-[#6F4E37]
              hover:text-white
            "
          >
            <span className="text-sm font-medium">
              <FaGithub />
            </span>
          </a>

          {/* Theme Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="
              flex h-10 w-10 items-center justify-center
              rounded-full
              border border-stone-300 dark:border-stone-700
              text-stone-700 dark:text-stone-200
              transition-all
              hover:bg-stone-100 dark:hover:bg-stone-900
            "
          >
            <motion.div
              key={dark ? "moon" : "sun"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
            >
              {dark ? <Moon size={18} /> : <Sun size={18} />}
            </motion.div>
          </button>

          {/* Contact */}
          <a
            href="#contact"
            className="
              hidden sm:flex items-center gap-1
              rounded-full
              bg-[#6F4E37]
              px-4 py-2.5
              text-sm font-semibold text-white
              transition-all
              hover:bg-[#5A3E2B]
            "
          >
            Let's Talk
            <ArrowUpRight size={16} />
          </a>

          {/* Mobile Menu */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="
              flex md:hidden h-10 w-10
              items-center justify-center
              rounded-full
              border border-stone-300 dark:border-stone-700
              text-stone-700 dark:text-stone-200
              transition-colors
            "
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="
            mx-auto mt-3 max-w-6xl
            rounded-3xl border
            border-stone-300 dark:border-stone-700
            bg-white dark:bg-black
            p-4 shadow-xl
          "
        >
          <div className="flex flex-col gap-1">

            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="
                  rounded-2xl px-4 py-3
                  text-stone-700 dark:text-stone-200
                  hover:bg-[#6F4E37]
                  hover:text-white
                "
              >
                {item.name}
              </a>
            ))}

            {/* GitHub Mobile */}
            <a
              href="https://github.com/triptisoni615-sketch"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="
                mt-2
                rounded-2xl px-4 py-3
                text-stone-700 dark:text-stone-200
                hover:bg-[#6F4E37]
                hover:text-white
              "
            >
            </a>

          </div>
        </motion.div>
      )}
    </motion.header>
  );
}