import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import About from './pages/About';
import Contact from './pages/Contact';

import HydraulicCylinders from './pages/HydraulicCylinders';
import HydraulicPowerPack from './pages/HydraulicPowerPack';
import HydraulicPressMachine from './pages/HydraulicPressMachine';
import  RubberMouldingCompressionHydraulicPressMachine from './pages/RubberMouldingCompressionHydraulicPressMachine';
import PETBottleHydraulicPressMachine from './pages/PETBottleHydraulicPressMachine';
import VerticalScrapBalingPressMachine from './pages/VerticalScrapBalingPressMachine';
import TravellingHeadClickerMachine from './pages/TravellingHeadClickerMachine';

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
        <Route path="/hydraulic-power-Pack" element={<HydraulicPowerPack />} />
        <Route path="/hydraulic-press-machine" element={<HydraulicPressMachine />} />
        <Route path="/rubber-moulding-compression-hydraulic-press-machine" element={<RubberMouldingCompressionHydraulicPressMachine />} />
        <Route path="/pet-bottle-hydraulic-press-machine" element={<PETBottleHydraulicPressMachine />} />
        <Route path="/vertical-scrap-baling-press-machine" element={<VerticalScrapBalingPressMachine />} />
        <Route path="/travelling-head-clicker-machine" element={<TravellingHeadClickerMachine />} />

      </Routes>
      <Footer/>
    </>
  )
}

export default App

// https://preview.industrial.anpsthemes.com/demo14/
// https://sunhydrauliceng.com/
