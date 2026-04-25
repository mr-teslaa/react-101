import { useContext } from "react";
import { GlobalContext } from "../../context";

const ContextTextComponent = () => {
	const { theme } = useContext(GlobalContext);

	return (
		<p
			className={
				theme === "light"
					? "text-white p-3 text-3xl bg-purple-800 rounded"
					: "text-red-700 p-2 text-5xl bg-blue-500 rounded"
			}
		>
			Our text
		</p>
	);
};

export default ContextTextComponent;
