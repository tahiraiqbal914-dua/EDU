import React from 'react'
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import Course from './Components/Course';
import Page from './Components/Page';
import Testimonial from './Components/Testimonial';
import Team from './Components/Team';
import ChooseUs from './Components/ChooseUs';
import Blog from './Components/Blog';
import Footer from './Components/Footer';

const App = () => {
  return (
    <div className="font-sans m-0 p-0">
      <Navbar/>
      <Home/>
      <About/>
      <Course/>
      <Page/>
      <Testimonial/>
      <Team/>
      <ChooseUs/>
      <Blog/>
      <Footer/>
    </div>
  );
};

export default App;
