import Clock from "../components/Clock";
import Counter from "../components/Counter";
import books from "../data/books";
import BookCard from "../components/BookCard";

function Books() {
  return (
    <>
      <Clock />
      <Counter />

      <h2 className="mt-4 mb-3">รายการหนังสือ</h2>

      <div className="row">
        {books.map((book) => (
          <div className="col-md-3 mb-3" key={book.id}>
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </>
  );
}

export default Books;