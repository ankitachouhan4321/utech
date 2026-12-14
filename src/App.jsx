import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import About from './pages/About';
import Contact from './pages/Contact';

import HydraulicPowerPack from './pages/HydraulicPowerPack';
import HydraulicCylinders from './pages/HydraulicCylinders';
import HydraulicPressMachine from './pages/HydraulicPressMachine'
import HydraulicDeepDrawMachine from './pages/HydraulicDeepDrawMachine';
import HydraulicBailingPress from './pages/HydraulicBailingPress';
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

        <Route path="/hydraulic-power-pack" element={<HydraulicPowerPack />} />
        <Route path="/hydraulic-cylinders" element={<HydraulicCylinders />} />
        <Route path="/hydraulic-press-machine" element={<HydraulicPressMachine/>}/>
        <Route path="/hydraulic-deep-draw-machine" element={<HydraulicDeepDrawMachine/>} />
        <Route path='/hydraulic-bailing-press' element={<HydraulicBailingPress/>} />


      </Routes>
      <Footer/>
    </>
  )
}

export default App

// https://preview.industrial.anpsthemes.com/demo14/
// https://sunhydrauliceng.com/
