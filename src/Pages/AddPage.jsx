import React from "react";
import { addNote } from "../utils/network-data";
import NoteInput from "../Components/NoteInput";
import { useNavigate } from "react-router-dom";
import LocaleContext from "../contexts/Locale";

function AddPage() {
  const navigate = useNavigate();
  const { locale } = React.useContext(LocaleContext);

  async function onAddNoteHandler(note) {
    const { error } = await addNote(note);

    if (!error) {
      navigate('/');
    }
  }

  return (
    <section className="add-page">
      <h2 className="add-page__title">
        {locale === 'id' ? 'Tambah Catatan Baru' : 'Add New Notes'}
      </h2>
      <NoteInput addNote={onAddNoteHandler} />
    </section>
  )
}

export default AddPage;