import { Link } from "react-router-dom";

export default function NotFound() {
	return (
		<div>
			<div className="container my-2 text-center">
				<p className="h3">FN Recipe Applicaton</p>
				<p className="fs-lg my-3">
					Visit recipes or comments
					<div className="flex justify-content-start mt-3">
						<Link
							to="/recipe-list"
							className="btn btn-outline-dark"
						>
							Recipes
						</Link>
						<Link
							to="/comment-list"
							className="btn btn-outline-primary ms-3"
						>
							Comments
						</Link>
					</div>
				</p>
			</div>
		</div>
	);
}
