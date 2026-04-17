import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './Pagees/Home';
import Hosting from './Pagees/Hosting';
import About from './Pagees/About';
import Auth from './Pagees/Auth';
import Domain from './Pagees/Domain';
import Contact from './Pagees/Contact';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-dark font-sans flex flex-col">
      <Navbar />
      <main className="pt-24 flex-grow px-6 sm:px-12 md:px-24 mx-auto w-full"> 
        {/* pt-24 provides spacing so the fixed navbar doesn't cover content */}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/hosting' element={<Hosting />} />
          <Route path='/about' element={<About />} />
          <Route path='/auth' element={<Auth />} />
          <Route path='/domain' element={<Domain />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;