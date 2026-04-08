const books = [];
const RENDER_EVENT = 'books';

function generateID() {
  return +new Date();
}

function generateBookObject(id, title, author, year, isComplete) {
  return {
    id,
    title,
    author,
    year,
    isComplete
  }
}

function findBook(bookId) {
  for (const book of books) {
    if (book.id === bookId) {
      return book;
    }
  }
  return null;
}

function findBookIndex(bookId) {
  for (const index in books) {
    if (books[index].id === bookId) {
      return index;
    }
  }
  return -1;
}

function makeBook(bookObject) {
  const {id, title, author, year, isComplete} = bookObject;

  const textContainer = document.createElement('div');
  textContainer.setAttribute('data-bookid', id);
  textContainer.setAttribute('data-testid', 'bookItem');

  const textTitle = document.createElement('h3');
  textTitle.innerText = title;
  textTitle.setAttribute('data-testid', 'bookItemTitle');

  const textAuthor = document.createElement('p');
  textAuthor.innerText = `Penulis: ${author}`;
  textAuthor.setAttribute('data-testid', 'bookItemAuthor');

  const textYear = document.createElement('p');
  textYear.innerText = `Tahun: ${year}`;
  textYear.setAttribute('data-testid', 'bookItemYear');

  const buttonContainer = document.createElement('div');
  const toggleButton = document.createElement('button');
  toggleButton.setAttribute('data-testid', 'bookItemIsCompleteButton');

  if (isComplete) {
    toggleButton.innerText = 'Belum selesai dibaca';
    toggleButton.addEventListener('click', function (){
      undoBookFromCompleted(id);
    });
  } else {
    toggleButton.innerText = 'Selesai dibaca';
    toggleButton.addEventListener('click', function() {
      addBookToCompleted(id);
    })
  }
  buttonContainer.append(toggleButton);

  const trashButton = document.createElement('button');
  trashButton.innerText = 'Hapus Buku';
  trashButton.setAttribute('data-testid', 'bookItemDeleteButton');
  trashButton.addEventListener('click', function() {
    removeBookFromCompleted(id);
  });
  buttonContainer.append(trashButton);

  const editButton = document.createElement('button');
  editButton.innerText = 'Edit Buku';
  editButton.setAttribute('data-testid', 'bookItemEditButton');
  editButton.addEventListener('click', function() {
    editBook(id);
  });
  buttonContainer.append(editButton);

  textContainer.append(textTitle, textAuthor, textYear, buttonContainer);

  return textContainer
}

function addBook() {
  const bookTitle = document.getElementById('bookFormTitle').value;
  const bookAuthor = document.getElementById('bookFormAuthor').value;
  const bookYear = parseInt(document.getElementById('bookFormYear').value);
  const isComplete = document.getElementById('bookFormIsComplete').checked;
  
  const bookObject = generateBookObject(generateID(), bookTitle, bookAuthor, bookYear, isComplete)
  books.push(bookObject);
  document.dispatchEvent(new Event(RENDER_EVENT));
  saveData();
}

function addBookToCompleted(bookId) {
  const bookTarget = findBook(bookId);
  if (bookTarget == null) return;

  bookTarget.isComplete = true;
  document.dispatchEvent(new Event(RENDER_EVENT));
  saveData();
}

function removeBookFromCompleted(bookId) {
  const bookTarget = findBookIndex(bookId);

  if (bookTarget === -1) return;
  books.splice(bookTarget, 1);

  document.dispatchEvent(new Event(RENDER_EVENT));
  saveData();
}

function undoBookFromCompleted(bookId) {
  const bookTarget = findBook(bookId);
  if (bookTarget == null) return;

  bookTarget.isComplete = false;
  document.dispatchEvent(new Event(RENDER_EVENT));
  saveData();
}

let editingBook = null;

function editBook(bookId) {
  const bookTarget = findBook(bookId);
  if (bookTarget == null) return;

  document.getElementById('bookFormTitle').value = bookTarget.title;
  document.getElementById('bookFormAuthor').value = bookTarget.author;
  document.getElementById('bookFormYear').value = bookTarget.year;
  document.getElementById('bookFormIsComplete').checked = bookTarget.isComplete;

  editingBook = bookId;
}

function updateBook() {
  const bookTitle = document.getElementById('bookFormTitle').value;
  const bookAuthor = document.getElementById('bookFormAuthor').value;
  const bookYear = parseInt(document.getElementById('bookFormYear').value);
  const isComplete = document.getElementById('bookFormIsComplete').checked;
  const bookTarget = findBook(editingBook);
  if (bookTarget == null) return;

  bookTarget.title = bookTitle;
  bookTarget.author = bookAuthor;
  bookTarget.year = bookYear;
  bookTarget.isComplete = isComplete;

  document.dispatchEvent(new Event(RENDER_EVENT));
  saveData();
  editingBook = null;

  document.getElementById('bookFormTitle').value = '';
  document.getElementById('bookFormAuthor').value = '';
  document.getElementById('bookFormYear').value = '';
  document.getElementById('bookFormIsComplete').checked = false;
}


function searchBook() {
  const bookTarget = document.getElementById('searchBookTitle').value;
  const uncompletedBook = document.getElementById('incompleteBookList');
  const completedBook = document.getElementById('completeBookList');

  uncompletedBook.innerHTML = '';
  completedBook.innerHTML = '';

  for (const bookItem of books) {
    if (bookItem.title.toLowerCase().includes(bookTarget.toLowerCase())) {
      const bookElement = makeBook(bookItem);
      if (bookItem.isComplete) {
        completedBook.append(bookElement);
      } else {
        uncompletedBook.append(bookElement);
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const submitForm = document.getElementById('bookForm');
  submitForm.addEventListener('submit', function(event) {
    event.preventDefault();
  if (editingBook === null) {
    addBook();
  } else {
    updateBook();
  }
  });

  const searchForm = document.getElementById('searchBook');
  searchForm.addEventListener('submit', function(event) {
    event.preventDefault();
    searchBook();
  });

  if (isStorageExist()) {
    loadDataFromStorage();
  }
});

document.addEventListener(RENDER_EVENT, function() {
  const uncompletedBOOKList = document.getElementById('incompleteBookList');
  const listCompleted = document.getElementById('completeBookList');
  uncompletedBOOKList.innerHTML = '';
  listCompleted.innerHTML = '';

  for (const bookItem of books) {
    const bookElement = makeBook(bookItem);
    if (bookItem.isComplete) {
      listCompleted.append(bookElement);
    } else {
      uncompletedBOOKList.append(bookElement);
    }
  }
});

function saveData() {
  if (isStorageExist()) {
    const parsed = JSON.stringify(books);
    localStorage.setItem(STORAGE_KEY, parsed);
    document.dispatchEvent(new Event(SAVED_EVENT));
  }
}

const SAVED_EVENT = 'saved-book';
const STORAGE_KEY = 'BOOK_APPS';

function isStorageExist() {
  if (typeof (Storage) === 'undefined') {
    alert('Browser kamu tidak mendukung local storage');
    return false;
  }
  return true;
}

function loadDataFromStorage() {
  const serializedData = localStorage.getItem(STORAGE_KEY);
  let data = JSON.parse(serializedData);

  if (data !== null) {
    for (const book of data) {
      books.push(book);
    }
  }
  document.dispatchEvent(new Event(RENDER_EVENT));
}

document.addEventListener(SAVED_EVENT, function () {
  console.log(localStorage.getItem(STORAGE_KEY));
});