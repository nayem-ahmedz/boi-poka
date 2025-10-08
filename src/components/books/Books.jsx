import { useEffect } from "react";
import Book from "./Book";

const Books = ({bookData}) => {
    // useEffect(()=>{
    //     fetch('/data/booksData.json')
    //         .then(res => res.json())
    //         .then(data => console.log(data))
    //         .catch(err => console.log(err))
    // }, []);
    return(
        <section>
            <h2 className="text-3xl text-center">Books</h2>
            <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {
                    bookData.map(book => <Book key={book.bookId} book={book} />)
                }
            </div>
        </section>
    );
}

export default Books;