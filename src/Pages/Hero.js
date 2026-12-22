import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { ArrowRight, Sparkles } from "lucide-react";

const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "10+", label: "Years Experience" },
];

const floatingAnimation = {
  y: [0, -20, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  },
};

const Hero = () => {
  return (
    <div className="relative sm:min-h-[85vh] flex items-center overflow-hidden">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-8 w-full px-[5vw] pb-12 sm:pb-0">
        <motion.div
          className="w-full sm:w-1/2 flex items-center pt-8 sm:pt-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="gidole-regular">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 mb-4"
            >
              <Sparkles className="text-blue-600" size={20} aria-hidden="true" />
              <span className="text-sm text-blue-700 font-medium">Welcome to Gravitorix</span>
            </motion.div>

            <motion.h1
              className="text-4xl lg:text-6xl font-bold leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Great <span className="text-gradient1">Product</span> is <br />
              built by great <span className="text-gradient2">teams</span>
            </motion.h1>

            <motion.p
              className="prata-regular text-gray-600 max-w-md mt-5 leading-relaxed text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              We help build and manage a team of world-class developers to bring
              your vision to life
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <Link
                to="/#contact"
                className="group bg-gradient-to-r from-blue-600 to-sky-700 hover:from-blue-700 hover:to-sky-800 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-2"
              >
                Let's Get Started
                <ArrowRight
                  className="group-hover:translate-x-1 transition-transform"
                  size={18}
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/#services"
                className="border-2 border-blue-600 text-blue-700 hover:bg-blue-50 px-8 py-2.5 rounded-full font-medium transition-colors duration-300"
              >
                Explore Services
              </Link>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-stretch mt-12 divide-x divide-gray-300"
            >
              {stats.map(({ value, label }) => (
                <li key={label} className="px-4 sm:px-6 first:pl-0 last:pr-0">
                  <p className="text-3xl font-bold text-gray-900">{value}</p>
                  <p className="text-sm text-gray-600">{label}</p>
                </li>
              ))}
            </motion.ul>
          </div>
        </motion.div>

        {/* Hero right side with floating animation */}
        <motion.div
          className="w-full sm:w-1/2 relative"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.img
            className="w-full h-auto relative z-10"
            src={assets.hero_img}
            width="614"
            height="546"
            alt="Illustration of a team building a website together"
            animate={floatingAnimation}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-100 to-transparent opacity-30 rounded-3xl"></div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
