import React from 'react';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      // TODO [Basic] kelola nilai title sebagai controlled input.
      title: '',
      // TODO [Basic] kelola nilai body sebagai controlled textarea.
      body: '',
    };

  this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
  this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
  this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
}

onTitleChangeEventHandler(event) {
// TODO [Basic] update state dengan nilai event.target.value.
// TODO [Skilled] batasi judul maksimal 50 karakter dan tampilkan peringatan saat sisa karakter < 10.

const titleInput = event.target.value;
const limitText = titleInput.slice(0, 50);
let charLeft = 50 - limitText.length; 

this.setState(() => {
  return {
    title: limitText,
    charLeft: charLeft,
  };
  
})
console.warn('[TODO] Handle title change', event.target.value);
}

onBodyChangeEventHandler(event) {
// TODO [Basic] update state body agar textarea menjadi controlled component.
  this.setState(() => {
    return {
      body: event.target.value,
    };
})

console.warn('[TODO] Handle body change', event.target.value);
}

onSubmitEventHandler(event) {
  event.preventDefault();
  // TODO [Basic] panggil props.addNote dengan data title & body dari state, lalu reset form.
  // TODO [Advanced] tolak submit ketika body kurang dari 10 karakter dan tampilkan pesan error.
  const bodyInput = this.state.body;
  let charMin = this.state.body.length;

  if (charMin < 10) {
    this.setState({ error: 'Isi catatan harus berisi lebih dari 10 karakter' });
    return;
  } else {
    this.setState({ error: '' });
  }

  this.props.addNote({
    title: this.state.title,
    body: this.state.body,
})

this.setState({
  title: '',
  body: '',
})

console.warn('[TODO] Submit note', this.state);
}

render() {
// TODO [Skilled] hitung sisa karakter jika menerapkan limit 50 karakter.

const title = this.state.title;
const titleLength = title.length;
const remainingChars = 50 - titleLength; // update dengan nilai yang sesuai

return (
  <div className="note-input" data-testid="note-input">
    <h2>Buat catatan</h2>

    {
    /* // TODO [Advanced] tampilkan pesan error menggunakan elemen dengan class note-input__feedback--error. */
    <p className="note-input__feedback--error">{this.state.error}</p>
    }

    <form
      onSubmit={this.onSubmitEventHandler}
      data-testid="note-input-form"
    >

      {
      /* TODO [Skilled] tampilkan sisa karakter secara dinamis ketika limit judul diterapkan */
      remainingChars < 10 ? <p>Sisa karakter kurang dari 10!</p> 
        : null
      }

      <p
        className="note-input__title__char-limit"
        data-testid="note-input-title-remaining"
      >
        Sisa karakter: {remainingChars}
      </p>
      <input
        className="note-input__title"
        type="text"
        placeholder="Ini adalah judul ..."
        value={this.state.title}
        onChange={this.onTitleChangeEventHandler}
        required
        data-testid="note-input-title-field"
      />
      <textarea
        className="note-input__body"
        placeholder="Tuliskan catatanmu di sini ..."
        value={this.state.body}
        onChange={this.onBodyChangeEventHandler}
        required
        data-testid="note-input-body-field"
      />
      <button type="submit" data-testid="note-input-submit-button">
        Buat
      </button>
    </form>
  </div>
);
}
}

export default NoteInput;
