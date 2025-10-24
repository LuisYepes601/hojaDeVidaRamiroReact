import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Home from './pages/Home.tsx';
import About from './pages/About.tsx';
import Skills from './pages/Skills.tsx';
import Education from './pages/Education.tsx';
import Projects from './pages/Projects.tsx';
import Contact from './pages/Contact.tsx';
import Footer from './components/Footer.tsx';
import Admin from './pages/Admin.tsx';
import './App.css';

function Portfolio() {
  return (
    <div className="App">
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;
