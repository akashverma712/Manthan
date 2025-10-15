import { Link } from "react-router-dom";
export default function NotFound() {
return (
<div className="flex flex-col justify-center items-center h-[70vh] text-center">
<h2 className="text-3xl font-bold mb-4">404 - Page Not Found</h2>
<Link to="/" className="text-blue-600 underline">Return Home</Link>
</div>
);
}