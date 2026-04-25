import PropTypes from "prop-types";

const ProductCard = ({ product }) => {
	return (
		<div className="col mb-3">
			<div className="card">
				<img
					src={product?.images[0]}
					className="card-img-top"
					alt="..."
				/>
				<div className="card-body">
					<h5 className="card-title">{product?.title}</h5>
					<div className="card-text">
						<p className="fw-bold mt-3">Description:</p>
						<p>{product?.description}</p>
					</div>
				</div>
			</div>
		</div>
	);
};

ProductCard.propTypes = {
	product: PropTypes.object,
};

export default ProductCard;
