import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Linkedin, Facebook, Twitter, Youtube } from 'lucide-react';

const Team = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const instructors = [
    { id: 1, name: "James Carlson", role: "WordPress Expert", image: "https://eduvibe.react.devsvibe.com/images/instructor/instructor-03/instructor-1.jpg" },
    { id: 2, name: "Nancy Phipps", role: "Digital Marketer", image: "https://eduvibe.react.devsvibe.com/images/instructor/instructor-03/instructor-2.jpg" },
    { id: 3, name: "Troy Hall", role: "PHP Expert", image: "https://eduvibe.react.devsvibe.com/images/instructor/instructor-03/instructor-3.jpg" },
    { id: 4, name: "Isabelle Bruner", role: "UI Designer", image: "https://eduvibe.react.devsvibe.com/images/instructor/instructor-03/instructor-4.jpg" }
  ];

  return (
    <section  className="relative py-16 md:py-24 overflow-hidden px-4" style={{backgroundImage: `url('https://eduvibe.react.devsvibe.com/static/media/home-one-instructor.d6b889d2ee591630b787.jpg'), fontFamily: "'Urbanist', sans-serif"` , backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] bg-white opacity-10 rounded-full blur-[80px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-black opacity-20 rounded-full blur-[100px]" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <header className="mb-12 md:mb-16">
          <span className="text-white/80 font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs">
            Team Member
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-3">
            Meet Our Instructor
          </h2>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {instructors.map((member, index) => (
            <div 
              key={member.id}
              className="relative group cursor-pointer w-full"
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}>
              <div className="rounded-2xl overflow-hidden transition-all duration-500 shadow-lg group-hover:shadow-2xl">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"/>
              </div>
              <AnimatePresence mode="wait">
                {activeIndex === index && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-white p-4 md:p-6 rounded-xl shadow-2xl text-left z-20">
                    <h3 className="text-lg md:text-xl font-bold text-slate-900 leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-gray-500 text-xs md:text-sm mb-3 md:mb-4">
                      {member.role}
                    </p>
                    <div className="flex gap-3 md:gap-4 text-[#5F51E8]">
                      <Linkedin size={18} className="hover:text-black transition-colors" />
                      <Facebook size={18} className="hover:text-black transition-colors" />
                      <Twitter size={18} className="hover:text-black transition-colors" />
                      <Youtube size={18} className="hover:text-black transition-colors" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Team;