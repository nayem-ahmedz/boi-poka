import { createBrowserRouter } from 'react-router';
import App from '../App';
import NoPage from '../pages/NoPage';
import Home from '../components/home/Home';
import BookDetails from '../pages/BookDetails';

const router = createBrowserRouter([
    {
        path: '/',
        Component: App,
        children: [
            {
                index: true,
                loader: async() => {
                    const response = await fetch('/data/booksData.json');
                    return await response.json();
                },
                Component: Home
            },
            {
                path: '/books/:bookId',
                loader: function(){
                    return fetch('/data/booksData.json');
                },
                Component: BookDetails
            },
            { path: '/*', Component: NoPage}
        ]
    }
]);

export { router }