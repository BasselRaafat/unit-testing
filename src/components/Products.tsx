import { useEffect, useState } from "react";

export type ProductResponse = {
	id: number;
	title: string;
	category: string;
};
function Products() {
	const [data, setData] = useState<ProductResponse[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<boolean>(false);
	useEffect(() => {
		const fetchData = async () => {
			try {
				setLoading(true);
				const response = await fetch("https://dummyjson.com/products");
				const posts = await response.json();
				console.log(posts);

				setData(posts.products);
			} catch (e) {
				console.log(e);
				setError(true);
			} finally {
				setLoading(false);
			}
		};
		fetchData();
	}, []);
	if (loading) return <div>Loading</div>;
	if (error) return <div>Something went wrong</div>;
	return data.map((post) => {
		return (
			<div key={post.id}>
				<ul>
					<li>{post.title}</li>
				</ul>
			</div>
		);
	});
}

export default Products;
