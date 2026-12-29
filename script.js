const chatArea = document.getElementById("chatArea");
const messages = document.getElementById("messages");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

function addMessage(text, type) {

  const row = document.createElement("div");
  row.className = "message-row " + type;

  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.textContent = type === "user" ? "👤" : "🎓";

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  bubble.textContent = text;

  row.appendChild(avatar);
  row.appendChild(bubble);
  messages.appendChild(row);

  chatArea.scrollTop = chatArea.scrollHeight;
}

function getResponse(question) {

  const q = question.toLowerCase();

  if (q.includes("hello") || q.includes("hi")) {
    return "Hello! 👋 Welcome to QualityEdu!\n\nI am your educational assistant. How can I help you today?";
  }

  if (q.includes("quality education")) {
    return "🎓 Quality Education\n\nQuality education means providing inclusive and equitable learning opportunities for everyone.\n\nIt is Sustainable Development Goal 4 (SDG 4) of the United Nations.";
  }

  if (q.includes("artificial intelligence") || q.includes("what is ai")) {
    return "🤖 Artificial Intelligence\n\nAI enables computers to perform tasks that normally require human intelligence.\n\nExamples:\n• Chatbots\n• Voice assistants\n• Image recognition\n• Smart learning systems";
  }

  if (q.includes("study tips")) {
    return "📚 Study Tips\n\n1. Create a timetable.\n2. Understand concepts.\n3. Practise regularly.\n4. Revise your lessons.\n5. Take regular breaks.";
  }

  if (q.includes("digital education") || q.includes("technology")) {
    return "💻 Digital Education\n\nDigital education uses technology to improve learning.\n\nExamples:\n• Online classes\n• Digital libraries\n• Educational applications\n• Video lectures";
  }

  if (q.includes("exam")) {
    return "📝 Exam Preparation\n\n1. Understand your syllabus.\n2. Make a study timetable.\n3. Practise previous papers.\n4. Revise important topics.\n5. Test your knowledge.";
  }

  return "🎓 Welcome to QualityEdu!\n\nI can help you explore:\n\n📚 Quality Education\n🤖 Artificial Intelligence\n💻 Digital Learning\n📝 Study Tips\n🌍 SDG 4 Education\n\nPlease ask an education-related question!";
}

function sendMessage() {

  const question = input.value.trim();

  if (!question || sendBtn.disabled) return;

  document.getElementById("welcome")?.remove();

  addMessage(question, "user");

  input.value = "";
  sendBtn.disabled = true;

  const typing = document.createElement("div");
  typing.className = "message-row";
  typing.id = "typingIndicator";

  typing.innerHTML = `
    <div class="message-avatar">🎓</div>
    <div class="message-bubble typing">
      QualityEdu is typing...
    </div>
  `;

  messages.appendChild(typing);

  chatArea.scrollTop = chatArea.scrollHeight;

  setTimeout(() => {

    typing.remove();

    addMessage(getResponse(question), "bot");

    sendBtn.disabled = false;

  }, 1000);
}

function quickAsk(question) {
  input.value = question;
  sendMessage();
}

input.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});

function newChat() {
  messages.innerHTML = "";
  chatArea.innerHTML = `
    <div class="welcome" id="welcome">
      <div class="hero-icon">🎓</div>
      <div class="badge">WELCOME TO QUALITYEDU</div>
      <h1>Learn Smarter.<br><span>Grow Brighter.</span></h1>
      <p>Your intelligent learning companion. Ask questions and explore new concepts.</p>
      <h3>How can I help you today?</h3>
      <div class="suggestions">
        <button onclick="quickAsk('What is Artificial Intelligence?')">🤖 Artificial Intelligence</button>
        <button onclick="quickAsk('Explain quality education')">📚 Quality Education</button>
        <button onclick="quickAsk('Give me study tips')">💡 Study Tips</button>
        <button onclick="quickAsk('Explain digital education')">💻 Digital Learning</button>
      </div>
    </div>
  `;
}
