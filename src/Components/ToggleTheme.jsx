import React from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import ThemeContext from '../contexts/Theme';

function ToggleTheme() {
  const { theme, toggleTheme } = React.useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} className="mode-button" title="Ganti Tema">
      {theme === 'light' ? <FaMoon /> : <FaSun />}
    </button>
  );
}

export default ToggleTheme;
