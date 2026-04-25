import { useDispatch } from "react-redux";
import { increaseCount } from "../store/slices/counter";

export default function CounterButton() {
	const dispatch = useDispatch();

	const handleIncrease = () => {
		dispatch(increaseCount());
	};

	return <button onClick={handleIncrease}>Increase count</button>;
}
