import { Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Profile from "./pages/profile";
import AuthRoute from "./pages/private-route";

function App() {
	return (
		<>
			<Routes>
				<Route path="/login" element={<Login />} />
				<Route path="/register" element={<Register />} />
				<Route
					path="/profile"
					element={
						<AuthRoute>
							<Profile />
						</AuthRoute>
					}
				/>
			</Routes>
		</>
	);
}

export default App;
