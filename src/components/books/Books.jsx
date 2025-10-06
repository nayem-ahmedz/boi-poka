import { useEffect } from "react";

const Books = () => {
    useEffect(()=>{
        fetch('/data/booksData.json')
            .then(res => res.json())
            .then(data => console.log(data))
            .catch(err => console.log(err))
    }, []);
    return(
        <section>
            <h2 className="text-3xl text-center">Books</h2>
        </section>
    );
}

export default Books;