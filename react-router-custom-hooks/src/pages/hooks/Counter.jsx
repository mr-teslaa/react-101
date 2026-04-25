import { memo } from "react";

const Counter = ({ count, onClick }) => {
	console.log("inside count");

	return (
		<div>
			<p>Counter {count}</p>
			<button onClick={onClick} className="btn btn-warning">
				Count +{" "}
			</button>
		</div>
	);
};

export default memo(Counter);
