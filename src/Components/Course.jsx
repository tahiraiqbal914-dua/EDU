import React from 'react';
import { ArrowRight } from 'lucide-react';

const Course = () => {
  const categories = [
    {
      id: 1,
      title: "Graphics Design",
      courses: "23 Courses",
      image: "https://eduvibe.react.devsvibe.com/images/category/category-01/category-01.jpg",
      description: "Lorem Ipsum is simply for this dummy text of the printing.",
    },
    {
      id: 2,
      title: "Business Analysis",
      courses: "18 Courses",
      image: "https://eduvibe.react.devsvibe.com/images/category/category-01/category-02.jpg", 
      description: "Lorem Ipsum is simply for this dummy text of the printing.",
    },
    {
      id: 3,
      title: "Data Science",
      courses: "15 Courses",
      image: "https://eduvibe.react.devsvibe.com/images/category/category-01/category-03.jpg",
      description: "Lorem Ipsum is simply for this dummy text of the printing.",
    },
    {
      id: 4,
      title: "Architecture",
      courses: "20 Courses",
      image: "https://eduvibe.react.devsvibe.com/images/category/category-01/category-04.jpg",
      description: "Lorem Ipsum is simply for this dummy text of the printing.",
    },
  ];

  return (
    <section style={{ fontFamily: "'Urbanist', sans-serif" }} className="relative w-full py-20 px-6 overflow-hidden bg-[#fff9f5]">

      <div className="absolute top-10 left-10 opacity-20">
        <div className="grid grid-cols-4 gap-2">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
          ))}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="mb-12">
          <span className="text-indigo-600 font-[800] uppercase tracking-widest text-[16px]">
            Course Categories
          </span>
          <h2 className="text-[40px] font-[800] text-slate-900 mt-2">
            Popular Topics To Learn
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer transform hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
              </div>
              <div className="p-6">
                <p className="text-indigo-500 text-[16px] font-medium mb-1">{cat.courses}</p>
                <h3 className="text-[20px] font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-gray-500 text-[16px] leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg text-[18px] font-[700] inline-flex items-center gap-2 transition-all shadow-lg hover:shadow-indigo-200">
          All Categories
          <ArrowRight size={18} />
        </button>
      </div>
      <div className="absolute bottom-20 right-10 opacity-10 hidden lg:block">
         <div className="grid grid-cols-6 gap-3">
            {[...Array(24)].map((_, i) => (
              <div key={i} className="w-2 h-2 bg-slate-400 rounded-sm"></div>
            ))}
         </div>
      </div>
    </section>
  );
};
export default Course;