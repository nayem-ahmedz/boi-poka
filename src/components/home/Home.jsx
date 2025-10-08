import Banner from './Banner';
import Books from '../books/Books'
import { useLoaderData } from 'react-router';

export default function Home(){
    const bookData = useLoaderData();
    return(
        <section>
            <Banner />
            <Books bookData={bookData} />
        </section>
    );
}