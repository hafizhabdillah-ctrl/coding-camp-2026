import React from "react";
import { IoArchiveOutline } from "react-icons/io5";

function ArchiveButton({ id, archiveNote }) {
  return (
    <button className="action note-item__archive" onClick={() => archiveNote(id)}>
      <IoArchiveOutline />
    </button>
  )
}

export default ArchiveButton;