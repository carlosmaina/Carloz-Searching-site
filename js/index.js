// creating navigation link\li automatically
const navLinks = [
	{ name: "Chatbot", url: "../htmls/chatbot.html" },
	{ name: "Movie Search", url: "../htmls/movie.html" },
	{ name: "Another Tool", url: "another-tool.html" },
];
navLinks.forEach((link) => {
	let li_link = document.createElement("li");
	li_link.innerText = link.name;
	li_link.classList = "lists-js";
	// active class
	if (li_link.innerText === "Chatbot") {
		li_link.classList.add("active");
	}
	li_link.addEventListener("click", () => {
		// removing class an inactive link
		document
			.querySelectorAll(".lists-js")
			.forEach((nav) => nav.classList.remove("active"));
		li_link.classList.add("active");
		loadPage(link.url);
	});
	document.querySelector("#links").append(li_link);
});
// getting the pages loaded
function loadPage(page) {
	document.querySelector("#content-frame").src = page;
}
