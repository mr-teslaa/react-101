import { useNavigate } from "react-router-dom";

export default function Header() {
	const navigate = useNavigate();

	return (
		<header>
			<nav className="navbar navbar-expand-lg bg-body-tertiary">
				<div className="container-fluid">
					<a className="navbar-brand" onClick={() => navigate("/")}>
						FN Recipes
					</a>

					<button
						className="navbar-toggler"
						type="button"
						data-bs-toggle="collapse"
						data-bs-target="#navbarSupportedContent"
						aria-controls="navbarSupportedContent"
						aria-expanded="false"
						aria-label="Toggle navigation"
					>
						<span className="navbar-toggler-icon"></span>
					</button>
					<div
						className="collapse navbar-collapse"
						id="navbarSupportedContent"
					>
						<ul className="navbar-nav mb-2 gap-2 mb-lg-0 ms-auto">
							<li className="nav-item">
								<a
									className="btn btn-dark rounded"
									aria-current="page"
									onClick={() => navigate("/recipe-list")}
								>
									Recipes
								</a>
							</li>
							<li className="nav-item">
								<button
									className="btn btn-primary rounded"
									onClick={() => navigate("/comment-list")}
								>
									Comment List
								</button>
							</li>
						</ul>
					</div>
				</div>
			</nav>
		</header>
	);
}
