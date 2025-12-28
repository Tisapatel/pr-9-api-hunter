function BookCard({ book }) {
  return (
    <div className="col-md-3 mb-4">
      <div className="card netflix-card">
        <img src={book.image} className="card-img-top" />
        <div className="card-body text-center">
          <h6>{book.title}</h6>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
