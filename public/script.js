document.addEventListener('DOMContentLoaded', () => {
  const chatForm = document.getElementById('chat-form');
  const userInput = document.getElementById('user-input');
  const chatBox = document.getElementById('chat-box');

  // Maintain a history of the conversation
  const conversationHistory = [];

  /**
   * Appends a message to the chat box.
   * @param {string} sender - Who sent the message ('user' or 'bot').
   * @param {string} message - The message content.
   * @returns {HTMLElement} The created message element.
   */
  const appendMessage = (sender, message) => {
    const messageElement = document.createElement('div');
    // In your style.css, you are using .message.<sender>
    messageElement.classList.add('message', sender);
    messageElement.textContent = message;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight; // Scroll to the bottom
    return messageElement;
  };

  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const userMessage = userInput.value.trim();
    if (!userMessage) {
      return;
    }

    // Add user message to UI and history
    appendMessage('user', userMessage);
    conversationHistory.push({ role: 'user', text: userMessage });
    userInput.value = '';

    // Show a "Thinking..." message
    const thinkingMessageElement = appendMessage('bot', 'Thinking...');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: [{ role: 'user', text: userMessage }] }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from server.');
      }

      const data = await response.json();

      if (data.result) {
        // Update the "Thinking..." message with the actual response
        thinkingMessageElement.textContent = data.result;
      } else {
        thinkingMessageElement.textContent = 'Sorry, no response received.';
      }
    } catch (error) {
      console.error('Error:', error);
      thinkingMessageElement.textContent = error.message || 'Failed to get response from server.';
    }
  });
});
