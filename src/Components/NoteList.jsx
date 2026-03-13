import React from "react";
import NoteItem from "./NoteItem";

function NoteList(props) {
  const notes = props.notes;
  const { onDelete } = props;

  if (notes.length === 0) {
    return (
      <div className="notes-list-empty">
        <p>Tidak ada catatan</p>
      </div>
    );
  }

  return (
    <div className="notes-list">
      {
        notes.map(note => (
          <NoteItem 
            key={note.id} 
            id={note.id}
            onDelete={onDelete} 
            {...note}
          />
        ))
      }
    </div>
  )
}

export default NoteList;