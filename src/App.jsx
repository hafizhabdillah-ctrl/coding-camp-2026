import React from 'react';
import MainPage from './Pages/MainPage';
import AddPage from './Pages/AddPage';
import ArchivePage from './Pages/ArchivePage';
import DetailPage from './Pages/DetailPage';
import ErrorPage from './Pages/ErrorPage';
import RegisterPage from './Pages/RegisterPage';
import LoginPage from './Pages/LoginPage';
import ThemeContext from './contexts/Theme';
import LocaleContext from './contexts/Locale';
import ToggleTheme from './Components/ToggleTheme';
import ToggleLocale from './Components/ToggleLocale';
import { Route, Routes, Navigate } from 'react-router-dom';
import { getUserLogged, putAccessToken } from './utils/network-data';

function App() {
  const [authedUser, setAuthedUser] = React.useState(null);
  const [initializing, setInitializing] = React.useState(true);
  const [theme, setTheme] = React.useState(() => {
    return localStorage.getItem("theme") || "light";
  })
  const [locale, setLocale] = React.useState(() => {
    return localStorage.getItem("locale") || "id";
  })

  React.useEffect(() => {
    async function fetchUser() {
      const { data } = await getUserLogged();
      setAuthedUser(data);
      setInitializing(false);
    }

    fetchUser();
  }, []);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  React.useEffect(() => {
    localStorage.setItem("locale", locale);
  }, [locale]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const toggleLocale = () => {
    setLocale((prevLocale) => (prevLocale === "id" ? "en" : "id"));
  };

  const themeContextValue = React.useMemo(() => {
    return { theme, toggleTheme };
  }, [theme]);

  const localeContextValue = React.useMemo(() => {
    return { locale, toggleLocale };
  }, [locale]);

  async function onLoginSuccess({ accessToken }) {
    putAccessToken(accessToken);
    const { data } = await getUserLogged();

    setAuthedUser(data);
  }

  function onLogout() {
    setAuthedUser(null);
    putAccessToken('');

    localStorage.removeItem("accessToken");
  }

  const contextValue = React.useMemo(() => ({
    theme,
    toggleTheme,
  }), [ theme])

  if (initializing) {
    return <p>Loading halaman...</p>;;
  }

  if (authedUser === null) {
    return (
    <LocaleContext.Provider value={localeContextValue}>
      <ThemeContext.Provider value={themeContextValue}>
        <div className="app-container">
          <header className="note-app__header">
            <h1>Aplikasi Catatan</h1>
          </header>
          <Routes>
            <Route path="/register" element={<RegisterPage loginSuccess={onLoginSuccess} />} />
            <Route path="/login" element={<LoginPage loginSuccess={onLoginSuccess} />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/notes/:id" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </div>
      </ThemeContext.Provider>
    </LocaleContext.Provider>
    )
  }

  return (
    <LocaleContext.Provider value={localeContextValue}>
      <ThemeContext.Provider value={themeContextValue}>
        <div className="app-container">
          <header className="note-app__header">
            <h1 className="note-app__header__title"> 
              {locale === 'id' ? 'Aplikasi Catatan' : 'Notes App'}
            </h1>
            <div className="authed-user-name">
              {authedUser.name}
            </div>
            <ToggleLocale />
            <ToggleTheme />
          </header>
          <main>
            <Routes>
              <Route path="/login" element={<Navigate to="/" replace />} />
              <Route path="/register" element={<Navigate to="/" replace />} />
              <Route path="/" element={<MainPage logoutSuccess={onLogout} />} />
              <Route path="/add" element={<AddPage />} />
              <Route path="/archive" element={<ArchivePage />} />
              <Route path="/notes/:id" element={<DetailPage />} />
              <Route path="*" element={<ErrorPage />} />
            </Routes>
          </main>
        </div>
      </ThemeContext.Provider>
    </LocaleContext.Provider>
  )
}

export default App;