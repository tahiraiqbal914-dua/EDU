import React, { useState, useEffect } from "react";
import { Search, User } from 'lucide-react';

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuItems = [
    { name: "Home", items: ["Home 1", "Home 2", "Home 3"] },
    { name: "About", items: ["About Us", "Our Team", "Testimonials"] },
    { name: "Courses", items: ["All Courses", "Categories", "Popular Courses"] },
    { name: "Pages", items: ["FAQ", "Pricing", "Gallery"] },
    { name: "Blog", items: ["Blog Grid", "Blog List", "Blog Details"] },
    { name: "Contact", items: ["Contact Us", "Location", "Support"] },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
  <>  
    <nav 
      style={{ fontFamily: "'Urbanist', sans-serif" }} 
      className={`sticky top-0 left-0 w-full flex justify-between items-center font-bold px-6 lg:px-20 py-5 relative z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-pink-50'}`}> 
    <img
      src="https://eduvibe.react.devsvibe.com/images/logo/logo.png"
      alt="EduVibe"
      className="h-9"/>
    <div className="hidden lg:flex gap-10 items-center">
      {menuItems.map((menu, index) => (
      <div
        key={index}
        className="relative"
        onMouseEnter={() => setOpenDropdown(index)}
        onMouseLeave={() => setOpenDropdown(null)}>
    <button className="text-gray-800 text-sm hover:text-indigo-600 flex items-center gap-1">
    {menu.name} <span className="text-xs">▾</span></button>

      {openDropdown === index && (        
    <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl py-2 min-w-[180px]">
      {menu.items.map((item, i) => (
        <a
        key={i}
        href="#"
        className="block px-5 py-2 text-sm hover:bg-indigo-50 hover:text-indigo-600">{item}</a>))}</div>
        )}</div>
        ))}</div>

    <div className="hidden lg:flex gap-5 items-center">
      <button className="flex items-center justify-center w-12 h-12 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group">
      <Search 
        size={20} 
        className="text-[#5F51E8] group-hover:scale-110 transition-transform" 
        strokeWidth={2.5} 
      />
    </button>
      <button className="flex items-center gap-3 bg-[#5F51E8] text-white px-8 py-3.5 rounded-lg font-bold text-base hover:bg-[#4A3ED1] transition-all shadow-md active:scale-95">

      <User size={20} strokeWidth={3} />
      
      <span className="tracking-wide">Login / Register</span>
    </button>
        </div>
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden text-2xl">☰</button>
      </nav>
      <div
        className={`fixed inset-0 z-40 transition ${
          mobileMenuOpen ? "visible" : "invisible"
        }`}>
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}/>
        <div
          className={`absolute top-0 left-0 h-full w-72 bg-white p-6 transform transition-transform duration-300 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl mb-6">✕</button>
          <div className="space-y-4">
            {menuItems.map((menu, index) => (
              <div key={index}>
                <button
                  onClick={() =>
                    setOpenDropdown(openDropdown === index ? null : index)
                  }
                  className="flex justify-between w-full text-gray-800 font-medium">
                  {menu.name}
                  <span>{openDropdown === index ? "−" : "+"}</span>
                </button>

                {openDropdown === index && (
                  <div className="mt-2 ml-4 space-y-2">
                    {menu.items.map((item, i) => (
                      <a
                        key={i}
                        href="#"
                        className="block text-sm text-gray-600 hover:text-indigo-600">{item}</a>))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 space-y-4">
            <button className="flex items-center justify-center w-12 h-12 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group">
            <Search size={20} className="text-[#5F51E8] group-hover:scale-110 transition-transform"strokeWidth={2.5}/>
            </button>
            <button className="flex items-center gap-3 bg-[#5F51E8] text-white px-8 py-3.5 rounded-lg font-bold text-base hover:bg-[#4A3ED1] transition-all shadow-md active:scale-95">
            <User size={20} strokeWidth={3} />
            <span className="tracking-wide">Login / Register</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
export default Navbar;