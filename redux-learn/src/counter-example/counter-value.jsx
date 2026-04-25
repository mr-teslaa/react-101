import { useSelector } from "react-redux";

export default function CounterValue() {
	const state = useSelector((state) => state);
	const { countValue } = state.counter;
	console.log(`Count value: ${countValue}`);
	return <p>Counter value is {countValue}</p>;
}
