import { useEffect, useState } from "react";

const useFetch = (url, options = {}) => {
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const fetchData = async () => {
		setLoading(true);

		try {
			const response = await fetch(url, { ...options });

			if (!response.ok) throw new Error(response.statusText);

			const result = await response.json();
			setData(result);
			setError(null);
			setLoading(false);
		} catch (error) {
			setError(error);
			setLoading(false);
		}
	};

	// IF ONLY URL IS PRESENT THEN CALL THE API
	useEffect(() => {
		fetchData();
	}, [url]);

	return {
		data,
		loading,
		error,
	};
};

export default useFetch;
