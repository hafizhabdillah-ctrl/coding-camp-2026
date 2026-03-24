import React from "react";
import { FaRegTrashAlt } from "react-icons/fa";

function DeleteButton({ id, deleteNote }) {
  return (
    <button className="action note-item__delete" onClick={() => deleteNote(id)}>
      <FaRegTrashAlt />
    </button>
  )
}

export default DeleteButton;