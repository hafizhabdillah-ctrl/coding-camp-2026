import React from "react";
import { LuArchiveX } from "react-icons/lu";

function UnArchiveButton({ id, unarchiveNote }) {
  return (
    <button className="action note-item__archive" onClick={() => unarchiveNote(id)}>
      <LuArchiveX />
    </button>
  )
}

export default UnArchiveButton;