import "./App.css";
import { Route, Routes, useRoutes } from "react-router-dom";
import RecipeList from "./pages/recipes";
import RecipeDetails from "./pages/recipe-details";
import CommentList from "./pages/comments";
import NotFound from "./pages/not-found";
import Layout from "./components/layout";
import ReactHookForm from "./pages/react-hook-form";
import Hooks from "./pages/hooks";

const CustomRoutes = () => {
	const elements = useRoutes([
		{
			path: "/",
			element: <Layout />,
			children: [
				{
					path: "recipe-list",
					element: <RecipeList />,
				},
				{
					path: "comment-list",
					element: <CommentList />,
				},
				{
					path: "recipe-list/:id",
					element: <RecipeDetails />,
				},
				{
					path: "react-hook-example",
					element: <ReactHookForm />,
				},
				{
					path: "/hooks",
					element: <Hooks />,
				},
			],
		},
		{
			path: "*",
			element: <NotFound />,
		},
	]);

	return elements;
};

function App() {
	return (
		<div>
			<CustomRoutes />
		</div>
	);
}

export default App;
