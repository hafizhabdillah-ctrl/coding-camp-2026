import React from "react";
import NoteItem from "./NoteItem";
import showFormattedDate from "../utils";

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
            {...note}
            createdAt={showFormattedDate(note.createdAt)}
            id={note.id}
            onDelete={onDelete} 
          />
        ))
      }
    </div>
  )
}

export default NoteList;