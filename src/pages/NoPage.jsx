import { Link } from "react-router";

export default function NoPage(){
    return(
        <section className="mb-24 flex flex-col gap-4 justify-center items-center h-[400px]">
            <h2 className="text-3xl text-red-500">404 Page Not Found!</h2>
            <p className="max-w-xs text-center">Looks like you are trying to visit a path that does not exist in this site</p>
            <Link to='/' className="btn btn-primary btn-outline">Back to Home</Link>
        </section>
    );
}