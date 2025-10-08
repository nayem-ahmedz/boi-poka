import { useLoaderData, useParams } from "react-router";

export default function BookDetails() {
    const param = useParams();
    const bookId = parseInt(param.bookId);
    const allbooks = useLoaderData();
    const currentBook = allbooks.find(book => book.bookId === bookId);
    return (
        <section className="card lg:card-side bg-base-100 shadow-sm">
            <div className="lg:w-1/2 bg-gray-200 py-20">
                <img src={currentBook.image} alt="Album" className="max-w-xs h-auto mx-auto" />
            </div>
            <div className="card-body lg:w-1/2">
                <h2 className="card-title">{currentBook.bookName}</h2>
                <h3>By : {currentBook.author}</h3>
                <p className="grow-0">{currentBook.category}</p>
                <p className="grow-0"><span>Review : </span> {currentBook.review} </p>
                <div className="flex gap-3">
                    {
                        currentBook.tags.map((tag, index) => <div key={index} className="badge font-medium text-[#23BE0A] bg-[rgba(35,190,10,0.05)]">{tag}</div>)
                    }
                </div>
                <div className="card-actions justify-end">
                    <button className="btn btn-primary">Read</button>
                    <button className="btn btn-primary">Wishlist</button>
                </div>
            </div>
        </section>
    );
}
// {
//     "bookId": 2,
//     "bookName": "To Kill a Mockingbird",
//     "author": "Harper Lee",
//     "image": "https://i.ibb.co.com/0cv102J/To-Kill-a-Mockingbird.webp",
//     "review": "'The Great Gatsby' by F. Scott Fitzgerald is a timeless masterpiece that delves into the decadence and disillusionment of the Jazz Age. Set in the Roaring Twenties, the novel unveils the enigmatic Jay Gatsby's extravagant parties, masking a pursuit of lost love. Narrated by Nick Carraway, the story explores themes of wealth, love, and the American Dream, drawing readers into a vivid portrayal of the glittering yet elusive world of the East and West Egg. Fitzgerald's prose is both poetic and haunting, weaving a compelling narrative that transcends its era. A poignant exploration of societal excess and the human condition, 'The Great Gatsby' remains a literary gem that resonates across generations.",
//     "totalPages": 281,
//     "rating": 4.8,
//     "category": "Fiction",
//     "tags": [
//         "Drama",
//         "Social Justice"
//     ],
//     "publisher": "J.B. Lippincott & Co.",
//     "yearOfPublishing": 1960
// }