function BookCard({ book }) {
  return (
    <div className="card shadow-sm h-100">
      <img
        src={book.cover}
        className="card-img-top"
        alt={book.title}
        style={{
          height: "180px",
          objectFit: "cover",
        }}
      />

      <div className="card-body">
        <h5 className="card-title text-primary">
          {book.title}
        </h5>

        <p className="text-success mb-1">
          ผู้เขียน: {book.author}
        </p>

        <p className="text-danger fw-bold">
          ราคา: {book.price} บาท
        </p>
      </div>
    </div>
  );
}

export default BookCard;