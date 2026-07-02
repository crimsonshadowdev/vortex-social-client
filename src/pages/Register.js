import React, { useState } from 'react';
import axios from 'axios';
function Register({ onLogin }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/register', { username, email, password });
      onLogin(res.data.user);
    } catch (err) { alert('Erreur d\'inscription'); }
  };
  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Nom d'utilisateur" onChange={e => setUsername(e.target.value)} required />
      <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} required />
      <input type="password" placeholder="Mot de passe" onChange={e => setPassword(e.target.value)} required />
      <button type="submit">S'inscrire</button>
    </form>
  );
}
export default Register;
