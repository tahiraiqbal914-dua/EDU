import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TestimonialSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Lorraine D. Raines",
      role: "SEO Expert",
      image: "https://eduvibe.react.devsvibe.com/images/testimonial-section/testimonial-01.jpg", 
      userImg: "https://eduvibe.react.devsvibe.com/images/testimonial/testimonial-01/client-01.png", 
      quote: "Lorem ipsuted by s, sit amet consectetur adisge elit. Nemo perferendis accusantium of using Ipsum is possimus vel atque doloribus at voluptatters, as consectetura, explicabo anto libero archke readable Engle voluptatibus corporis esse.",
      accentColor: "bg-indigo-600"
    },
    {
      id: 2,
      name: "David M. Houser",
      role: "Graphic Designer",
      image: "https://eduvibe.react.devsvibe.com/images/testimonial-section/testimonial-01.jpg",
      userImg: "https://eduvibe.react.devsvibe.com/images/testimonial/testimonial-01/client-02.png",
      quote: "I was amazed by the quality of the courses. The instructors are experts in their fields and the community support is top-notch. It has completely changed my perspective on online learning.",
      accentColor: "bg-blue-600"
    },
    {
      id: 3,
      name: "Sarah Jenkins",
      role: "Data Scientist",
      image: "https://eduvibe.react.devsvibe.com/images/testimonial-section/testimonial-01.jpg",
      userImg: "https://eduvibe.react.devsvibe.com/images/testimonial/testimonial-01/client-03.png",
      quote: "The flexible learning schedule allowed me to pivot my career while working a full-time job. I couldn't have asked for a better platform to help me achieve my professional goals.",
      accentColor: "bg-purple-600"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section style={{ fontFamily: "'Urbanist', sans-serif" }} className="relative min-h-screen w-full bg-gradient-to-br from-orange-50 via-white to-purple-50 flex items-center justify-center overflow-hidden py-12">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-10 left-10 opacity-10 animate-pulse">
        <svg width="120" height="120" viewBox="0 0 100 100" className="text-orange-400">
          <path d="M10,50 Q30,10 50,50 T90,50" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      <div className="absolute bottom-10 right-10 opacity-10">
        <div className="grid grid-cols-6 gap-3">
          {[...Array(24)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-slate-400 rounded-full"></div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <header className="text-center mb-12">
          <span className="text-indigo-600 font-[800] uppercase tracking-[0.2em] text-[16px]">Testimonial</span>
          <h2 className="text-[40px] font-extrabold text-slate-900 mt-2">What Our Student Says</h2>
        </header>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col lg:flex-row items-center gap-16"
            >
              {/* Left Side: Image + Constant Floating Badge */}
              <div className="relative w-full lg:w-1/2 flex justify-center">
                <div className="relative w-full max-w-md">
                  <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                    <img 
                      src={testimonials[currentSlide].image} 
                      alt={testimonials[currentSlide].name} 
                      className="w-full h-auto object-cover aspect-[4/5]"
                    />
                  </div>

                  {/* FLOATING BOX (Constant Animation) */}
                  <div className="absolute top-20 -left-12 bg-white p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex items-center gap-4 animate-float border border-gray-50 z-20">
                    <div className="bg-yellow-100 p-3 rounded-xl">
                      <span className="text-2xl">🏆</span>
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 text-xl leading-none">50K+</h4>
                      <p className="text-gray-500 text-xs font-semibold mt-1">Satisfied Learners</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Content */}
              <div className="w-full lg:w-1/2 space-y-8 text-left">
                <div className="text-indigo-600 opacity-20">
                  <Quote size={80} fill="currentColor" />
                </div>

                <blockquote className="text-2xl md:text-3xl text-slate-700 leading-relaxed font-medium italic">
                  "{testimonials[currentSlide].quote}"
                </blockquote>

                <div className="flex items-center gap-5 pt-6 border-t border-gray-100">
                  <img 
                    src={testimonials[currentSlide].userImg} 
                    alt={testimonials[currentSlide].name} 
                    className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 text-xl">{testimonials[currentSlide].name}</h4>
                    <p className="text-indigo-600 font-semibold">{testimonials[currentSlide].role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-16 hidden xl:block">
            <button onClick={prevSlide} className="p-4 rounded-full bg-white shadow-lg hover:bg-indigo-600 hover:text-white transition-all">
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-16 hidden xl:block">
            <button onClick={nextSlide} className="p-4 rounded-full bg-white shadow-lg hover:bg-indigo-600 hover:text-white transition-all">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-3 rounded-full transition-all duration-300 ${
                currentSlide === i ? 'w-10 bg-indigo-600' : 'w-3 bg-indigo-200'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
export default TestimonialSlider;