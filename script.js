const sendBtn = document.getElementById("sendBtn");
const input = document.getElementById("message");
const chatBox = document.getElementById("chat-box");
const welcome = document.getElementById("welcome");

sendBtn.onclick = function () {

  let text = input.value.trim();
  if (text === "") return;

  // Hide welcome
  welcome.style.display = "none";
  chatBox.classList.remove("d-none");

  addMessage(text, "user");

  input.value = "";

  setTimeout(() => {
    addMessage(getReply(), "bot");
  }, 1000);
};

function addMessage(text, type) {
  let div = document.createElement("div");
  div.className = "message " + type;
  div.innerText = text;

  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getReply(){
  let replies = ["Hello!", "How can I help?", "Nice to meet you!", "Tell me more..."];
  return replies[Math.floor(Math.random()*replies.length)];
}

/* Enter key */
input.addEventListener("keypress", function(e){
  if(e.key==="Enter"){
    e.preventDefault();
    sendBtn.click();
  }
});