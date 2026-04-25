import { useState } from "react";
import { loginFormElements } from "../../config";
import CommonForm from "../common-form";

const LoginForm = () => {
	const [loginFormData, setLoginFormData] = useState({
		email: "",
		password: "",
	});

	return (
		<div>
			<div className="flex items-center justify-center min-h-screen bg-gray-100">
				<div className="p-8 bg-white rounded shadow-md w-96">
					<h2 className="mb-6 text-2xl font-bold text-center">
						Login
					</h2>

					<CommonForm
						formData={loginFormData}
						setFormData={setLoginFormData}
						formControls={loginFormElements}
						buttonText={"Login"}
					/>
				</div>
			</div>
		</div>
	);
};

export default LoginForm;
