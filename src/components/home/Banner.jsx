import { Link } from "react-router";
import BookImg from '../../assets/books.jpg'

export default function Banner() {
    return (
        <article className="hero bg-base-200 mb-24">
            <div className="hero-content flex-col lg:flex-row-reverse w-full gap-10 justify-evenly py-10 lg:py-20">
                <img
                    src={BookImg}
                    className="max-w-sm rounded-lg shadow-2xl"
                />
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold max-w-lg mb-10">Books to freshen up your bookshelf</h1>
                    <Link to='/books' className="btn bg-[#23BE0A] text-white px-6 text-base">View The List</Link>
                </div>
            </div>
        </article>
    );
}