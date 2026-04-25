import useFetch from "../../hooks/use-fetch";
import { useLocation, useParams } from "react-router-dom";

const RecipeDetails = () => {
	const { id } = useParams();

	const { data, loading, error } = useFetch(
		`https://dummyjson.com/recipes/${id}`
	);

	if (loading) {
		return (
			<div>
				<div className="row mx-auto">
					<div className="col-1"></div>

					<div className="col-10">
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
					</div>
				</div>
			</div>
		);
	}

	return (
		<div>
			<div className="row mx-auto">
				<div className="col-1"></div>

				<div className="col-10">
					<img
						src={data?.image}
						className="img-fluid mx-auto"
						width={300}
						alt={data?.name}
					/>

					<h5 className="fs-4 mt-3">{data?.name}</h5>
					<div>
						<p className="fw-bold mt-3">Instructions:</p>
						<ul>
							{data?.instructions?.length > 0
								? data?.instructions?.map(
										(instruction, index) => (
											<li key={index}>{instruction}</li>
										)
								  )
								: null}
						</ul>
					</div>
				</div>
				<div className="col-1"></div>
			</div>
		</div>
	);
};

export default RecipeDetails;
