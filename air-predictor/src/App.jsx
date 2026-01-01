import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header1';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Prediction from './pages/Prediction';
import Statistics from './pages/Statistics';
import Insights from './pages/Insights';
import Contact from './pages/Contact';
import './App.css';
import MLPrediction from './components/MLPrediction';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Router>
      <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/current" element={<Prediction />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/prediction" element={<MLPrediction/>}/>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;