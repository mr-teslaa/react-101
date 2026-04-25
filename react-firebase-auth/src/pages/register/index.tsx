import { useContext } from "react";
import CommonForm from "../../components/common-form";

export default function Register() {
	const { registerFormData, setRegisterFormData, registerOnSubmit } =
		useContext(AuthContext);

	return (
		<div className="w-full max-w-sm mx-auto rounded-lg shadow-md">
			<div className="px-6 py-5">
				<h3>Welcome back</h3>
				<p>Register Page</p>
				<CommonForm
					formControls={registerFormControls}
					formData={registerFormData}
					setFormData={setRegisterFormData}
					onSubmit={handleRegisterFormSubmit}
					buttonText={"Save"}
				/>
			</div>
		</div>
	);
}
