
const roar_container = document.getElementById("roar_container")
const message_form = document.getElementById("message_form")
const message_input = document.getElementById("message")
const statusBar = document.getElementById("status_bar")
const decor_set = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.,;:#'!/?()+*-_<>="

function setStatusBar(isValid, message){
    if(statusBar == null) return;

    statusBar.classList.toggle("status-bar-normal", isValid);
    statusBar.classList.toggle("status-bar-error", !isValid);
    statusBar.textContent = message;
}

function createRandomDecorString(length){
    let decorString = "";
    for(let i = 0; i < length; i++) {
        decorString += decor_set[Math.floor(Math.random()*decor_set.length)];
    }
    return decorString;
}

function createRoarElement(roar){
    const panel = document.createElement("div");
    panel.className = "flex-container panel";

    const textWrapper = document.createElement("div");

    const username = document.createElement("p");
    username.className = "username";
    username.textContent = roar.username + (roar.own ? " (You)" : "");

    const content = document.createElement("p");
    content.style.whiteSpace = "pre-wrap";
    content.textContent = roar.roar_content;

    const decor = document.createElement("div");
    decor.className = "vertical message-decor";
    decor.textContent = createRandomDecorString(4);

    textWrapper.append(username, content);
    panel.append(textWrapper, decor);
    return panel;
}

async function loadRoars(){
    try {
        const response = await fetch("/api/posts", {credentials: "same-origin"});
        if (response.status === 401) {
            window.location.href = "/login.php";
            return;
        }
        const roars = await response.json();
        const fragment = document.createDocumentFragment();
        roars.forEach(roar => fragment.append(createRoarElement(roar)));
        roar_container.replaceChildren(fragment);
        roar_container.scrollTop = roar_container.scrollHeight;
    } catch (err) {
        setStatusBar(false, "::NETWORK-ERROR::");
    }
}

function isMessageValid(){
    return message_input.value.trim() !== "";
}

function handleOnChangedMessage(){
    const isValid = isMessageValid();
    setStatusBar(isValid, isValid ? "::BROADCAST-READY::" : "::INCOMPLETE-INPUT::");
}

async function submitMessage(e){
    e.preventDefault();
    if(!isMessageValid()){
        setStatusBar(false, "::INCOMPLETE-INPUT::");
        return;
    }

    try {
        const response = await fetch("/api/posts", {
            method: "POST",
	    headers: {"Content-Type": "application/json"},
            body: JSON.stringify({content: message_input.value}), 
            credentials: "same-origin"
        });

	if (response.status === 401) {
            window.location.href = "/login.php";
            return;
        }

        if (response.status === 201) {
            message_input.value = "";
            await loadRoars();
            return;
        }

	const data = await response.json();
        setStatusBar(false, data.error || "::BROADCAST-FAILED::");
    } catch (err) {
        console.log(err);
        setStatusBar(false, "::NETWORK-ERROR::");
    }
}

if(message_form != null) {
    message_form.addEventListener("input", handleOnChangedMessage);
    message_form.addEventListener("submit", submitMessage);
}

loadRoars();
