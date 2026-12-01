import React from 'react';
import Navbar from './Components/Navbar';

import Home from './Components/Home';
import About from './Components/About';
import Services from './Components/Services';
import IndustryFocus from './Components/IndustryFocus';
import Safety from './Components/Safety';
import Partners from './Components/Partners';
import Contact from './Components/Contact';

function App() {
  return (
    <>
      <Navbar />

      <div id="home"><Home /></div>
      <div id="about"><About /></div>
      <div id="services"><Services /></div>
      <div id="industry-focus"><IndustryFocus /></div>
      <div id="safety"><Safety /></div>
      <div id="partners"><Partners /></div>
      <div id="contact"><Contact /></div>
    </>
  );
}

export default App;
