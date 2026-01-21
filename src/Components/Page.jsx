import React from 'react';
import { Users, BookOpen, Star, Heart, ArrowRight } from 'lucide-react';

const Page = () => {
  const courses = [
    {
      id: 1,
      image: "https://eduvibe.react.devsvibe.com/images/course/course-01/course-01.jpg",
      instructor: "James Carlson",
      instructorImg: "https://eduvibe.react.devsvibe.com/images/instructor/instructor-small/instructor-1.jpg",
      rating: "4.9",
      title: "Competitive Strategy law for all students",
      students: "753 Students",
      lessons: "29 Lessons",
      price: "$45.00 USD",
      oldPrice: "$55.00 USD",
      duration: "13 Hours",
    },
    {
      id: 2,
      image: "https://eduvibe.react.devsvibe.com/images/course/course-01/course-02.jpg",
      instructor: "Nancy Phipps",
      instructorImg: "https://eduvibe.react.devsvibe.com/images/instructor/instructor-small/instructor-2.jpg",
      rating: "4.8",
      title: "Machine Learning A-Z: Hands-On Python and java",
      students: "255 Students",
      lessons: "35 Lessons",
      price: "$55.00 USD",
      oldPrice: null,
      duration: "8 Hours",
    },
    {
      id: 3,
      image: "https://eduvibe.react.devsvibe.com/images/course/course-01/course-03.jpg",
      instructor: "Linda Bacote",
      instructorImg: "https://eduvibe.react.devsvibe.com/images/instructor/instructor-small/instructor-6.jpg",
      rating: "5.0",
      title: "Achieving Advanced in Insights with Big",
      students: "550 Students",
      lessons: "40 Lessons",
      price: "$7.00 USD",
      oldPrice: "$99.00 USD",
      duration: "15 Hours",
    },
    {
      id: 4,
      image: "https://eduvibe.react.devsvibe.com/images/course/course-01/course-04.jpg",
      instructor: "Linda Bacote",
      instructorImg: "https://eduvibe.react.devsvibe.com/images/instructor/instructor-small/instructor-8.jpg",
      rating: "5.0",
      title: "Achieving Advanced in Insights with Big",
      students: "550 Students",
      lessons: "40 Lessons",
      price: "$89.00 USD",      
      duration: "15 Hours",
    },
    {
      id: 5,
      image: "https://eduvibe.react.devsvibe.com/images/course/course-01/course-05.jpg",
      instructor: "Linda Bacote",
      instructorImg: "https://eduvibe.react.devsvibe.com/images/instructor/instructor-small/instructor-1.jpg",
      rating: "5.0",
      title: "Achieving Advanced in Insights with Big",
      students: "550 Students",
      lessons: "40 Lessons",
      price: "FREE",
      duration: "15 Hours",
    },
    {
      id: 6,
      image: "https://eduvibe.react.devsvibe.com/images/course/course-01/course-06.jpg",
      instructor: "Linda Bacote",
      instructorImg: "https://eduvibe.react.devsvibe.com/images/instructor/instructor-small/instructor-2.jpg",
      rating: "5.0",
      title: "Achieving Advanced in Insights with Big",
      students: "550 Students",
      lessons: "40 Lessons",
      price: "$7.00 USD",
      oldPrice: "$99.00 USD",
      duration: "15 Hours",
    }
  ];

  return (
    <section style={{ fontFamily: "'Urbanist', sans-serif" }} className="py-20 px-6 bg-white relative overflow-hidden">
      <div className="absolute top-20 left-10 text-orange-200 opacity-50">○</div>
      <div className="absolute bottom-20 right-10 text-orange-200 opacity-50 flex gap-1">
        <span>●</span><span>●</span><span>●</span>
      </div>
      <div className="max-w-7xl mx-auto">      
        <div className="text-center mb-12">
          <span className="text-blue-600 font-[800] uppercase tracking-widest text-[16px]">
            Popular Courses
          </span>
          <h2 className="text-[40px] font-[800] text-slate-900 mt-2">
            Featured On This Month
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {courses.map((course) => (
            <div key={course.id} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden rounded-t-2xl">
                <img src={course.image} alt={course.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-orange-500 text-white text-[14px] font-[600] px-2 py-1 rounded flex items-center gap-1">
                  <span className="w-2 h-2 bg-white rounded-full"></span> {course.duration}
                </div>
                <button className="absolute top-4 right-4 bg-white/80 hover:bg-white p-2 rounded-full text-gray-400 hover:text-red-500 transition-colors">
                  <Heart size={16} />
                </button>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-[16px] font-[600]">
                    <img src={course.instructorImg} className="w-8 h-8 rounded-full" alt={course.instructor} />
                    <span className="text-sm text-gray-600 font-medium">{course.instructor}</span>
                  </div>
                  <div className="flex items-center gap-1 text-orange-400">
                    <Star size={14} fill="currentColor" />
                    <span className="text-sm font-bold text-gray-400">({course.rating})</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-4 line-clamp-2 hover:text-blue-600 cursor-pointer transition-colors">
                  {course.title}
                </h3>
                <div className="flex items-center gap-6 text-gray-400 text-sm mb-6">
                  <div className="flex items-center gap-1.5">
                    <Users size={16} /> {course.students}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BookOpen size={16} /> {course.lessons}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600 font-[700] text-[16px]">{course.price}</span>
                    {course.oldPrice && (
                      <span className="text-gray-300 line-through text-[16px]">{course.oldPrice}</span>)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-indigo-200">
            View All Courses
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};
export default Page;