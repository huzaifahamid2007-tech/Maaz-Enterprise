
import { Routes, Route } from 'react-router-dom';
import './App.css';

import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

import Home from './Components/Pages/Home';
import About from './Components/Pages/About';
import Products from './Components/Pages/Products';
import Industries from './Components/Pages/Industries';
import Solution from './Components/Pages/Solutions';
import Safety from './Components/Pages/Safety';

import Contact from './Components/Pages/Contact';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/solutions" element={<Solution />} />
        <Route path="/safety" element={<Safety />} />
        <Route path="*" element={<Home />} />
        
      </Routes>

      <Footer />
    </>
  );
}

export default App;
