export let mess = JSON.parse(sessionStorage.getItem("messages")) || [];
export function addMess(message) {
	mess.push(message);
	sessionStorage.setItem("messages", JSON.stringify(mess));
}
