import PropTypes from "prop-types";
import "./../style.css";

const ProductItem = ({ productItem }) => {
	return (
		<dl className="grid grid-flow-row auto-rows-max gap-x-8 gap-y-16 text-center">
			<div className="mx-auto flex max-w-xs flex-col gap-y-4">
				<dt className="text-base leading-7 text-gray-600">
					Transactions every 24 hours
				</dt>
				<dd className="order-first text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
					{productItem}
				</dd>
				<button className="bg-purple-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
					Buy
				</button>
			</div>
		</dl>
	);
};

ProductItem.propTypes = {
	productItem: PropTypes.string.isRequired,
};

export default ProductItem;
