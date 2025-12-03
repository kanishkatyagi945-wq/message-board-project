// Load messages on index.html
function loadMessages() {
  if (!document.getElementById("messages")) return;

  const messages = JSON.parse(localStorage.getItem("messages")) || [];
  const list = document.getElementById("messages");

  list.innerHTML = "";

  messages.forEach(msg => {
    const li = document.createElement("li");
    li.textContent = msg;
    list.appendChild(li);
  });
}

// Handle posting message on post.html
function setupForm() {
  const form = document.getElementById("messageForm");
  if (!form) return;

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const text = document.getElementById("messageText").value.trim();
    if (!text) return;

    const messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.push(text);

    localStorage.setItem("messages", JSON.stringify(messages));

    window.location.href = "index.html";
  });
}

loadMessages();
setupForm();
