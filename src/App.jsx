import React from 'react';
import MainPage from './Pages/MainPage';
import AddPage from './Pages/AddPage';
import ArchivePage from './Pages/ArchivePage';
import DetailPage from './Pages/DetailPage';
import ErrorPage from './Pages/ErrorPage';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <div className="app-container">
      <header className="contact-app__header">
      <h1>Aplikasi Kontak</h1>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/add" element={<AddPage />} />
          <Route path="/archive" element={<ArchivePage />} />
          <Route path="/notes/:id" element={<DetailPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;