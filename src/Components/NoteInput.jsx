import React from "react";
import HomeButton from "./HomeButton";

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: '',
      body: '',
    }

    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    this.props.addNote(this.state);
  }

  onTitleChangeEventHandler(event) {
    this.setState(() => {
      return {
        title: event.target.value,
      }
    });
  }

  onBodyChangeEventHandler(event) {
    this.setState(() => {
      return {
        body: event.target.value,
      }
    });
  }
  
  render() {
    return (
      <div>
        <form className="note-input" onSubmit={this.onSubmitEventHandler}>
          <input className="note-input__title" placeholder="Judul Catatan" value={this.state.title} onChange={this.onTitleChangeEventHandler}/>
          <textarea className="note-input__body" placeholder="Isi Catatan" value={this.state.body} onChange={this.onBodyChangeEventHandler}></textarea>
          <button className="note-input__submit" type="submit">
            Tambah Catatan
        </button>
        </form>
        <div className="homepage__action">
          <HomeButton />
        </div>
      </div>
    )
  }
}

export default NoteInput;