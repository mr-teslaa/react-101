import { useState } from "react";
import CommonForm from "../common-form";
import { registerFormElements } from "../../config";

const initialState = {
	name: "",
	email: "",
	password: "",
};

const RegisterForm = () => {
	const [registerFormData, setRegisterFormData] = useState(initialState);

	return (
		<div>
			<div className="flex items-center justify-center min-h-screen bg-gray-100">
				<div className="p-8 bg-white rounded shadow-md w-96">
					<h2 className="mb-6 text-2xl font-bold text-center">
						Register
					</h2>

					<CommonForm
						formData={registerFormData}
						setFormData={setRegisterFormData}
						formControls={registerFormElements}
						buttonText={"Register"}
					/>
				</div>
			</div>
		</div>
	);
};

export default RegisterForm;
