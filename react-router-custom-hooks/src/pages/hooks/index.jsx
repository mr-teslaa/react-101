import { useMemo, useState, useCallback } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import useFetch from "../../hooks/use-fetch";
import ProductCard from "../../components/product-card";
import Counter from "./Counter";

const Hooks = () => {
	const { data, loading } = useFetch("https://dummyjson.com/products");
	const [flag, setFlag] = useState(false);
	const divElement = useRef();
	const [countOne, setCountOne] = useState(0);
	const [countTwo, setCountTwo] = useState(0);

	const filteredProducts = (products) => {
		console.log("inside filtered products..");

		return products?.length > 0
			? products.filter((product) => product?.price > 100)
			: [];
	};

	const memorizedVersion = useMemo(
		() => filteredProducts(data?.products),
		[data?.products]
	);

	const memorizeCountOne = useCallback(() => {
		setCountOne(countOne + 1);
	}, [countOne]);

	const memorizeCountTwo = useCallback(() => {
		setCountOne(countTwo + 1);
	}, [countTwo]);

	useEffect(() => {
		const getDivElement = divElement.current;
		getDivElement.classList.add("text-danger");
		console.log(getDivElement);
	}, []);

	if (loading) {
		const cardCount = 9;
		return (
			<div className="container">
				<div className="row row-cols-3 g-2">
					{Array.from({ length: cardCount }).map((_, index) => (
						<div className="col" key={index}>
							<div className="card" aria-hidden="true">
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
										className="btn btn-dark disabled placeholder col-6"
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
		<div>
			<div className="container">
				<p className="fs-4 text-center">useRef example</p>
				<hr />
				<div
					className={flag ? `fs-5 text-info` : `fs-5 text-danger`}
					ref={divElement}
				>
					Lorem ipsum dolor sit amet consectetur adipisicing elit.
					Unde voluptatum distinctio cupiditate fugiat consectetur
					quod, excepturi soluta totam, molestias at repellendus.
					Placeat sequi labore facilis quod reprehenderit molestiae
					dicta tenetur?
				</div>
				<button
					className="btn btn-dark"
					onClick={() => {
						setFlag(!flag);
					}}
				>
					Chage text color
				</button>
			</div>

			<div className="container my-3">
				<p className="fs-4 text-center">useMemo example</p>
				<hr />
				<div className="row row-cols-3">
					{memorizedVersion.map((product) => (
						<ProductCard key={product?.id} product={product} />
					))}
				</div>
			</div>

			<div className="container my-3">
				<p className="fs-4 text-center">useCallback example</p>
				<hr />
				<Counter count={countOne} onClick={memorizeCountOne} />
				<Counter count={countTwo} onClick={memorizeCountTwo} />
			</div>
		</div>
	);
};

export default Hooks;
