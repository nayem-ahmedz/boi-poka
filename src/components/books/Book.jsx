import { CiStar } from "react-icons/ci";
import { Link } from "react-router";

export default function Book({ book }) {
    const { bookName, author, image, category, rating, tags } = book;
    return (
        <Link to={`/books/${book.bookId}`}>
            <div className="card bg-base-100 shadow-sm h-full">
                <div className="card-body">
                    <figure className="py-8 bg-gray-100 rounded-xl mb-3">
                        <img src={image} alt={bookName} className="w-[120px] h-40 skew-x-8 -skew-y-6 shadow-xl shadow-gray-500" />
                    </figure>
                    <div className="flex gap-3">
                        {
                            tags.map((tag, index) => <div key={index} className="badge font-medium text-[#23BE0A] bg-[rgba(35,190,10,0.05)]">{tag}</div>)
                        }
                    </div>
                    <h2 className="card-title text-2xl grow"> {bookName} </h2>
                    <h3 className="text-base font-medium grow">By : {author}</h3>
                    <div className="flex justify-between border-t-1 border-dashed pt-3 border-gray-300 mt-2">
                        <p className="grow-0">{category}</p>
                        <p className="flex gap-2 grow-0 items-center font-medium"> {rating} <CiStar className="text-2xl" /></p>
                    </div>
                </div>
            </div>
        </Link>
    );
}