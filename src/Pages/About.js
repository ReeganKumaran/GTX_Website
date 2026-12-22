import React from "react";
import { Users, Target, Award, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
const yAxis = 150;
const headingVariants = {
  hidden: { opacity: 0, y: yAxis },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      bounce: 0.3,
      duration: 0.6,
      staggerChildren: 0.05, 
    },
  },
};
const cardVariants = {
  hidden: { opacity: 0, y: yAxis },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 12,
      duration: 0.5,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: yAxis },
  visible: { opacity: 1, y: 0 },
};
const AboutUs = () => {
  return (
    <div className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <motion.span
              variants={headingVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 1 }}
              style={{ display: "inline-block" }}
            >
              {/* Letters animate one by one, so give screen readers the whole text. */}
              <span className="sr-only">About Our Company</span>
              {["About", "Our", "Company"].map((word) => (
                <span
                  key={word}
                  aria-hidden="true"
                  className="inline-block whitespace-nowrap mx-[0.14em]"
                >
                  {word.split("").map((char, index) => (
                    <motion.span
                      key={index}
                      variants={letterVariants}
                      style={{ display: "inline-block" }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              ))}
            </motion.span>
          </h2>
          <motion.p
            className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            We're a forward-thinking company dedicated to delivering exceptional
            results through innovation, expertise, and unwavering commitment to
            our clients' success.
          </motion.p>
        </div>
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center group">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <Users className="w-8 h-8 text-blue-600" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Expert Team
              </h3>
              <p className="text-gray-600">
                Our diverse team of professionals brings decades of combined
                experience to every project.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                <Target className="w-8 h-8 text-green-600" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Clear Vision
              </h3>
              <p className="text-gray-600">
                We maintain a clear focus on our goals and deliver measurable
                results for our clients.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200 transition-colors">
                <Award className="w-8 h-8 text-orange-600" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Quality Focus
              </h3>
              <p className="text-gray-600">
                Excellence is at the heart of everything we do, ensuring
                superior outcomes every time.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  Our Mission
                </h3>
                <p className="text-gray-600 mb-6">
                  To empower businesses worldwide with cutting-edge solutions
                  that drive growth, enhance efficiency, and create lasting
                  value for all stakeholders.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <ChevronRight className="w-5 h-5 text-blue-600" aria-hidden="true" />
                    <span className="text-gray-700">
                      Innovation-driven approach
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <ChevronRight className="w-5 h-5 text-blue-600" aria-hidden="true" />
                    <span className="text-gray-700">
                      Client-centric solutions
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <ChevronRight className="w-5 h-5 text-blue-600" aria-hidden="true" />
                    <span className="text-gray-700">
                      Sustainable growth focus
                    </span>
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-white p-4 sm:p-6 text-center rounded-xl shadow-sm border border-gray-200">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    1+
                  </div>
                  <div className="text-gray-600 font-medium">
                    Projects Completed
                  </div>
                </div>
                <div className="bg-white p-4 sm:p-6 text-center rounded-xl shadow-sm border border-gray-200">
                  <div className="text-3xl font-bold text-green-700 mb-2">
                    100%
                  </div>
                  <div className="text-gray-600 font-medium">
                    Client Satisfaction
                  </div>
                </div>
                <div className="bg-white p-4 sm:p-6 text-center rounded-xl shadow-sm border border-gray-200">
                  <div className="text-3xl font-bold text-orange-700 mb-2">
                    24/7
                  </div>
                  <div className="text-gray-600 font-medium">
                    Support Available
                  </div>
                </div>
                <div className="bg-white p-4 sm:p-6 text-center rounded-xl shadow-sm border border-gray-200">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    1+
                  </div>
                  <div className="text-gray-600 font-medium">
                    Countries Served
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutUs;
