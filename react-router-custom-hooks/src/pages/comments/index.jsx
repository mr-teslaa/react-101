import CommentCard from "../../components/comment-card";
import useFetch from "../../hooks/use-fetch";
const CommentList = () => {
	const { data, loading, error } = useFetch("https://dummyjson.com/comments");

	if (loading) {
		const cardCount = 9;
		return (
			<div className="container">
				<div className="row row-cols-3 g-2">
					{Array.from({ length: cardCount }).map((_, index) => (
						<div className="col" key={index}>
							<div className="card" aria-hidden="true">
								<div className="card-body">
									<h5 className="card-title placeholder-glow">
										<span className="placeholder col-6"></span>
									</h5>
									<p className="card-text placeholder-glow">
										<span className="placeholder col-7"></span>
										<span className="placeholder col-4"></span>
										<span className="placeholder col-4"></span>
										<span className="placeholder col-6"></span>
										<span className="placeholder col-8"></span>
									</p>
									<a
										className="btn btn-dark disabled placeholder col-6"
										aria-disabled="true"
									></a>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		);
	}

	return (
		<div className="container my-5">
			<h3>Comment List</h3>

			<div className="row row-cols-3 g-2">
				{data?.comments?.length > 0
					? data?.comments?.map((comment) => (
							<CommentCard comment={comment} key={comment.id} />
					  ))
					: null}
			</div>
		</div>
	);
};

export default CommentList;
