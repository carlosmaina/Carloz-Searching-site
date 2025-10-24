import { addMess } from "./store.js";
import { API_URL, API_URL_2 } from "./response.js";

let chatCont = document.querySelector(".chat");
let errCont = document.querySelector(".top-err");

class userChat {
	constructor() {
		this.sendBtn = document.querySelector(".js-btn");
		this.userInput = document.querySelector(".js-input");
	}
	// enable sending data and clearing input area
	send$Clear() {
		this.sendBtn.addEventListener("click", () => {
			this.handledData();
			if (this.sendBtn.innerText === "➤") this.handledData();
		});
	}
	inputEvent() {
		this.userInput.addEventListener("keypress", (e) => {
			if (e.key === "Enter") {
				this.handledData();
			}
		});
	}
	handledData() {
		// adding to storage
		if (this.userInput.value.trim() === "") return;
		// if error is displayed this prevent sending more requests
		if (errCont.innerText !== "") return;
		// sending user input to bot for processing
		if (this.sendBtn.innerText !== "■") {
			this.botFetch(this.userInput.value.trim());
			addMess(this.userInput.value.trim());
			this.userDisplay();
			//  the send button transition
			this.sendBtn.innerText = "■";
			// clearing input
			this.userInput.value = "";
		}
	}
	userDisplay() {
		// clearing error container
		errCont.innerText = "";
		// creating user display
		let container = document.createElement("div");
		container.classList.add("user-cont");
		container.innerHTML = `<p>${this.userInput.value.trim()}</p>`;
		chatCont.appendChild(container);
		// creating a loading display
		let loadContainer = document.createElement("div");
		loadContainer.classList.add("bot-cont", "loading");
		loadContainer.innerHTML = `<p>...</p>`;
		chatCont.appendChild(loadContainer);
		// enable scroll to top automatically when user sends message
		chatCont.scrollTop = chatCont.scrollHeight;
	}
}
// creating assistant Bot and extending userChat class

class chatBot extends userChat {
	botFetch(userReq) {
		let bot1 = fetch(API_URL_2, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				contents: [{ parts: [{ text: userReq }] }],
			}),
		})
			.then((res) => res.json())
			.then((sentData) => {
				if (sentData) {
					this.botRes(sentData);
					console.log(sentData);
				}
			})
			.catch((err) => {
				errCont.innerText = "You reached Maximum limit / not connected";
				// removing loading display
				this.botFetch2();
			});
	}
	botFetch2() {
		alert(
			'Message from Carlos Assistant: "This function is under development\n."**Out of tokens** "'
		);
	}
	// change response to be clear and formatted using regex expressions
	formatAIResponse(text) {
		return (
			text
				// regex("Alternation Regex Pattern”) patterns for formatting
				.replace(/\*\*(.*?)\*\*/g, "<b>$1</b>") // **bold**
				.replace(/\*(.*?)\*/g, "<i>$1</i>") // *italic*
				.replace(/### (.*?)(\n|$)/g, "<h3>$1</h3>") // ### heading
				.replace(/---/g, "<hr>") // ---
				.replace(/\n/g, "<br>") // new lines
				.replace(/\d+\.\s/g, "<br>• ")
		); // numbered list to bullet
	}

	botRes(data) {
		// clearing load display
		document.querySelector(".loading").remove();
		let container = document.createElement("div");
		container.classList.add("bot-cont");
		let receivedData = data.candidates[0].content.parts[0].text;
		let formatedData = this.formatAIResponse(receivedData);
		container.innerHTML = `<p>${formatedData}</p>`;
		chatCont.appendChild(container);
		this.sendBtn.innerText = "➤";
	}
}
let bot = new chatBot();
bot.inputEvent();
bot.send$Clear();
