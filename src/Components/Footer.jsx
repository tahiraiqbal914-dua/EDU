import React from 'react';
import { 
  Facebook, 
  Linkedin, 
  Twitter, 
  Pin as Pinterest, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight,
  GraduationCap
} from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ fontFamily: "'Urbanist', sans-serif" }} className="bg-[#1F1F39] text-white py-16 px-6 md:px-12 relative overflow-hidden">
     <div className="absolute top-10 left-10 opacity-10 hidden md:block">        
        <div className="grid grid-cols-5 gap-2">
          {[...Array(25)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">              
              <img src="https://eduvibe.react.devsvibe.com/images/logo/logo-white.png" alt="" height={38} width={150} />
            </div>
            <p className="text-white leading-relaxed text-sm">
              It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, link: "#" },
                { Icon: Linkedin, link: "#" },
                { Icon: Pinterest, link: "#" },
                { Icon: Twitter, link: "#" }
              ].map((social, idx) => (
                <a 
                  key={idx} 
                  href={social.link} 
                  className="bg-[#6f6b80] p-3 rounded-md hover:bg-[#6f6b80] transition-colors duration-300">
                  <social.Icon size={18} /></a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-10 after:h-0.5 after:bg-[#5F51E8]">
              Explore
            </h3>
            <ul className="space-y-4">
              {['About Us', 'Upcoming Events', 'Blog & News', 'FAQ Question', 'Testimonial', 'Privacy Policy'].map((link) => (
                <li key={link} className="group">
                  <a href="#" className="text-white hover:text-white transition-colors flex items-center gap-2 text-sm">
                    <ChevronRight size={14} className="text-white group-hover:translate-x-1 transition-transform" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-10 after:h-0.5 after:bg-[#5F51E8]">
              Useful Links
            </h3>
            <ul className="space-y-4">
              {['Contact Us', 'Pricing Plan', 'Instructor Profile', 'Purchase Guide', 'Popular Courses', 'Event Details'].map((link) => (
                <li key={link} className="group">
                  <a href="#" className="text-white hover:text-white transition-colors flex items-center gap-2 text-sm">
                    <ChevronRight size={14} className="text-white group-hover:translate-x-1 transition-transform" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-10 after:h-0.5 after:bg-[#5F51E8]">
              Contact Info
            </h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4 text-sm text-white">
                <MapPin className="text-white shrink-0 mt-1" size={18} />
                <span>275 Quadra Street Victoria Road, New York</span>
              </li>
              <li className="flex items-center gap-4 text-sm text-white">
                <Phone className="text-white shrink-0" size={18} />
                <div className="flex flex-col">
                  <span>+1 (237) 382-2839</span>
                  <span>+1 (237) 382-2840</span>
                </div>
              </li>
              <li className="flex items-center gap-4 text-sm text-white">
                <Mail className="text-white shrink-0" size={18} />
                <span>yourmailaddress@example.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t flex flex-col md:flex-row justify-center items-center gap-4 text-sm text-white">
          <p>Copyright 2023 EduVibe Designed By DevsVibe. All Rights Reserved</p>
        </div>
      </div>      
    </footer>
  )};
  export default Footer;