import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import AuthState from "./context/index.ts";

createRoot(document.getElementById("root")!).render(
	<BrowserRouter>
		<AuthState>
			<App />
		</AuthState>
	</BrowserRouter>
);
