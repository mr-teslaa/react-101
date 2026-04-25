import { PostProps } from "../types/types";

const PostCard = (props: PostProps) => {
	return (
		<div>
			<h3>{props.title}</h3>
			<p>{props.body}</p>
		</div>
	);
};

export default PostCard;
