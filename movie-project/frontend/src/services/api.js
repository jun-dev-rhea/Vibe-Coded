const BASE_URL = "http://localhost:3000";

export async function getMovies() {
	const res = await fetch(`${BASE_URL}/movies`);
	if (!res.ok) {
		const text = await res.text().catch(() => "");
		throw new Error(`Failed to fetch movies: ${res.status} ${res.statusText} ${text}`);
	}
	return res.json();
}

// You can add other helpers here (getMovieById, createMovie, etc.) as needed.
export async function searchMovies(query) {
	const res = await fetch(`${BASE_URL}/search/movies?q=${encodeURIComponent(query)}`);
	if (!res.ok) {
		const text = await res.text().catch(() => "");
		throw new Error(`Failed to fetch movies: ${res.status} ${res.statusText} ${text}`);
	}
	return res.json();
}

// Note: file-system operations are not allowed in browser bundles.
// Keep this module focused on client-side helpers only.