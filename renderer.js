const form = document.getElementById('chatForm');
const input = document.getElementById('messageInput');
const messages = document.getElementById('messages');
const statusText = document.getElementById('statusText');
const sendButton = form.querySelector('.send-button');
const micButton = document.getElementById('micButton');

function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const hour = now.getHours();
  document.getElementById('greeting').textContent = hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
}
updateClock();
setInterval(updateClock, 1000);

function addMessage(text, sender) {
  const article = document.createElement('article');
  article.className = `message ${sender}-message`;
  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = sender === 'assistant' ? 'J' : 'Y';
  const content = document.createElement('div');
  content.className = 'message-content';
  const label = document.createElement('span');
  label.className = 'speaker';
  label.textContent = sender === 'assistant' ? 'J.A.R.V.I.S.' : 'YOU';
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  content.append(label, paragraph);
  article.append(avatar, content);
  messages.append(article);
  messages.scrollTop = messages.scrollHeight;
  return article;
}

async function askJarvis(text) {
  const cleanText = text.trim();
  if (!cleanText) return;
  addMessage(cleanText, 'user');
  input.value = '';
  input.disabled = true;
  sendButton.disabled = true;
  statusText.textContent = 'PROCESSING';
  const pending = addMessage('One moment…', 'assistant');
  pending.classList.add('pending');
  try {
    const answer = await window.jarvis.ask(cleanText);
    pending.remove();
    addMessage(answer, 'assistant');
    speak(answer);
    statusText.textContent = 'SYSTEM READY';
  } catch (error) {
    pending.remove();
    addMessage(`I ran into an issue: ${error.message}`, 'assistant');
    statusText.textContent = 'CHECK CONNECTION';
  } finally {
    input.disabled = false;
    sendButton.disabled = false;
    input.focus();
  }
}

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1;
  utterance.pitch = 0.92;
  window.speechSynthesis.speak(utterance);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  askJarvis(input.value);
});

document.querySelectorAll('.suggestion').forEach((button) => {
  button.addEventListener('click', () => askJarvis(button.dataset.prompt || ''));
});

document.getElementById('clearButton').addEventListener('click', () => {
  messages.replaceChildren();
  window.speechSynthesis?.cancel();
  addMessage('Conversation cleared. What would you like to do next?', 'assistant');
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = navigator.language || 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  micButton.addEventListener('click', () => {
    try {
      statusText.textContent = 'LISTENING';
      recognition.start();
    } catch {
      statusText.textContent = 'VOICE BUSY';
    }
  });
  recognition.addEventListener('result', (event) => {
    const transcript = event.results[0][0].transcript;
    statusText.textContent = 'SYSTEM READY';
    askJarvis(transcript);
  });
  recognition.addEventListener('error', () => { statusText.textContent = 'VOICE UNAVAILABLE'; });
  recognition.addEventListener('end', () => {
    if (statusText.textContent === 'LISTENING') statusText.textContent = 'SYSTEM READY';
  });
} else {
  micButton.disabled = true;
  micButton.title = 'Voice input is not supported on this system';
}
