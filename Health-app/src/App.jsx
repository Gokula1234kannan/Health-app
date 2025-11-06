import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import RecordPage from './pages/RecordPage';
import Home from './pages/Home';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/record" element={<RecordPage/>} />
        
      </Routes>
    </Router>
  );
}

export default App
