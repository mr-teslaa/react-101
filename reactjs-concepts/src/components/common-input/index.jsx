const CommonInput = ({ lable, name, id, value, type, onChange }) => {
	return (
		<div className="mb-4">
			<label
				htmlFor={name}
				className="block mb-2 text-sm font-medium text-gray-600"
			>
				{lable}
			</label>
			<input
				type={type || "text"}
				id={id}
				name={name}
				value={value}
				onChange={onChange}
				className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:border-blue-300"
				required
			/>
		</div>
	);
};

export default CommonInput;
