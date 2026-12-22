import React, { useRef, useState } from 'react';
import { techStack } from '../assets/assets';
import Header from '../Components/Header';
import { motion } from 'framer-motion';

const TechStack = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const current = techStack[activeIndex];

  const handleKeyDown = (event) => {
    const last = techStack.length - 1;
    const target = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (target === undefined) return;
    event.preventDefault();
    setActiveIndex(target);
    tabRefs.current[target].focus();
  };

  return (
    <div className="px-4 py-16 overflow-hidden">
      <div className='text-center mb-10 flex flex-col items-center justify-center'>
        <div className="w-20 h-1 bg-blue-600 mb-2 rounded-full"></div>
        <Header text1="Our" text2="Tech Stack" />
      </div>

      <div
        role="tablist"
        aria-label="Technology categories"
        onKeyDown={handleKeyDown}
        className="flex justify-center gap-x-6 gap-y-3 mb-10 flex-wrap max-w-6xl mx-auto"
      >
        {techStack.map(({ id, name }, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={id}
              ref={(element) => { tabRefs.current[index] = element; }}
              type="button"
              role="tab"
              id={`tech-tab-${id}`}
              aria-selected={isActive}
              aria-controls="tech-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              className={`text-lg font-medium border-b-2 pb-1 transition-colors ${isActive
                ? 'text-blue-600 border-blue-600'
                : 'text-gray-600 border-transparent hover:text-blue-600'
                }`}
            >
              {name}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id="tech-panel" aria-labelledby={`tech-tab-${current.id}`}>
        <ul
          key={current.id}
          className="flex flex-wrap justify-center gap-y-8 max-w-5xl mx-auto"
        >
          {current.images.map(({ name, image }, index) => (
            <motion.li
              key={name}
              className="w-1/3 sm:w-1/4 md:w-1/5 flex flex-col items-center px-2 group"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
                ease: [0.25, 0.8, 0.25, 1],
              }}
            >
              <div className="p-4 rounded-lg bg-white shadow-sm group-hover:bg-blue-50 group-hover:shadow-md transition-all duration-300">
                <img
                  src={image}
                  alt=""
                  width="64"
                  height="64"
                  className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain"
                />
              </div>
              <span className="text-xs sm:text-sm text-gray-600 mt-2 text-center">{name}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TechStack;
