import React from 'react';
import { Calendar, User, ArrowRight, Send, Book, Bookmark } from 'lucide-react';

const Blog = () => {
  const blogs = [
    {
      id: 1,
      category: "Business",
      title: "Introduction to Javascript for the Beginners",
      date: "06 Nov, 2023",
      author: "John Kite",
      image: "https://eduvibe.react.devsvibe.com/images/blog/post-02/post-01.jpg"
    },
    {
      id: 2,
      category: "Education",
      title: "Identity Design for a New Courses Crusader Work",
      date: "10 Nov, 2023",
      author: "Hazel Thomas",
      image: "https://eduvibe.react.devsvibe.com/images/blog/post-02/post-02.jpg"
    }
  ];

  return (
    <div style={{ fontFamily: "'Urbanist', sans-serif" }} className="w-full font-sans"> 
      <section className="bg-[#525fe1] py-16 px-6 relative overflow-hidden text-center text-white">
        <div className="absolute top-10 left-10 opacity-20"><Book size={40} /></div>
        <div className="absolute top-20 right-20 opacity-20 rotate-12">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="uppercase tracking-[0.3em] text-[10px] font-bold opacity-90">Subscribe Newsletter</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-3 mb-8">Get Every Latest News</h2>          
          <div className="relative max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Enter your mail address" 
              className="w-full py-4 px-6 pr-16 rounded-full bg-amber-50 text-black focus:outline-none shadow-xl"/>
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#5F51E8] p-3 rounded-full hover:bg-indigo-700 transition-colors shadow-lg">
              <Send size={20} className="text-white" />
            </button>
          </div>
        </div>
      </section>
      <section className="bg-gradient-to-b from-[#FFF5F1] to-white py-20 px-6 relative" style={{backgroundImage: `url('https://eduvibe.react.devsvibe.com/static/media/home-one-blog.b0f3107e08d8e4efdbf1.jpg')`}}>
        <div className="absolute left-10 top-1/2 opacity-20"><img src="	https://eduvibe.react.devsvibe.com/images/shapes/shape-04-02.png" alt="" /></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="text-left">
              <span className="text-[#5F51E8] font-bold uppercase tracking-widest text-xs">Blog & News</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">Trending on Our Blogs</h2>
            </div>
            <button className="mt-6 md:mt-0 bg-[#5F51E8] text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-slate-900 transition-all shadow-lg hover:-translate-y-1">
              Read More Blogs <ArrowRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogs.map((blog) => (
              <div key={blog.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-500 border border-gray-50 flex flex-col">
                <div className="p-8 space-y-4 flex-grow text-left">
                  <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">{blog.category}</span>
                  <h3 className="text-2xl font-black text-slate-900 leading-tight hover:text-[#5F51E8] cursor-pointer transition-colors">
                    {blog.title}
                  </h3>
                  <div className="flex items-center gap-6 pt-2 text-gray-400 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-black-400" />
                      <span>{blog.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User size={16} className="text-black-400" />
                      <span>Posted By <span className="text-blue-600 font-medium">{blog.author}</span></span>
                    </div>
                  </div>
                </div>
                <div className="overflow-hidden aspect-video">
                  <img 
                    src={blog.image} 
                    alt={blog.title} 
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700" 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
export default Blog;