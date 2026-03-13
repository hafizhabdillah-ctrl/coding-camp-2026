import React from "react";
import { addNote } from "../utils/local-data";
import NoteInput from "../Components/NoteInput";
import { useNavigate } from "react-router-dom";

function AddPage() {
  const navigate = useNavigate();

  function onAddNoteHandler(note) {
    addNote(note);
    navigate('/');
  }

  return (
    <section className="add-page">
      <h2 className="add-page__title">Tambah Catatan</h2>
      <NoteInput addNote={onAddNoteHandler} />
    </section>
  )
}

export default AddPage;