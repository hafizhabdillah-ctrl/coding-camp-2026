import React from "react";
import NoteList from "../Components/NoteList";
import { deleteNote, getActiveNotes } from "../utils/local-data";
import { FaArchive } from 'react-icons/fa';
import { useNavigate, useSearchParams } from 'react-router-dom';
import SearchBar from "../Components/SearchBar";

function MainPageWrapper() {
  const [searchParms, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const keyword = searchParms.get('keyword') || '';

  function changeSearchParams(keyword) {
    setSearchParams({ keyword });
  }

  return <MainPage defaultKeyword={keyword} keywordChange={changeSearchParams} navigate={navigate} />;
}

class MainPage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: getActiveNotes(),
      keyword: props.defaultKeyword || '',
    }

    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onKeywordChangeHandler = this.onKeywordChangeHandler.bind(this);
  }

  onDeleteHandler(id) {
    deleteNote(id);

    this.setState(() => {
      return {
        notes: getActiveNotes(),
      }
    });
  }

  onArchivePageHandler() {
    if (this.props.navigate) {
      this.props.navigate('/archive');
    }
  }

  onAddPageHandler() {
    if (this.props.navigate) {
      this.props.navigate('/add');
    }
  }

  onKeywordChangeHandler(keyword) {
    this.setState(() => {
      return {
        keyword,
      }
    });

    this.props.keywordChange(keyword);
  }

  render() {
    let notes = this.state.notes;
    const keyword = this.state.keyword.toLowerCase();
    if (keyword) {
      notes = notes.filter((note) => note.title.toLowerCase().includes(keyword) || note.body.toLowerCase().includes(keyword));
    }

    return (
      <section className="homepage">
        <h3>Cari Catatan</h3>
        <SearchBar keyword={this.state.keyword} keywordChange={this.onKeywordChangeHandler} />
        <h3>Daftar Catatan</h3>
        <NoteList notes={notes} onDelete={this.onDeleteHandler} />
        <div class="homepage__action">
          <button 
            type="button" 
            class="action" 
            title="Arsipkan Catatan"
            onClick={() => this.onArchivePageHandler()}>
            <FaArchive />
          </button>

          <button
            type="button"
            className="action"
            title="Tambah Catatan"
            onClick={() => this.onAddPageHandler()}>
            +
          </button>
        </div>
      </section>
    )
  }
}

export default MainPageWrapper;