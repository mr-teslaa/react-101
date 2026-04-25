import { Link } from "react-router-dom";

export default function NotFound() {
	return (
		<div>
			<div className="container my-5 text-center">
				<h1>NotFound</h1>
				<Link to="/" className="btn btn-outline-dark">
					Go to Home
				</Link>
			</div>
		</div>
	);
}
