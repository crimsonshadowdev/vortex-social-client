import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.js';
import Login from './pages/Login.js';
import Register from './pages/Register.js';
import Chat from './pages/Chat.js';
import Stories from './pages/Stories.js';
import Settings from './pages/Settings.js';
import Certify from './pages/Certify.js';
import { io } from 'socket.io-client';

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('dark');
  const socket = user ? io('https://vortex-social-serveur.onrender.com') : null;

  useEffect(() => {
    const stored = localStorage.getItem('vortexUser');
    if (stored) {
      const u = JSON.parse(stored);
      setUser(u);
      setTheme(u.theme || 'dark');
    }
  }, []);

  const login = (userData) => {
    localStorage.setItem('vortexUser', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('vortexUser');
    setUser(null);
  };

  return (
    <Router>
      <div className={`app ${theme}`}>
        <nav className="navbar">
          <Link to="/">🏠 Accueil</Link>
          {user ? (
            <>
              <Link to="/chat">💬 Chat</Link>
              <Link to="/stories">📖 Stories</Link>
              <Link to="/settings">⚙️ Paramètres</Link>
              <Link to="/certify">✅ Certification</Link>
              <button onClick={logout}>Déconnexion</button>
            </>
          ) : (
            <>
              <Link to="/login">Connexion</Link>
              <Link to="/register">Inscription</Link>
            </>
          )}
        </nav>
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/login" element={<Login onLogin={login} />} />
          <Route path="/register" element={<Register onLogin={login} />} />
          <Route path="/chat" element={<Chat user={user} socket={socket} />} />
          <Route path="/stories" element={<Stories user={user} />} />
          <Route path="/settings" element={<Settings user={user} setTheme={setTheme} />} />
          <Route path="/certify" element={<Certify user={user} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
