import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, ArrowRight } from "lucide-react";

/* ===== Animation Variants ===== */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const About = () => {
  return (
    <section style={{ fontFamily: "'Urbanist', sans-serif" }} className="max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-center gap-12 font-sans overflow-hidden">

      {/* ================= LEFT: IMAGE COMPOSITION ================= */}
      <motion.div
        variants={fadeLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative w-full lg:w-1/2 flex justify-center"
      >
        {/* Main Image */}
        <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl w-4/5">
          <img
            src="https://eduvibe.react.devsvibe.com/images/about/about-09/about-image-01.jpg"
            alt="Students studying together"
            className="w-full h-auto object-cover"
          />

          {/* Badge */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: -12 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="absolute top-8 -left-10 z-30 cursor-pointer"
          >
            <img
              src="https://eduvibe.react.devsvibe.com/images/about/about-09/badge.png"
              alt="13+ Years Experience"
              className="w-32 h-32 md:w-40 md:h-40"
            />
          </motion.div>
        </div>

        {/* Inset Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="absolute -bottom-8 right-0 z-20 w-1/2 rounded-xl overflow-hidden border-8 border-white shadow-2xl"
        >
          <img
            src="https://eduvibe.react.devsvibe.com/images/about/about-09/about-image-02.jpg"
            alt="Young woman student"
            className="w-full h-auto"
          />
        </motion.div>

        {/* Decorative Dots */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute -bottom-10 -left-4 -z-10 grid grid-cols-5 gap-2 opacity-20"
        >
          {[...Array(25)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
          ))}
        </motion.div>
      </motion.div>

      {/* ================= RIGHT: CONTENT ================= */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="w-full lg:w-1/2 space-y-6"
      >
        <motion.header variants={fadeUp}>
          <span className="text-blue-600 font-[800] uppercase tracking-widest text-[16px]">
            About Us
          </span>
          <h2 className="text-4xl md:text-[40px] font-[800] text-slate-900 mt-2 leading-tight">
            Creating A Community Of Life Long Learners
          </h2>
        </motion.header>

        <motion.p
          variants={fadeUp}
          className="text-gray-500 text-[16px] leading-relaxed border-l-4 border-blue-400 pl-4"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nunc
          null liobortis nibh porttitor. Facilisi arcu, nibh vel risus, morbi
          pharetra.
        </motion.p>

        {/* Features */}
        <motion.div variants={stagger} className="space-y-8 mt-8">
          {/* Feature 1 */}
          <motion.div variants={fadeUp} className="flex items-start gap-4">
            <div className="bg-orange-500 p-3 rounded-full text-white shadow-lg shadow-orange-200">
              <BookOpen size={24} />
            </div>
            <div>
              <h3 className="font-bold text-[20px] text-slate-800">
                Flexible Classes
              </h3>
              <p className="text-gray-500 text-[16px] mt-1">
                It is a long established fact that a reader will be distracted by
                this on readable content of when looking at its layout.
              </p>
            </div>
          </motion.div>

          {/* Feature 2 */}
          <motion.div variants={fadeUp} className="flex items-start gap-4">
            <div className="bg-orange-500 p-3 rounded-full text-white shadow-lg shadow-orange-200">
              <GraduationCap size={24} />
            </div>
            <div>
              <h3 className="font-bold text-[20px] text-slate-800">
                Learn From Anywhere
              </h3>
              <p className="text-gray-500 text-[16px] mt-1">
                It is a long established fact that a reader will be distracted by
                this on readable content of when looking at its layout.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Button */}
        <motion.button
          variants={fadeUp}
          whileHover={{ y: -4 }}
          className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-md text-[18px] font-[700] flex items-center gap-2 group">
          Know About Us
          <ArrowRight
            size={18}
            className="group-hover:translate-x-1 transition-transform"
          />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default About;