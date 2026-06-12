import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './Pages/Hero/Hero.jsx';

import Footer from './Components/Footer/Footer.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hero />} />
 
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;