import { useQuery } from "@tanstack/react-query";
import "./App.css";
import { useState } from "react";

function App() {
	const [newProduct, setNewProduct] = useState("");

	const { data, isLoading } = useQuery({
		queryKey: ["productList"],
		queryFn: async () => {
			const response = await fetch("https://dummyjson.com/products");
			return await response.json();
		},
	});

	if (isLoading) return <h1>Loading data.........</h1>;

	return (
		<>
			<div>
				<input
					type="text"
					name="name"
					value={newProduct}
					onChange={(e) => setNewProduct(e.target.value)}
					placeholder="Enter product title"
				/>
				<button disabled={newProduct.trim() === ""}>
					Add new product
				</button>
			</div>
			<h1>Products</h1>
			<ul>
				{data?.products && data?.products?.length > 0 ? (
					data?.products?.map((item) => (
						<li key={item.id}>{item.title}</li>
					))
				) : (
					<h2>No data found</h2>
				)}
			</ul>
		</>
	);
}

export default App;
