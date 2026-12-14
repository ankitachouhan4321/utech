import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import About from './pages/About';
import Contact from './pages/Contact';

import HydraulicCylinders from './pages/HydraulicCylinders';
import ScrollToHash from './components/ScrollToHash';



import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const App = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      offset: 100,
      delay: 0,
    });
  }, []);

  return (
    <>
    <Navbar/>
      <ScrollToHash/>
    <Routes>
      <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/hydraulic-cylinders" element={<HydraulicCylinders />} />
 

      </Routes>
      <Footer/>
    </>
  )
}

export default App

// https://preview.industrial.anpsthemes.com/demo14/
// https://sunhydrauliceng.com/
