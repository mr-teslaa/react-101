// import PropTypes from "prop-types";

import { useForm } from "react-hook-form";

const ReactHookForm = () => {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm();

	const onSubmitForm = (data) => {
		console.log(data);

		reset();
	};

	return (
		<div className="container">
			<p className="fs-4 mt-5">React Hook Form Example</p>
			<form
				onSubmit={handleSubmit(onSubmitForm)}
				className="needs-validation"
			>
				<div className="mb-3">
					<label className="form-label" htmlFor="email">
						Email address
					</label>
					<input
						{...register("email", {
							required: true,
						})}
						type="email"
						id="email"
						className="form-control"
					/>

					{errors.email && errors.email.type == "required" ? (
						<div className="mt-2">
							<span className="text-danger">
								Email is required
							</span>
						</div>
					) : null}
				</div>
				<div className="mb-3">
					<label className="form-label">Password</label>
					<input
						{...register("password", {
							required: true,
							minLength: 8,
						})}
						type="password"
						className="form-control"
					/>
					{errors.password && errors.password.type == "required" ? (
						<div className="mt-2">
							<span className="text-danger">
								Password is required
							</span>
						</div>
					) : null}

					{errors.password && errors.password.type == "minLength" ? (
						<div className="mt-2">
							<span className="text-danger">
								Password must me more than 8 character
							</span>
						</div>
					) : null}
				</div>
				<button type="submit" className="btn btn-dark ">
					Login
				</button>
			</form>
		</div>
	);
};

// ReactHookForm.propTypes = {};

export default ReactHookForm;
