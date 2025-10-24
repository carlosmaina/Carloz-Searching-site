let apiKey = "b339929dfdfcf8678a9b90adeec6f406";
// image url finder
const imageUrl = "https://image.tmdb.org/t/p/w500";
// video url finder
let movieBox = document.querySelector("#movieContainer");
let loader = document.querySelector(".show-widget");
class fetchMovie {
	constructor() {
		this.search = document.querySelector("#js-search");
	}
	handling() {
		// on pressing keys down
		this.search.addEventListener("keydown", (e) => {
			// submitting data onclicking enter key
			if (e.key === "Enter") {
				movieBox.innerText = "";
				loader.style.display = "flex";
				let userVal = this.search.value.trim();
				this.movieExpress(userVal);
				setTimeout(() => {
					this.search.value = "";
				}, 4000);
			}
		});
	}
}
// extending the class to use the above class's methods
class movieFind extends fetchMovie {
	// finding the movie using user input value
	movieExpress(userEntry) {
		let movieData = fetch(
			`https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${userEntry}`
		).then((res) => res.json());
		// working out with the parsed data
		movieData
			.then((data) => {
				// destructuring the object Data structure
				let { results } = data;
				// if array length is zero means there is no matching item in their database
				if (results.length === 0) {
					movieBox.innerText = "No Match";
					return;
				}
				setTimeout(() => {
					loader.style.display = "none";
					// manipulating the DOM
					results.forEach((movie) => {
						const videoUrl = `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${apiKey}&language=en-US`;
						// main container with movie content
						let mainCont = document.createElement("div");
						mainCont.className = "movie-card";
						// poster container showing No Image
						let posterCont = document.createElement("div");
						posterCont.className = "poster";
						let image = document.createElement("img");
						image.src = imageUrl + movie.poster_path;
						image.alt = imageUrl + movie.poster_path;
						let movieCont = document.createElement("div");
						movieCont.className = "movie-info";
						// creating header and paragraph
						let header = document.createElement("h3");
						header.innerText = movie.title;
						let release = document.createElement("p");
						release.innerText = movie.release_date;
						// appending elements inside their respective containers
						posterCont.append(image);
						movieCont.append(header, release);
						mainCont.append(posterCont, movieCont);
						movieBox.append(mainCont);
						mainCont.addEventListener("click", () => {
							this.movieId(videoUrl);
						});
					});
				}, 3000);
			})
			.catch((error) => {
				setTimeout(() => {
					movieBox.style.fontWeight = "bold";
					movieBox.innerText = "Network Error!";
				}, 3000);
			});
	}
}
// pass the movie Id
class moviePlayer extends movieFind {
	movieId(movieGet) {
		fetch(movieGet)
			.then((resp) => {
				// Check if the response was successful (e.g., status in the 2xx range)
				if (!resp.ok) {
					// If not successful, throw an error with the status
					throw new Error(`HTTP error! status: ${resp.status}`);
				}
				// Check if the content type is JSON before attempting to parse
				const contentType = resp.headers.get("content-type");
				if (!contentType || !contentType.includes("application/json")) {
					// If not JSON, throw an error or handle appropriately
					throw new TypeError("Oops, we haven't got JSON!");
				}
				// If OK and JSON, parse the response as JSON
				return resp.json();
			})
			.then((recData) => {
				try {
					if (!recData.ok) {
						throw "video not found";
						return;
					}
					if (recData.site === "Youtube") {
						const youtubeUrl = `https://www.youtube.com/watch?v=${recData.id}`;
						let videoPlay = document.querySelector("#js-video");
						videoPlay.style.display = "block";
						videoPlay.src = youtubeUrl;
					}
					console.log(recData);
				} catch (err) {
					let errMess = document.querySelector(".header");
					errMess.style.color = "red";
					errMess.innerText = err;
					setTimeout(() => {
						errMess.innerText = "🎬 Movie Explorer";
						errMess.style.color = "#00bcd4";
					}, 1000);
				}
			});
	}
}
let player = new moviePlayer();
player.handling();
