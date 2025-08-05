import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

/*
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

*/

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Clubs from './pages/Clubs';
import Members from './pages/Members';
import Checkins from './pages/Checkins';
import Payments from './pages/Payments';

export default function App() {
  return (
    <Router>
      <div className="container mt-4">
        <h1>djp ClubHub Admin</h1>
        <nav className="mb-4">
          <Link to="/" className="btn btn-primary me-2">Clubs</Link>
          <Link to="/members" className="btn btn-primary me-2">Members</Link>
          <Link to="/checkins" className="btn btn-primary me-2">Check-ins</Link>
          <Link to="/payments" className="btn btn-primary">Payments</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Clubs />} />
          <Route path="/members" element={<Members />} />
          <Route path="/checkins" element={<Checkins />} />
          <Route path="/payments" element={<Payments />} />
        </Routes>
      </div>
    </Router>
  );
}



