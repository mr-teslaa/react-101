import { useContext } from "react";
import { GlobalContext } from "../../context";

const ContextButtonComponent = () => {
	const { handleThemeToggle } = useContext(GlobalContext);

	return (
		<button
			onClick={handleThemeToggle}
			className="hover:bg-orange-600 bg-blue-800 text-white px-5 py-2 rounded mb-4 "
		>
			Change theme
		</button>
	);
};

export default ContextButtonComponent;
