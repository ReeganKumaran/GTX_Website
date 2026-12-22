import React, { useEffect, useRef, useState } from "react";
import { assets, services } from "../assets/assets";
import { motion } from "framer-motion";

const SWIPE_DISTANCE = 50;

const getCardsPerPage = () => {
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 768) return 2;
  return 1;
};

const Services = () => {
  const [selectedPage, setSelectedPage] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(getCardsPerPage);
  const touchStart = useRef(null);

  useEffect(() => {
    const updateCardsPerPage = () => setCardsPerPage(getCardsPerPage());

    window.addEventListener("resize", updateCardsPerPage);
    return () => window.removeEventListener("resize", updateCardsPerPage);
  }, []);

  const pageCount = Math.ceil(services.length / cardsPerPage);
  // A wider window has fewer pages, so the selected one may no longer exist.
  const currentPage = Math.min(selectedPage, pageCount - 1);

  const showPrevious = () => setSelectedPage((currentPage - 1 + pageCount) % pageCount);
  const showNext = () => setSelectedPage((currentPage + 1) % pageCount);

  const handleTouchStart = ({ touches }) => {
    touchStart.current = { x: touches[0].clientX, y: touches[0].clientY };
  };

  const handleTouchEnd = ({ changedTouches }) => {
    if (!touchStart.current) return;
    const deltaX = changedTouches[0].clientX - touchStart.current.x;
    const deltaY = changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;

    // Ignore taps and vertical scrolling.
    if (Math.abs(deltaX) < SWIPE_DISTANCE || Math.abs(deltaX) < Math.abs(deltaY)) return;
    if (deltaX < 0) showNext();
    else showPrevious();
  };

  return (
    <div className="relative w-full px-4 sm:px-6 lg:px-8 py-16 bg-[#F9F9FF]">
      <div
        className="max-w-7xl mx-auto"
        role="group"
        aria-roledescription="carousel"
        aria-labelledby="services-heading"
      >
        <div
          className="absolute -top-9 left-1/2 transform -translate-x-1/2 w-[72px] h-[36px] overflow-hidden z-10"
          aria-hidden="true"
        >
          <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-blue-500 to-blue-700"></div>
        </div>

        <div className="text-center mb-8">
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
          >
            Services we offer
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions tailored to elevate your business
          </p>
        </div>

        <div className="flex justify-end items-center mb-4 gap-2 px-4">
          <p className="text-sm text-gray-600 mr-2" aria-live="polite">
            <span className="sr-only">Services page </span>
            {currentPage + 1} of {pageCount}
          </p>
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous services"
            className="bg-white hover:bg-blue-50 shadow-md rounded-full p-3 transition-all duration-200 hover:shadow-lg"
          >
            <img src={assets.left_arrow} alt="" className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Next services"
            className="bg-white hover:bg-blue-50 shadow-md rounded-full p-3 transition-all duration-200 hover:shadow-lg"
          >
            <img src={assets.right_arrow} alt="" className="w-5 h-5" />
          </button>
        </div>

        <div
          className="overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none"
            style={{
              transform: `translateX(-${currentPage * 100}%)`,
            }}
          >
            {Array.from({ length: pageCount }).map((_, pageIndex) => (
              <ul
                key={pageIndex}
                aria-hidden={pageIndex !== currentPage}
                className="grid gap-6 min-w-full p-4"
                style={{ gridTemplateColumns: `repeat(${cardsPerPage}, minmax(0, 1fr))` }}
              >
                {services
                  .slice(pageIndex * cardsPerPage, (pageIndex + 1) * cardsPerPage)
                  .map((service, index) => (
                    <motion.li
                      key={service.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <motion.div
                        className="h-full bg-white rounded-xl p-6 shadow-sm border-2 border-transparent hover:border-blue-500 transition-colors duration-300"
                        whileHover={{
                          scale: 1.02,
                          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                        }}
                      >
                        <div
                          className="w-14 h-14 mb-4 border-2 border-blue-500 rounded-full p-3 flex items-center justify-center bg-blue-50"
                          aria-hidden="true"
                        >
                          {service.image}
                        </div>
                        <h3 className="font-semibold text-lg text-blue-700 mb-3">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {service.description}
                        </p>
                      </motion.div>
                    </motion.li>
                  ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-6">
          {Array.from({ length: pageCount }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedPage(index)}
              aria-label={`Show services page ${index + 1}`}
              aria-current={currentPage === index}
              className="group py-2 px-1"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  currentPage === index
                    ? "w-8 bg-gradient-to-r from-blue-500 to-blue-700"
                    : "w-2 bg-gray-400 group-hover:bg-gray-500"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
