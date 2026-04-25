interface CommonInputProps {
	type?: string;
	placeholder?: string;
	value?: string;
	onChange?: React.ChangeEventHandler<HTMLInputElement>;
	name?: string;
	className?: string;
}

function CommonInput({
	type,
	placeholder,
	value,
	onChange,
	name,
	className,
}: CommonInputProps) {
	return (
		<input
			type={type || "text"}
			placeholder={placeholder || "Enter Value here"}
			value={value}
			onChange={onChange}
			name={name}
			className={
				className ||
				"w-full block px-5 py-2 mt-2 text-black border rounded-lg"
			}
		/>
	);
}

export default CommonInput;
