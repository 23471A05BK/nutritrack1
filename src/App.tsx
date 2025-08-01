import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Nutrients from './pages/Nutrients';
import Calculator from './pages/Calculator';
import MealPlanner from './pages/MealPlanner';
import Dashboard from './pages/Dashboard';
import Recipes from './pages/Recipes';
import Progress from './pages/Progress';
import Community from './pages/Community';
import Premium from './pages/Premium';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/nutrients" element={<Nutrients />} />
              <Route path="/calculator" element={<Calculator />} />
              <Route path="/meal-planner" element={<MealPlanner />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/recipes" element={<Recipes />} />
              <Route path="/progress" element={<Progress />} />
              <Route path="/community" element={<Community />} />
              <Route path="/premium" element={<Premium />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;