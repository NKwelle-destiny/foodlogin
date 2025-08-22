/* import './App.css'; */
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 
import Sign from './components/Sign';
import Login from './components/Login';
import Landing from './components/Landing';
import Cart from './components/Cart';
import Home from './components/Home';
function App() {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<Landing/>}/>
          <Route path="/Sign" element={<Sign />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Home" element={<Home/>} />
      <Route path="/Cart" element={<Cart/>}/>
        </Routes>
    </Router>
  );
}

export default App;
