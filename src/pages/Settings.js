import React from 'react';
import axios from 'axios';
function Settings({ user, setTheme }) {
  const changeTheme = async (theme) => {
    await axios.put('/api/theme/' + user._id, { theme });
    setTheme(theme);
    alert('Thème mis à jour !');
  };

  return (
    <div>
      <h2>Paramètres</h2>
      <h3>Thème</h3>
      <button onClick={() => changeTheme('dark')}>Sombre</button>
      <button onClick={() => changeTheme('light')}>Clair</button>
      <button onClick={() => changeTheme('red')}>Rouge Crimson</button>
    </div>
  );
}
export default Settings;
