export let movie = JSON.parse(sessionStorage.getItem("movies")) || [];
export function addMovie(movieId) {
	movie.push(movieId);
	sessionStorage.setItem("movies", JSON.stringify(movie));
}
