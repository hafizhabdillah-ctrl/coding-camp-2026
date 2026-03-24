import React from "react";

function ArchiveNote({ title, createdAt, body }) {
  return (
    <div className="archive-note">
      <h3 className="archive-note__title">{title}</h3>
      <p className="archive-note__createdAt">{createdAt}</p>
      <p className="archive-note__body">{body}</p>
    </div>
  )
}