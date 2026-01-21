import React from 'react';
import { Play, Monitor, Ruler, BookOpen, Clock } from 'lucide-react';

const ChooseUs = () => {
  const features = [
    {
      title: "Flexible Classes",
      desc: "Fusce tempor, tortor vehicula posuere, mi est iaculis quam, nec luctus enim",
      icon: <Monitor className="text-orange-500" size={32} strokeWidth={1.5} />,
    },
    {
      title: "Offline Mode",
      desc: "Fusce tempor, tortor vehicula posuere, mi est iaculis quam, nec luctus enim",
      icon: <Ruler className="text-orange-500" size={32} strokeWidth={1.5} />,
    },
    {
      title: "Flexible Learning",
      desc: "Fusce tempor, tortor vehicula posuere, mi est iaculis quam, nec luctus enim",
      icon: <BookOpen className="text-orange-500" size={32} strokeWidth={1.5} />,
    },
    {
      title: "Educator Support",
      desc: "Fusce tempor, tortor vehicula posuere, mi est iaculis quam, nec luctus enim",
      icon: <Clock className="text-orange-500" size={32} strokeWidth={1.5} />,
    }
  ];

  return (
    <section style={{ fontFamily: "'Urbanist', sans-serif" }} className="relative py-20 px-6 overflow-hidden bg-white">
      <div className="absolute left-10 bottom-20 opacity-30">
        <img src="https://eduvibe.react.devsvibe.com/images/shapes/shape-14.png" alt="dots" className="w-12 h-12" />
      </div>
      <div className="absolute right-10 bottom-10 opacity-30">
        <img src="https://eduvibe.react.devsvibe.com/images/shapes/shape-15.png" alt="stars" className="w-12 h-12" />
      </div>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">    
        <div className="w-full lg:w-1/2 space-y-10">
          <div>
            <span className="text-indigo-600 font-bold uppercase tracking-widest text-xs">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2">
              Our Core Features
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
            {features.map((feature, index) => (
              <div key={index} className="space-y-4">
                <div className="mb-2">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-1/2 relative flex justify-center items-center">
          <div className="absolute w-[110%] h-[110%] border border-orange-200 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute w-[105%] h-[105%] border border-orange-100 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          <div className="relative z-10 w-full aspect-square max-w-lg rounded-full overflow-hidden border-[12px] border-white shadow-2xl">
            <img 
              src="https://eduvibe.react.devsvibe.com/images/videopopup/choose-us-image-01.jpg" 
              alt="Students learning" 
              className="w-full h-full object-cover"/>
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group cursor-pointer">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
                <Play className="text-orange-500 fill-orange-500 ml-1" size={24} />
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-10 opacity-40">
            <img src="https://eduvibe.react.devsvibe.com/images/shapes/shape-11-01.png" alt="decor" className="w-10 h-10" />
          </div>
        </div>
      </div>
    </section>
  );
};
export default ChooseUs;