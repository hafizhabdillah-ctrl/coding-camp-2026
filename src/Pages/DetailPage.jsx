import React from "react";
import NoteDetail from "../Components/NoteDetail";
import { getNote, deleteNote, archiveNote, unarchiveNote } from "../utils/network-data";
import { useNavigate, useParams } from "react-router-dom";

function DetailPage() {
  const navigate = useNavigate()
  const { id } = useParams();
  const [note, setNote] = React.useState(null);
  const [initializing, setInitializing] = React.useState(true);
  
  React.useEffect(() => {
    async function fetchNote() {
      const { data } = await getNote(id);
      setNote(data);
      setInitializing(false);
    }

    fetchNote();
  }, [id])

  async function onDeleteHandler(id) {
    const { error } = await deleteNote(id);

    if (!error) {
      navigate('/');
    }
  }

  async function onArchiveHandler(id) {
    const { error } = await archiveNote(id);

    if (!error) {
      navigate('/archive');
    }
  }

  async function onUnarchiveHandler(id) {
    const { error } = await unarchiveNote(id);

    if (!error) {
      navigate('/');
    }
  }

  if (initializing) {
    return <p>Loading detail catatan...</p>;
  }

  return (
    <section className="detail-page">
      <NoteDetail 
      {...note} 
      deleteNote={onDeleteHandler} 
      archiveNote={onArchiveHandler}
      unarchiveNote={onUnarchiveHandler}
      />
    </section>
  )
}

export default DetailPage;