import React from 'react';
import NoteItem from './NoteItem';
import { showFormattedDate } from '../utils';

function NotesList({ notes, onDelete, onArchive, dataTestId = 'notes-list' }) {
  // TODO [Basic] validasi notes agar tidak kosong.
  const hasNotes = notes?.length > 0; // update dengan nilai yang sesuai

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid="notes-list__empty-message">
        {/* TODO [Basic] tampilkan pesan kosong yang informatif ketika tidak ada catatan. */}
        <p
          className="notes-list__empty-message"
          data-testid="active-notes-list-empty"
        >
          { "Daftar catatan tidak tersedia" }
        </p>
      </div>
    );
  }

  return (
    <div className="notes-list" data-testid="active-notes-list">
      {/* TODO [Basic] gunakan array.map untuk merender NoteItem untuk setiap catatan. */}
      {/* TODO [Skilled] ekstrak tombol aksi menjadi komponen reusable agar dipakai NoteItem. */}
      {/* TODO [Advanced] kelompokkan catatan per bulan-tahun dan render tiap grup dalam <section className="notes-group">. */}

      {notes.map((note) => (
        <NoteItem
        key={note.id}
        note={note}
        onDelete={onDelete}
        onArchive={onArchive}
        />
      ))}

    </div>
  );
}

export default NotesList;
