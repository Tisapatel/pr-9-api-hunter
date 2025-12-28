function BookTable({ books, onDelete, refresh }) {
  return (
    <>
      <h4>Book Collection</h4>
      <table className="table table-dark">
        <thead>
          <tr>
            <th>Title</th>
            <th>Image</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td><img src={book.image} width="60" /></td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={async () => {
                    await onDelete(book.id);
                    refresh();
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default BookTable;
