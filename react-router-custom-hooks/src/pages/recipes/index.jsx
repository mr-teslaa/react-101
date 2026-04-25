import RecipeCard from "../../components/recipe-card";
import useFetch from "../../hooks/use-fetch";

const RecipeList = () => {
	const { data, loading, error } = useFetch("https://dummyjson.com/recipes");

	if (loading) {
		const cardCount = 9;
		return (
			<div className="container">
				<div className="row row-cols-3 g-2">
					{Array.from({ length: cardCount }).map((_, index) => (
						<div className="col" key={index}>
							<div className="card" aria-hidden="true">
								<svg
									className="bd-placeholder-img card-img-top"
									width="100%"
									height="180"
									xmlns="http://www.w3.org/2000/svg"
									role="img"
									aria-label="Placeholder"
									preserveAspectRatio="xMidYMid slice"
									focusable="false"
								>
									<title>Placeholder</title>
									<rect
										width="100%"
										height="100%"
										fill="#868e96"
									></rect>
								</svg>
								<div className="card-body">
									<h5 className="card-title placeholder-glow">
										<span className="placeholder col-6"></span>
									</h5>
									<p className="card-text placeholder-glow">
										<span className="placeholder col-7"></span>
										<span className="placeholder col-4"></span>
										<span className="placeholder col-4"></span>
										<span className="placeholder col-6"></span>
										<span className="placeholder col-8"></span>
									</p>
									<a
										className="btn btn-primary disabled placeholder col-6"
										aria-disabled="true"
									></a>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		);
	}

	return (
		<div className="container my-5">
			<p className="fs-4">Recipe List Page</p>

			<div className="row row-cols-3 g-2">
				{data?.recipes?.length > 0
					? data?.recipes?.map((recipe, index) => (
							<RecipeCard recipe={recipe} key={index} />
					  ))
					: null}
			</div>
		</div>
	);
};

export default RecipeList;
