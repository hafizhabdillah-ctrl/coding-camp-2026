import React from "react";
import NoteList from "../Components/NoteList";
import { getArchivedNotes } from "../utils/local-data";
import { useNavigate } from 'react-router-dom';
import HomeButton from "../Components/HomeButton";

function ArchivePageWrapper() {
  const navigate = useNavigate();
  return <ArchivePage navigate={navigate} />;
}

class ArchivePage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: getArchivedNotes(),
    };
  }

  render() {
    const notes = this.state.notes;
    
    return (
      <section className="homepage">
        <h3>Daftar Arsip</h3>
        <NoteList notes={notes} onDelete={this.onDeleteHandler} />
        <div className="homepage__action">
        <HomeButton />
        </div>
      </section>
    )
  }
}

export default ArchivePageWrapper;