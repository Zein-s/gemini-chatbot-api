const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

let conversation = [];

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  console.log('User message:', userMessage); // Tambahkan logging
  appendMessage('user', userMessage);
  conversation.push({ role: 'user', text: userMessage });
  input.value = '';

  // Add thinking message
  const thinkingDiv = appendMessage('bot', 'Thinking...');
  thinkingDiv.classList.add('thinking');

  try {
    console.log('Sending conversation:', conversation); // Tambahkan logging
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ conversation }),
    });

    console.log('Response status:', response.status); // Tambahkan logging
    if (response.ok) {
      const data = await response.json();
      console.log('Response data:', data); // Tambahkan logging
      if (data.result) {
        thinkingDiv.textContent = data.result;
        thinkingDiv.classList.remove('thinking');
        conversation.push({ role: 'model', text: data.result });
      } else {
        thinkingDiv.textContent = 'Sorry, no response received.';
        thinkingDiv.classList.remove('thinking');
      }
    } else {
      console.error('Response not ok:', response.statusText); // Tambahkan logging
      thinkingDiv.textContent = 'Failed to get response from server.';
      thinkingDiv.classList.remove('thinking');
    }
  } catch (error) {
    console.error('Fetch error:', error); // Tambahkan logging
    thinkingDiv.textContent = 'Failed to get response from server.';
    thinkingDiv.classList.remove('thinking');
  }
});

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}