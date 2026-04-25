import { useEffect } from "react";
import { useState } from "react";

const Users = () => {
	const [userList, setUserList] = useState([]);
	const [pending, setPending] = useState(false);

	const fetchUsers = async () => {
		try {
			setPending(true);
			const apiResponse = await fetch("//dummyjson.com/users");
			const result = await apiResponse.json();

			if (result?.users) {
				setPending(false);
				setUserList(result?.users);
			} else {
				setPending(false);
				setUserList([]);
			}
		} catch (e) {
			console.log(e);
		}
	};

	useEffect(() => {
		// fetchUsers();
	}, []);

	console.log(userList);

	const handleFetchUser = () => {
		setPending(true);
		fetchUsers();
	};

	if (!pending) {
		return (
			<div>
				<div>
					<h1 className="text-2xl text-indigo-900">All User List</h1>
					<button
						onClick={handleFetchUser}
						className="px-5 py-2 bg-blue-700 text-white rounded"
					>
						Fetch User
					</button>
					<ul>
						{userList && userList.length > 0 ? (
							userList.map((user) => (
								<li key={user?.id}>
									{user?.firstName} {user?.lastName}
								</li>
							))
						) : (
							<li>No Users Found</li>
						)}
					</ul>
				</div>
			</div>
		);
	}

	return (
		<div className="flex justify-center items-center h-screen">
			<div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-gray-900"></div>
		</div>
	);
};

export default Users;
