import React from "react";
import NoteList from "../Components/NoteList";
import LocaleContext from "../contexts/Locale";
import { getArchivedNotes } from "../utils/network-data";
import { useNavigate } from 'react-router-dom';
import HomeButton from "../Components/HomeButton";

function ArchivePage() {
  const navigate = useNavigate();
  const { locale } = React.useContext(LocaleContext);
  const [notes, setNotes] = React.useState([]);
  const [initializing, setInitializing] = React.useState(true);
  
  React.useEffect(() => {
    getArchivedNotes().then(({ data }) => {
      setNotes(data);
      setInitializing(false);
    });
  }, []);
  
  if (initializing) {
    return <p>Loading daftar arsip...</p>;
  }

  return (
    <section className="homepage">
      <h3>{locale === 'id' ? 'Daftar Arsip' : 'Archived notes list'}</h3>
      <NoteList notes={notes} />
      <div className="homepage__action">
      <HomeButton />
      </div>
    </section>
  )
}

export default ArchivePage;