import React, { useState } from 'react';

const LibraryManager = () => {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ id: '', title: '', author: '' });
  const [editing, setEditing] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      setBooks(books.map(book => book.id === editing ? form : book));
      setEditing(null);
    } else {
      setBooks([...books, { ...form, id: Date.now() }]);
    }
    setForm({ id: '', title: '', author: '' });
  };

  const deleteBook = (id) => setBooks(books.filter(book => book.id !== id));

  const editBook = (book) => {
    setForm(book);
    setEditing(book.id);
  };

  return (
    <div>
      <h2>Library Management</h2>
      <form onSubmit={handleSubmit}>
        <input 
          placeholder="Title" 
          value={form.title} 
          onChange={(e) => setForm({...form, title: e.target.value})} 
          required 
        />
        <input 
          placeholder="Author" 
          value={form.author} 
          onChange={(e) => setForm({...form, author: e.target.value})} 
          required 
        />
        <button type="submit">{editing ? 'Update' : 'Add'} Book</button>
      </form>
      
      <table border="1">
        <thead>
          <tr><th>Title</th><th>Author</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {books.map(book => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>
                <button onClick={() => editBook(book)}>Edit</button>
                <button onClick={() => deleteBook(book.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LibraryManager;