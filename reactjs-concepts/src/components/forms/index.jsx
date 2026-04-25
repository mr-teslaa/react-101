import { useState } from "react";

const FormComponent = () => {
	const [emailValue, setEmailValue] = useState("");
	const [passwordValue, setPasswordValue] = useState("");

	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});

	const handleInput = (event) => {
		// console.log(event.target.name);

		const { name, value } = event.target;
		setFormData({
			...formData,
			[name]: value,
		});
	};

	const handleSubmit = (event) => {
		event.preventDefault();
		console.log(formData);

		// console.log("Email: ", emailValue, " --- password: ", passwordValue);
	};

	return (
		<>
			<div className="flex items-center justify-center min-h-screen bg-gray-100">
				<div className="p-8 bg-white rounded shadow-md w-96">
					<h2 className="mb-6 text-2xl font-bold text-center">
						Form Component
					</h2>
					<form onSubmit={handleSubmit}>
						<div className="mb-4">
							<label
								htmlFor="email"
								className="block mb-2 text-sm font-medium text-gray-600"
							>
								Email
							</label>
							<input
								type="email"
								id="email"
								name="email"
								value={formData.email}
								onChange={handleInput}
								className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:border-blue-300"
								required
							/>
						</div>
						<div className="mb-4">
							<label
								htmlFor="password"
								className="block mb-2 text-sm font-medium text-gray-600"
							>
								Password
							</label>
							<input
								type="password"
								id="password"
								name="password"
								value={formData.password}
								onChange={handleInput}
								className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:border-blue-300"
								required
							/>
						</div>
						<button
							type="submit"
							className="w-full py-2 mt-4 text-white bg-blue-500 rounded hover:bg-blue-600 focus:outline-none focus:bg-blue-600"
						>
							Login
						</button>
					</form>
				</div>
			</div>
		</>
	);
};

export default FormComponent;
