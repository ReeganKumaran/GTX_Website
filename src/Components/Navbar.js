import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { assets } from "../assets/assets";
import { sectionLinks } from "../config/site";
import useDialog from "../hooks/useDialog";

const SECTION_IDS = [...sectionLinks.map(({ id }) => id), "contact"];
const DESKTOP_WIDTH = 640; // Tailwind "sm", where the menu button is hidden

// The active section is the last one whose top has passed 40% of the screen.
const findActiveSection = () =>
  SECTION_IDS.reduce((active, id) => {
    const section = document.getElementById(id);
    if (!section) return active;
    const passed = section.getBoundingClientRect().top <= window.innerHeight * 0.4;
    return passed ? id : active;
  }, null);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const { pathname } = useLocation();
  const closeMenu = () => setMenuOpen(false);
  const menuRef = useDialog(menuOpen, closeMenu);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 8);
      setActiveSection(findActiveSection());
    };
    const handleResize = () => {
      update();
      if (window.innerWidth >= DESKTOP_WIDTH) setMenuOpen(false);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", handleResize);
    };
  }, [pathname]);

  return (
    <>
      <motion.header
        className={`w-full px-[5vw] flex justify-between items-center py-4 font-medium sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
          scrolled ? "bg-white/90 backdrop-blur-md shadow-md" : ""
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/#home" className="group flex-shrink-0">
          <img
            src={assets.logo}
            alt="Gravitorix home"
            width="872"
            height="133"
            className="w-44 h-auto transition-transform group-hover:scale-105"
          />
        </Link>

        <nav aria-label="Main" className="hidden sm:block">
          <ul className="flex gap-5 text-base text-gray-600 whitespace-nowrap mx-5">
            {sectionLinks.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <li key={id}>
                  <Link
                    to={`/#${id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`group flex flex-col items-center gap-1 py-1 hover:text-blue-600 transition-colors ${
                      isActive ? "text-blue-600" : ""
                    }`}
                  >
                    {label}
                    <span
                      aria-hidden="true"
                      className={`h-0.5 bg-blue-600 rounded-full transition-all duration-300 ${
                        isActive ? "w-1/2" : "w-0 group-hover:w-1/4"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link
          to="/#contact"
          className="hidden sm:block text-white font-semibold bg-gradient-to-r from-blue-700 to-sky-600 hover:from-blue-800 hover:to-sky-700 px-6 lg:px-8 py-2 rounded-full whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-lg"
        >
          Contact us
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          className="sm:hidden p-2 -mr-2 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors"
        >
          <Menu size={26} aria-hidden="true" />
        </button>
      </motion.header>

      {/* Full-screen menu for small screens. Kept outside the header because the
          header's backdrop blur would confine a fixed child to the header. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="sm:hidden fixed inset-0 bg-white z-50 flex flex-col text-gray-600 overflow-y-auto"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="flex justify-between items-center px-[5vw] py-4">
              <img src={assets.logo} alt="" className="w-44 h-auto" />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="p-2 -mr-2 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                <X size={26} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Main" className="mt-6 px-6">
              <ul className="flex flex-col items-center gap-2 text-lg font-medium">
                {sectionLinks.map(({ id, label }) => {
                  const isActive = activeSection === id;
                  return (
                    <li key={id}>
                      <Link
                        to={`/#${id}`}
                        onClick={closeMenu}
                        aria-current={isActive ? "location" : undefined}
                        className={`block px-6 py-3 rounded-full hover:bg-blue-50 hover:text-blue-600 transition-colors ${
                          isActive ? "text-blue-700 bg-blue-50" : ""
                        }`}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                to="/#contact"
                onClick={closeMenu}
                className="block mt-8 text-center text-white font-semibold bg-gradient-to-r from-blue-700 to-sky-600 hover:from-blue-800 hover:to-sky-700 px-8 py-3 rounded-full transition-colors"
              >
                Contact us
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
