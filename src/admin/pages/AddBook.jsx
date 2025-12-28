import { useState } from "react";
import { createBook } from "../../services/bookService";

function AddBook() {
  const [book, setBook] = useState({
    title: "",
    image: ""
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    await createBook(book);
    alert("Book Added");
    setBook({ title: "", image: "" });
  };

  return (
    <>
      <h4>Add New Book</h4>
      <input className="form-control mb-2" name="title" placeholder="Book Title" onChange={handleChange} />
      <input className="form-control mb-2" name="image" placeholder="Image URL" onChange={handleChange} />
      <button className="btn btn-primary" onClick={submit}>Add Book</button>
    </>
  );
}

export default AddBook;
