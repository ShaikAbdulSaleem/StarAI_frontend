import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import IdeaSubmission from './components/IdeaSubmission';
import PredictionResults from './components/PredictionResults';
import Collaboration from './components/Collaboration';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (token) => {
    localStorage.setItem('token', token);
    setToken(token);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route 
            path="/login" 
            element={!isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/register" 
            element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/dashboard" 
            element={isAuthenticated ? <Dashboard token={token} onLogout={handleLogout} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/submit-idea" 
            element={isAuthenticated ? <IdeaSubmission token={token} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/results/:projectId" 
            element={isAuthenticated ? <PredictionResults token={token} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/collaborate/:workspaceId" 
            element={isAuthenticated ? <Collaboration token={token} /> : <Navigate to="/login" />} 
          />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
