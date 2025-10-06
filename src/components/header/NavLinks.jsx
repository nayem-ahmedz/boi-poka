import { NavLink } from 'react-router';

export default function NavLinks() {
    return (
        <>
            <li> <NavLink to='/'>Home</NavLink> </li>
            <li> <NavLink to='/books'>Listed Books</NavLink> </li>
            <li> <NavLink to='/read'>Pages To Read</NavLink> </li>
        </>
    );
}