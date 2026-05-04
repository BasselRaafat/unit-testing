import { render, screen, waitFor } from "@testing-library/react";
import Products, { type ProductResponse } from "../../src/components/Products";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
const fakePosts: ProductResponse[] = [
	{ id: 1, title: "Post 1", category: "Category 1" },
];
const server = setupServer(
	http.get("*/products", () => {
		return HttpResponse.json({ products: fakePosts });
	}),
);

beforeAll(() => server.listen());
afterEach(() => {
	server.resetHandlers();
});
afterAll(() => server.close());

describe("<Products/>", () => {
	test("shows loading while fetching and then renders products", async () => {
		render(<Products />);
		expect(screen.getByText(/loading/i)).toBeInTheDocument();
		const productsList = await screen.findAllByRole("listitem");
		expect(productsList).toHaveLength(fakePosts.length);
	});

	test("shows an error message when the fetch fails", async () => {
		server.use(
			http.get("*/products", () => {
				return HttpResponse.error();
			}),
		);
		render(<Products />);
		const errorMessage = await screen.findByText(/something went wrong/i);
		expect(errorMessage).toBeInTheDocument();
	});

	test("renders no list items when the API returns an empty array", async () => {
		server.use(
			http.get("*/products", () => {
				return HttpResponse.json({ products: [] });
			}),
		);
		render(<Products />);
		await waitFor(() =>
			expect(screen.queryByText(/loading/i)).not.toBeInTheDocument(),
		);
		expect(screen.queryAllByRole("listitem")).toHaveLength(0);
	});
});
