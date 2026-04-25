"use client";

import React from "react";

const EventExample = () => {
	const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		console.log("searched...");
	};

	return (
		<div>
			<div>Event Example</div>
			<div>
				<form action="">
					<input type="text" placeholder="Search ...." />
					<button onClick={handleClick}>Search</button>
				</form>

				<div>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit.
					Quis expedita error quibusdam maiores assumenda officiis.
					Fugiat, molestias nostrum, eum labore dolor sed earum
					commodi ipsum nesciunt doloremque ullam laboriosam. Facere.
				</div>
			</div>
		</div>
	);
};

export default EventExample;
