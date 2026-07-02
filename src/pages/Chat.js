import React, { useState, useEffect } from 'react';
import axios from 'axios';
function Chat({ user, socket }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [receiver, setReceiver] = useState('');

  useEffect(() => {
    if (socket) {
      socket.emit('join', user._id);
      socket.on('newMessage', (msg) => setMessages(prev => [...prev, msg]));
    }
  }, [socket]);

  const send = () => {
    if (socket && receiver && text) {
      socket.emit('sendMessage', { sender: user._id, receiver, text });
      setText('');
    }
  };

  return (
    <div>
      <h2>Chat</h2>
      <input placeholder="ID du destinataire" value={receiver} onChange={e => setReceiver(e.target.value)} />
      <div className="messages">
        {messages.map((m, i) => <div key={i}><b>{m.sender === user._id ? 'Moi' : 'Lui'}:</b> {m.text}</div>)}
      </div>
      <input value={text} onChange={e => setText(e.target.value)} onKeyPress={e => e.key === 'Enter' && send()} />
      <button onClick={send}>Envoyer</button>
    </div>
  );
}
export default Chat;
