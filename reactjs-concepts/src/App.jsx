// import Product from "./components/products";
// import classNameBasedComponent from "./components/className-based-component";
import "./App.css";
import LoginForm from "./components/login";
import RegisterForm from "./components/register";
// import CommonForm from "./components/common-form";
// import ContextButtonComponent from "./components/context-concepts/button";
// import ContextTextComponent from "./components/context-concepts/text";
// import UseReducerExample from "./components/use-reducer";
// import Users from "./components/users";
// import FormComponent from "./components/forms";

// const products = ["Watch", "Book", "Pen", "Headphone"];

function App() {
	return (
		<div>
			{/* <FormComponent /> */}
			{/* <CommonForm /> */}
			<div className="flex items-around justify-center bg-gray-100 gap-5">
				<RegisterForm />
				<LoginForm />
			</div>

			<div className="text-center bg-white py-24 sm:py-32">
				<div className="mx-auto max-w-7xl px-6 lg:px-8">
					{/* <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
					Hello Vite + React Store
				</h1> */}
					<div>{/* <classNameBasedComponent /> */}</div>
					<div>{/* <Users /> */}</div>
					<div>
						{/* <ContextButtonComponent />
					<ContextTextComponent /> */}
						{/* <UseReducerExample /> */}
					</div>
					<div>
						{/* <Product products={products} name="nitu" city="dhaka" /> */}
					</div>
				</div>
			</div>
		</div>
	);
}

export default App;
