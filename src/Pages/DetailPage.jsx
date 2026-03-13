import React from "react";
import NoteDetail from "../Components/NoteDetail";
import { getNote, deleteNote, archiveNote, unarchiveNote } from "../utils/local-data";
import { useParams, useNavigate } from "react-router-dom";

function DetailPageWrapper() {
  const { id } = useParams(); 
  const navigate = useNavigate(); 
  return <DetailPage id={id} navigate={navigate} />;
}

class DetailPage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      note: getNote(props.id)
    };

    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onArchiveHandler = this.onArchiveHandler.bind(this);
    this.onUnarchiveHandler = this.onUnarchiveHandler.bind(this);
  }

  onDeleteHandler(id) {
    deleteNote(id);
    if (this.props.navigate) {
      this.props.navigate('/');
    }
  }

  onArchiveHandler(id) {
    archiveNote(id);
    if (this.props.navigate) {
      this.props.navigate('/archive');
    }
  }

  onUnarchiveHandler(id) {
    unarchiveNote(id);
    if (this.props.navigate) {
      this.props.navigate('/');
    }
  }

  render() {
    if (!this.state.note) {
      return <p>Tidak ada catatan yang tersedia</p>
    }

    return (
      <section className="detail-page">
        <NoteDetail 
        {...this.state.note} 
        deleteNote={this.onDeleteHandler} 
        archiveNote={this.onArchiveHandler}
        unarchiveNote={this.onUnarchiveHandler}
        />
      </section>
    )
  }
}

export default DetailPageWrapper;