import { useEffect, useState } from "react";
import "./App.css";
import PostCard from "./components/PostCard";
import { PostProps } from "./types/types";
import Parent from "./components/children/Parent";
import Child from "./components/children/Child";
import EventExample from "./components/EventExample/EventExample";

const getPosts = async () => {
	const res = await fetch("https://dummyjson.com/posts");

	if (!res.ok) {
		throw new Error("Failed to fetch data");
	}

	return res.json();
};

function App() {
	const [posts, setPosts] = useState<PostProps[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>();

	useEffect(() => {
		getPosts()
			.then((data) => {
				setPosts(data.posts);
				setLoading(false);
			})
			.catch((err) => {
				setError(err.message);
				setLoading(false);
			});
	}, []);

	if (loading) return <p style={{ fontSize: "2rem" }}>Loading.....</p>;
	if (error)
		return <p style={{ fontSize: "2rem", color: "#f00" }}>{error}</p>;

	return (
		<>
			<EventExample />

			<br />
			<h1>Parent Child example</h1>
			<Parent>
				<Child />
			</Parent>

			<br />
			<h1>Post list</h1>

			<div className="cards">
				{posts && posts.length > 0 ? (
					posts.map((post) => <PostCard key={post.id} {...post} />)
				) : (
					<p>No data found</p>
				)}
			</div>
		</>
	);
}

export default App;
