import CommonInput from "../common-input";
import PropTypes from "prop-types";

const formTypes = {
	INPUT: "input",
	SELECT: "select",
	TEXTAREA: "textarea",
};

const CommonForm = ({
	formControls = [],
	formData,
	setFormData,
	buttonText,
}) => {
	const renderFormElement = (getElement) => {
		let content = null;

		switch (getElement?.componentType) {
			case formTypes.INPUT:
				content = (
					<CommonInput
						lable={getElement?.lable}
						name={getElement?.name}
						id={getElement?.id}
						value={getElement?.formData[getElement.name]}
						onChange={(event) =>
							setFormData({
								...formData,
								[event.target.name]: event.target.value,
							})
						}
					/>
				);
				break;

			default:
				content = (
					<CommonInput
						lable={getElement?.lable}
						name={getElement?.name}
						id={getElement?.id}
						value={formData[getElement?.name]}
						onChange={(event) =>
							setFormData({
								...formData,
								[event.target.name]: event.target.value,
							})
						}
					/>
				);
				break;
		}

		return content;
	};

	return (
		<form>
			{formControls?.length
				? formControls.map((formElement) => (
						<div key={formElement?.id}>
							{renderFormElement(formElement)}
						</div>
				  ))
				: null}

			<button
				type="submit"
				className="px-5 py-2 bg-purple-800 text-white rounded"
			>
				{buttonText}
			</button>
		</form>
	);
};

CommonForm.propTypes = {
	formControls: PropTypes.arrayOf(PropTypes.any).isRequired,
	formData: PropTypes.object.isRequired,
	setFormData: PropTypes.func,
};

export default CommonForm;
