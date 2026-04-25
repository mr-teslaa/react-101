import { createContext, useState } from "react";
import { PropTypes } from "prop-types";

// step 1: create the context
export const GlobalContext = createContext(null);

// create global state that will receive component as children
const GlobalState = ({ children }) => {
	const [theme, setTheme] = useState("light");

	const handleThemeToggle = () => {
		theme === "light" ? setTheme("dark") : setTheme("light");
	};

	return (
		<GlobalContext.Provider value={{ theme, handleThemeToggle }}>
			{children}
		</GlobalContext.Provider>
	);
};

GlobalState.propTypes = {
	children: PropTypes.object,
};

export default GlobalState;
