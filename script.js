//your JS code here. If required.
let status = document.getElementById("status");
const btn = document.getElementById("enterBtn");

function entered() {
	status.innerHTML = `<h1>Entered Metaverse</h1>`;
}

btn.addEventListener("click", entered);