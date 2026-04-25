import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const RecipeCard = ({ recipe }) => {
	return (
		<div className="col">
			<div className="card">
				<img src={recipe?.image} className="card-img-top" alt="..." />
				<div className="card-body">
					<h5 className="card-title">{recipe?.name}</h5>
					<div className="card-text">
						<p className="fw-bold mt-3">Instructions:</p>
						<ul>
							{recipe?.instructions?.length > 0
								? recipe?.instructions?.map(
										(instruction, index) => (
											<li key={index}>{instruction}</li>
										)
								  )
								: null}
						</ul>
					</div>
					<Link
						to={`/recipe-list/${recipe?.id}`}
						className="btn btn-dark"
					>
						Read Recipe
					</Link>
				</div>
			</div>
		</div>
	);
};

RecipeCard.propTypes = {
	recipe: PropTypes.object,
};

export default RecipeCard;
