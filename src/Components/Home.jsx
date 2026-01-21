import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0 },
};

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0 },
};

const Home = () => {
  return (
    <div style={{ fontFamily: "'Urbanist', sans-serif" }} className="relative min-h-screen px-6 lg:px-20 py-16 flex items-center overflow-hidden bg-pink-50">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage:
            "url('https://eduvibe.react.devsvibe.com/static/media/home-one-banner.3885e64011ecb9920f13.jpg')",
        }}
      />

      {/* Floating Decorative Shapes */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute top-[10%] right-[48%] text-orange-400 text-4xl opacity-40 rotate-45 hidden lg:block"
      >
        <img src="https://eduvibe.react.devsvibe.com/images/shapes/shape-05.png" alt="" />
      </motion.div>

      {/* Main Layout */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">

        {/* LEFT CONTENT */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8 }}
        >
          <p className="text-indigo-600 font-[800] text-[16px] tracking-widest uppercase mb-5">
            Excellence in Education
          </p>

          <h1 className="text-4xl sm:text-5xl xl:text-[52px] font-[800] text-gray-900 leading-tight mb-6">
            Start Better <br />
            Learning Future <br />
            From Here
          </h1>

          <p className="text-gray-600 text-[20px] font-[500] leading-relaxed mb-8 pl-5 border-l-4 border-indigo-600 max-w-xl">
            Learning is a life-long journey that in fact we never find the
            terminate stop. Stop searching, enjoy the process.
          </p>

          <motion.button
            whileHover={{ y: -4 }}
            className="bg-indigo-600 text-white px-8 py-4 rounded-md font-semibold shadow-lg"
          >
            Get Started Today →
          </motion.button>
        </motion.div>

    {/* ================= RIGHT CONTENT (IMAGE ACCURATE) ================= */}
<div className="relative flex justify-center lg:justify-end">

  <div className="flex items-start gap-10">

    {/* ===== LEFT STACK (Course + Workshop) ===== */}
    <div className="relative flex flex-col items-center">

      {/* COURSE CARD */}
      <motion.div
        variants={fadeLeft}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.8 }}
        className="w-80 bg-white rounded-xl shadow-lg overflow-hidden z-20"
      >
        <div className="relative">
          <img
            src="https://eduvibe.react.devsvibe.com/images/banner/banner-01/banner-course.jpg"
            alt="Course"
            className="w-full h-40 object-cover"
          />
          <span className="absolute top-3 left-3 bg-indigo-600 text-white px-3 py-1 rounded text-[14px] font-[600]">
            UI Design
          </span>
        </div>

        <div className="p-5">
          <div className="flex gap-4 text-sm text-gray-500 mb-3">
            <span>📚 39 Lessons</span>
            <span>⏱ 8 Hours 28 min</span>
          </div>

          <h3 className="text-[18px] font-bold text-gray-900 mb-3">
            Learning How To Write As A Professional Author
          </h3>

          <p className="text-[14px] text-gray-500">
            Nunc laoreet, lectus dapibus maximus sapien and tincidunted nequesd
            for an finibu euarcu.
          </p>
        </div>
      </motion.div>

      {/* WORKSHOP CARD (DIRECTLY BELOW) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="
          mt-8
          w-64
          bg-white
          rounded-xl
          p-5
          shadow-xl
          text-center
        "
      >
        <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-yellow-200 flex items-center justify-center text-3xl">
          <img src="https://eduvibe.react.devsvibe.com/images/banner/banner-01/workshop.png" alt="" />
        </div>

        <h4 className="font-[700] text-[18px] text-gray-900 mb-1">
          Design Workshop
        </h4>

        <p className="text-[14px] text-gray-500 mb-4">
          Today at 6:00 am
        </p>

        <button className="w-full bg-orange-500 text-white py-2.5 rounded-md text-[14px] font-[600] hover:bg-orange-600 transition">
          Join Now →
        </button>
      </motion.div>
    </div>

    {/* ===== RIGHT VIDEO CARD ===== */}
    <motion.div
      variants={fadeRight}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.8, delay: 0.3 }}
      className="w-72 bg-white rounded-2xl shadow-xl overflow-hidden hidden lg:block"
    >
      <div className="relative">
        <img
          src="https://eduvibe.react.devsvibe.com/images/banner/banner-01/video-image.png"
          alt="Video Call"
          className="w-full h-96 object-cover"
        />
      </div>      
    </motion.div>
  </div>
</div>
      </div>
    </div>
  );
};

export default Home;