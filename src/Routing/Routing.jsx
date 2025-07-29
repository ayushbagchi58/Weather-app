import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from '../Layouts/Header';
import Home from '../Pages/Home';
import Error404 from '../Pages/Error404';


const Routing = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <div className={darkMode ? 'app dark-mode' : 'app light-mode'}>
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Routes>
        <Route path="/" element={<Home darkMode={darkMode} />} />
        <Route path="*" element={<Error404 />} />
      </Routes>
    </div>
    
  );
};

export default Routing;
