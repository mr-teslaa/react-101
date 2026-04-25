import PropTypes from "prop-types";

const CommentCard = ({ comment }) => {
	return (
		<div className="col">
			<div className="card">
				<div className="card-body">
					<h5 className="card-title">{comment?.body}</h5>
					<h6 className="card-subtitle mb-2 text-body-secondary">
						- by {comment?.user?.fullName}
					</h6>
					<p className="mt-4">
						<button
							type="button"
							className="btn btn-dark position-relative"
						>
							👍 Likes
							<span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
								{comment?.likes}
								<span className="visually-hidden">
									unread messages
								</span>
							</span>
						</button>
					</p>
				</div>
			</div>
		</div>
	);
};

CommentCard.propTypes = {
	comment: PropTypes.object,
};

export default CommentCard;
