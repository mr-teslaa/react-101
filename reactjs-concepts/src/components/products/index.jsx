import { useEffect, useState } from "react";
import ProductItem from "./components/product-item";
import PropTypes from "prop-types";

const Product = ({ name, city, products }) => {
	const [flag, setFlag] = useState(false);
	const [count, setCount] = useState(0);
	const [changeStyle, setchangeStyle] = useState(false);

	const handlePersonToggle = () => {
		setFlag(!flag);
	};

	const handleIncreaseCount = () => {
		setCount(count + 1);
	};

	const handleDecreaseCount = () => {
		setCount(count - 1);
	};

	useEffect(() => {
		if (count === 10) setchangeStyle(true);
	}, [count]);

	return (
		<div className="py-5">
			<h2 className="text-2xl">E-commerce product</h2>
			<div className="py-5">
				{flag ? (
					<h1 className="pb-3 text-2xl">
						{name} is from {city}
					</h1>
				) : (
					<h1 className="pb-3 text-2xl">Stranger from plant earth</h1>
				)}
				<button
					onClick={handlePersonToggle}
					className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
				>
					Reveal person
				</button>
			</div>

			<div className="py-5">
				<h3
					className={
						changeStyle
							? `text-4xl text-red-600`
							: `text-4xl text-green-600`
					}
				>
					Count: {count}
				</h3>
				<div className="flex justify-center gap-2">
					<button
						className="px-5 text-2xl rounded-full bg-red-200"
						onClick={handleDecreaseCount}
					>
						-
					</button>
					<button
						className="px-5 text-2xl rounded-full bg-green-200"
						onClick={handleIncreaseCount}
					>
						+
					</button>
				</div>
			</div>

			<ul>
				{products.map((item, index) => (
					<ProductItem productItem={item} key={index} />
				))}
			</ul>
		</div>
	);
};

Product.propTypes = {
	products: PropTypes.arrayOf(PropTypes.string).isRequired,
	name: PropTypes.string.isRequired,
	city: PropTypes.string.isRequired,
};

export default Product;
