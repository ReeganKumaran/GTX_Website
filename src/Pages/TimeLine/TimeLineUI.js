import { useScroll, useTransform, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** Vertical timeline whose line fills in as the visitor scrolls. */
export default function TimeLineUI({ steps }) {
  const listRef = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  // The height changes when text wraps differently or the layout is shown for
  // the first time after a resize, so keep measuring it.
  useEffect(() => {
    const measure = () => setHeight(listRef.current?.offsetHeight || 0);

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="relative w-full md:px-10" ref={containerRef}>
      <div className="relative max-w-7xl mx-auto pb-24">
        <ol ref={listRef}>
          {steps.map((step) => (
            <li
              key={step.id}
              className="flex justify-start pt-10 md:pt-16 first:pt-0"
            >
              <div className="sticky top-32 self-start z-10 ml-3 h-10 w-10 flex-shrink-0 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center">
                <span aria-hidden="true">{step.id}</span>
              </div>

              <div className="pl-5 pr-4 pt-1 max-w-2xl">
                <h3 className="text-xl md:text-2xl mb-2 font-bold text-gray-800">
                  {step.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div
          aria-hidden="true"
          style={{ height }}
          className="absolute left-[31px] top-0 overflow-hidden w-0.5 bg-blue-200"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-0.5 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
