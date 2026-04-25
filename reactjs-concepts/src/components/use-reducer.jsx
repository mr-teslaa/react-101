import { useReducer } from "react";

const initialState = {
	showTextFlag: true,
	changeStyleFlag: false,
};

const SHOW_TEXT = "SHOW_TEXT";
const HIDE_TEXT = "HIDE_TEXT";
const CHANGE_STYLE = "CHANGE_STYLE";

const reducer = (state, action) => {
	switch (action.type) {
		case HIDE_TEXT:
			console.log(state, action);
			return {
				...state,
				showTextFlag: false,
			};
		case SHOW_TEXT:
			console.log(state, action);
			return {
				...state,
				showTextFlag: true,
			};
		case CHANGE_STYLE:
			console.log(state, action);
			return {
				...state,
				changeStyleFlag: !state.changeStyleFlag,
			};

		default:
			return state;
	}
};

const UseReducerExample = () => {
	const [state, dispatch] = useReducer(reducer, initialState);

	return (
		<div>
			{state.showTextFlag ? (
				<h1
					className={
						state?.changeStyleFlag
							? "text-4xl text-green-300 mb-3"
							: "text-3xl text-indigo-700 mb-3"
					}
				>
					Use Reducer Hook exmaple
				</h1>
			) : null}
			<div className="flex justify-content-center gap-2">
				<button
					onClick={() => dispatch({ type: SHOW_TEXT })}
					className="hover:bg-orange-600 bg-blue-800 text-white px-5 py-2 rounded mb-4 "
				>
					Show text
				</button>
				<button
					onClick={() => dispatch({ type: HIDE_TEXT })}
					className="hover:bg-orange-600 bg-blue-800 text-white px-5 py-2 rounded mb-4 "
				>
					Hide text
				</button>
				<button
					onClick={() => dispatch({ type: CHANGE_STYLE })}
					className="hover:bg-orange-600 bg-blue-800 text-white px-5 py-2 rounded mb-4 "
				>
					Chnage text style
				</button>
			</div>
		</div>
	);
};

export default UseReducerExample;
