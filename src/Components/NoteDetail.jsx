import React from "react";
import DeleteButton from "./DeleteButton";
import ArchiveButton from "./ArchiveButton";
import HomeButton from "./HomeButton";
import UnArchiveButton from "./UnArchiveButton";

function NoteDetail({ id, title, createdAt, body, deleteNote, archiveNote, unarchiveNote }) {
  return (
    <div>
      <h3 className="detail-page__title">{title}</h3>
      <p className="detail-page__createdAt">{createdAt}</p>
      <p className="detail-page__body">{body}</p>
      <div className="detail-page__action">
        <DeleteButton id={id} deleteNote={deleteNote} />
        <UnArchiveButton id={id} unarchiveNote={unarchiveNote} />
        <ArchiveButton id={id} archiveNote={archiveNote} />
        <HomeButton />
      </div>
    </div>
  )
}

export default NoteDetail;