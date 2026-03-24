import React from "react";
import NoteList from "../Components/NoteList";
import SearchBar from "../Components/SearchBar";
import LocaleContext from "../contexts/Locale";
import { deleteNote, getActiveNotes } from "../utils/network-data";
import { FaArchive } from 'react-icons/fa';
import { FiLogOut } from 'react-icons/fi';
import { useNavigate, useSearchParams } from 'react-router-dom';

function MainPage({ logoutSuccess }) {
  const navigate = useNavigate();
  const { locale } = React.useContext(LocaleContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const [notes, setNotes] = React.useState([]);
  const [keyword, setKeyword] = React.useState(() => {
    return searchParams.get('keyword') || ''
  });

  React.useEffect(() => {
    getActiveNotes().then(({ data }) => {
      setNotes(data);
    });
  }, []);

  async function onDeleteHandler(id) {
    await deleteNote(id);
    const { error, data } = await getActiveNotes();

    if (!error) {
      setNotes(data);
    }
  }
  
  function onArchivePageHandler() {
    navigate('/archive');
  }

  function onAddPageHandler() {
    navigate('/add');
  }

  function onKeywordChangeHandler(keyword) {
    setKeyword(keyword);
    setSearchParams({ keyword });
  }

  const filteredNotes = notes.filter((note) => {
    return note.title.toLowerCase().includes(keyword.toLowerCase()) ||
    note.body.toLowerCase().includes(keyword.toLowerCase());
  });

  return (
    <section className="homepage">
      <h3>{locale === "id" ? "Cari Catatan" : "Search Notes"}</h3>
      <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
      <h3>{locale === "id" ? "Daftar Catatan" : "Notes List"}</h3>
      <NoteList notes={filteredNotes} onDelete={onDeleteHandler} />
      <div className="homepage__action">
        <button
          type="button"
          className="action"
          title="Logout"
          onClick={() => logoutSuccess()}>
          <FiLogOut />
        </button>

        <button 
          type="button" 
          class="action" 
          title="Arsipkan Catatan"
          onClick={() => onArchivePageHandler()}>
          <FaArchive />
        </button>

        <button
          type="button"
          className="action"
          title="Tambah Catatan"
          onClick={() => onAddPageHandler()}>
          +
        </button>
      </div>
    </section>
  )
}

export default MainPage;