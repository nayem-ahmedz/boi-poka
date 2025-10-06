import { createBrowserRouter } from 'react-router';
import App from '../App';
import NoPage from '../pages/NoPage';
import Home from '../components/home/Home';

const router = createBrowserRouter([
    {
        path: '/',
        Component: App,
        children: [
            { index: true, Component: Home},
            { path: '/*', Component: NoPage}
        ]
    }
]);

export { router }