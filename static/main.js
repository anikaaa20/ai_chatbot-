const form = document.getElementById('chatForm');
const chatbox = document.getElementById('chatbox');

form.addEventListener('submit', async e => {
  e.preventDefault();
  const msg = document.getElementById('message').value.trim();
  if (!msg) return;

  appendMessage("🧑 " + msg, 'user', '/static/user.png');
  document.getElementById('message').value = '';

  const typingDiv = document.createElement('div');
  typingDiv.className = 'message bot typing';
  typingDiv.innerHTML = '<div class="avatar"><img src="/static/bot.png" class="avatar"></div><div><span></span><span></span><span></span></div>';
  chatbox.appendChild(typingDiv);
  chatbox.scrollTop = chatbox.scrollHeight;

  const formData = new FormData();
  formData.append('message', msg);
  const res = await fetch('/chat', { method:'POST', body:formData });
  const data = await res.json();

  typingDiv.remove();
  appendMessage("🤖 " + data.response, 'bot', '/static/bot.png');
});

function appendMessage(text, sender, avatar=null) {
  const div = document.createElement('div');
  div.className = 'message ' + sender;
  if (avatar) {
    const img = document.createElement('img');
    img.src = avatar;
    img.className = 'avatar';
    div.appendChild(img);
  }
  const msgText = document.createElement('div');
  msgText.textContent = text;
  div.appendChild(msgText);
  chatbox.appendChild(div);
  chatbox.scrollTop = chatbox.scrollHeight;
}
