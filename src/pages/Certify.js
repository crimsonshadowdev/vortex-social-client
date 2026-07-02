import React from 'react';
import axios from 'axios';
function Certify({ user }) {
  const requestCertification = async () => {
    try {
      await axios.post('/api/certifications/request', { userId: user._id });
      alert('Demande envoyée ! Vous êtes maintenant certifié.');
    } catch (err) { alert('Erreur'); }
  };

  return (
    <div>
      <h2>Certification</h2>
      <button onClick={requestCertification}>Demander la certification</button>
    </div>
  );
}
export default Certify;
